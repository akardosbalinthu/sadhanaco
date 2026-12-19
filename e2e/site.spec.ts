import { expect, test } from "@playwright/test";
import { db, mails, uniqueEmail, waitForMail } from "./helpers";

/**
 * Böngészős füsttesztek a fő weboldal kritikus útjaira (2026. december 19., 2. kör). Ami itt el van rontva, azt egy
 * látogató is azonnal észrevenné: az oldal nem tölt be, egy űrlap nem működik, vagy a levélben kapott link hibás.
 */

const PAGES = [
  "/",
  "/ut",
  "/ingyenes",
  "/elo-esemenyek",
  "/upaya-tarsasag",
  "/tudastar",
  "/asanak",
  "/legzestechnikak",
  "/meditaciok",
  "/mantrak",
  "/eletmod-terkep",
  "/asanak/tervezo",
  "/blog",
  "/rolam",
  "/kapcsolat",
  "/sajto",
  "/aszf",
  "/adatkezeles",
  "/impresszum",
];

test.describe("Oldalak", () => {
  for (const path of PAGES) {
    test(`betölt: ${path} @telefon`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      const res = await page.goto(path);
      expect(res?.status(), path).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();
      expect(errors, `JavaScript-hiba: ${path}`).toEqual([]);
    });
  }

  test("biztonsági fejlécek", async ({ request }) => {
    const res = await request.get("/");
    const h = res.headers();
    expect(h["x-frame-options"]).toBe("SAMEORIGIN");
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["referrer-policy"]).toBeTruthy();
    expect(h["x-powered-by"]).toBeUndefined();
  });

  test("ismeretlen oldal: 404", async ({ page }) => {
    const res = await page.goto("/nincs-ilyen-oldal-e2e");
    expect(res?.status()).toBe(404);
  });

  test("megszűnt oldalak átirányítanak", async ({ page }) => {
    await page.goto("/konzultacio");
    await expect(page).toHaveURL(/\/ut$/);
  });

  test("az admin felület belépés nélkül a belépő oldalra visz", async ({ page }) => {
    await page.goto("/tarsasag/admin");
    await expect(page).toHaveURL(/\/tarsasag\/belepes/);
  });

  test("sitemap és robots", async ({ request }) => {
    expect((await request.get("/sitemap.xml")).status()).toBe(200);
    expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap");
  });
});

test.describe("Ingyenes alapozó", () => {
  test("feliratkozás, megerősítés a levélből, leiratkozás @telefon", async ({ page }) => {
    const email = uniqueEmail("alapozo");
    await page.goto("/ingyenes");
    const form = page.locator("form").filter({ has: page.locator('input[name="firstName"]') }).first();
    await form.locator('input[name="firstName"]').fill("Teszt");
    await form.locator('input[name="email"]').fill(email);
    await form.locator('input[name="privacy"]').check();
    await form.getByRole("button", { name: /bevezetőt/ }).click();
    await expect(page.getByRole("status").filter({ hasText: email })).toBeVisible();

    // A megerősítő levél linkje: csak megnyitja az oldalt, a megerősítés gombnyomásra történik (linkszkennerek ellen).
    const mail = await waitForMail(email, /Erősítsd meg/);
    const link = /href="([^"]*\/bevezeto\/megerosites\?t=[^"]+)"/.exec(mail.html ?? "")?.[1];
    expect(link, "megerősítő link a levélben").toBeTruthy();
    await page.goto(new URL(link!).pathname + new URL(link!).search);
    const { data: before } = await db().from("intro_subscribers").select("confirmed_at").eq("email", email).single();
    expect(before?.confirmed_at, "a link megnyitása még nem erősít meg").toBeNull();
    await page.getByRole("button").filter({ hasText: /Megerősítem/ }).click();
    await expect(page.locator("h1")).toContainText("Köszönöm");

    const { data: sub } = await db().from("intro_subscribers").select("confirmed_at, unsubscribe_token").eq("email", email).single();
    expect(sub?.confirmed_at).not.toBeNull();
    await waitForMail(email, /^(?!Erősítsd meg)/); // az első levél a megerősítéskor azonnal megy

    await page.goto(`/bevezeto/leiratkozas?t=${sub!.unsubscribe_token}`);
    await page.getByRole("button", { name: /Leiratkozom/ }).click();
    await expect(page.getByRole("status")).toBeVisible();
    const { data: after } = await db().from("intro_subscribers").select("unsubscribed_at").eq("email", email).single();
    expect(after?.unsubscribed_at).not.toBeNull();
  });

  test("hibás e-mail-címnél nem küld", async ({ page }) => {
    await page.goto("/ingyenes");
    const form = page.locator("form").filter({ has: page.locator('input[name="firstName"]') }).first();
    await form.locator('input[name="firstName"]').fill("Teszt");
    await form.locator('input[name="email"]').fill("nem-email");
    await form.locator('input[name="privacy"]').check();
    await form.getByRole("button", { name: /bevezetőt/ }).click();
    // A böngésző saját ellenőrzése megállítja a beküldést.
    expect(await form.locator('input[name="email"]').evaluate((el: HTMLInputElement) => el.validity.valid)).toBe(false);
  });
});

test.describe("Kapcsolatfelvétel", () => {
  test("az üzenet levélként megy Bálintnak", async ({ page }) => {
    const email = uniqueEmail("kapcsolat");
    await page.goto("/kapcsolat");
    await page.locator('input[name="name"]').fill("Teszt Elek");
    await page.locator('input[name="email"]').fill(email);
    await page.locator('select[name="topic"]').selectOption({ index: 1 });
    await page.locator('textarea[name="message"]').fill("Ez egy automatikus böngészős teszt üzenete, kérlek hagyd figyelmen kívül.");
    await page.locator('input[name="privacy"]').check();
    await page.waitForTimeout(3200); // a 3 mp-nél gyorsabb beküldést a szerver csendben eldobja (robotszűrés)
    await page.getByRole("button", { name: /Elküld/ }).click();
    await expect(page.getByRole("status")).toBeVisible();
    await expect.poll(async () => (await mails()).some((m) => (m.text ?? m.html ?? "").includes(email)), { timeout: 15_000 }).toBe(true);
  });
});

test.describe("Élő események", () => {
  let eventId = "";

  test.beforeAll(async () => {
    const { data, error } = await db()
      .from("events")
      .insert({
        kind: "nyilt_est",
        title: "E2E Meditációs Est",
        starts_at: new Date(Date.now() + 14 * 86400_000).toISOString(),
        capacity: 15,
        registration_opens_at: new Date(Date.now() - 86400_000).toISOString(),
        price_external_huf: 3470,
        members_only: false,
        is_published: true,
      })
      .select("id")
      .single();
    if (error) throw error;
    eventId = data.id;
  });

  test.afterAll(async () => {
    if (eventId) await db().from("events").delete().eq("id", eventId);
  });

  test("a Meditációs Est oldalán foglalható a hely @telefon", async ({ page }) => {
    const res = await page.goto(`/nyilt-estek/${eventId}`);
    expect(res?.status()).toBe(200);
    await expect(page.getByText("Foglald le a helyed").first()).toBeVisible();
    await expect(page.locator(`input[name="eventId"][value="${eventId}"]`)).toHaveCount(1);
  });

  test("a naptárfájl letölthető", async ({ request }) => {
    const res = await request.get(`/nyilt-estek/${eventId}/naptar.ics`);
    expect(res.status()).toBe(200);
    expect(await res.text()).toContain("BEGIN:VCALENDAR");
  });

  test("ismeretlen esemény: 404", async ({ page }) => {
    const res = await page.goto("/nyilt-estek/00000000-0000-0000-0000-000000000000");
    expect(res?.status()).toBe(404);
  });
});
