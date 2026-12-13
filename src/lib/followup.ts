import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { renderEmail, sendBulk, type BulkMessage } from "@/lib/email";
import { resolvedSiteUrl } from "@/lib/site";

/**
 * Levelek a bevezető után (2026. december 12.): az adminban megírt, egyszer kiküldött levelek.
 * Címzett: aki a feliratkozáskor külön hozzájárult (marketing_consent_at), vagy a jelölőnégyzet előtti
 * feliratkozó (legacy_followup_at); a feltétel az adatbázisban van (_followup_eligible).
 * A levél alján a bevezető leiratkozó linkje: aki leiratkozik, semmilyen levelet nem kap többet.
 */

export type FollowupLetter = {
  id: string;
  subject: string;
  body: string;
  button_label: string | null;
  button_href: string | null;
  only_finished: boolean;
};

const site = () => resolvedSiteUrl().replace(/\/$/, "");

/** A szövegből bekezdések (üres sor választja el őket); a {név} helyére a keresztnév kerül. */
export function followupParagraphs(body: string, firstName: string) {
  return body
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\{név\}/g, firstName).trim())
    .filter(Boolean);
}

export function renderFollowup(letter: FollowupLetter, firstName: string, unsubscribeUrl: string) {
  const button = letter.button_label && letter.button_href ? { label: letter.button_label, href: letter.button_href } : undefined;
  return renderEmail(followupParagraphs(letter.body, firstName), button, {
    text: "Ezt a levelet azért kapod, mert feliratkoztál a leveleimre.",
    href: unsubscribeUrl,
    label: "Leiratkozás",
  });
}

/** Próbalevél egy címre (a {név} helyén „Bálint”), a leiratkozó link csak minta. */
export async function sendFollowupTest(letter: FollowupLetter, to: string) {
  const { html, text } = renderFollowup(letter, "Bálint", `${site()}/bevezeto/leiratkozas`);
  const r = await sendBulk([{ to, subject: `[Próba] ${letter.subject}`, html, text, category: "admin" }]);
  return r.sent === 1;
}

/**
 * Kiküldés a még meg nem kapott címzetteknek, 100-as csomagokban. Ha egy csomag nem megy ki, a lefoglalása
 * törlődik, így egy újabb „Kiküldés” azokat is elküldi; aki egyszer megkapta, annak nem megy újra.
 */
export async function sendFollowupLetter(letter: FollowupLetter) {
  const admin = createAdminClient();
  let sent = 0;
  let failed = 0;
  for (let round = 0; round < 50; round++) {
    const { data, error } = await admin.rpc("claim_followup_recipients", { p_letter: letter.id, p_limit: 100 });
    if (error) throw new Error(error.message);
    const chunk = (data ?? []) as { subscriber_id: string; email: string; first_name: string; unsubscribe_token: string }[];
    if (chunk.length === 0) break;
    const messages: BulkMessage[] = chunk.map((r) => {
      const page = `${site()}/bevezeto/leiratkozas?t=${r.unsubscribe_token}`;
      const oneClick = `${site()}/api/bevezeto/leiratkozas?t=${r.unsubscribe_token}`;
      const { html, text } = renderFollowup(letter, r.first_name, page);
      return {
        to: r.email,
        subject: letter.subject,
        html,
        text,
        category: "utanlevel",
        headers: { "List-Unsubscribe": `<${oneClick}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      };
    });
    const res = await sendBulk(messages);
    const ids = chunk.map((r) => r.subscriber_id);
    if (res.failed > 0) {
      failed += chunk.length;
      await admin.from("followup_sends").delete().eq("letter_id", letter.id).in("subscriber_id", ids);
      break;
    }
    sent += chunk.length;
    const now = new Date().toISOString();
    await Promise.all(
      chunk.map((r, n) =>
        admin
          .from("followup_sends")
          .update({ sent_at: now, resend_id: res.ids[n] ?? null })
          .eq("letter_id", letter.id)
          .eq("subscriber_id", r.subscriber_id),
      ),
    );
  }
  return { sent, failed };
}
