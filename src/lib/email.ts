import "server-only";
import { Resend } from "resend";
import { SITE } from "@/lib/site";
import { createAdminClient } from "@/lib/supabase/admin";
import { categoryFromSubject, type EmailCategory } from "@/lib/email-categories";

const FROM_NAME = "Kardos Bálint";
/** A feladó mindig névvel megy (név nélkül a Gmail csak a cím elejét, „balint”-ot mutatná). */
const FROM = (() => {
  const raw = (process.env.RESEND_FROM_EMAIL || "balint@akardosbalint.hu").trim();
  return raw.includes("<") ? raw : `${FROM_NAME} <${raw}>`;
})();
/** A válaszok ide érkeznek (a feladó a hitelesített domaines cím marad). */
const REPLY_TO = SITE.email;

type Link = { href: string; label: string };
export const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const esc = escapeHtml;

/**
 * Golyóálló gomb (táblázatos, így az Outlook is gombként mutatja: a háttér a cellán, nem a linken).
 * `primary`: kitöltött, sötét; `secondary`: körvonalas.
 */
export function emailButton(href: string, label: string, variant: "primary" | "secondary" = "primary") {
  const cell =
    variant === "primary"
      ? `bgcolor="#1c2520" style="border-radius:6px;background:#1c2520"`
      : `style="border-radius:6px;border:1px solid #1c2520;background:#faf9f6"`;
  const color = variant === "primary" ? "#faf9f6" : "#1c2520";
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:24px 0"><tr><td ${cell}><a href="${esc(href)}" style="display:inline-block;padding:12px 20px;color:${color};text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.3">${esc(label)}</a></td></tr></table>`;
}

/**
 * A levelek közös kerete (2026. december 14., Resend-audit 5.5): teljes HTML-dokumentum magyar nyelvjelöléssel, táblázatos,
 * legfeljebb 600 px széles hasáb (az Outlook a div szélességét nem veszi figyelembe), világos színséma-jelölés (a sötét módú
 * levelezők így nem fordítják át a színeket olvashatatlanra), és rejtett előnézeti szöveg kitöltővel, hogy a levelezőprogram
 * előnézetében ne a levél első sora jelenjen meg utána.
 */
export function emailShell(inner: string, preview?: string) {
  const pre = preview
    ? `<div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all">${esc(preview)}${"&#847;&zwnj;&nbsp;".repeat(60)}</div>`
    : "";
  return `<!doctype html>
<html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"></head>
<body style="margin:0;padding:0;background:#faf9f6">
${pre}<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#faf9f6"><tr><td align="center" style="padding:32px 20px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px"><tr><td style="font-family:Georgia,'Times New Roman',serif;font-size:17px;line-height:1.65;color:#1f2421;text-align:left">
${inner}
</td></tr></table>
</td></tr></table>
</body></html>`;
}

/** A levél HTML- és szövegváltozata; a lábléc opcionális (pl. leiratkozó link). */
/** Egy vagy több gomb: az első kitöltött (fő teendő), a többi körvonalas. */
export function renderEmail(paragraphs: string[], link?: Link | Link[], footer?: { text: string; href: string; label: string }, preview?: string) {
  const links = link ? (Array.isArray(link) ? link : [link]) : [];
  const inner = [
    ...paragraphs.map((p) => `<p style="margin:0 0 16px">${esc(p).replace(/\n/g, "<br>")}</p>`),
    ...links.map((l, i) => emailButton(l.href, l.label, i === 0 ? "primary" : "secondary")),
    `<p style="margin:32px 0 0;color:#4d544f;font-size:13px">Kardos Bálint<br>akardosbalint.hu</p>`,
    footer ? `<p style="margin:16px 0 0;color:#4d544f;font-size:12px">${esc(footer.text)} <a href="${esc(footer.href)}" style="color:#4d544f">${esc(footer.label)}</a></p>` : "",
  ].join("\n");
  const html = emailShell(inner, preview);
  const text = [
    ...paragraphs,
    ...links.map((l) => `${l.label}: ${l.href}`),
    "",
    "Kardos Bálint · akardosbalint.hu",
    footer ? `${footer.text} ${footer.label}: ${footer.href}` : "",
  ].join("\n\n");
  return { html, text };
}

export type BulkMessage = {
  to: string;
  subject: string;
  html: string;
  text: string;
  headers?: Record<string, string>;
  /** A statisztika kategóriája (ha nincs megadva, a tárgyból következtetünk). */
  category?: EmailCategory;
};

type LogRow = { resend_id: string | null; category: string; to: string; subject: string; failed?: boolean; error?: string };

/** Levélnapló a statisztikához (email_log). Soha nem dob: a naplózás nem akaszthatja meg a küldést. */
async function logEmails(rows: LogRow[]) {
  if (!rows.length || !process.env.SUPABASE_SERVICE_ROLE_KEY) return;
  try {
    const { error } = await createAdminClient().rpc("log_emails", { p_rows: rows });
    if (error) console.error("Levélnapló hiba", error.message);
  } catch (e) {
    console.error("Levélnapló hiba", e instanceof Error ? e.message : String(e));
  }
}

const categoryOf = (to: string, subject: string, given?: EmailCategory) =>
  given ?? categoryFromSubject(subject, to.trim().toLowerCase() === SITE.adminEmail.toLowerCase());

/** Átmeneti hiba (hálózat, túlterhelés, a Resend belső hibája): ugyanazzal az idempotenciakulccsal egyszer újrapróbálható. */
const TRANSIENT = new Set(["application_error", "internal_server_error", "rate_limit_exceeded", "concurrent_idempotent_requests"]);
const isTransient = (e: { name?: string; statusCode?: number | null }) =>
  TRANSIENT.has(e.name ?? "") || e.statusCode == null || (e.statusCode ?? 0) >= 500;

export type BulkOptions = {
  /**
   * Csomagonkénti idempotenciakulcs (Resend `Idempotency-Key`, 24 órán át érvényes). Ha megadjuk, egy átmeneti hiba után a
   * csomagot ugyanazzal a kulccsal azonnal egyszer újraküldjük: ha az első kérés valójában célba ért, a Resend nem küldi ki
   * másodszor. Az n-edik 100-as csomag kulcsa: `${idempotencyKey}-${n}`.
   */
  idempotencyKey?: string;
  /**
   * Engedékeny ellenőrzés (`batchValidation: "permissive"`): egy hibás cím nem buktatja el a csomag többi levelét; a
   * hibás levelek indexét a `failedIdx` adja vissza.
   */
  permissive?: boolean;
};

/**
 * Tömeges küldés 100-as csomagokban (Resend batch). Visszaadja, hány levél ment ki, a levélazonosítókat a küldés sorrendjében,
 * és a ki nem ment levelek indexét (`failedIdx`), hogy a hívó csak azokat próbálja újra.
 */
export async function sendBulk(messages: BulkMessage[], opts: BulkOptions = {}) {
  const key = process.env.RESEND_API_KEY;
  if (!key || messages.length === 0) {
    return { sent: 0, failed: messages.length, ids: messages.map(() => null), failedIdx: messages.map((_, i) => i) };
  }
  const resend = new Resend(key);
  let sent = 0;
  let failed = 0;
  /** A Resend levélazonosítói a küldés sorrendjében (null, ha az adott levél nem ment ki); a statisztikához. */
  const ids: (string | null)[] = [];
  const failedIdx: number[] = [];
  for (let i = 0; i < messages.length; i += 100) {
    const chunk = messages.slice(i, i + 100);
    // A category csak a naplóhoz kell, a Resendnek nem küldjük el.
    const payload = chunk.map((msg) => {
      const m = { ...msg };
      delete m.category;
      return { from: FROM, replyTo: REPLY_TO, ...m };
    });
    const requestOptions = {
      ...(opts.idempotencyKey ? { idempotencyKey: `${opts.idempotencyKey}-${i / 100}` } : {}),
      ...(opts.permissive ? { batchValidation: "permissive" as const } : {}),
    };
    const attempt = async () => {
      try {
        const r = await resend.batch.send(payload, requestOptions);
        return { data: r.data, error: r.error };
      } catch (e) {
        return { data: null, error: { name: "application_error", statusCode: null, message: e instanceof Error ? e.message : String(e) } };
      }
    };
    let res = await attempt();
    if (res.error && opts.idempotencyKey && isTransient(res.error)) res = await attempt();

    if (res.error) {
      failed += chunk.length;
      ids.push(...chunk.map(() => null));
      failedIdx.push(...chunk.map((_, n) => i + n));
      const message = res.error.message;
      await logEmails(chunk.map((m) => ({ resend_id: null, category: categoryOf(m.to, m.subject, m.category), to: m.to, subject: m.subject, failed: true, error: message })));
      continue;
    }
    // Engedékeny módban a hibás levelek az `errors` listában vannak; a sikeresek azonosítói sorrendben, kihagyásukkal.
    const data = res.data as { data?: { id: string }[]; errors?: { index: number; message: string }[] } | null;
    const bad = new Map((data?.errors ?? []).map((e) => [e.index, e.message]));
    const okIds = data?.data ?? [];
    let k = 0;
    const got = chunk.map((_, n) => (bad.has(n) ? null : (okIds[k++]?.id ?? null)));
    ids.push(...got);
    chunk.forEach((_, n) => {
      if (bad.has(n)) {
        failed++;
        failedIdx.push(i + n);
      } else sent++;
    });
    await logEmails(
      chunk.map((m, n) =>
        bad.has(n)
          ? { resend_id: null, category: categoryOf(m.to, m.subject, m.category), to: m.to, subject: m.subject, failed: true, error: bad.get(n) }
          : { resend_id: got[n], category: categoryOf(m.to, m.subject, m.category), to: m.to, subject: m.subject },
      ),
    );
  }
  return { sent, failed, ids, failedIdx };
}

/** Egyszerű, nyugodt hangú tranzakciós levél. Hiba esetén nem dob: a fizetés feldolgozását nem akaszthatja meg. */
export type Attachment = { filename: string; content: string; contentType?: string };

export async function sendEmail(
  to: string,
  subject: string,
  paragraphs: string[],
  link?: Link | Link[],
  attachments?: Attachment[],
  opts?: {
    replyTo?: string;
    category?: EmailCategory;
    /** Például `List-Unsubscribe` a meg nem erősített feliratkozóknak küldött emlékeztetőkben. */
    headers?: Record<string, string>;
    /** A levél alján megjelenő kis betűs sor egy linkkel (például leiratkozás). */
    footer?: { text: string; href: string; label: string };
    /** Rejtett előnézeti szöveg a levelezőprogram listájában. */
    preview?: string;
  },
) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false as const, error: "RESEND_API_KEY nincs beállítva" };
  const { html, text } = renderEmail(paragraphs, link, opts?.footer, opts?.preview);
  try {
    const category = categoryOf(to, subject, opts?.category);
    const { data, error } = await new Resend(key).emails.send({
      from: FROM,
      replyTo: opts?.replyTo ?? REPLY_TO,
      to,
      subject,
      html,
      text,
      ...(opts?.headers ? { headers: opts.headers } : {}),
      ...(attachments?.length
        ? { attachments: attachments.map((a) => ({ filename: a.filename, content: Buffer.from(a.content, "utf-8"), contentType: a.contentType })) }
        : {}),
    });
    await logEmails([
      error
        ? { resend_id: null, category, to, subject, failed: true, error: error.message }
        : { resend_id: data?.id ?? null, category, to, subject },
    ]);
    return error ? { ok: false as const, error: error.message } : { ok: true as const };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    await logEmails([{ resend_id: null, category: categoryOf(to, subject, opts?.category), to, subject, failed: true, error: msg }]);
    return { ok: false as const, error: msg };
  }
}
