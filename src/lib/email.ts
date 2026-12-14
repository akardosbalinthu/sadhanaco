import "server-only";
import { Resend } from "resend";
import { SITE } from "@/lib/site";
import { createAdminClient } from "@/lib/supabase/admin";
import { categoryFromSubject, type EmailCategory } from "@/lib/email-categories";

const FROM = process.env.RESEND_FROM_EMAIL || "Kardos Bálint <balint@akardosbalint.hu>";
/** A válaszok ide érkeznek (a feladó a hitelesített domaines cím marad). */
const REPLY_TO = SITE.email;

type Link = { href: string; label: string };
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** A levél HTML- és szövegváltozata; a lábléc opcionális (pl. leiratkozó link). */
/** Egy vagy több gomb: az első kitöltött (fő teendő), a többi körvonalas. */
export function renderEmail(paragraphs: string[], link?: Link | Link[], footer?: { text: string; href: string; label: string }) {
  const links = link ? (Array.isArray(link) ? link : [link]) : [];
  const html = `<div style="font-family:Georgia,serif;background:#faf9f6;color:#1f2421;padding:32px;line-height:1.6">
${paragraphs.map((p) => `<p style="margin:0 0 16px;white-space:pre-line">${esc(p)}</p>`).join("\n")}
${links
  .map((l, i) =>
    i === 0
      ? `<p style="margin:24px 0"><a href="${esc(l.href)}" style="background:#1c2520;color:#faf9f6;padding:10px 18px;border-radius:6px;text-decoration:none">${esc(l.label)}</a></p>`
      : `<p style="margin:16px 0"><a href="${esc(l.href)}" style="color:#1c2520;padding:9px 17px;border:1px solid #1c2520;border-radius:6px;text-decoration:none">${esc(l.label)}</a></p>`,
  )
  .join("\n")}
<p style="margin:32px 0 0;color:#4d544f;font-size:13px">Kardos Bálint<br>akardosbalint.hu</p>
${footer ? `<p style="margin:16px 0 0;color:#4d544f;font-size:12px">${esc(footer.text)} <a href="${esc(footer.href)}" style="color:#4d544f">${esc(footer.label)}</a></p>` : ""}
</div>`;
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

/** Tömeges küldés 100-as csomagokban (Resend batch). Visszaadja, hány levél ment ki. */
export async function sendBulk(messages: BulkMessage[]) {
  const key = process.env.RESEND_API_KEY;
  if (!key || messages.length === 0) return { sent: 0, failed: messages.length, ids: messages.map(() => null) };
  const resend = new Resend(key);
  let sent = 0;
  let failed = 0;
  /** A Resend levélazonosítói a küldés sorrendjében (null, ha az adott csomag nem ment ki); a statisztikához. */
  const ids: (string | null)[] = [];
  for (let i = 0; i < messages.length; i += 100) {
    const chunk = messages.slice(i, i + 100);
    try {
      const { data, error } = await resend.batch.send(
        // A category csak a naplóhoz kell, a Resendnek nem küldjük el.
        chunk.map((msg) => {
          const m = { ...msg };
          delete m.category;
          return { from: FROM, replyTo: REPLY_TO, ...m };
        }),
      );
      if (error) {
        failed += chunk.length;
        ids.push(...chunk.map(() => null));
        await logEmails(chunk.map((m) => ({ resend_id: null, category: categoryOf(m.to, m.subject, m.category), to: m.to, subject: m.subject, failed: true, error: error.message })));
      } else {
        sent += chunk.length;
        const got = chunk.map((_, n) => data?.data?.[n]?.id ?? null);
        ids.push(...got);
        await logEmails(chunk.map((m, n) => ({ resend_id: got[n], category: categoryOf(m.to, m.subject, m.category), to: m.to, subject: m.subject })));
      }
    } catch (e) {
      failed += chunk.length;
      ids.push(...chunk.map(() => null));
      const msg = e instanceof Error ? e.message : String(e);
      await logEmails(chunk.map((m) => ({ resend_id: null, category: categoryOf(m.to, m.subject, m.category), to: m.to, subject: m.subject, failed: true, error: msg })));
    }
  }
  return { sent, failed, ids };
}

/** Egyszerű, nyugodt hangú tranzakciós levél. Hiba esetén nem dob: a fizetés feldolgozását nem akaszthatja meg. */
export type Attachment = { filename: string; content: string; contentType?: string };

export async function sendEmail(
  to: string,
  subject: string,
  paragraphs: string[],
  link?: Link | Link[],
  attachments?: Attachment[],
  opts?: { replyTo?: string; category?: EmailCategory },
) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false as const, error: "RESEND_API_KEY nincs beállítva" };
  const { html, text } = renderEmail(paragraphs, link);
  try {
    const category = categoryOf(to, subject, opts?.category);
    const { data, error } = await new Resend(key).emails.send({
      from: FROM,
      replyTo: opts?.replyTo ?? REPLY_TO,
      to,
      subject,
      html,
      text,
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
