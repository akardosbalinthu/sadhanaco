/**
 * A Stripe webhook-feldolgozó integrációs tesztje a HELYI Supabase ellen, kitalált eseményekkel.
 * Futtatás: npm run test:webhook (előtte: npx supabase start és npx supabase db reset)
 *
 * 2026. december 19. (rendszeraudit): csak a ma árult termékek (Meditációs Est, Tréning), a lejárt fizetés, a
 * visszatérítés, a vitatott terhelés és a nem saját (például a megszűnt Okoskonyha) események kezelése.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import type Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { processStripeEvent, type WebhookDeps } from "@/lib/billing/webhook";

const admin = createAdminClient();
const run = randomUUID().slice(0, 8);

const calls = { finalized: [] as string[], adminMails: [] as string[] };
const piMeta: Record<string, Record<string, string>> = {};
const deps: WebhookDeps = {
  admin,
  finalizeOpenEvening: async (id) => void calls.finalized.push(id),
  paymentIntentMetadata: async (id) => piMeta[id] ?? {},
  notifyAdmin: async (subject) => void calls.adminMails.push(subject),
};

let seq = 0;
const ev = (type: string, object: object) => ({ id: `evt_${run}_${++seq}`, type, data: { object } }) as unknown as Stripe.Event;

async function newEvent(kind: "nyilt_est" | "kepzes", capacity: number) {
  const { data, error } = await admin
    .from("events")
    .insert({
      kind, title: `Teszt ${kind} ${run} ${seq}`, starts_at: new Date(Date.now() + 9 * 86400e3).toISOString(),
      capacity, members_only: false, price_external_huf: kind === "kepzes" ? 21270 : 3470,
      registration_opens_at: new Date(Date.now() - 86400e3).toISOString(), is_published: true,
    })
    .select("id")
    .single();
  assert.equal(error, null);
  return data!.id;
}

async function reserve(eventId: string, email: string) {
  const { data, error } = await admin.rpc("reserve_open_evening", {
    p_event_id: eventId, p_name: "Teszt Vendég", p_email: email, p_seats: 1, p_companion: "", p_phone: "", p_health: "Nincs", p_consent: true,
  });
  assert.equal(error, null);
  return (data as unknown as { id: string }).id;
}

const paid = (kind: string, regId: string, pi: string, amount: number) =>
  ({ id: `cs_${pi}`, payment_status: "paid", amount_total: amount * 100, payment_intent: pi,
     metadata: { kind, registration_id: regId }, customer_details: { address: { country: "AT" } } });

test("Meditációs Est fizetése: a foglalás megerősítve, egy tétel, ismétlésre sincs második, levél egyszer", async () => {
  const eventId = await newEvent("nyilt_est", 10);
  const regId = await reserve(eventId, `vendeg-${run}@example.test`);
  const session = paid("open_evening_guest", regId, `pi_est_${run}`, 3470);
  assert.equal(await processStripeEvent(ev("checkout.session.completed", session), deps), "processed");
  await processStripeEvent(ev("checkout.session.async_payment_succeeded", session), deps);
  const { data: reg } = await admin.from("event_registrations").select("status").eq("id", regId).single();
  assert.equal(reg?.status, "confirmed");
  const { data: invs } = await admin.from("invoices").select("amount_huf, region, product_code").eq("stripe_payment_intent_id", `pi_est_${run}`);
  assert.deepEqual(invs, [{ amount_huf: 3470, region: "EU", product_code: "nyilt_est_kulsos" }]);
  assert.ok(calls.finalized.includes(regId));
});

test("Tréning fizetése: kepzes kódú tétel", async () => {
  const eventId = await newEvent("kepzes", 15);
  const regId = await reserve(eventId, `trening-${run}@example.test`);
  await processStripeEvent(ev("checkout.session.completed", paid("training_guest", regId, `pi_tr_${run}`, 21270)), deps);
  const { data: inv } = await admin.from("invoices").select("product_code").eq("stripe_payment_intent_id", `pi_tr_${run}`).single();
  assert.equal(inv?.product_code, "kepzes");
});

test("lejárt fizetés: a tartott hely felszabadul", async () => {
  const eventId = await newEvent("nyilt_est", 10);
  const regId = await reserve(eventId, `lejart-${run}@example.test`);
  await processStripeEvent(ev("checkout.session.expired", { id: `cs_exp_${run}`, metadata: { kind: "open_evening_guest", registration_id: regId } }), deps);
  const { data: reg } = await admin.from("event_registrations").select("status").eq("id", regId).single();
  assert.equal(reg?.status, "cancelled");
});

test("teljes visszatérítés: a tétel visszatérített összege rögzül, a jelentkezés lemondott, értesítés a napi jelentésbe", async () => {
  const eventId = await newEvent("kepzes", 15);
  const regId = await reserve(eventId, `garancia-${run}@example.test`);
  const pi = `pi_ref_${run}`;
  piMeta[pi] = { kind: "training_guest", registration_id: regId };
  await processStripeEvent(ev("checkout.session.completed", paid("training_guest", regId, pi, 21270)), deps);
  assert.equal(
    await processStripeEvent(ev("charge.refunded", { id: `ch_${run}`, payment_intent: pi, amount_refunded: 2127000, refunded: true }), deps),
    "processed",
  );
  const { data: inv } = await admin.from("invoices").select("refunded_huf").eq("stripe_payment_intent_id", pi).single();
  assert.equal(inv?.refunded_huf, 21270);
  const { data: reg } = await admin.from("event_registrations").select("status").eq("id", regId).single();
  assert.equal(reg?.status, "cancelled");
  const { data: notes } = await admin.from("admin_notifications").select("kind").eq("kind", "refund").eq("payload->>payment_intent", pi);
  assert.equal(notes?.length, 1);
});

test("túlfoglalás: a késve érkezett fizetés után Bálint levelet kap", async () => {
  const eventId = await newEvent("nyilt_est", 2);
  const late = await reserve(eventId, `keso-${run}@example.test`);
  // A tartás lejárt, a helyet közben két másik vendég elfoglalta és kifizette.
  await admin.rpc("release_registration_hold", { p_registration_id: late });
  for (const n of [1, 2]) {
    const r = await reserve(eventId, `masik${n}-${run}@example.test`);
    await processStripeEvent(ev("checkout.session.completed", paid("open_evening_guest", r, `pi_ob${n}_${run}`, 3470)), deps);
  }
  const before = calls.adminMails.length;
  await processStripeEvent(ev("checkout.session.completed", paid("open_evening_guest", late, `pi_late_${run}`, 3470)), deps);
  assert.equal(calls.adminMails.length, before + 1);
  assert.match(calls.adminMails.at(-1)!, /^Túlfoglalás/);
});

test("vitatott terhelés: admin-értesítés és azonnali levél", async () => {
  const id = `dp_${run}`;
  const before = calls.adminMails.length;
  await processStripeEvent(ev("charge.dispute.created", { id, charge: "ch_1", amount: 347000, reason: "fraudulent", evidence_details: { due_by: Math.floor(Date.now() / 1000) + 7 * 86400 } }), deps);
  const { data } = await admin.from("admin_notifications").select("kind, emailed_at").eq("payload->>dispute_id", id);
  assert.equal(data?.[0]?.kind, "chargeback");
  assert.ok(data?.[0]?.emailed_at);
  assert.equal(calls.adminMails.length, before + 1);
});

test("nem saját esemény (más termék előfizetése): figyelmen kívül marad, a tartalma nem őrződik meg", async () => {
  const event = ev("invoice.paid", { id: `in_${run}`, amount_paid: 599000, customer_email: "masik@example.test" });
  assert.equal(await processStripeEvent(event, deps), "ignored");
  const { data } = await admin.from("stripe_events").select("payload, processed_at").eq("id", event.id).single();
  assert.equal(data?.payload, null);
  assert.ok(data?.processed_at);
  const foreignCheckout = ev("checkout.session.completed", { id: `cs_foreign_${run}`, payment_status: "paid", metadata: { source: "paywall" } });
  assert.equal(await processStripeEvent(foreignCheckout, deps), "ignored");
});

test("ugyanaz az esemény kétszer: második alkalommal duplicate", async () => {
  const event = ev("invoice.paid", { id: `in_dup_${run}` });
  await processStripeEvent(event, deps);
  assert.equal(await processStripeEvent(event, deps), "duplicate");
});
