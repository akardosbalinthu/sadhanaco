import { expect, test, type Page } from "@playwright/test";
import { db, mails, sendStripeEvent, stripeSessions, uniqueEmail, waitForMail } from "./helpers";

/**
 * A fizetés teljes útja böngészőből (2026. december 19., 3. kör): űrlap → hely tartása az adatbázisban → Stripe
 * Checkout (helyi utánzat) → aláírt webhook → visszaigazoló levél a vendégnek és értesítés Bálintnak, számlatétel.
 * Mellette a lejárt fizetés és a visszatérítés. Valódi fizetés nincs: a Stripe-hívások az e2e/mocks.ts utánzatra mennek.
 */

async function newEvent(kind: "nyilt_est" | "kepzes", price: number, capacity = 10) {
  const { data, error } = await db()
    .from("events")
    .insert({
      kind,
      title: kind === "kepzes" ? "E2E Tréning" : "E2E fizetős Meditációs Est",
      starts_at: new Date(Date.now() + 20 * 86400_000).toISOString(),
      capacity,
      members_only: false,
      registration_opens_at: new Date(Date.now() - 86400_000).toISOString(),
      price_external_huf: price,
      is_published: true,
    })
    .select("id")
    .single();
  if (error) throw error;
  return data.id as string;
}

/** Az oldalon az ingyenes alapozó feliratkozója is ott van (oldalsáv), ezért a jelentkezési űrlapra szűkítünk. */
function regForm(page: Page) {
  return page.locator("form").filter({ has: page.getByRole("button", { name: "Tovább a fizetéshez" }) });
}

async function fillAndPay(page: Page, path: string, email: string, opts: { training?: boolean } = {}) {
  await page.goto(path);
  const form = regForm(page);
  await form.locator('input[name="lastName"]').fill("Teszt");
  await form.locator('input[name="firstName"]').fill("Anna");
  await form.locator('input[name="email"]').fill(email);
  if (!opts.training) await form.locator('input[name="headcount"][value="1 fő"]').check();
  await form.locator('input[name="healthStatus"][value="nincs"]').check();
  await form.locator('input[name="privacy"]').check();
  await form.locator('input[name="terms"]').check();
  await form.getByRole("button", { name: "Tovább a fizetéshez" }).click();
  // A szerver a helyet lefoglalja, majd a Stripe fizetési oldalára irányít.
  await expect(page).toHaveURL(/127\.0\.0\.1:4011\/pay\/cs_test_mock_/);
  const sessionId = new URL(page.url()).pathname.split("/").pop()!;
  const session = (await stripeSessions()).find((s) => s.id === sessionId)!;
  expect(session, "Checkout-munkamenet").toBeTruthy();
  return session;
}

function paidSession(s: { id: string; params: Record<string, string>; paymentIntent: string }, amountHuf: number) {
  const metadata = Object.fromEntries(
    Object.entries(s.params)
      .filter(([k]) => k.startsWith("metadata["))
      .map(([k, v]) => [k.slice("metadata[".length, -1), v]),
  );
  return {
    id: s.id,
    object: "checkout.session",
    payment_status: "paid",
    amount_total: amountHuf * 100,
    currency: "huf",
    payment_intent: s.paymentIntent,
    customer_details: { email: s.params.customer_email, address: { country: "HU" } },
    metadata,
  };
}

test.describe("Fizetés", () => {
  const created: string[] = [];
  // Minden teszt más (dokumentációs célú) IP-címről jön, hogy a jelentkezési kéréskorlát ne zavarja a futást.
  test.beforeEach(async ({ page }) => {
    await page.setExtraHTTPHeaders({ "x-forwarded-for": `198.51.100.${Math.floor(Math.random() * 250) + 1}` });
  });
  test.afterAll(async () => {
    for (const id of created) {
      await db().from("event_registrations").delete().eq("event_id", id);
      await db().from("events").delete().eq("id", id);
    }
  });

  test("Meditációs Est: jelentkezés, fizetés, visszaigazolás @telefon", async ({ page, baseURL }) => {
    const eventId = await newEvent("nyilt_est", 3470);
    created.push(eventId);
    const email = uniqueEmail("est-fizetes");
    const session = await fillAndPay(page, `/nyilt-estek/${eventId}`, email);

    // A Checkout helyes adatokkal indult: forint, 3470 Ft, cégadat nélkül, a jelentkezés azonosítójával.
    expect(session.params["line_items[0][price_data][currency]"]).toBe("huf");
    expect(session.params["line_items[0][price_data][unit_amount]"]).toBe("347000");
    expect(session.params["tax_id_collection[enabled]"]).toBe("false");
    expect(session.params["metadata[kind]"]).toBe("open_evening_guest");
    const regId = session.params["metadata[registration_id]"];

    const { data: held } = await db().from("event_registrations").select("status").eq("id", regId).single();
    expect(held?.status).toBe("pending_payment");
    const { data: consent } = await db().from("purchase_consents").select("consent_kind").eq("stripe_checkout_session_id", session.id).single();
    expect(consent?.consent_kind).toBe("date_bound_event_no_withdrawal");

    // Hamis aláírású kérés: elutasítva.
    const forged = await fetch(`${baseURL}/api/webhooks/stripe`, { method: "POST", body: "{}", headers: { "stripe-signature": "t=1,v1=hamis" } });
    expect(forged.status).toBe(400);

    const res = await sendStripeEvent(baseURL!, "checkout.session.completed", paidSession(session, 3470));
    expect(res.status).toBe(200);

    const { data: reg } = await db().from("event_registrations").select("status, confirmation_sent_at").eq("id", regId).single();
    expect(reg?.status).toBe("confirmed");
    expect(reg?.confirmation_sent_at).not.toBeNull();
    const { data: inv } = await db().from("invoices").select("amount_huf, product_code, region").eq("stripe_payment_intent_id", session.paymentIntent).single();
    expect(inv).toEqual({ amount_huf: 3470, product_code: "nyilt_est_kulsos", region: "HU" });

    const confirmation = await waitForMail(email, /.+/);
    expect(confirmation.html ?? "").toContain("Szia Anna!");
    expect(confirmation.html ?? "").toMatch(/megkaptam a fizetést \(3\s?470\s?Ft\)/);
    // Ugyanaz az esemény még egyszer (a Stripe újraküldheti): nincs második levél, nincs második számlatétel.
    const before = (await mails()).filter((m) => m.to.includes(email)).length;
    expect((await sendStripeEvent(baseURL!, "checkout.session.completed", paidSession(session, 3470))).status).toBe(200);
    await page.waitForTimeout(1000);
    expect((await mails()).filter((m) => m.to.includes(email)).length).toBe(before);
    const { count } = await db().from("invoices").select("id", { count: "exact", head: true }).eq("stripe_payment_intent_id", session.paymentIntent);
    expect(count).toBe(1);

    // A sikeres fizetés után visszatérő oldal köszönő üzenetet mutat.
    await page.goto(`/nyilt-estek/${eventId}?fizetes=sikeres`);
    await expect(page.getByRole("button", { name: "Tovább a fizetéshez" })).toHaveCount(0);
  });

  test("Tréning: a fizetés kepzes tételként rögzül, elégedettségi garanciával", async ({ page, baseURL }) => {
    const eventId = await newEvent("kepzes", 21270, 15);
    created.push(eventId);
    const email = uniqueEmail("trening-fizetes");
    const session = await fillAndPay(page, `/elo-esemenyek/trening/${eventId}`, email, { training: true });
    expect(session.params["metadata[kind]"]).toBe("training_guest");
    const { data: consent } = await db().from("purchase_consents").select("consent_kind").eq("stripe_checkout_session_id", session.id).single();
    expect(consent?.consent_kind).toBe("training_satisfaction_guarantee");

    expect((await sendStripeEvent(baseURL!, "checkout.session.completed", paidSession(session, 21270))).status).toBe(200);
    const { data: inv } = await db().from("invoices").select("product_code").eq("stripe_payment_intent_id", session.paymentIntent).single();
    expect(inv?.product_code).toBe("kepzes");
    await waitForMail(email, /.+/);

    // Teljes visszatérítés (elégedettségi garancia): a tétel rögzíti, a jelentkezés lemondott, a hely felszabadul.
    const charge = { id: `ch_e2e_${Date.now()}`, object: "charge", payment_intent: session.paymentIntent, amount_refunded: 2127000, refunded: true };
    expect((await sendStripeEvent(baseURL!, "charge.refunded", charge)).status).toBe(200);
    const { data: refunded } = await db().from("invoices").select("refunded_huf").eq("stripe_payment_intent_id", session.paymentIntent).single();
    expect(refunded?.refunded_huf).toBe(21270);
    const regId = session.params["metadata[registration_id]"];
    const { data: reg } = await db().from("event_registrations").select("status").eq("id", regId).single();
    expect(reg?.status).toBe("cancelled");
  });

  test("félbehagyott fizetés: a lejárat után a hely felszabadul", async ({ page, baseURL }) => {
    const eventId = await newEvent("nyilt_est", 3470, 1);
    created.push(eventId);
    const session = await fillAndPay(page, `/nyilt-estek/${eventId}`, uniqueEmail("lejart"));
    const regId = session.params["metadata[registration_id]"];
    const expired = { id: session.id, object: "checkout.session", payment_status: "unpaid", metadata: { kind: "open_evening_guest", registration_id: regId } };
    expect((await sendStripeEvent(baseURL!, "checkout.session.expired", expired)).status).toBe(200);
    const { data: reg } = await db().from("event_registrations").select("status").eq("id", regId).single();
    expect(reg?.status).toBe("cancelled");
    // Az egyetlen hely újra foglalható.
    await fillAndPay(page, `/nyilt-estek/${eventId}`, uniqueEmail("ujra"));
  });

  test("betelt esemény: nem indul fizetés", async ({ page, context }) => {
    const eventId = await newEvent("nyilt_est", 3470, 1);
    created.push(eventId);
    // A második jelentkező már kitöltötte az űrlapot, amikor az egyetlen helyet közben más lefoglalja.
    await page.goto(`/nyilt-estek/${eventId}`);
    const f = regForm(page);
    await f.locator('input[name="lastName"]').fill("Teszt");
    await f.locator('input[name="firstName"]').fill("Béla");
    await f.locator('input[name="email"]').fill(uniqueEmail("masodik"));
    await f.locator('input[name="headcount"][value="1 fő"]').check();
    await f.locator('input[name="healthStatus"][value="nincs"]').check();
    await f.locator('input[name="privacy"]').check();
    await f.locator('input[name="terms"]').check();
    const other = await context.newPage();
    await other.setExtraHTTPHeaders({ "x-forwarded-for": "198.51.100.251" });
    await fillAndPay(other, `/nyilt-estek/${eventId}`, uniqueEmail("elso"));
    await other.close();
    await f.getByRole("button", { name: "Tovább a fizetéshez" }).click();
    await expect(page.getByRole("alert").first()).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`/nyilt-estek/${eventId}`));
    // Az oldal újratöltve már a betelt állapotot mutatja, jelentkezési űrlap nélkül.
    await page.reload();
    await expect(regForm(page)).toHaveCount(0);
  });
});
