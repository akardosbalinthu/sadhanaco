import "server-only";
import { approxHuf, MEMBERSHIPS } from "@/lib/community";
import { formatHuf } from "@/lib/site";
import { STOP_BREATH } from "@/lib/intro-letters";
import type { ArmLetter } from "@/lib/arm/render";

/**
 * Mellékszálak (sub-SOS, ARM 3.0): háromleveles minisorozatok a fő érdeklődési körökre. Kiváltó ok: a feliratkozó
 * az e01 profilozó kérdésénél (vagy később egy levélben) a témára kattintott (int:alvas, int:stressz, int:halado).
 * A fő sorozat után indulnak (arm_enroll_sub_sos), csak hozzájárulással, kétnaponta egy levél; mindenki legfeljebb
 * egy mellékszálat kap (a legelső érdeklődéséhez tartozót).
 *
 * Felépítés (ARM: context + click = intent): 1. a kattintás felidézése és egy mélyebb magyarázat, 2. egy gyakorlati
 * eszköz a hétköznapokra, 3. a természetes következő lépés (a ház ajánlási sorrendjében: Tréning, Meditációs Est,
 * Upāya Társaság), nyomás nélkül.
 */

const SKOOL_FROM_USD = Math.min(...MEMBERSHIPS.map((m) => m.monthlyUsd));
const SKOOL_FROM = `havi ${SKOOL_FROM_USD} dollártól (kb. ${formatHuf(approxHuf(SKOOL_FROM_USD))})`;

export const SUB_SOS: Record<"sub-alvas" | "sub-stressz" | "sub-halado", ArmLetter[]> = {
  "sub-alvas": [
    {
      id: "sub-alvas:1",
      subject: "Amit az alvásról megígértem",
      preview: "Az első levélben az alvásra kattintottál. Ez a levél neked szól.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az első levélben azt jelezted, hogy nehezen alszol el, vagy éjjel felébredsz.\nEzért ez a három levél az alvásról szól." },
        { p: "Tudom, milyen ez belülről. 2021 késő tavaszától közel egy évig krónikus álmatlansággal éltem, és 2022 végén egy időre visszatért." },
        { p: "Ezért írom le az elején, ami a legfontosabb: ha három hónapnál régebben, hetente legalább háromszor nem alszol jól, beszélj róla orvossal.\nAz álmatlanságnak vannak jól kezelhető okai, és hatékony, gyógyszer nélküli kezelése is." },
        { h: "Az alvás két alapszabálya" },
        { p: "Az alvásszakmai társaságok szerint felnőtteknek éjszakánként hét és kilenc óra alvás ajánlott.\nA legtöbbet mégsem az alvás hossza segít, hanem az, hogy a tested tudja, mire számíthat." },
        {
          ul: [
            "Minden nap ugyanakkor kelj, hétvégén is. A belső órádat leginkább a reggeli ébredés és a reggeli fény állítja.",
            "Az utolsó koffeines ital legalább hat órával lefekvés előtt legyen.",
          ],
        },
        { p: "Ma esténként csak figyeld meg: mikor kezdesz el lelassulni, és mi az utolsó dolog, amit lefekvés előtt csinálsz." },
        { link: { key: "alvas", label: "Az elalvásról részletesebben ebben a cikkemben írtam.", before: "" } },
        { p: "Bálint" },
        { ui: "Két nap múlva arról írok, mit csinálj, ha éjjel felébredsz, és nem jön vissza az álom. Ez az a pont, ahol a legtöbben ösztönösen rosszul döntünk." },
      ],
    },
    {
      id: "sub-alvas:2",
      subject: "Ha éjjel felébredsz",
      preview: "A legtöbben ilyenkor maradunk az ágyban. Pedig.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Ha éjjel felébredsz, és nem jön vissza az álom, a legtöbben az ágyban maradunk, és próbálunk elaludni.\nMinél jobban próbáljuk, annál éberebbek leszünk." },
        { p: "Az álmatlanság gyógyszer nélküli kezelésének egyik eleme épp ezt a kört bontja meg:\nha nagyjából húsz perc után sem alszol el, kelj fel, menj át egy másik, félhomályos helyre, és csinálj valami nyugodt, unalmas dolgot. Akkor feküdj vissza, ha álmos vagy." },
        { p: "Így az ágy újra az alvással kapcsolódik össze, nem a forgolódással." },
        { h: "Egy eszköz az éjszakához" },
        { p: "A két hét alatt tanult hosszabb kilégzés itt is használható, fekve:" },
        {
          ol: [
            "Feküdj kényelmesen, a kezed a hasadon.",
            "Belégzés négy számolásig, kilégzés hat számolásig, orron át, puhán.",
            "Ha elveszíted a számolást, nem baj. Kezdd újra egytől.",
          ],
        },
        { p: STOP_BREATH },
        { p: "Az óra nézegetését hagyd ki. A „már csak négy órám van” gondolat önmagában is ébren tart." },
        { p: "Bálint" },
        { ui: "Az utolsó levélben megírom, mi az a két dolog, amit egyedül a legnehezebb észrevenni, ha a légzésed este nem akar lelassulni." },
      ],
    },
    {
      id: "sub-alvas:3",
      subject: "Amit egyedül nehéz észrevenni",
      preview: "Az esti lelassulás tanulható. Személyesen gyorsabban megy.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Amit egyedül a legnehezebb észrevenni: ha a légzésed a lassítás közben megfeszül, és ha az ülésed vagy a fekvésed közben valahol tartod magad." },
        { p: "Mindkettő apróság. Mégis ezen múlik, hogy a gyakorlás este megnyugtat, vagy csak még egy feladat lesz." },
        { p: "Ezeket a legkönnyebb személyesen rendbe tenni.\nA Bevezetés a Jelenlétbe egynapos Tréningen megtanulunk egy kezdőbarát meditációt, amelyet lefekvés előtt is használhatsz, és a napot egy vezetett mély pihenéssel zárjuk." },
        { link: { key: "trening", label: "Megnézem a Bevezető Tréning következő időpontját" } },
        { p: "Ha előbb egy esti alkalommal ismerkednél, havonta van Meditációs Est Budapesten, kis csoportban." },
        { link: { key: "est", label: "Megnézem a Meditációs Esteket" } },
        { p: "Ha most egyiket sem érzed időszerűnek, az is rendben van. A két hét gyakorlása és ez a három levél így is veled marad." },
        { p: "Jó éjszakákat kívánok.\nBálint" },
        { ui: "Ha leírod válaszlevélben, mi a legnehezebb neked este, személyesen válaszolok rá." },
      ],
    },
  ],
  "sub-stressz": [
    {
      id: "sub-stressz:1",
      subject: "Amikor a stressz nem kapcsol ki",
      preview: "Az első levélben a stresszre kattintottál. Erről szól ez a három levél.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az első levélben azt jelezted, hogy sok a stressz és a feszültség a napjaidban.\nEz a három levél erről szól." },
        { p: "A stressz-válasz önmagában nem hiba. Rövid távon élesít, felpörget, segít helytállni." },
        { p: "A gond akkor kezdődik, amikor nem kapcsol ki.\nHa a tested hetekig, hónapokig készenlétben marad, az alvás, az emésztés, a hangulat és a figyelem is megsínyli." },
        { p: "A krónikus stressz ezért ritkán egyetlen nagy tünettel jelez.\nInkább sok apró jellel: feszes váll, felületes légzés, rövidebb türelem, nehezebb elalvás." },
        { link: { key: "kronikus-stressz", label: "A krónikus stressz jeleiről részletesen ebben a cikkemben írtam." } },
        { h: "Mai feladat" },
        { p: "Írj össze három helyzetet, amikor a héten a legjobban felhúztad magad. Mi történt a testedben előtte? Váll, állkapocs, légzés." },
        { p: "Bálint" },
        { ui: "Két nap múlva egy eszközt kapsz, amelyet ezekben a helyzetekben, akár munka közben, észrevétlenül is használhatsz." },
      ],
    },
    {
      id: "sub-stressz:2",
      subject: "Egy fék, amely mindig nálad van",
      preview: "Három helyzet, egy eszköz, senki nem veszi észre.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Emlékszel a hosszabb kilégzésre a két hétből? Most kivisszük a hétköznapokba." },
        { p: "A kilégzés a tested saját fékje. Ha a kilégzésed kicsit hosszabb, mint a belégzésed, a tested könnyebben vált nyugalmi működésbe." },
        { h: "Három helyzet, ahol kipróbálhatod" },
        {
          ul: [
            "Egy nehéz beszélgetés előtt: három nyugodt légzés, négy számolásig be, hatig ki.",
            "Egy e-mail elküldése előtt, ha felhúzott: ugyanez, mielőtt megnyomod a gombot.",
            "Dugóban vagy sorban állva: amíg vársz, egy percig.",
          ],
        },
        { p: "Senki nem veszi észre, és nem kell hozzá csend." },
        { p: STOP_BREATH },
        { link: { key: "stressz", label: "Több, stresszhelyzetben is használható légzésről itt írtam, kockázatokkal együtt." } },
        { p: "Bálint" },
        { ui: "Az utolsó levélben arról írok, miért megy ez egyedül lassabban, és mit lehet tenni, hogy gyorsabban a tiéd legyen." },
      ],
    },
    {
      id: "sub-stressz:3",
      subject: "Hogy stresszben is kéznél legyen",
      preview: "Egy légzés akkor segít, ha a nehéz pillanatban eszedbe jut.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Egy légzéstechnika akkor segít igazán, ha a nehéz pillanatban eszedbe jut, és a tested már ismeri.\nEhhez ismétlés kell, és jó, ha valaki egyszer ránéz, hogyan csinálod." },
        { p: "A Bevezetés a Jelenlétbe egynapos Tréningen egy kíméletes légzést tanulunk, amelyet a legtöbb stresszes helyzetben használhatsz.\nKis csoportban, Budapesten. Látom, hogyan lélegzel, és ott helyben segítek." },
        { link: { key: "trening", label: "Megnézem a Bevezető Tréning következő időpontját" } },
        { p: "Ha előbb egy esti alkalommal ismerkednél, havonta van Meditációs Est." },
        { link: { key: "est", label: "Megnézem a Meditációs Esteket" } },
        { p: "Ha most egyiket sem érzed időszerűnek, az is rendben van." },
        { p: "Bálint" },
        { ui: "Ha leírod válaszlevélben, melyik helyzet a legnehezebb neked, személyesen válaszolok." },
      ],
    },
  ],
  "sub-halado": [
    {
      id: "sub-halado:1",
      subject: "Amikor a gyakorlás megakad",
      preview: "Az első levélben azt írtad, régóta gyakorolsz.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az első levélben azt jelezted, hogy régóta gyakorolsz, és az alapokat frissítenéd fel.\nEz a három levél neked szól." },
        { p: "Én 2009 óta meditálok. A hosszú gyakorlásnak is megvannak a maga jellegzetes elakadásai." },
        { p: "A leggyakoribb, amikor a gyakorlás rutinná válik.\nLeülsz, letelik az idő, felállsz, és közben nem történik semmi új." },
        { p: "A másik, amikor a gyakorlás és a hétköznap két külön világ marad.\nA párnán nyugodt vagy, a munkában és a kapcsolataidban ugyanúgy sodor a stressz." },
        { p: "Mindkettőre ugyanaz a válasz: irány és sorrend. Tudni, mit gyakorolsz, miért, és mi jön utána." },
        { link: { key: "meditaciok", label: "Ha addig böngésznél, a Meditációk Gyűjteményében a világ meditációs hagyományait gyűjtöttem össze." } },
        { p: "Bálint" },
        { ui: "Két nap múlva megírom, milyen sorrendet követek én: három lépést, amely a jelenléttől a szabadságig vezet." },
      ],
    },
    {
      id: "sub-halado:2",
      subject: "Jelenlét, tudatosság, szabadság",
      preview: "Három lépés, amelyek egymásra épülnek.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "A saját programom neve Út a Belső Szabadságig. Három modulból áll, amelyek egymásra épülnek." },
        {
          ul: [
            "Jelenlét: a figyelem és a test stabil alapja. Ennek egy részét a két hétben már megkóstoltad.",
            "Tudatosság: a gondolatok, érzelmek és megszokott reakciók tisztább látása.",
            "Szabadság: amikor a gyakorlás már a hétköznapjaidban él, és nem csak a párnán.",
          ],
        },
        { p: "Mindegyik modulban egy tréning és egy 8+1 hetes integrációs program van.\nAz integráció a lényeg: hogy amit megértettél, a hétköznapjaidban is működjön." },
        { p: "Ezt a jóga gyakorlataiból és az életmódorvoslás szemléletéből raktam össze. Két irányból nézem ugyanazt: mi a gyakorlat, és mi történik közben a testben." },
        { link: { key: "upaya", label: "A program részletes leírása itt olvasható." } },
        { p: "Bálint" },
        { ui: "Az utolsó levélben megírom, hol és hogyan járhatod végig, és hogyan próbálhatod ki kötelezettség nélkül." },
      ],
    },
    {
      id: "sub-halado:3",
      subject: "Ahol a program él",
      preview: "Egy online közösség, ahol együtt haladunk.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az Út a Belső Szabadságig az Upāya Társaságban él, az online közösségemben a Skoolon." },
        { p: "Itt végigjárhatod a három modult a saját tempódban.\nMellette hetente élő közös meditáció, havonta kérdezz-felelek, ászana-videótár és egészséges recepttár vár, valamint havi közös túra és negyedévente személyes találkozó Budapesten." },
        { p: `A tagság 7 napig ingyen kipróbálható. Utána ${SKOOL_FROM}, és bármikor lemondható.` },
        { link: { key: "skool", label: "Kipróbálom az Upāya Társaságot 7 napig ingyen" } },
        { p: "Ha előbb személyesen találkoznál, havonta van Meditációs Est Budapesten." },
        { link: { key: "est", label: "Megnézem a Meditációs Esteket" } },
        { p: "Ha most egyik sem időszerű, az is rendben van. Köszönöm, hogy velem tartottál ebben a két hétben." },
        { p: "Bálint" },
        { ui: "Ha leírod válaszlevélben, mióta és hogyan gyakorolsz, szívesen segítek eldönteni, melyik út illik hozzád." },
      ],
    },
  ],
};

export type SubSosKey = keyof typeof SUB_SOS;
export const isSubSos = (k: string): k is SubSosKey => k in SUB_SOS;
