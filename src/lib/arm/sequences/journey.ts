import "server-only";
import { approxHuf, COMMUNITY, MEMBERSHIPS } from "@/lib/community";
import { formatHuf } from "@/lib/site";
import { TRAINING_GUARANTEE } from "@/lib/training-path";
import type { ArmLetter } from "@/lib/arm/render";
import { SKOOL_FROM, TRENING_KEREM } from "@/lib/arm/sequences/sub-sos";

/**
 * A vásárlói út további sorozatai (ARM 3.0, 2026. december 19.):
 *
 * - `profil`: egyszeri érdeklődési kérdés azoknak, akiknek még nincs érdeklődési tagjük (például az 1. változatú,
 *   16 leveles bevezető feliratkozói). Ugyanaz az öt válasz, mint a fő sorozat e01-es kérdésében; a kattintás tagje
 *   után a napi karbantartás a hozzá illő mellékszálat indítja. Az admin indítja (Levelek › Sorozatok).
 * - `utan:<esemény>`: továbblépő levél a Meditációs Est vagy a Tréning után 6 nappal, csak hozzájárulással.
 *   A ház ajánlási sorrendje szerint: Meditációs Est után a Tréning, Tréning után az Upāya Társaság.
 *   A Meditációs Est utáni levél leáll, ha a címzett közben jelentkezett egy következő Tréningre.
 * - `upaya`: háromleveles Upāya-sorozat azoknak, akik az Upāya Társaság linkjére kattintottak (int:upaya):
 *   1. miért könnyebb együtt, 2. mi vár a közösségben, 3. a 7 napos próba és az árak.
 *
 * Az adatok forrása a `src/lib/community.ts` (modulok, tagsági szintek, árak, éves ajándékok), így az árváltozás
 * a levelekben is megjelenik.
 */

const premium = MEMBERSHIPS.find((m) => m.key === "premium")!;
const standard = MEMBERSHIPS.find((m) => m.key === "standard")!;
const price = (m: (typeof MEMBERSHIPS)[number]) =>
  `havi ${m.monthlyUsd} dollár (kb. ${formatHuf(approxHuf(m.monthlyUsd))}), vagy évente ${m.yearlyUsd} dollár`;

export const PROFILE_LETTER: ArmLetter = {
  id: "profil:1",
  subject: "Mi érdekel leginkább?",
  preview: "Egyetlen kattintás, hogy a leveleim jobban illjenek hozzád.",
  blocks: [
    { p: "Kedves {név}!" },
    { p: "Szeretném, hogy a leveleim a lehető legjobban illjenek hozzád. Ehhez most egyetlen kattintást kérek tőled." },
    { p: "Melyik áll a legközelebb hozzád? Kattints arra, ami a leginkább igaz rád:" },
    {
      choice: {
        options: [
          { key: "alvas", label: "Nehezen alszom el, vagy éjjel felébredek" },
          { key: "stressz", label: "Sok a stressz, és nehezen kapcsolok ki" },
          { key: "kezdo", label: "Most kezdem a meditációt, és szilárd alapokat szeretnék építeni" },
          { key: "abbamarad", label: "Belekezdek a gyakorlásba, de mindig abbamarad" },
          { key: "halado", label: "Régóta gyakorlok, és felfrissíteném az alapjaimat" },
        ],
      },
    },
    { p: "A link a témádhoz illő oldalra visz a weboldalamon. A válaszod alapján a következő napokban három rövid levelet küldök, kifejezetten erről a témáról." },
    { p: "Ha egyik sem illik rád, nem kell tenned semmit. Ugyanúgy megkapod a leveleimet, mint eddig." },
    { p: "Bálint" },
    { ui: "Ha a te témád nincs a listán, írd meg válaszlevélben. Minden levelet elolvasok." },
  ],
};

export const AFTER_EVENT: Record<"nyilt_est" | "kepzes", ArmLetter> = {
  nyilt_est: {
    id: "utan-est:1",
    subject: "Ami a Meditációs Est után jöhet",
    preview: "Egy este jó kezdet. Ha tovább vinnéd, ezt ajánlom.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Néhány napja együtt meditáltunk a Meditációs Esten. Remélem, azóta is megvan valami abból a nyugalomból." },
      { p: "Egy este jó kezdet: megmutatja, milyen érzés néhány percre lelassulni.\nA hétköznapokban viszont az segít igazán, ha van egy-két eszközöd, amelyet bármikor magad is elővehetsz." },
      { p: "Erre való a Bevezető Tréning: egy teljes nap Budapesten, kis csoportban.\nMegtanulsz egy kíméletes légzést, amelyet a legtöbb stresszes helyzetben használhatsz, és egy kezdőbarát meditációt reggelre és estére. A napot vezetett mély pihenéssel zárjuk." },
      { p: TRAINING_GUARANTEE },
      TRENING_KEREM,
      { link: { key: "trening", label: "Ha inkább rögtön megnéznéd, itt találod a Tréning időpontjait." } },
      { p: "Ha inkább a Meditációs Esteken maradnál, az is jó út. Bármikor visszatérhetsz: minden hónapban más témával és más meditációval várlak." },
      { link: { key: "est", label: "Megnézem a következő Meditációs Estet" } },
      { p: "Bálint" },
      { ui: "Ha bizonytalan vagy, melyik lépés illik most hozzád, írd meg válaszlevélben, és segítek eldönteni." },
    ],
  },
  kepzes: {
    id: "utan-trening:1",
    subject: "Hogyan tovább a Tréning után?",
    preview: "Az alapok megvannak. Ha szeretnél rájuk építeni, ezt ajánlom.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Néhány napja együtt töltöttük a Tréning napját. Remélem, a légzés és a meditáció azóta is veled van, akár csak néhány percre naponta." },
      { p: "A Tréning az alapokat adta meg. Ha szeretnél ezekre építve, sorrendben haladni tovább, erre való az Upāya Társaság, az online közösségem a Skoolon." },
      { p: `Itt él a fő programom, az ${COMMUNITY.program}: három modul, a Jelenlét, a Tudatosság és a Szabadság.\nMindegyikhez tartozik egy tréning és egy 8+1 hetes integrációs program, hogy amit megértettél, az a mindennapjaidban is működjön.` },
      { p: "Mellette hetente élő közös meditáció, havonta kérdezz-felelek és közös túra, negyedévente személyes találkozó Budapesten." },
      { p: `A tagság 7 napig ingyen kipróbálható. Utána ${SKOOL_FROM}, és bármikor lemondható.` },
      { link: { key: "skool", label: "Kipróbálom az Upāya Társaságot 7 napig ingyen" } },
      { p: "Ha inkább személyesen gyakorolnál tovább, havonta tartok Meditációs Estet Budapesten." },
      { link: { key: "est", label: "Megnézem a következő Meditációs Estet" } },
      { p: "Bálint" },
      { ui: "Ha a Tréning óta felmerült egy kérdésed a gyakorlással kapcsolatban, írd meg válaszlevélben, és válaszolok." },
    ],
  },
};

export const UPAYA_GAP_DAYS = 2;

export const UPAYA: ArmLetter[] = [
  {
    id: "upaya:1",
    subject: "Miért könnyebb együtt gyakorolni?",
    preview: "A tudás ritkán hiányzik. Ami hiányzik, az a keret.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Nemrég rákattintottál az Upāya Társaságra az egyik levelemben. A következő három levélben elmondom, mi ez, kinek szól, és hogyan próbálhatod ki." },
      { p: "Egy kérdéssel kezdem: mi hiányzik ahhoz, hogy a gyakorlás megmaradjon?" },
      { p: "A legtöbben tudják, hogy jót tenne nekik napi néhány perc légzés vagy meditáció. A nehézség ritkán a tudás.\nInkább az, hogy a hétköznapokban mindig van valami sürgősebb." },
      { h: "Három dolog, ami megtart" },
      {
        ol: [
          "Sorrend: tudod, mit gyakorolsz most, és mi jön utána. Nem kell minden nap újra kitalálnod.",
          "Közös időpont: egy megbeszélt alkalmat sokkal nehezebb kihagyni, mint egy magadnak tett ígéretet.",
          "Emberek, akik ugyanabba az irányba haladnak: tőlük azt is hallod, mi segített nekik egy nehezebb héten.",
        ],
      },
      { p: "Az életmódorvoslás a kapcsolatokat a hat pillér egyikeként kezeli. A támogató közösség abban is segít, hogy az egészséges szokások hosszú távon megmaradjanak." },
      { h: "Mai kérdés" },
      { p: "Gondold végig: mi tartott meg eddig egy jó szokásodban? Egy állandó időpont, egy társ, vagy egy cél, amelyet magad elé tűztél?" },
      { p: "Bálint" },
      { ui: "Két nap múlva megírom, mi vár az Upāya Társaságban: a három modul és a közös alkalmak." },
    ],
  },
  {
    id: "upaya:2",
    subject: "Mi vár az Upāya Társaságban?",
    preview: "Három modul sorrendben, és a közös alkalmak.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: `Az Upāya Társaság az online közösségem a Skoolon. Itt él a fő programom, az ${COMMUNITY.program}.` },
      { h: "Három modul, egymásra építve" },
      {
        ul: [
          "Jelenlét: a légzés és a meditáció alapjai, és az, hogyan nyugtathatod meg magad néhány perc alatt, bárhol.",
          "Tudatosság: a reakcióid, a figyelmed és a döntéseid, hogy nagy nyomás alatt is tiszta fejjel maradj.",
          "Szabadság: a figyelem legfinomabb rétegei, hogy a gondolataid és az állapotaid ne sodorjanak el.",
        ],
      },
      { p: "Mindegyik modulhoz egy 8+1 hetes integrációs program tartozik, hogy amit megértettél, az a mindennapjaidban is működjön.\nBelépéskor a Jelenlét modul nyílik meg, a másik kettő a közösségben elért szinttel, díj nélkül." },
      { h: "Ami minden tagnak jár" },
      {
        ul: [
          "Hetente élő közös meditáció, és havonta kérdezz-felelek",
          "Lótuszülés mesterkurzus, a térd és a csípő védelmével",
          "Ászana-videótár: reggeli és esti rutin, 10, 15 és 30 perces átmozgató gyakorlások",
          "Egészséges recepttár",
          "Havonta közös túra Magyarországon, negyedévente személyes találkozó Budapesten",
        ],
      },
      { p: "A Premium tagság mellé havonta egy 25 perces egyéni konzultáció is jár, élőben kérdezhetsz a kérdezz-felelek alkalmon, és részt vehetsz a havi online műhelyfoglalkozáson." },
      { link: { key: "upaya", label: "A program részletes leírása itt olvasható." } },
      { p: "Bálint" },
      { ui: "Az utolsó levélben megírom, hogyan próbálhatod ki 7 napig ingyen, kötelezettség nélkül." },
    ],
  },
  {
    id: "upaya:3",
    subject: "Próbáld ki 7 napig ingyen",
    preview: "Kötelezettség nélkül. Ha nem neked való, lemondod.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Az Upāya Társaság mindkét tagsága 7 napig ingyen kipróbálható. Ennyi idő elég, hogy körülnézz, részt vegyél egy élő közös meditáción, és belekezdj a Jelenlét modulba." },
      {
        ul: [
          `Standard: ${price(standard)}`,
          `Premium: ${price(premium)}`,
        ],
      },
      { p: "Éves előfizetésnél két hónap ingyen jár, és mindkét szinten négy 60 perces egyéni konzultáció velem: az első csatlakozáskor, utána negyedévente. A tagság bármikor lemondható, a díjfizetést a Skool intézi." },
      { link: { key: "skool", label: "Kipróbálom az Upāya Társaságot 7 napig ingyen" } },
      { p: "Ha előbb személyesen ismerkednél, a Bevezető Tréning vagy egy Meditációs Est is jó első lépés." },
      { link: { key: "trening", label: "Megnézem az élő eseményeket" } },
      { p: "Ha most egyik sem időszerű, az is rendben van. Köszönöm, hogy elolvastad." },
      { p: "Bálint" },
      { ui: "Ha kérdésed van a tagsággal kapcsolatban, írd meg válaszlevélben, és személyesen válaszolok." },
    ],
  },
];
