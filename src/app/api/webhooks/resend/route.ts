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
 * 2026. december 16. (levélkövetés): egyetlen tranzakció (`record_resend_event`), amely a Resend ismételt kézbesítését
 * a `svix-id` alapján kiszűri, így a megnyitás- és kattintásszám nem duplázódik; visszapattanásnál, hibánál és
 * letiltásnál az okot is rögzítjük. IP-címet és böngészőazonosítót nem tárolunk.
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
    data?: WebhookData & { email_id?: string; to?: string[] | string; subject?: string; from?: string };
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
    // ARM: a válasz a legerősebb aktivitási jel (engaged:reply). Csak a listán már szereplő címnél rögzül valami.
    const fromAddr = /<([^<>\s]+@[^<>\s]+)>/.exec(event.data?.from ?? "")?.[1] ?? (event.data?.from ?? "").trim();
    if (/^[^\s@]+@[^\s@]+$/.test(fromAddr)) {
      const tagged = await createAdminClient().rpc("tag_subscriber_by_email", { p_email: fromAddr.toLowerCase(), p_tag: "engaged:reply", p_via: "valasz" });
      if (tagged.error) console.error("Válasz tagelése", tagged.error.message);
    }
    return NextResponse.json({ ok: true, forwarded: result.id ?? null });
  }
  if (!EVENTS.has(type) || !emailId) return NextResponse.json({ ignored: true });

  const db = createAdminClient();
  const d = event.data;
  // A megnyitás és a kattintás saját időbélyeget is hoz; ez a pontos időpont.
  const at = d?.open?.timestamp ?? d?.click?.timestamp ?? event.created_at ?? new Date().toISOString();
  const rawTo = d?.to;
  const to = (Array.isArray(rawTo) ? rawTo[0] : rawTo) ?? "";
  const subject = d?.subject ?? "";
  const { data: processed, error } = await db.rpc("record_resend_event", {
    p_event_id: id,
    p_resend_id: emailId,
    p_type: type,
    p_at: at,
    p_link: d?.click?.link ?? "",
    p_detail: eventDetail(type, d),
    p_to: to,
    p_subject: subject,
    p_category: categoryFromSubject(subject, to.toLowerCase() === SITE.adminEmail.toLowerCase()),
    p_intro: INTRO_EVENTS.has(type),
    p_stop: stopsSequence(type, d?.bounce?.type),
  });
  if (error) {
    console.error("Resend-esemény rögzítése sikertelen", type, emailId, error.message);
    return NextResponse.json({ error: "record_failed" }, { status: 500 });
  }
  return NextResponse.json({ ok: true, duplicate: processed === false });
}

type WebhookData = {
  click?: { link?: string; timestamp?: string };
  open?: { timestamp?: string };
  bounce?: { type?: string; subType?: string; message?: string };
  failed?: { reason?: string };
  suppressed?: { type?: string; message?: string };
};

/** Az esemény rövid oka a naplóba: visszapattanás, hiba, letiltás (a levelezőszerver üzenetével). */
function eventDetail(type: string, d: WebhookData | undefined): string {
  if (type === "email.bounced" && d?.bounce) {
    const kind = [d.bounce.type, d.bounce.subType].filter(Boolean).join(" / ");
    return [kind, d.bounce.message].filter(Boolean).join(": ");
  }
  if (type === "email.failed") return d?.failed?.reason ?? "";
  if (type === "email.suppressed" && d?.suppressed) return [d.suppressed.type, d.suppressed.message].filter(Boolean).join(": ");
  return "";
}
