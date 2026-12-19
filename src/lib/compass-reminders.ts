import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email";
import { resolvedSiteUrl, SITE } from "@/lib/site";
import { signCode } from "@/lib/signed-code";

/**
 * Az Életmód-térkép négyhetes emlékeztetője (csak aki külön kérte). A lefoglalás egy lépésben törli a tárolt kódot,
 * így az emlékeztető egyszer megy ki, és utána a válaszokból semmi nem marad meg. Ha egy levél nem megy ki, csak naplózzuk.
 */
export async function sendCompassReminders(limit = 200) {
  const { data, error } = await createAdminClient().rpc("claim_compass_reminders", { p_limit: limit });
  if (error) {
    console.error("claim_compass_reminders", error.message);
    return { reminders: 0, remindersFailed: 0 };
  }
  const site = resolvedSiteUrl().replace(/\/$/, "");
  let sent = 0;
  let failed = 0;
  for (const r of data ?? []) {
    const link = `${site}/eletmod-terkep?elozo=${r.code}&es=${signCode("lifestyle-compass", r.code)}`;
    const res = await sendEmail(
      r.email,
      "Négy hét telt el: hol tartasz most?",
      [
        `Kedves ${r.first_name}!`,
        "Négy hete töltötted ki az Életmód-térképet, és azt kérted, hogy emlékeztesselek. Ennyi idő alatt egy új szokás már kezd a helyére kerülni, ezért most érdemes újra ránézni.",
        "A linken ugyanaz a tizennégy kérdés vár. A végén az új eredményed mellett szaggatott vonallal a négy héttel ezelőtti is látszik, pillérenként a változással.",
        "Ha egy pillérben nem mozdult semmi, az is hasznos tudás: azt mutatja, hol kell egy kisebb, könnyebben tartható lépés.",
        "Ez az egyetlen emlékeztető, több levelet erről nem küldök.",
        "Bálint",
      ],
      { href: link, label: "Kitöltöm újra, és összevetem" },
      undefined,
      // Egyszeri emlékeztető, feliratkozás nélkül: a levelezők leiratkozó gombja e-mailt küld nekem (rendszeraudit E-2).
      { category: "terkep", headers: { "List-Unsubscribe": `<mailto:${SITE.email}?subject=Leiratkozas>` } },
    );
    if (res.ok) sent++;
    else failed++;
  }
  if (failed) console.error(`Térkép-emlékeztető: ${failed} levél nem ment ki`);
  return { reminders: sent, remindersFailed: failed };
}
