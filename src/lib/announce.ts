import "server-only";
import { after } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { renderEmail, sendBulk, type BulkMessage } from "@/lib/email";
import { resolvedSiteUrl } from "@/lib/site";

/**
 * Új Meditációs Est közzététele → értesítő levél a központi levelezőlistára (ARM 3.0, 2026. december 19.).
 * Eseményenként egyszer (claim_open_evening_waitlist); a háttérben fut, minden levélben leiratkozó linkkel
 * (egy kattintással is, List-Unsubscribe fejléccel).
 */
export function announceOpenEveningToWaitlist(id: string, content: { subject: string; paragraphs: string[] }) {
  after(async () => {
    const admin = createAdminClient();
    const { data: recipients, error } = await admin.rpc("claim_open_evening_waitlist", { p_event: id });
    if (error || !recipients?.length) return;

    const site = resolvedSiteUrl().replace(/\/$/, "");
    const link = { href: `${site}/nyilt-estek/${id}`, label: "Lefoglalom a helyem" };
    const messages: BulkMessage[] = recipients.map((r) => {
      const unsubPage = `${site}/bevezeto/leiratkozas?t=${r.unsubscribe_token}`;
      const { html, text } = renderEmail([`Kedves ${r.first_name}!`, ...content.paragraphs], link, {
        text: "Azért kapod ezt a levelet, mert feliratkoztál a leveleimre.",
        href: unsubPage,
        label: "Leiratkozom a levelekről",
      });
      return {
        to: r.email,
        subject: content.subject,
        html,
        text,
        category: "nyilt_est_ertesito",
        headers: {
          "List-Unsubscribe": `<${site}/api/bevezeto/leiratkozas?t=${r.unsubscribe_token}>`,
          "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        },
      };
    });
    const res = await sendBulk(messages);
    if (res.failed > 0) console.error(`Meditációs Est értesítő (${id}): ${res.failed} levél nem ment ki, ${res.sent} kiment.`);
  });
}
