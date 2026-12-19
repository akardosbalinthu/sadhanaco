import { createClient } from "@supabase/supabase-js";
import { MOCK_RESEND_PORT, type MockMail } from "./mock-resend";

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
