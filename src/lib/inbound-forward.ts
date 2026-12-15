import "server-only";
import { Resend } from "resend";
import { SITE } from "@/lib/site";
import { withinLimits } from "@/lib/rate-limit";

/**
 * Beérkező levelek továbbítása (2026. december 15., Bálint kérése: az alap postafiók a Gmail, nem a Zoho).
 * Az akardosbalint.hu MX-rekordja a Resend fogadójára mutat, ezért minden balint@ és info@ címre küldött levél
 * a Resendbe érkezik. A Resend `email.received` webhookja után innen továbbítjuk a levelet a Gmail-címre:
 * - a tárgy az eredeti (így a Gmail-szálak egyben maradnak), a válaszcím az eredeti feladó, így a „Válasz” gomb neki ír;
 * - a levél tetején egy rövid sor mondja, ki írta és melyik címre; alatta az eredeti szöveg;
 * - az eredeti levél (mellékletekkel együtt) .eml fájlként csatolva, a Resend a rövid ideig érvényes linkről tölti le;
 * - idempotenciakulccsal, így a webhook újrapróbálása nem küld kétszer.
 * Minden levél, amelynél a DMARC-ellenőrzés nem kifejezetten sikeres, „[Ellenőrizetlen feladó]” jelölést kap (2026. december 15.).
 */
const FORWARD_TO = process.env.INBOUND_FORWARD_TO || SITE.adminEmail;
const FORWARD_FROM_ADDRESS = "balint@akardosbalint.hu";

const FORWARD_DAILY_LIMIT = 500;

/**
 * A feladó hitelesítése (biztonsági audit M-4, 2026. december 15.): csak a kifejezett `dmarc=pass` számít hitelesnek.
 * A hiányzó, a „none”, a „temperror” és a „fail” eredmény is ellenőrizetlen. Csak a legfelső Authentication-Results
 * fejlécet nézzük: ezt a fogadó szerver (Resend) teszi a levélre; a lejjebb lévőket a feladó is beírhatta.
 */
function dmarcPassed(headers: unknown): boolean {
  if (!headers || typeof headers !== "object") return false;
  const entry = Object.entries(headers as Record<string, unknown>).find(([k]) => k.toLowerCase() === "authentication-results")?.[1];
  const first = Array.isArray(entry) ? entry[0] : entry;
  if (typeof first !== "string") return false;
  return /(^|[\s;])dmarc=pass(\b|$)/i.test(first);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** „Név <cím>” → { name, address }. */
function parseAddress(value: string) {
  const m = value.match(/^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/);
  return m ? { name: m[1].trim(), address: m[2].trim() } : { name: "", address: value.trim() };
}

/** A feladó megjelenített neve a Gmailben: „Erika Trescsik (akardosbalint.hu)”. Csak biztonságos karakterek. */
function displayName(name: string, address: string) {
  const base = (name || address).replace(/["<>\r\n\\]/g, "").slice(0, 60).trim() || "Ismeretlen feladó";
  return `${base} (akardosbalint.hu)`;
}

export async function forwardInboundEmail(emailId: string): Promise<{ ok: true; id?: string } | { ok: false; error: string; retry: boolean }> {
  const key = process.env.RESEND_API_KEY;
  // A kiküldő kulcs csak küldésre jogosult; a beérkező levél olvasásához teljes jogú kulcs kell (külön változóban).
  const readKey = process.env.RESEND_INBOUND_API_KEY;
  if (!key || !readKey) return { ok: false, error: "RESEND_API_KEY vagy RESEND_INBOUND_API_KEY nincs beállítva", retry: true };
  const resend = new Resend(key);

  // Napi felső határ (biztonsági audit M-4, 2026. december 15.): egy levéláradat ne merítse ki a küldési keretet,
  // amelyen a bevezető kurzus és a fizetési visszaigazolások is mennek. A határ fölötti levél a Resendben megmarad.
  const ok = await withinLimits([{ bucket: "bejovo_level:napi", key: "osszes", limit: FORWARD_DAILY_LIMIT, windowSeconds: 86_400 }]);
  if (!ok) return { ok: false, error: "a napi továbbítási keret elfogyott; a levél a Resend felületén olvasható", retry: false };

  const { data: email, error } = await new Resend(readKey).emails.receiving.get(emailId);
  if (error || !email) return { ok: false, error: error?.message ?? "a levél nem található", retry: true };

  const sender = parseAddress(email.from);
  const replyTo = email.reply_to?.length ? email.reply_to : [email.from];
  const unverified = !dmarcPassed(email.headers);
  const subject = `${unverified ? "[Ellenőrizetlen feladó] " : ""}${email.subject || "(nincs tárgy)"}`;
  const recipients = (email.received_for?.length ? email.received_for : email.to).join(", ");

  const note = `Továbbítva a(z) ${recipients} címről. Feladó: ${email.from}${unverified ? ". Figyelem: a feladó hitelesítése nem sikerült, lehet hamisított levél." : ""}`;
  const text = `${note}\n\n${email.text ?? "(A levélnek nincs szöveges változata, lásd a csatolt eredetit.)"}`;
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#555;border-bottom:1px solid #ddd;padding:0 0 8px;margin:0 0 16px">${esc(note)}</div>${
    email.html ?? `<pre style="white-space:pre-wrap;font-family:inherit">${esc(email.text ?? "")}</pre>`
  }`;

  const { data: sent, error: sendError } = await resend.emails.send(
    {
      from: `${displayName(sender.name, sender.address)} <${FORWARD_FROM_ADDRESS}>`,
      to: FORWARD_TO,
      replyTo,
      subject,
      html,
      text,
      ...(email.raw?.download_url
        ? { attachments: [{ filename: "eredeti-level.eml", path: email.raw.download_url, contentType: "message/rfc822" }] }
        : {}),
    },
    { idempotencyKey: `inbound-forward/${emailId}` },
  );
  if (sendError) return { ok: false, error: sendError.message, retry: true };
  return { ok: true, id: sent?.id };
}
