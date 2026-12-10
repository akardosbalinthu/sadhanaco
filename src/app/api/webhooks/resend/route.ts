import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

/**
 * Resend webhook (2026. december 10.): a bevezető leveleinek kézbesítése, megnyitása, kattintása,
 * visszapattanása és spamjelentése az admin statisztikához (intro_sends). Más levelek eseményeit figyelmen kívül hagyja.
 * Aláírás: Svix (svix-id, svix-timestamp, svix-signature), titok: RESEND_WEBHOOK_SECRET (whsec_…).
 */
const EVENTS = new Set(["email.delivered", "email.opened", "email.clicked", "email.bounced", "email.complained"]);

function verify(body: string, id: string, ts: string, sigHeader: string, secret: string): boolean {
  const age = Math.abs(Date.now() / 1000 - Number(ts));
  if (!Number.isFinite(age) || age > 300) return false;
  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  const expected = createHmac("sha256", key).update(`${id}.${ts}.${body}`).digest();
  return sigHeader.split(" ").some((part) => {
    const [version, sig] = part.split(",");
    if (version !== "v1" || !sig) return false;
    const given = Buffer.from(sig, "base64");
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}

export async function POST(req: NextRequest) {
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  const body = await req.text();
  const id = req.headers.get("svix-id");
  const ts = req.headers.get("svix-timestamp");
  const sig = req.headers.get("svix-signature");
  if (!id || !ts || !sig || !verify(body, id, ts, sig, secret)) {
    return NextResponse.json({ error: "invalid_signature" }, { status: 401 });
  }

  let event: { type?: string; created_at?: string; data?: { email_id?: string; click?: { link?: string } } };
  try {
    event = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const type = event.type ?? "";
  const emailId = event.data?.email_id;
  if (!EVENTS.has(type) || !emailId) return NextResponse.json({ ignored: true });

  const { error } = await createAdminClient().rpc("record_intro_email_event", {
    p_resend_id: emailId,
    p_type: type,
    p_at: event.created_at ?? new Date().toISOString(),
    p_link: event.data?.click?.link ?? "",
  });
  if (error) return NextResponse.json({ error: "record_failed" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
