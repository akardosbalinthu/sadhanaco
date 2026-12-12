import "server-only";
import { after } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { renderEmail, sendBulk, type BulkMessage } from "@/lib/email";
import { resolvedSiteUrl, resolvedTarsasagUrl } from "@/lib/site";

export type AnnouncementKind = "event" | "post" | "poll";

/**
 * Értesítő levél minden tagnak egy új admin-tevékenységről (CLAUDE.md 7.19).
 * - Tételenként csak egyszer megy ki (claim_announcement).
 * - A küldés a válasz után, a háttérben fut (after), hogy az admin felület ne várjon rá.
 * - Minden levélben ott a leiratkozás (link + egykattintásos List-Unsubscribe fejléc).
 */
export function announceToMembers(
  kind: AnnouncementKind,
  id: string,
  content: { subject: string; paragraphs: string[]; linkPath: string; linkLabel: string },
) {
  after(async () => {
    const admin = createAdminClient();
    const { data: claimed, error } = await admin.rpc("claim_announcement", { p_kind: kind, p_id: id });
    if (error || !claimed) return;
    const { data: recipients } = await admin.rpc("announcement_recipients");
    if (!recipients?.length) return;

    const site = resolvedSiteUrl().replace(/\/$/, "");
    // A linkPath a résztvevői felületen belüli útvonal, vagy teljes cím (például a fő oldal Meditációs Estek oldala).
    const href = /^https?:\/\//.test(content.linkPath) ? content.linkPath : `${resolvedTarsasagUrl().replace(/\/$/, "")}${content.linkPath}`;
    const link = { href, label: content.linkLabel };
    const messages: BulkMessage[] = recipients.map((r) => {
      const unsubPage = `${site}/leiratkozas?t=${r.email_token}`;
      const { html, text } = renderEmail([r.first_name ? `Kedves ${r.first_name}!` : "Kedves Résztvevő!", ...content.paragraphs], link, {
        text: "Az újdonságokról azért kapod ezt a levelet, mert a programom résztvevője vagy.",
        href: unsubPage,
        label: "Leiratkozom ezekről a levelekről",
      });
      return {
        to: r.email,
        subject: content.subject,
        html,
        text,
        category: "tag_ertesito",
        headers: {
          "List-Unsubscribe": `<${site}/api/leiratkozas?t=${r.email_token}>`,
          "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        },
      };
    });
    const res = await sendBulk(messages);
    if (res.failed > 0) console.error(`Értesítő (${kind} ${id}): ${res.failed} levél nem ment ki, ${res.sent} kiment.`);
  });
}

/**
 * Új Meditációs Est közzététele → értesítő levél a Meditációs Est értesítési listára (2026. december 7.).
 * Eseményenként egyszer (claim_open_evening_waitlist); a háttérben fut, minden levélben leiratkozó linkkel.
 */
export function announceOpenEveningToWaitlist(id: string, content: { subject: string; paragraphs: string[] }) {
  after(async () => {
    const admin = createAdminClient();
    const { data: recipients, error } = await admin.rpc("claim_open_evening_waitlist", { p_event: id });
    if (error || !recipients?.length) return;

    const site = resolvedSiteUrl().replace(/\/$/, "");
    const link = { href: `${site}/nyilt-estek/${id}`, label: "Lefoglalom a helyem" };
    const messages: BulkMessage[] = recipients.map((r) => {
      const unsubPage = `${site}/nyilt-estek/leiratkozas?t=${r.unsubscribe_token}`;
      const { html, text } = renderEmail([`Kedves ${r.first_name}!`, ...content.paragraphs], link, {
        text: "Azért kapod ezt a levelet, mert értesítést kértél az új Meditációs Estekről.",
        href: unsubPage,
        label: "Leiratkozom ezekről a levelekről",
      });
      return {
        to: r.email,
        subject: content.subject,
        html,
        text,
        category: "nyilt_est_ertesito",
        headers: { "List-Unsubscribe": `<${unsubPage}>` },
      };
    });
    const res = await sendBulk(messages);
    if (res.failed > 0) console.error(`Meditációs Est értesítő (${id}): ${res.failed} levél nem ment ki, ${res.sent} kiment.`);
  });
}
