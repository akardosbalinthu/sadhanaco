import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email";
import { googleCalendarUrl, openEveningCalendar, trainingCalendar } from "@/lib/calendar";
import { STOP_BREATH } from "@/lib/intro-letters";
import { formatEventDate, formatTime, resolvedSiteUrl } from "@/lib/site";
import { TRAINING_SCHEDULE, trainingPath } from "@/lib/training-path";
import { placeLine, sectionOf } from "@/lib/open-evening-booking";
import { feedbackUrl } from "@/lib/event-feedback";

/**
 * Résztvevői levelek (2026. december 19., ARM 3.0: a vásárló útja a fizetés után is folytatódik). Tranzakciós levelek,
 * minden megerősített (kifizetett) jelentkezőnek, a hozzájárulástól függetlenül, mert a megvett alkalomhoz tartoznak:
 * - emlékeztető 48 órával a kezdés előtt (aki 72 órán belül jelentkezett, annak nem, mert a visszaigazolás még friss);
 * - köszönőlevél legalább 12 órával a befejezés után: egyedi link a visszajelzési űrlapra (src/lib/event-feedback.ts,
 *   /visszajelzes/<token>) és egy otthoni gyakorlat, ajánlat nélkül.
 * A továbblépő levél (6. nap) már sorozatlevél (utan:<esemény>, src/lib/arm/sequences/journey.ts), csak hozzájárulással.
 *
 * Ütemezés: a negyedóránkénti reggeli futás hívja; az adatbázis csak nappal (8 és 20 óra között, budapesti idő szerint)
 * ad ki levelet (claim_event_customer_letters). A lefoglalás egyben a „kiküldve” jel, hiba esetén feloldjuk.
 */

export type CustomerRow = {
  registration_id: string;
  email: string;
  first_name: string;
  guest_name: string | null;
  seats: number;
  event_id: string;
  event_kind: string;
  title: string;
  description: string | null;
  starts_at: string;
  ends_at: string | null;
  location: string | null;
  is_online: boolean;
};

const site = () => resolvedSiteUrl().replace(/\/$/, "");
const hm = (iso: string) => formatTime(iso).replace(/^0/, "");

function eventPage(r: CustomerRow) {
  return `${site()}${r.event_kind === "kepzes" ? trainingPath(r.event_id) : `/nyilt-estek/${r.event_id}`}`;
}

function place(r: CustomerRow) {
  const raw = r.is_online ? "online" : (r.location ?? "");
  return placeLine(raw.replace(/\s*\([^)]*\)\s*$/, "").trim());
}

/** Az emlékeztető tárgya és bekezdései. */
export function reminderLetter(r: CustomerRow) {
  const training = r.event_kind === "kepzes";
  const time = training
    ? `${formatEventDate(r.starts_at)}, ${TRAINING_SCHEDULE}`
    : `${formatEventDate(r.starts_at)}, ${hm(r.starts_at)}${r.ends_at ? ` és ${hm(r.ends_at)} között` : ""}`;
  const bring = sectionOf(r.description, /^mit hozz magaddal\??$/i);
  const two = r.seats === 2;
  return {
    subject: training ? "Hamarosan találkozunk a Tréningen" : "Hamarosan találkozunk a Meditációs Esten",
    preview: training ? "A Tréning tudnivalói egy helyen." : "Az est tudnivalói egy helyen.",
    paragraphs: [
      `Szia ${r.first_name}!`,
      training
        ? "Hamarosan együtt töltjük a Tréning napját. Összeszedtem a tudnivalókat, hogy nyugodtan készülhess."
        : "Hamarosan találkozunk a Meditációs Esten. Összeszedtem a tudnivalókat, hogy nyugodtan készülhess.",
      `${training ? "A Tréning" : "Az est"}: ${r.title}`,
      `Időpont: ${time}`,
      `Helyszín: ${place(r)}`,
      ...(bring ? [`Mit hozz magaddal? ${bring}`] : []),
      bring
        ? "Ha teheted, érkezz 10 perccel korábban, hogy nyugodtan elhelyezkedhess."
        : "Kényelmes ruhában gyere, és ha teheted, érkezz 10 perccel korábban, hogy nyugodtan elhelyezkedhess.",
      `Ha azóta változott az egészségi állapotod, vagy olyasmi érint, amiről a jelentkezéskor nem írtál, kérlek, ${training ? "a Tréning" : "az est"} előtt válaszolj erre a levélre, és átbeszéljük.`,
      two
        ? "Ha valamelyikőtök mégsem tud eljönni, a jegyet átadhatod valaki másnak: elég, ha válaszolsz erre a levélre, és megírod az új résztvevő nevét és e-mail-címét."
        : `Ha mégsem tudsz eljönni, a ${training ? "helyedet" : "jegyedet"} átadhatod valaki másnak: elég, ha válaszolsz erre a levélre, és megírod az új résztvevő nevét és e-mail-címét.`,
      "Szeretettel várlak!",
    ],
  };
}

/** A köszönőlevél tárgya és bekezdései. */
export function thanksLetter(r: CustomerRow) {
  const training = r.event_kind === "kepzes";
  return {
    subject: training ? "Köszönöm, hogy velem töltötted a napot" : "Köszönöm, hogy ott voltál",
    preview: "Egy kérdés és egy rövid gyakorlat a következő napokra.",
    paragraphs: [
      `Szia ${r.first_name}!`,
      training
        ? "Köszönöm, hogy velem töltötted a Tréning napját. Jó volt együtt gyakorolni."
        : "Köszönöm, hogy eljöttél a Meditációs Estre. Jó volt együtt meditálni.",
      `Kíváncsi vagyok, hogyan élted meg. Két percet kérnék tőled: öt rövid kérdés a weboldalamon, a linket a levél végén találod. Minden választ elolvasok, és a visszajelzésekből tanulok, hogy a következő ${training ? "Tréning" : "est"} még jobb legyen.`,
      "A válaszaidat csak akkor idézem, ha az űrlapon külön engedélyt adsz rá. Ha inkább írnál, válaszolj nyugodtan erre a levélre.",
      "Egy gyakorlat a következő napokra:",
      training
        ? "Válassz egy időpontot, reggel ébredés után vagy este lefekvés előtt, és gyakorold minden nap ugyanakkor a Tréningen tanult légzést vagy meditációt. Elég öt perc. Ha egy nap kimarad, nem kell pótolnod, másnap egyszerűen folytasd."
        : "Ülj le reggel vagy este öt percre, és lélegezz úgy, hogy a kilégzésed kicsit hosszabb legyen a belégzésnél: számolj négyig, miközben beszívod a levegőt, és hatig, miközben kifújod. Ha a számolás feszít, rövidíts rajta. Ha egy nap kimarad, nem kell pótolnod.",
      STOP_BREATH,
      "Ha végül nem tudtál eljönni, írd meg nyugodtan, és szólok a következő alkalomról.",
    ],
  };
}

async function send(kind: "reminder" | "thanks", limit: number) {
  const admin = createAdminClient();
  const { data, error } = await admin.rpc("claim_event_customer_letters", { p_kind: kind, p_limit: limit });
  if (error) throw new Error(`claim_event_customer_letters: ${error.message}`);
  let sent = 0;
  let failed = 0;
  for (const r of (data ?? []) as CustomerRow[]) {
    const page = eventPage(r);
    const letter = kind === "reminder" ? reminderLetter(r) : thanksLetter(r);
    const ev = { ...r, id: r.event_id };
    const cal = r.event_kind === "kepzes" ? trainingCalendar(ev, page) : openEveningCalendar(ev, page);
    const links =
      kind === "reminder"
        ? [
            { href: page, label: r.event_kind === "kepzes" ? "A Tréning részletei" : "Az est részletei" },
            { href: googleCalendarUrl(cal), label: "Hozzáadom a Google Naptárhoz" },
          ]
        : [{ href: feedbackUrl(r.registration_id), label: "Kitöltöm a visszajelzést (2 perc)" }];
    const res = await sendEmail(r.email, letter.subject, letter.paragraphs, links, undefined, {
      category: "esemeny_resztvevo",
      preview: letter.preview,
    });
    if (!res.ok) {
      failed++;
      await admin.rpc("release_event_customer_letter", { p_registration: r.registration_id, p_kind: kind });
      console.error("Résztvevői levél", kind, r.registration_id, res.error);
      continue;
    }
    sent++;
    if (kind === "thanks") {
      const kindOf = r.event_kind === "kepzes" ? "kepzes" : "nyilt_est";
      const enr = await admin.rpc("arm_enroll_after_event", { p_email: r.email, p_event: r.event_id, p_kind: kindOf });
      if (enr.error) console.error("Továbblépő levél ütemezése", r.registration_id, enr.error.message);
    }
  }
  return { sent, failed };
}

/** Az esedékes emlékeztetők és köszönőlevelek. A negyedóránkénti reggeli futás hívja. */
export async function runCustomerLetters() {
  const reminders = await send("reminder", 100);
  const thanks = await send("thanks", 100);
  return { remindersSent: reminders.sent, remindersFailed: reminders.failed, thanksSent: thanks.sent, thanksFailed: thanks.failed };
}
