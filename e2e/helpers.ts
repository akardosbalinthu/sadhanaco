import { createClient } from "@supabase/supabase-js";
import { MOCK_RESEND_PORT, MOCK_STRIPE_PORT, type MockMail, type MockSession } from "./mocks";

/** Szolgáltatói kliens a helyi adatbázishoz (csak tesztben; a kulcs a helyi `supabase status` értéke). */
export function db() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("A böngészős tesztekhez helyi Supabase kell (NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY).");
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function mails(): Promise<MockMail[]> {
  const r = await fetch(`http://127.0.0.1:${MOCK_RESEND_PORT}/__mails`);
  return r.json();
}

/** Megvárja az adott címre érkező, adott tárgyú levelet (a küldés a szerveren aszinkron is lehet). */
export async function waitForMail(to: string, subject: RegExp, timeoutMs = 15_000): Promise<MockMail> {
  const until = Date.now() + timeoutMs;
  while (Date.now() < until) {
    const hit = (await mails()).find((m) => m.to.includes(to) && subject.test(m.subject));
    if (hit) return hit;
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Nem érkezett levél: ${to} / ${subject}`);
}

export function uniqueEmail(tag: string) {
  return `e2e-${tag}-${Date.now()}-${Math.floor(Math.random() * 1e6)}@example.com`;
}

export async function stripeSessions(): Promise<MockSession[]> {
  const r = await fetch(`http://127.0.0.1:${MOCK_STRIPE_PORT}/__sessions`);
  return r.json();
}

/** Webhook-aláírással ellátott Stripe-esemény küldése a weboldalnak (ugyanaz a formátum, mint a valódi Stripe-é). */
export const WEBHOOK_SECRET = "whsec_e2e_csak_teszthez";

export async function sendStripeEvent(baseURL: string, type: string, object: Record<string, unknown>) {
  const { default: Stripe } = await import("stripe");
  const payload = JSON.stringify({
    id: `evt_e2e_${Date.now()}_${Math.floor(Math.random() * 1e6)}`,
    object: "event",
    type,
    api_version: "2026-11-18.endive",
    created: Math.floor(Date.now() / 1000),
    data: { object },
  });
  const header = new Stripe("sk_test_e2e").webhooks.generateTestHeaderString({ payload, secret: WEBHOOK_SECRET });
  return fetch(`${baseURL}/api/webhooks/stripe`, { method: "POST", body: payload, headers: { "stripe-signature": header, "content-type": "application/json" } });
}
