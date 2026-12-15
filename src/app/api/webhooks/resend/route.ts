import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { categoryFromSubject } from "@/lib/email-categories";
import { SITE } from "@/lib/site";
import { forwardInboundEmail } from "@/lib/inbound-forward";

export const dynamic = "force-dynamic";

/**
 * Resend webhook: a levelek kiküldése, kézbesítése, késése, megnyitása, kattintása, visszapattanása, spamjelentése,
 * letiltása és hibája az admin statisztikához. 2026. december 10.: a bevezető levelei (intro_sends);
 * 2026. december 11.: minden levél a közös levélnaplóba (email_log, email_log_events).
 * Aláírás: Svix (svix-id, svix-timestamp, svix-signature), titok: RESEND_WEBHOOK_SECRET (whsec_…).
 * 2026. december 14. (Resend-audit 5.2): spamjelentés, a Resend letiltása (suppressed) és tartós visszapattanás után a
 * bevezető feliratkozója leiratkozottnak számít, így a bevezető és a bevezető utáni levelek is leállnak (p_stop).
 * 2026. december 15.: a beérkező leveleket (`email.received`) továbbítjuk a Gmail-címre (`src/lib/inbound-forward.ts`).
 */
const INTRO_EVENTS = new Set(["email.delivered", "email.opened", "email.clicked", "email.bounced", "email.complained", "email.suppressed"]);

/**
 * Leállítás: spamjelentés és letiltás mindig; visszapattanás csak tartós (Permanent) hibánál, vagy ha a típus nem ismert.
 * Az átmeneti visszapattanás (teli postafiók, átmeneti hiba) nem állítja le a sorozatot.
 */
function stopsSequence(type: string, bounceType?: string) {
  if (type === "email.complained" || type === "email.suppressed") return true;
  if (type === "email.bounced") return !bounceType || bounceType.toLowerCase() === "permanent";
  return false;
}
const EVENTS = new Set([
  ...INTRO_EVENTS,
  "email.sent",
  "email.delivery_delayed",
  "email.failed",
  "email.suppressed",
]);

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

  let event: {
    type?: string;
    created_at?: string;
    data?: { email_id?: string; to?: string[] | string; subject?: string; click?: { link?: string }; bounce?: { type?: string } };
  };
  try {
    event = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const type = event.type ?? "";
  const emailId = event.data?.email_id;
  if (type === "email.received" && emailId) {
    const result = await forwardInboundEmail(emailId);
    if (!result.ok) {
      console.error("Beérkező levél továbbítása sikertelen", emailId, result.error);
      // Hibánál 500: a Resend újrapróbálja; az idempotenciakulcs miatt nem megy ki kétszer.
      return NextResponse.json({ error: "forward_failed" }, { status: result.retry ? 500 : 200 });
    }
    return NextResponse.json({ ok: true, forwarded: result.id ?? null });
  }
  if (!EVENTS.has(type) || !emailId) return NextResponse.json({ ignored: true });

  const db = createAdminClient();
  const at = event.created_at ?? new Date().toISOString();
  const link = event.data?.click?.link ?? "";
  const rawTo = event.data?.to;
  const to = (Array.isArray(rawTo) ? rawTo[0] : rawTo) ?? "";
  const subject = event.data?.subject ?? "";
  const [intro, log] = await Promise.all([
    INTRO_EVENTS.has(type)
      ? db.rpc("record_intro_email_event", {
          p_resend_id: emailId,
          p_type: type,
          p_at: at,
          p_link: link,
          p_stop: stopsSequence(type, event.data?.bounce?.type),
        })
      : Promise.resolve({ error: null }),
    db.rpc("record_email_event", {
      p_resend_id: emailId,
      p_type: type,
      p_at: at,
      p_link: link,
      p_to: to,
      p_subject: subject,
      p_category: categoryFromSubject(subject, to.toLowerCase() === SITE.adminEmail.toLowerCase()),
    }),
  ]);
  if (intro.error || log.error) return NextResponse.json({ error: "record_failed" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
