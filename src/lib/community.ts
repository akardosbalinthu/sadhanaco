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
 * Belépéskor csak az 1. szakasz nyitott; a 2. és a 3. díj nélkül, a közösségben elért szinttel nyílik meg –
 * egyszeri díjjal csak az fizet, aki nem szeretne addig várni.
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
    access: "Közösségi aktivitással díj nélkül nyílik",
    title: "Tudatosság",
    training: "A reakcióid, a figyelmed, a döntéseid. Hogyan maradsz tiszta fejjel akkor is, amikor nagy a nyomás.",
    integration: "8 hét hosszabb gyakorlással és valódi helyzetekkel, a tárgyalóasztaltól az esti hazaérkezésig.",
  },
  {
    key: "szabadsag",
    n: 3,
    access: "Közösségi aktivitással díj nélkül nyílik",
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

/** Tagsági szintek. Az ár a Skoolon dollárban van (2026. november 29.). */
export const TIERS = [
  {
    key: "tag",
    name: "Társasági tagság",
    priceUsd: 27,
    items: [
      "Az első szakasz azonnal: a Jelenlét tréning és integrációs program",
      "A 2. és a 3. szakasz közösségi aktivitással díj nélkül nyílik meg",
      "A közösség: beszámolók, kérdések, tapasztalatcsere",
      "Heti élő közös gyakorlás online",
      "Átmozgató ászana-gyakorlatok videótára: a reggeli és esti rutinom, valamint 10, 15 és 30 perces gyakorlások",
      "Egészséges recepttár",
      "A havi kérdezz-felelek felvételei",
      "Havi közös túra Magyarországon: az úti célt a közösség választja",
      "Negyedévente tematikus élő rendezvény: Klubest",
    ],
  },
  {
    key: "belso_kor",
    name: "Belső Kör",
    priceUsd: 89,
    items: [
      "Minden, ami a társasági tagságban benne van",
      "Havonta egy konzultációs nap: 55 perces egyéni konzultációra foglalhatsz időpontot",
      "Élő részvétel a havi kérdezz-felelek alkalmon, kérdezési lehetőséggel",
      "Ha nem szeretnél várni, a 2. és a 3. szakaszt egyenként $49-ért azonnal megnyithatod",
    ],
  },
] as const;

/**
 * A 2. és a 3. szakasz feloldása: szakaszonként egyszeri díj (a Belső Kör tagjainak kedvezményes áron),
 * vagy automatikusan a megadott Skool-szint elérésével. Az ár a Skoolon dollárban van; itt tájékoztató forintösszeg.
 */
export const UNLOCK = {
  priceUsd: 99,
  innerCircleUsd: 49,
  /** Javasolt szintküszöbök (a Skool alapbeállítása szerint a 4. szint 65, az 5. szint 155 pontnál van). */
  levels: { tudatossag: 4, szabadsag: 5 },
} as const;

/** Folyamatosan elérhető tartalmak a közösségben (a három szakasz mellett). */
export const LIBRARY = [
  {
    title: "Heti élő közös gyakorlás",
    text: "Hetente egyszer online, közösen gyakorlunk. Ha nem tudsz élőben részt venni, a felvételt később is megnézheted.",
  },
  {
    title: "Átmozgató ászana-gyakorlatok videótára",
    text: "A saját reggeli és esti rutinom, valamint 10, 15 és 30 perces átmozgató gyakorlások. A nyugalomhoz a test is hozzátartozik, ezért az átmozgatás is része a gyakorlásnak.",
  },
  {
    title: "Egészséges recepttár",
    text: "Egyszerű, tápláló ételek a hétköznapokra. A nyugodt idegrendszerhez az is hozzátartozik, mit eszel.",
  },
  {
    title: "Havi kérdezz-felelek",
    text: "Havonta egyszer élőben válaszolok a gyakorlás közben felmerült kérdésekre. A felvételt minden tag megkapja.",
  },
  {
    title: "Havi közös túra",
    text: "Havonta egyszer személyesen is találkozunk egy közös túrán, valahol Magyarországon. Az úti célt a közösség választja ki szavazással.",
  },
  {
    title: "Klubest negyedévente",
    text: "Negyedévente egy tematikus, élő rendezvény, ahol a közösség tagjaival személyesen is találkozunk.",
  },
] as const;

/** A feloldási díj a Belső Kör tagjainak, dollárban. */
export function innerCircleUnlockUsd(): number {
  return UNLOCK.innerCircleUsd;
}

/** Dolláros ár magyar formában: $99, $49,50. */
export function formatUsd(usd: number): string {
  return Number.isInteger(usd) ? `$${usd}` : `$${usd.toFixed(2).replace(".", ",")}`;
}
