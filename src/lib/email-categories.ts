/**
 * A kiküldött levelek kategóriái a statisztikához (2026. december 11.). A kiküldő adja meg a kategóriát;
 * ha nem adja meg (vagy a levél csak a Resend webhookjából ismert), a tárgyból következtetünk.
 */
export const EMAIL_CATEGORIES = {
  bevezeto: "A Jelenlét Alapjai (bevezető levelek)",
  bevezeto_megerosites: "Feliratkozás megerősítése és emlékeztetők",
  utanlevel: "Levelek a bevezető után",
  tervezo: "Ászana-gyakorlásterv",
  terkep: "Életmód-térkép",
  nyilt_est: "Meditációs Est és Tréning: visszaigazolás",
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
 * Mérjük-e a levelek megnyitását és a linkekre kattintást (2026. december 14., Resend-audit 4.1): a Resend domainjén a
 * megnyitás- és kattintáskövetés ki van kapcsolva, és az adatkezelési tájékoztató is így írja. Amíg ez `false`, az admin
 * felület a megnyitási és kattintási számok helyett „nincs mérve” feliratot mutat, hogy a 0% ne tűnjön valós eredménynek.
 */
export const EMAIL_ENGAGEMENT_TRACKED = false;
export const NOT_TRACKED = "nincs mérve";
