/**
 * A kiküldött levelek kategóriái a statisztikához (2026. december 11.). A kiküldő adja meg a kategóriát;
 * ha nem adja meg (vagy a levél csak a Resend webhookjából ismert), a tárgyból következtetünk.
 */
export const EMAIL_CATEGORIES = {
  bevezeto: "A Jelenlét Alapjai (bevezető levelek)",
  bevezeto_megerosites: "Feliratkozás megerősítése és emlékeztetők",
  utanlevel: "Levelek a bevezető után",
  mellekszal: "Mellékszálak (érdeklődés szerinti rövid sorozatok)",
  esemenybevezeto: "Eseménybevezető levelek",
  ujraaktivalas: "Újraaktiváló levelek",
  tovabblepes: "Továbblépő levelek (esemény után, Upāya Társaság)",
  profilozas: "Érdeklődési kérdés",
  tervezo: "Ászana-gyakorlásterv",
  terkep: "Életmód-térkép",
  nyilt_est: "Meditációs Est és Tréning: visszaigazolás",
  esemeny_resztvevo: "Meditációs Est és Tréning: emlékeztető és köszönőlevél",
  nyilt_est_ertesito: "Meditációs Est értesítési lista",
  tag_ertesito: "Értesítő a résztvevőknek",
  fizetes: "Fizetés és tagság",
  konzultacio: "Konzultáció",
  belepes: "Admin belépő link",
  admin: "Értesítés nekem (admin)",
  visszajelzes: "Tudástár-visszajelzés",
  kapcsolat: "Kapcsolatfelvétel (üzenet nekem)",
  egyeb: "Egyéb",
} as const;

export type EmailCategory = keyof typeof EMAIL_CATEGORIES;

export const categoryLabel = (c: string) => (EMAIL_CATEGORIES as Record<string, string>)[c] ?? c;

/** Kategória a tárgyból (tartalék, ha a kiküldő nem adta meg). */
export function categoryFromSubject(subject: string, toAdmin = false): EmailCategory {
  const s = subject.toLowerCase();
  if (s.startsWith("gyűjtemény-visszajelzés") || s.startsWith("enciklopédia-visszajelzés")) return "visszajelzes";
  if (s.startsWith("kapcsolatfelvétel")) return "kapcsolat";
  if (toAdmin) return "admin";
  if (s.includes("erősítsd meg") || s.includes("megerősít")) return "bevezeto_megerosites";
  if (s.includes("ászana-gyakorlásterv")) return "tervezo";
  if (s.includes("életmód-térkép") || s.includes("négy hét telt el")) return "terkep";
  if (s.startsWith("visszaigazolás: ismerkedő") || s.includes("konzultáció")) return "konzultacio";
  if (s.startsWith("visszaigazolás")) return "nyilt_est";
  if (s.includes("meditációs est")) return "nyilt_est_ertesito";
  if (s.includes("belépő link")) return "belepes";
  if (s.includes("fizetés") || s.includes("terhelése") || s.includes("társaságban")) return "fizetes";
  return "egyeb";
}

/**
 * Levélkövetés (2026. december 16.): a Resend domainjén be van kapcsolva a megnyitás- és kattintáskövetés. A Resend
 * a kiküldéskor teszi a levélbe a követőképet és írja át a linkeket, ezért csak az ezután kiküldött levelekről érkezhet
 * megnyitás vagy kattintás. A korábbi leveleket kihagyjuk a megnyitási és kattintási arányokból, különben a régi,
 * nem mérhető levelek 0%-a lehúzná az eredményt.
 *
 * A határidő: az első levél, amelyről megnyitás érkezett (2026. december 16., 6:00 budapesti idő szerinti kiküldés).
 * Az előtte kiküldött levelek közül az számít mértnek, amelyről mégis érkezett megnyitás vagy kattintás.
 * (2026. december 14. és 16. között a követés ki volt kapcsolva; korábban sem érkezett megnyitási esemény.)
 */
export const EMAIL_TRACKING_SINCE = "2026-12-16T05:00:00Z";
const TRACKING_SINCE_MS = Date.parse(EMAIL_TRACKING_SINCE);

/** Mérhető-e a levél megnyitása és a kattintás (a kiküldés ideje, illetve a beérkezett esemény alapján). */
export function isEngagementTracked(r: { sent_at: string | null; opened_at?: string | null; clicked_at?: string | null }) {
  if (r.opened_at || r.clicked_at) return true;
  return r.sent_at != null && Date.parse(r.sent_at) >= TRACKING_SINCE_MS;
}

export const NOT_TRACKED = "nincs mérve";
/** A felületen: mióta mérjük a megnyitást és a kattintást. */
export const TRACKING_SINCE_LABEL = "2026. december 16.";
