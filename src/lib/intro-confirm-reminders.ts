import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email";
import { INTRO } from "@/lib/intro";
import { resolvedSiteUrl } from "@/lib/site";

/**
 * Megerősítési emlékeztetők (2026. december 10.; 2026. december 14., Resend-audit 5.6): aki egy ingyenes programra vagy
 * szolgáltatásra feliratkozott, de a címét nem erősítette meg, a feliratkozás után 24 és 72 órával kap emlékeztetőt. A második
 * után 24 órával a feliratkozás törlődik (purge_unconfirmed_intro, az adatbázisban, óránként). Mivel a címzett még nem
 * erősítette meg a hozzájárulását, minden emlékeztetőben van egykattintásos leiratkozás (List-Unsubscribe) és látható
 * „nem kérem” link. Sikertelen küldésnél a lefoglalást visszaadjuk, így a következő óránkénti futás újrapróbálja.
 */
const LETTERS: Record<1 | 2, { subject: string; preview: string; body: (name: string) => string[]; label: string }> = {
  1: {
    subject: "Még egy kattintás hiányzik",
    preview: "Erősítsd meg a címed, és indul az első levél.",
    label: "Megerősítem a feliratkozást",
    body: (name) => [
      `Kedves ${name}!`,
      `Tegnap feliratkoztál az ingyenes, ${INTRO.days} napos bevezetőre (${INTRO.name}), de az e-mail-címedet még nem erősítetted meg.`,
      `Amíg ez nem történik meg, nem tudom elküldeni az első levelet. A ${INTRO.days} nap alatt naponta egy rövid levelet és egy pár perces feladatot kapsz: mozgás, légzés, meditáció. Előzetes tudás és felszerelés nem kell hozzá.`,
      "Ha nem te iratkoztál fel, nem kell tenned semmit: ha a címet négy napon belül nem erősíted meg, törlöm a listámról.",
      "Bálint",
    ],
  },
  2: {
    subject: "Utolsó emlékeztető: holnap törlöm a feliratkozásod",
    preview: "Ha még szeretnéd a bevezetőt, egy kattintással megerősítheted.",
    label: "Megerősítem, és kérem az első levelet",
    body: (name) => [
      `Kedves ${name}!`,
      `Pár napja feliratkoztál az ingyenes bevezetőre (${INTRO.name}), de a címedet még nem erősítetted meg. Ez az utolsó emlékeztetőm.`,
      "Ha holnap ilyenkorig nem erősíted meg, törlöm a címedet a listámról, és több levelet nem kapsz tőlem. Ha később meggondolod magad, a weboldalamon bármikor újra feliratkozhatsz.",
      "Ha még szeretnéd, az alábbi gombbal megerősítheted.",
      "Bálint",
    ],
  },
};

export async function sendIntroConfirmReminders(limit = 200) {
  const db = createAdminClient();
  const { data, error } = await db.rpc("claim_intro_confirm_reminders", { p_limit: limit });
  if (error) {
    console.error("claim_intro_confirm_reminders", error.message);
    return { confirmReminders: 0, confirmRemindersFailed: 0 };
  }
  const site = resolvedSiteUrl().replace(/\/$/, "");
  let sent = 0;
  let failed = 0;
  for (const r of data ?? []) {
    const n = Math.min(2, Math.max(1, r.reminder)) as 1 | 2;
    const letter = LETTERS[n];
    const oneClick = `${site}/api/bevezeto/leiratkozas?t=${r.unsubscribe_token}`;
    const res = await sendEmail(
      r.email,
      letter.subject,
      letter.body(r.first_name),
      { href: `${site}/bevezeto/megerosites?t=${r.confirm_token}`, label: letter.label },
      undefined,
      {
        category: "bevezeto_megerosites",
        preview: letter.preview,
        headers: { "List-Unsubscribe": `<${oneClick}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
        footer: {
          text: "Ha nem kéred a bevezetőt, és nem szeretnél több emlékeztetőt:",
          href: `${site}/bevezeto/leiratkozas?t=${r.unsubscribe_token}`,
          label: "Nem kérem",
        },
      },
    );
    if (res.ok) {
      sent++;
    } else {
      failed++;
      await db.rpc("unclaim_intro_confirm_reminder", { p_id: r.id, p_reminder: r.reminder });
    }
  }
  if (failed) console.error(`Megerősítési emlékeztető: ${failed} levél nem ment ki`);
  return { confirmReminders: sent, confirmRemindersFailed: failed };
}
