import "server-only";
import type Stripe from "stripe";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, Json } from "@/lib/supabase/database.types";
import { hufFromStripe } from "./plans";

type Admin = SupabaseClient<Database>;

/**
 * Stripe webhook-feldolgozó (2026. december 19., rendszeraudit A-1, L-2, B-1–B-3).
 *
 * Csak a ma árult termékeket kezeli: Meditációs Est és egynapos Tréning (Checkout, `metadata.kind` =
 * `open_evening_guest` / `training_guest`), a lejárt fizetést, a visszatérítést és a vitatott terhelést. A megszűnt
 * tagság, egyéni program, konzultáció és Kedves Üzenet ágai kikerültek. A Stripe-fiókot korábban más termék (a 2026 decemberében megszűnt
 * Okoskonyha) is használta: minden más eseményt figyelmen kívül hagyunk, és a tartalmát (név, e-mail-cím, cím) nem őrizzük meg.
 */
export interface WebhookDeps {
  admin: Admin;
  /** Meditációs Est és Tréning: a fizetett jelentkezés visszaigazoló levele (egyszer). */
  finalizeOpenEvening: (registrationId: string) => Promise<void>;
  /** A fizetési szándék metaadatai (a visszatérítéshez: melyik jelentkezéshez tartozik). */
  paymentIntentMetadata: (paymentIntentId: string) => Promise<Record<string, string>>;
  /** Azonnali levél Bálintnak (túlfoglalás, vitatott terhelés). */
  notifyAdmin: (subject: string, paragraphs: string[]) => Promise<void>;
}

const OUR_KINDS = new Set(["open_evening_guest", "training_guest"]);
const idOf = (v: string | { id: string } | null | undefined) => (typeof v === "string" ? v : v?.id ?? null);
const huf = (n: number) => `${new Intl.NumberFormat("hu-HU", { useGrouping: "always" }).format(n)} Ft`;

async function rpcOrThrow(p: PromiseLike<{ error: { message: string } | null }>, what: string) {
  const { error } = await p;
  if (error) throw new Error(`${what}: ${error.message}`);
}

/** A számlázandó tétel rögzítése (kézi számlázás; ebből készül a KATA/OSS-összesítő). */
async function recordInvoice(
  admin: Admin,
  row: { code: string; amount: number; country: string | null; paymentIntentId: string | null },
) {
  if (row.amount <= 0) return null;
  const country = (row.country ?? "HU").toUpperCase().slice(0, 2);
  const [{ data: settings }, { data: region }, { data: price }] = await Promise.all([
    admin.from("app_settings").select("billing_entity, invoice_provider").single(),
    admin.rpc("revenue_region_for", { p_country: country }),
    admin.from("price_catalog").select("label").eq("code", row.code).maybeSingle(),
  ]);
  const { data: saved, error } = await admin
    .from("invoices")
    .upsert(
      {
        user_id: null,
        stripe_invoice_id: null,
        stripe_payment_intent_id: row.paymentIntentId,
        product_code: row.code,
        description: price?.label ?? row.code,
        amount_huf: row.amount,
        country,
        region: region ?? "HU",
        invoice_provider: settings?.invoice_provider ?? "manual",
        billing_entity: settings?.billing_entity ?? {},
      },
      // Egy fizetési szándékra csak egy tétel lehet (egyedi megszorítás; biztonsági audit M-2).
      { onConflict: "stripe_payment_intent_id", ignoreDuplicates: true },
    )
    .select("id");
  if (error) throw new Error(`A számlatétel rögzítése nem sikerült: ${error.message}`);
  return saved?.[0]?.id ?? null;
}

/** Lejárt vagy félbehagyott fizetés: a fizetésig tartott hely azonnal felszabadul (biztonsági audit H-1). */
async function onCheckoutExpired(s: Stripe.Checkout.Session, d: WebhookDeps): Promise<boolean> {
  const regId = s.metadata?.registration_id;
  if (!regId || !OUR_KINDS.has(s.metadata?.kind ?? "")) return false;
  await rpcOrThrow(d.admin.rpc("release_registration_hold", { p_registration_id: regId }), "A tartott hely felszabadítása");
  return true;
}

/** Meditációs Est és Tréning: a fizetés után a foglalás végleges, számlatétel, visszaigazoló levél. */
async function onCheckoutCompleted(s: Stripe.Checkout.Session, d: WebhookDeps): Promise<boolean> {
  const kind = s.metadata?.kind ?? "";
  if (!OUR_KINDS.has(kind)) return false;
  const regId = s.metadata?.registration_id;
  if (s.payment_status !== "paid" || !regId) return true;
  await rpcOrThrow(d.admin.rpc("confirm_registration_payment", { p_registration_id: regId }), "Foglalás megerősítése");
  await recordInvoice(d.admin, {
    code: kind === "training_guest" ? "kepzes" : "nyilt_est_kulsos",
    amount: hufFromStripe(s.amount_total ?? 0),
    country: s.customer_details?.address?.country ?? null,
    paymentIntentId: idOf(s.payment_intent),
  });
  await alertOverbooking(regId, d);
  await d.finalizeOpenEvening(regId);
  return true;
}

/**
 * Túlfoglalás (rendszeraudit B-1): ha a hely tartása lejárt, és közben más foglalta el, a fizetés ettől még megerősíti
 * a jelentkezést, és a `confirm_registration_payment` értesítést rögzít. Erről Bálint azonnal levelet kap.
 */
async function alertOverbooking(regId: string, d: WebhookDeps) {
  const { data: notes } = await d.admin
    .from("admin_notifications")
    .select("id, payload")
    .eq("kind", "overbooking")
    .is("emailed_at", null)
    .eq("payload->>registration_id", regId);
  const note = notes?.[0];
  if (!note) return;
  const p = note.payload as { event_id?: string; capacity?: number; taken?: number };
  const { data: ev } = p.event_id
    ? await d.admin.from("events").select("title, starts_at").eq("id", p.event_id).maybeSingle()
    : { data: null };
  const when = ev?.starts_at
    ? new Intl.DateTimeFormat("hu-HU", { timeZone: "Europe/Budapest", dateStyle: "long", timeStyle: "short" }).format(new Date(ev.starts_at))
    : "";
  await d.notifyAdmin(`Túlfoglalás: ${ev?.title ?? "esemény"}`, [
    `Egy fizetés a hely tartásának lejárta után érkezett meg, és közben a helyet más elfoglalta. A jelentkezés ettől még érvényes, ezért az eseményre most ${p.taken ?? "?"} hely foglalt a ${p.capacity ?? "?"} helyből.`,
    `Esemény: ${ev?.title ?? "–"}${when ? `, ${when}` : ""}.`,
    "Teendő: döntsd el, hogy belefér-e a terembe még egy fő, vagy a jelentkezőnek visszatéríted a díjat a Stripe-ban (a visszatérítést a rendszer magától rögzíti, és a helyet felszabadítja).",
  ]);
  await d.admin.rpc("mark_notifications_emailed", { p_ids: [note.id] });
}

/**
 * Visszatérítés (rendszeraudit B-2, BF-1): a számlatétel visszatérített összege frissül, teljes visszatérítésnél a
 * jelentkezés lemondottá válik (a hely felszabadul, résztvevői és továbblépő levél nem megy).
 */
async function onChargeRefunded(charge: Stripe.Charge, d: WebhookDeps): Promise<boolean> {
  const pi = idOf(charge.payment_intent);
  if (!pi) return false;
  const meta = await d.paymentIntentMetadata(pi);
  if (!OUR_KINDS.has(meta.kind ?? "")) return false;
  const refunded = hufFromStripe(charge.amount_refunded ?? 0);
  const { data: inv, error } = await d.admin
    .from("invoices")
    .update({ refunded_huf: refunded, refunded_at: new Date().toISOString() })
    .eq("stripe_payment_intent_id", pi)
    .select("id, amount_huf, provider_invoice_number");
  if (error) throw new Error(`A visszatérítés rögzítése nem sikerült: ${error.message}`);
  const full = charge.refunded === true;
  if (full && meta.registration_id) {
    await rpcOrThrow(d.admin.rpc("registration_refunded", { p_registration_id: meta.registration_id }), "A jelentkezés lemondása");
  }
  // A napi rendszerjelentésben jelenik meg (a visszatérítést Bálint maga indítja, azonnali levél nem kell).
  await d.admin.from("admin_notifications").insert({
    kind: "refund",
    payload: {
      payment_intent: pi,
      registration_id: meta.registration_id ?? null,
      refunded_huf: refunded,
      full,
      invoice_issued: !!inv?.[0]?.provider_invoice_number,
    },
  });
  return true;
}

/** Vitatott terhelés (rendszeraudit B-3): azonnali levél a válaszadási határidővel. */
async function onDispute(dispute: Stripe.Dispute, d: WebhookDeps): Promise<boolean> {
  const due = dispute.evidence_details?.due_by
    ? new Intl.DateTimeFormat("hu-HU", { timeZone: "Europe/Budapest", dateStyle: "long" }).format(new Date(dispute.evidence_details.due_by * 1000))
    : null;
  const { data: note } = await d.admin
    .from("admin_notifications")
    .insert({
      kind: "chargeback",
      payload: { dispute_id: dispute.id, charge: idOf(dispute.charge), amount_huf: hufFromStripe(dispute.amount), reason: dispute.reason, due_by: due },
    })
    .select("id")
    .single();
  await d.notifyAdmin("Vitatott terhelés a Stripe-ban", [
    `Egy vásárló vitatja a terhelést (${huf(hufFromStripe(dispute.amount))}, ok: ${dispute.reason}).`,
    due ? `A válasz (bizonyítékok) határideje: ${due}. Ha addig nem válaszolsz, a Stripe automatikusan a vásárlónak ad igazat.` : "Nézd meg a Stripe-ban a válaszadási határidőt.",
    "Teendő: a Stripe Dashboardon (Payments › Disputes) töltsd fel a jelentkezés visszaigazolását és az ÁSZF elfogadását.",
  ]);
  if (note) await d.admin.rpc("mark_notifications_emailed", { p_ids: [note.id] });
  return true;
}

/**
 * Idempotens feldolgozás: minden esemény egyszer fut le sikeresen (stripe_events).
 * Hiba esetén a hibát rögzítjük és továbbdobjuk – a Stripe később újrapróbálja.
 */
export async function processStripeEvent(event: Stripe.Event, d: WebhookDeps): Promise<"processed" | "duplicate" | "ignored" | "busy"> {
  // Atomi zárolás (biztonsági audit M-2): ugyanazt az eseményt két párhuzamos kézbesítés nem dolgozhatja fel egyszerre.
  const { data: claim, error: claimError } = await d.admin.rpc("claim_stripe_event", {
    p_id: event.id,
    p_type: event.type,
    p_payload: event as unknown as Json,
  });
  if (claimError) throw new Error(`A Stripe-esemény zárolása nem sikerült: ${claimError.message}`);
  if (claim === "duplicate") return "duplicate";
  if (claim === "busy") return "busy";

  try {
    let handled = false;
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded":
        handled = await onCheckoutCompleted(event.data.object, d);
        break;
      case "checkout.session.expired":
        handled = await onCheckoutExpired(event.data.object, d);
        break;
      case "charge.refunded":
        handled = await onChargeRefunded(event.data.object, d);
        break;
      case "charge.dispute.created":
        handled = await onDispute(event.data.object, d);
        break;
    }
    await rpcOrThrow(d.admin.rpc("finish_stripe_event", { p_id: event.id, p_error: null }), "A Stripe-esemény lezárása");
    // A nem saját (például a megszűnt Okoskonyha) és a nem kezelt események tartalmát nem őrizzük meg (rendszeraudit L-2).
    if (!handled) await d.admin.rpc("redact_stripe_event", { p_id: event.id });
    return handled ? "processed" : "ignored";
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    await d.admin.rpc("finish_stripe_event", { p_id: event.id, p_error: message });
    throw e;
  }
}
