/**
 * Upāya Társaság – havidíjas Skool-közösség (2026. november 29.; a név 2026. december 1-jétől Upāya Társaság, korábban Sādhana Társaság).
 * A csatlakozás és a fizetés a Skoolon történik (dollárban); a weboldal csak bemutat és odavezet.
 * A Skool-link a NEXT_PUBLIC_SKOOL_URL környezeti változóból jön; amíg nincs beállítva,
 * a gomb helyett értesítéskérés jelenik meg.
 */
import { notifyHref } from "@/lib/cta";

export const COMMUNITY = {
  name: "Upāya Társaság",
  motto: "Jelenlét · Tudatosság · Szabadság",
  // A Skool-közösség címe (2026. december 2.); a NEXT_PUBLIC_SKOOL_URL felülírhatja.
  skoolUrl: process.env.NEXT_PUBLIC_SKOOL_URL?.trim() || "https://www.skool.com/upaya-tarsasag-8097",
} as const;

/** A „Csatlakozom” gomb célja: a Skool-közösség, vagy amíg nincs link, értesítéskérő e-mail. */
export function joinHref(): { href: string; open: boolean } {
  return COMMUNITY.skoolUrl ? { href: COMMUNITY.skoolUrl, open: true } : { href: notifyHref(COMMUNITY.name), open: false };
}

/**
 * A három szakasz (a törzsanyag: docs/tananyag.md): mindegyikhez egy tréning és egy 8+1 hetes integrációs program,
 * ebben a sorrendben: Tréning 1 → IP 1 → Tréning 2 → IP 2 → Tréning 3 → IP 3.
 * Belépéskor csak az 1. szakasz nyitott; a 2. és a 3. kizárólag a közösségben elért szinttel, díj nélkül nyílik meg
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
    access: "Aktivitással nyílik, Premiumban és VIP-ben a saját ritmusodban",
    title: "Tudatosság",
    training: "A reakcióid, a figyelmed, a döntéseid. Hogyan maradsz tiszta fejjel akkor is, amikor nagy a nyomás.",
    integration: "8 hét hosszabb gyakorlással és valódi helyzetekkel, a tárgyalóasztaltól az esti hazaérkezésig.",
  },
  {
    key: "szabadsag",
    n: 3,
    access: "Aktivitással nyílik, Premiumban és VIP-ben a saját ritmusodban",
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

/** Tájékoztató forintösszeg egy dolláros árhoz, százasra kerekítve. */
export function approxHuf(usd: number): number {
  return Math.round((usd * HUF_PER_USD) / 100) * 100;
}

/**
 * Tagsági szintek a Skoolon (2026. december 4.): Standard, Premium, VIP. Dollárban.
 * Az éves díj 10 havi díj (2 hónap ajándék), mindhárom szinten. A 7 napos próbaidő mindhárom szintre érvényes (2026. december 4.).
 */
export const MEMBERSHIPS = [
  {
    key: "standard",
    name: "Standard",
    monthlyUsd: 27,
    yearlyUsd: 270,
    trial: true,
    items: [
      "A Jelenlét modul (1.) azonnal, a további modulok aktivitással nyílnak meg",
      "Biztonságos lótuszülés mesterkurzus",
      "Heti élő közös gyakorlások (jógaóra kedden és csütörtökön, meditáció hetente egyszer), havi kérdezz-felelek",
      "Átmozgató ászana-gyakorlatok videótára: a saját rutinom és 10-30 perces gyakorlások",
      "Egészséges recepttár",
      "Havi közös túra Magyarországon, negyedévente személyes Társasági Találkozó Budapesten",
    ],
  },
  {
    key: "premium",
    name: "Premium",
    monthlyUsd: 67,
    yearlyUsd: 670,
    trial: true,
    items: [
      "Minden, ami a Standard tagságban benne van",
      "Havonta egy konzultációs nap: 25 perces egyéni konzultációra foglalhatsz időpontot",
      "Élő részvétel a havi csoportos kérdezz-felelek alkalmon, kérdezési lehetőséggel",
      "Élő részvétel a havi extra online workshopon",
      "A Tudatosság és a Szabadság aktivitástól függetlenül, a saját ritmusodban nyílik meg",
    ],
  },
  {
    key: "vip",
    name: "VIP",
    monthlyUsd: 297,
    yearlyUsd: 2970,
    trial: true,
    items: [
      "Minden, ami a Premium tagságban benne van",
      "Kéthetente egy 55 perces egyéni online alkalom velem",
      "90 perces első alkalom, ahol közösen kijelöljük a célokat és a gyakorlási tervet",
      "Közvetlen üzenetváltás velem hétköznap, 24 órán belüli válasszal",
      "Negyedévente 90 perces áttekintés: hol tartasz, mi változott, merre tovább",
    ],
  },
] as const;

/**
 * A 2. és a 3. szakasz feloldása Standard tagságban: automatikusan, a megadott Skool-szint elérésével, díj nélkül.
 * Premium és VIP tagságban a szakaszok az aktivitástól függetlenül nyílnak meg. A fizetős gyorsítás 2026. december 4-én megszűnt.
 */
export const UNLOCK = {
  /** Javasolt szintküszöbök (a Skool alapbeállítása szerint a 4. szint 65, az 5. szint 155 pontnál van). */
  levels: { tudatossag: 4, szabadsag: 5 },
} as const;

/** Folyamatosan elérhető tartalmak a közösségben (a három szakasz mellett). */
export const LIBRARY = [
  {
    title: "Jógaóra kedden és csütörtökön",
    text: "Hetente kétszer élő, online ászana-gyakorlás. Ha nem tudsz élőben részt venni, a felvételt később is megnézheted.",
  },
  {
    title: "Biztonságos lótuszülés mesterkurzus",
    text: "Lépésről lépésre, a térd és a csípő védelmével haladunk a lótuszülés felé. Az anyagát a heti két jógaórán adom át, közben pedig rövid írásos bejelentkezésekkel követjük egymás haladását a közösségben.",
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
    title: "Társasági Találkozó negyedévente",
    text: "Negyedévente egy személyes találkozó Budapesten, ahol a közösség tagjaival együtt gyakorlunk és beszélgetünk.",
  },
] as const;

