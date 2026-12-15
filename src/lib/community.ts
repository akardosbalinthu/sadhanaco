/**
 * Upāya Társaság – havidíjas Skool-közösség (2026. november 29.; a név 2026. december 1-jétől Upāya Társaság, korábban Sādhana Társaság).
 * A csatlakozás és a fizetés a Skoolon történik (dollárban); a weboldal csak bemutat és odavezet.
 * A Skool-link a NEXT_PUBLIC_SKOOL_URL környezeti változóból jön; amíg nincs beállítva,
 * a gomb helyett értesítéskérés jelenik meg.
 */
import { notifyHref } from "@/lib/cta";

export const COMMUNITY = {
  name: "Upāya Társaság",
  // A fő (flagship) program, amelyet az Upāya Társaságban, a Skoolon tanítok (2026. december 13., Bálint döntése).
  program: "Út a Belső Szabadságig",
  motto: "Jelenlét · Tudatosság · Szabadság",
  // A Skool-közösség címe (2026. december 2.); a NEXT_PUBLIC_SKOOL_URL felülírhatja.
  skoolUrl: process.env.NEXT_PUBLIC_SKOOL_URL?.trim() || "https://www.skool.com/upaya-tarsasag-8097",
} as const;

/** A „Csatlakozom” gomb célja: a Skool-közösség, vagy amíg nincs link, értesítéskérő e-mail. */
export function joinHref(): { href: string; open: boolean } {
  return COMMUNITY.skoolUrl ? { href: COMMUNITY.skoolUrl, open: true } : { href: notifyHref(COMMUNITY.name), open: false };
}

/**
 * A három modul (a törzsanyag: docs/tananyag.md): mindegyikhez egy tréning és egy 8+1 hetes integrációs program,
 * ebben a sorrendben: Tréning 1 → IP 1 → Tréning 2 → IP 2 → Tréning 3 → IP 3.
 * Belépéskor csak az 1. modul nyitott; a 2. és a 3. kizárólag a közösségben elért szinttel, díj nélkül nyílik meg
 * (2026. december 4.: a fizetős gyorsítás megszűnt).
 * A nyilvános szövegben gyakorlatnév nem szerepelhet.
 */
export const STAGES = [
  {
    key: "jelenlet",
    n: 1,
    access: "Belépéskor azonnal elérhető",
    title: "Jelenlét",
    training: "Megtanulod a légzés és a meditáció alapjait, megérted, mi történik a testedben stresszhelyzetben, és azt is, hogyan nyugtathatod meg magad néhány perc alatt. Bárhol, bármikor.",
    integration: "8 hét napi rövid gyakorlással és heti feladattal, hogy amit megértettél, az a mindennapokban is működjön. A 9. hét a lezárás.",
  },
  {
    key: "tudatossag",
    n: 2,
    access: "Közösségi aktivitással nyílik, díj nélkül",
    title: "Tudatosság",
    training: "A reakcióid, a figyelmed, a döntéseid. Hogyan maradsz tiszta fejjel akkor is, amikor nagy a nyomás.",
    integration: "8 hét hosszabb gyakorlással és valódi helyzetekkel, a tárgyalóasztaltól az esti hazaérkezésig.",
  },
  {
    key: "szabadsag",
    n: 3,
    access: "Közösségi aktivitással nyílik, díj nélkül",
    title: "Szabadság",
    training: "A figyelem legfinomabb rétegei. Megtanulod úgy megfigyelni a gondolataidat és az állapotaidat, hogy ne sodorjanak el, és meglátod, mi áll a tiszta jelenlét útjában.",
    integration: "8 hét, amely alatt a tréningen tanultakat gyakorlod, hogy a belső szabadság a hétköznapjaid része legyen.",
  },
] as const;

/**
 * Tájékoztató árfolyam a forintos összegekhez (Ft / USD). Csak megjelenítéshez; a Skool dollárban terhel.
 * A 27 dolláros tagsághoz Bálint kb. 8 960 Ft-ot adott meg, ebből adódik a kb. 332 Ft-os érték.
 */
export const HUF_PER_USD = 332;

/** Dolláros ár a magyar írásmód szerint, ezres tagolással: „27 USD”, „2 970 USD” (audit, 3. kör). */
export function formatUsd(n: number): string {
  return `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")}\u00a0USD`;
}

/** Tájékoztató forintösszeg egy dolláros árhoz, százasra kerekítve. */
export function approxHuf(usd: number): number {
  return Math.round((usd * HUF_PER_USD) / 100) * 100;
}

/**
 * Tagsági szintek a Skoolon: Standard és Premium (a VIP szint 2026. december 10-én megszűnt). Dollárban.
 * Az éves díj 10 havi díj (2 hónap ingyen, ez az ajándéklista első tétele), mindkét szinten. A 7 napos próbaidő mindkét szintre érvényes (2026. december 12-én megszűnt, 2026. december 15-én Bálint közlése szerint visszakapcsolva).
 * A tételek a Skool árazási oldalát követik (2026. december 12., Bálint képernyőképei alapján); az éves fizetéssel
 * járó ajándékokat (`yearlyGifts`) a felület kiemelve mutatja.
 */
const CONSULTATION_GIFT = "4×60 perc egyéni konzultáció (csatlakozáskor, majd negyedévente)";
const MESSAGING_GIFT =
  "Közvetlen üzenetváltás velem (hétköznap 24 órán belüli válasszal, kivéve az előre bejelentett szabadságokat és a munkaszüneti napokat)";

export const MEMBERSHIPS = [
  {
    key: "standard",
    name: "Standard",
    monthlyUsd: 27,
    yearlyUsd: 270,
    items: [
      "A Jelenlét modul (1.) azonnal, a további modulok aktivitással nyílnak meg",
      "Lótuszülés mesterkurzus, a térd és a csípő védelmével",
      "Heti élő közös meditáció, havi kérdezz-felelek, egészséges recepttár",
      "Ászana-videótár: a saját reggeli és esti rutinom, valamint 10, 15 és 30 perces átmozgató gyakorlások",
      "Havi közös túra Magyarországon, negyedévente személyes társasági találkozó",
    ],
    yearlyGifts: ["2 hónap Standard tagság ingyen", CONSULTATION_GIFT],
  },
  {
    key: "premium",
    name: "Premium",
    monthlyUsd: 67,
    yearlyUsd: 670,
    items: [
      "Minden, ami a Standard tagságban benne van",
      "Havonta egy konzultációs nap: 25 perces egyéni konzultációra foglalhatsz időpontot",
      "Élő részvétel a havi csoportos kérdezz-felelek alkalmon, kérdezési lehetőséggel",
      "Élő részvétel a havi online műhelyfoglalkozáson",
    ],
    yearlyGifts: ["2 hónap Premium tagság ingyen", CONSULTATION_GIFT, MESSAGING_GIFT],
  },
] as const;

/**
 * A 2. és a 3. modul feloldása mindkét tagsági szinten: automatikusan, a megadott Skool-szint elérésével, díj nélkül.
 * A Premium saját ritmusú modulnyitása 2026. december 12-én megszűnt (Bálint döntése). A fizetős gyorsítás 2026. december 4-én megszűnt.
 */
export const UNLOCK = {
  /** Javasolt szintküszöbök (a Skool alapbeállítása szerint a 4. szint 65, az 5. szint 155 pontnál van). */
  levels: { tudatossag: 4, szabadsag: 5 },
} as const;

/** Folyamatosan elérhető tartalmak a közösségben (a három modul mellett). */
export const LIBRARY = [
  {
    title: "Lótuszülés mesterkurzus",
    text: "Lépésről lépésre, a térd és a csípő védelmével haladunk a lótuszülés felé. Van, akinek a csípője felépítése nem engedi a teljes lótuszt: neki a fél lótusz vagy a kényelmes ülés a biztonságos végpont, és ez ugyanolyan jó meditációs ülés. Térdfájdalomnál azonnal megállunk. Közben rövid írásos bejelentkezésekkel követjük egymás haladását a közösségben.",
  },
  {
    title: "Heti közös meditáció",
    text: "Hetente egyszer élőben, online közösen meditálunk. Ha nem tudsz élőben ott lenni, a felvételt később is meghallgathatod.",
  },
  {
    title: "Havi kérdezz-felelek",
    text: "Havonta egyszer válaszolok a gyakorlás közben felmerült kérdésekre. Premium tagként élőben is kérdezhetsz.",
  },
  {
    title: "Ászana-videótár",
    text: "A saját reggeli és esti rutinom, valamint 10, 15 és 30 perces átmozgató gyakorlások a hétköznapokra.",
  },
  {
    title: "Egészséges recepttár",
    text: "Egyszerű, tápláló ételek a hétköznapokra. A nyugodt idegrendszerhez az is hozzátartozik, mit eszel.",
  },
  {
    title: "Havi közös túra",
    text: "Havonta egyszer személyesen is találkozunk egy túrán Magyarországon. Az úti célt a közösség választja ki.",
  },
  {
    title: "Társasági találkozó negyedévente",
    text: "Negyedévente egy személyes találkozó Budapesten, ahol a közösség tagjaival együtt gyakorlunk és beszélgetünk.",
  },
] as const;

