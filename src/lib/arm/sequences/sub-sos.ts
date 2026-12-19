import "server-only";
import { approxHuf, MEMBERSHIPS } from "@/lib/community";
import { formatHuf } from "@/lib/site";
import { STOP_BREATH } from "@/lib/intro-letters";
import type { ArmLetter } from "@/lib/arm/render";

/**
 * Mellékszálak (sub-SOS, ARM 3.0): háromleveles minisorozatok a fő érdeklődési körökre. Kiváltó ok: a feliratkozó
 * az e01 profilozó kérdésénél a témára kattintott (int:alvas, int:stressz, int:kezdo, int:abbamarad, int:halado).
 * A fő sorozat után indulnak (arm_enroll_sub_sos), csak hozzájárulással, kétnaponta egy levél; mindenki legfeljebb
 * egy mellékszálat kap (a legelső érdeklődéséhez tartozót).
 *
 * Felépítés (ARM: context + click = intent), minden szálban ugyanaz:
 * 1. Kapcsolat: a kattintás felidézése, egy rövid saját történet (kizárólag a CLAUDE.md-ben rögzített tényekből),
 *    egy átkeretező felismerés, egy apró feladat és egy mélyítő cikk. Nyitott hurok a 2. levélre.
 * 2. Eszköz: egy azonnal használható gyakorlat a hétköznapokra, a megállási szabállyal, és annak megnevezése, amit
 *    levélből nehéz megtanulni (ez készíti elő a 3. levelet, eladás nélkül).
 * 3. Híd: a természetes következő lépés gombos jelentkezéssel (/kerem: hand-raise, utána az eseménytriád jön), mellette
 *    közvetlen link, és egy őszinte „ha most nem, az is rendben van”. A válaszlevél kérése az utóiratban.
 *
 * Fő ajánlat szálanként (a ház ajánlási sorrendjében): alvás, stressz, kezdő: Tréning, utána Meditációs Est;
 * abbamarad: Meditációs Est, utána Upāya Társaság (a rendszeresség keretét a közösség adja); régóta gyakorló: Upāya
 * Társaság, utána Meditációs Est.
 */

const SKOOL_FROM_USD = Math.min(...MEMBERSHIPS.map((m) => m.monthlyUsd));
const SKOOL_FROM = `havi ${SKOOL_FROM_USD} dollártól (kb. ${formatHuf(approxHuf(SKOOL_FROM_USD))})`;

const TRENING_KEREM = {
  kerem: {
    key: "trening",
    label: "Igen, küldd el a Tréning részleteit",
    before: "Ha szeretnéd, a következő időpont részleteit néhány rövid levélben elküldöm. Ehhez elég egy gombnyomás: ",
  },
} as const;

const EST_KEREM = {
  kerem: {
    key: "est",
    label: "Igen, szólj a következő Meditációs Estről",
    before: "Ha szeretnéd, szólok, amikor meghirdetem a következőt. Ehhez elég egy gombnyomás: ",
  },
} as const;

export const SUB_SOS: Record<"sub-alvas" | "sub-stressz" | "sub-kezdo" | "sub-abbamarad" | "sub-halado", ArmLetter[]> = {
  "sub-alvas": [
    {
      id: "sub-alvas:1",
      subject: "Amikor a test fáradt, a fej mégis ébren van",
      preview: "Tudom, milyen ez belülről. Erről szól a következő három levél.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az első levélben azt jelezted, hogy nehezen alszol el, vagy éjjel felébredsz.\nA következő három levél erről szól." },
        { p: "Tudom, milyen ez belülről. 2021 késő tavaszától közel egy évig krónikus álmatlansággal éltem, és 2022 végén egy időre vissza is tért.\nIsmerem azt az éjszakát, amikor a test fáradt, a fej mégis ébren van." },
        { p: "Ezért a legfontosabbal kezdem: ha már több mint három hónapja, hetente legalább háromszor rosszul alszol, beszélj róla orvossal.\nAz álmatlanságnak gyakran jól kezelhető okai vannak, és létezik hatékony, gyógyszer nélküli kezelése is." },
        { h: "Amit érdemes tudni" },
        { p: "Az alvást nem lehet kikényszeríteni. Minél jobban akarjuk, annál éberebbek leszünk.\nAmit tehetünk: megteremtjük a feltételeit, és hagyjuk, hogy magától jöjjön." },
        { p: "A két legerősebb feltétel meglepően egyszerű:" },
        {
          ul: [
            "Minden nap ugyanakkor kelj, hétvégén is. A belső órádat leginkább a reggeli ébredés és a reggeli fény állítja be.",
            "Az utolsó koffeines italt legalább hat órával lefekvés előtt idd meg.",
          ],
        },
        { h: "Mai feladat" },
        { p: "Ma este figyeld meg, mi az utolsó három dolog, amit lefekvés előtt csinálsz. Holnap reggel pedig kelj a szokott időben, akármilyen volt az éjszaka." },
        { link: { key: "alvas", label: "Az elalvásról részletesebben ebben a cikkemben írtam." } },
        { p: "Bálint" },
        { ui: "Két nap múlva arról írok, mit tegyél, ha éjjel felébredsz, és nem jön vissza az álom. Ilyenkor a legtöbben ösztönösen éppen azt tesszük, ami nem segít." },
      ],
    },
    {
      id: "sub-alvas:2",
      subject: "Ha hajnali háromkor felébredsz",
      preview: "Amit ilyenkor ösztönösen teszünk, ritkán segít.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Hajnali három, a szoba sötét, és az álom nem jön vissza.\nA legtöbben ilyenkor az ágyban maradunk, és erőnek erejével próbálunk elaludni." },
        { p: "Az álmatlanság gyógyszer nélküli kezelésének egyik eleme éppen ezt a kört szakítja meg.\nHa nagyjából húsz perc után sem alszol el, kelj fel, menj át egy másik, félhomályos helyre, és csinálj valami nyugodt, unalmas dolgot. Csak akkor feküdj vissza, amikor álmos vagy." },
        { p: "Így az ágy újra az alvással kapcsolódik össze, nem a forgolódással." },
        { h: "Egy eszköz az éjszakához" },
        { p: "A két hét alatt tanult hosszabb kilégzést fekve is használhatod:" },
        {
          ol: [
            "Feküdj kényelmesen, a kezed pihenjen a hasadon.",
            "Orron át, puhán lélegezz be négy számolásig, és ki hat számolásig.",
            "Ha elveszíted a fonalat, nem baj, kezdd újra egytől.",
          ],
        },
        { p: STOP_BREATH },
        { p: "És ne nézd az órát. A „már csak négy órám van” gondolat önmagában is ébren tart." },
        { p: "Egy dolgot viszont levélből nehéz megtanulni: hogy a légzésed lassítás közben ne feszüljön meg. Sokan észre sem veszik, hogy a nyugodt légzés helyett erőlködnek." },
        { p: "Bálint" },
        { ui: "Az utolsó levélben megírom, mi segít ebben a legtöbbet, és miért könnyebb ezt személyesen elsajátítani." },
      ],
    },
    {
      id: "sub-alvas:3",
      subject: "Ami levélből nem tanulható meg",
      preview: "Egy nap, amely az estéidre is hat.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Két dolgot a legnehezebb egyedül észrevenni: ha a légzésed lassítás közben megfeszül, és ha fekve is öntudatlanul tartod magad valahol, a válladban, az állkapcsodban vagy a hasadban." },
        { p: "Mindkettő apróság, mégis ezen múlik, hogy az esti gyakorlás megnyugtat, vagy csak egy újabb feladattá válik." },
        { p: "Ezeket a legkönnyebb személyesen rendbe tenni.\nA Bevezetés a Jelenlétbe egynapos Tréningen megtanulunk egy kezdőbarát meditációt, amelyet lefekvés előtt is használhatsz, és látom, hogyan lélegzel." },
        { p: "A napot egy vezetett mély pihenéssel zárjuk. Így a tested egyszer megtapasztalja azt az elengedést, amelyet este keresel, és otthon már tudni fogod, mihez térj vissza." },
        TRENING_KEREM,
        { link: { key: "trening", label: "Ha inkább rögtön megnéznéd, itt találod a következő időpontot." } },
        { p: "Ha előbb egy esti alkalmon ismerkednél, havonta tartok Meditációs Estet Budapesten, kis csoportban." },
        { link: { key: "est", label: "Megnézem a Meditációs Esteket" } },
        { p: "Ha most egyiket sem érzed időszerűnek, az is rendben van. A két hét gyakorlása és ez a három levél így is veled marad." },
        { p: "Nyugodt éjszakákat kívánok.\nBálint" },
        { ui: "Ha megírod válaszlevélben, mi a legnehezebb neked esténként, személyesen válaszolok." },
      ],
    },
  ],
  "sub-stressz": [
    {
      id: "sub-stressz:1",
      subject: "Amikor a fejedben is folytatódik a nap",
      preview: "A stressz akkor fáraszt igazán, amikor nem kapcsol ki.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az első levélben azt jelezted, hogy sok a stressz a napjaidban, és nehezen kapcsolsz ki.\nA következő három levél erről szól." },
        { p: "Ismerem ezt belülről: 2020-ban, a marketinges éveim alatt kiégtem." },
        { p: "A stresszválasz önmagában nem hiba. Rövid távon élesít, felpörget, és segít helytállni.\nA gond akkor kezdődik, amikor nem kapcsol ki." },
        { p: "Ilyenkor a fejben is folytatódik a nap. Este is a munkán jár az eszed, újra és újra lejátszol egy beszélgetést, vagy előre aggódsz a holnap miatt.\nEz a rágódás ugyanannak a készenléti állapotnak a része." },
        { h: "Amit érdemes tudni" },
        { p: "A gondolatokat ritkán lehet gondolattal leállítani. Minél jobban próbálod, annál hangosabbak." },
        { p: "A test felől viszont van út: a lassú légzéssel és az izmok elengedésével jelezheted a szervezetednek, hogy most nincs veszély. A gondolatok ilyenkor gyakran maguktól csendesednek." },
        { h: "Mai feladat" },
        { p: "Írj össze három helyzetet a hétről, amikor a legjobban felhúztad magad, vagy nem tudtál kikapcsolni. Mi történt előtte a testedben: a válladdal, az állkapcsoddal, a légzéseddel?" },
        { link: { key: "kronikus-stressz", label: "A krónikus stressz jeleiről részletesen ebben a cikkemben írtam." } },
        { p: "Bálint" },
        { ui: "Két nap múlva kapsz egy eszközt, amelyet ilyen helyzetekben, akár munka közben is észrevétlenül használhatsz." },
      ],
    },
    {
      id: "sub-stressz:2",
      subject: "Egy fék, amely mindig nálad van",
      preview: "Négy helyzet, egy eszköz, és senki nem veszi észre.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Emlékszel a hosszabb kilégzésre a két hétből? Most bevisszük a hétköznapjaidba." },
        { p: "A kilégzés a tested saját fékje. Kilégzéskor a szívverés kissé lassul, és ha kicsit tovább fújod ki a levegőt, mint ameddig beszívod, a tested könnyebben vált nyugalmi működésre." },
        { h: "Négy helyzet, amelyben kipróbálhatod" },
        {
          ul: [
            "Egy nehéz beszélgetés előtt: három nyugodt légvétel, négy számolásig be, hatig ki.",
            "Ha egy levél felhúzott, a válasz elküldése előtt: ugyanez.",
            "Dugóban vagy sorban állva: amíg vársz, egy percig.",
            "Este, ha pörögnek a gondolatok: két percig, fekve vagy ülve, a kezed a hasadon.",
          ],
        },
        { p: "Senki nem veszi észre, és csend sem kell hozzá." },
        { p: STOP_BREATH },
        { p: "Egy feltétele azonban van annak, hogy működjön: a nehéz pillanatban eszedbe kell jutnia. Ez az, ami egyedül a legnehezebben megy." },
        { link: { key: "stressz", label: "Itt további, stresszes helyzetben is használható légzéstechnikákról írtam, a kockázataikkal együtt." } },
        { p: "Bálint" },
        { ui: "Az utolsó levélben arról írok, miért felejtjük el éppen akkor a légzést, amikor a legnagyobb szükség volna rá, és mi segít ezen." },
      ],
    },
    {
      id: "sub-stressz:3",
      subject: "Hogy a nehéz pillanatban is eszedbe jusson",
      preview: "Egy légzés akkor segít, ha a tested már ismeri.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Stresszben a figyelem beszűkül. Ezért felejtjük el éppen akkor a légzést, amikor a legnagyobb szükség volna rá." },
        { p: "Egy légzéstechnika akkor segít igazán, ha a tested már ismeri, és szinte magától indul. Ehhez ismétlés kell, és jó, ha valaki legalább egyszer ránéz, hogyan csinálod." },
        { p: "A Bevezetés a Jelenlétbe egynapos Tréningen egy kíméletes légzést tanulunk, amelyet a legtöbb stresszes helyzetben használhatsz.\nElmagyarázom, mi történik a testedben stressz alatt, és hogyan hozod vissza magad nyugalomba." },
        { p: "Kis csoportban dolgozunk Budapesten, így látom, hogyan lélegzel, és ott helyben segítek. Hazafelé pedig egy egyszerű tervet viszel magaddal, hogy a gyakorlás otthon is megmaradjon." },
        TRENING_KEREM,
        { link: { key: "trening", label: "Ha inkább rögtön megnéznéd, itt találod a következő időpontot." } },
        { p: "Ha előbb egy esti alkalmon ismerkednél, havonta tartok Meditációs Estet Budapesten." },
        { link: { key: "est", label: "Megnézem a Meditációs Esteket" } },
        { p: "Ha most egyiket sem érzed időszerűnek, az is rendben van. A négy helyzet és a hosszabb kilégzés így is veled marad." },
        { p: "Bálint" },
        { ui: "Ha megírod válaszlevélben, melyik helyzet a legnehezebb neked, személyesen válaszolok." },
      ],
    },
  ],
  "sub-kezdo": [
    {
      id: "sub-kezdo:1",
      subject: "Így kezdtem én, tizennégy évesen",
      preview: "Egy ágy, csukott szem, és százig számolás.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az első levélben azt jelezted, hogy most kezded a meditációt, és szilárd alapokat szeretnél építeni.\nA következő három levél neked szól." },
        { p: "Elmesélem, hogyan kezdtem én. Két kisebbik testvérem tíz és tizenegy évvel fiatalabb nálam, és sokszor az őrületbe kergettek." },
        { p: "Tizennégy évesen rájöttem, hogy ha ilyenkor bemegyek a szobámba, leülök az ágyra, becsukom a szemem, és a légzésemre figyelve elszámolok százig, utána megnyugszom, és sokkal kedvesebb tudok lenni velük." },
        { p: "Évekkel később egy könyvből tudtam meg, hogy ennek neve van: meditáció." },
        { p: "Azért mesélem el, mert a jó kezdés ilyen egyszerű. Nem kell hozzá különleges hely, eszköz vagy hajlékonyság." },
        { h: "Három gyakori kezdő hiba" },
        {
          ul: [
            "Túl hosszan kezdeni. Napi öt vagy tíz perc, amelyet tényleg megcsinálsz, többet ér egy óránál, amelyre végül nem jut idő.",
            "Üres fejet várni. A gondolatok jönni fognak. A gyakorlás a visszatérés, nem a csend kikényszerítése.",
            "Folyton technikát váltani. Egy egyszerű gyakorlat hetekig ismételve mélyebbre visz, mint ha minden nap újat próbálsz.",
          ],
        },
        { h: "Mai feladat" },
        { p: "Végezd el a két hét napi gyakorlását ugyanabban az időpontban, mint eddig, ha kell, rövidebb változatban." },
        { link: { key: "kezdo", label: "A kezdésről részletesebben ebben a cikkemben írtam." } },
        { p: "Bálint" },
        { ui: "Két nap múlva arról írok, honnan tudhatod, hogy jó úton jársz, amikor még semmi különöset nem érzel." },
      ],
    },
    {
      id: "sub-kezdo:2",
      subject: "Honnan tudod, hogy jól csinálod?",
      preview: "Ha még semmi különöset nem érzel, az is rendben van.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az elején természetes, hogy felmerül a kérdés: jól csinálom? Hiszen nem érzek semmi különöset." },
        { p: "A meditáció hatása ritkán egyetlen nagy élmény.\nInkább apró változásokban jelentkezik, amelyeket gyakran csak utólag veszel észre." },
        { h: "Néhány jel, hogy jó úton jársz" },
        {
          ul: [
            "Hamarabb észreveszed, ha felhúzódik a vállad, vagy megfeszül a légzésed.",
            "Egy feszült helyzet után gyorsabban visszatalálsz a nyugalomhoz.",
            "Gyakrabban veszed észre, hogy elkalandozott a figyelmed, és könnyebben térsz vissza.",
          ],
        },
        { p: "Ezek inkább hetek, mint napok alatt rajzolódnak ki. Ezért fontosabb a rendszeresség annál, hogy egy-egy ülés milyen volt." },
        { h: "Mikor állj meg?" },
        { p: "Ha a gyakorlás kifejezetten rossz érzést kelt, például szédülsz, szorongani kezdesz, vagy régi, nehéz emlékek jönnek elő, az nem a kitartás próbája. Nyisd ki a szemed, érezd a talpadat, és hagyd abba. Ha ez gyakran előfordul, beszélj róla szakemberrel." },
        { p: "Van viszont két apróság, amelyet egyedül szinte lehetetlen észrevenni, pedig sokat számít. Ezekről írok legközelebb." },
        { p: "Bálint" },
        { ui: "Az utolsó levélben megírom, melyik ez a két apróság, és hogyan sajátíthatod el az alapokat biztos kézből." },
      ],
    },
    {
      id: "sub-kezdo:3",
      subject: "Az alapok személyesen",
      preview: "Két apróság, amelyet egyedül szinte lehetetlen észrevenni.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az egyik apróság a légzés: sokan lassítás közben észrevétlenül megfeszítik, és a nyugodt légzés helyett erőlködnek.\nA másik az ülés: ha kényelmetlen, de már megszoktad, a tested a gyakorlás alatt végig tartja magát." },
        { p: "Mindkettőt egy kívülálló szem egy perc alatt észreveszi, egyedül viszont hónapokig is rejtve maradhat." },
        { p: "A Bevezetés a Jelenlétbe egynapos Tréninget éppen azoknak tartom, akik most kezdenek, és biztos alapokat szeretnének.\nEgy kíméletes légzést és egy kezdőbarát meditációt tanulunk, a napot pedig egy vezetett mély pihenéssel zárjuk." },
        { p: "Kis csoportban dolgozunk, így látom, hogyan ülsz és lélegzel, és ott helyben segítek. Meditációs tapasztalat nem kell hozzá." },
        TRENING_KEREM,
        { link: { key: "trening", label: "Ha inkább rögtön megnéznéd, itt találod a következő időpontot." } },
        { p: "Ha előbb egy esti alkalmon ismerkednél, havonta tartok Meditációs Estet Budapesten, kis csoportban." },
        { link: { key: "est", label: "Megnézem a Meditációs Esteket" } },
        { p: "Ha most egyiket sem érzed időszerűnek, az is rendben van. Amit a két hét alatt elkezdtél, otthon is folytathatod." },
        { p: "Bálint" },
        { ui: "Ha megírod válaszlevélben, hol akadsz el a legtöbbször, személyesen válaszolok." },
      ],
    },
  ],
  "sub-abbamarad": [
    {
      id: "sub-abbamarad:1",
      subject: "Ha a gyakorlás mindig abbamarad",
      preview: "Nem az akaraterődön múlik. Három levél arról, mi segít.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az első levélben azt jelezted, hogy belekezdesz a gyakorlásba, de mindig abbamarad.\nA következő három levél neked szól." },
        { p: "Talán ismerős a minta: az első napokban lelkes vagy, aztán jön egy fárasztó hét, kimarad egy nap, aztán még egy, és egyszer csak azon kapod magad, hogy hetek óta nem gyakoroltál." },
        { p: "Ez nem jellemhiba. A legtöbben nem az akaraterő hiánya miatt hagyjuk abba, hanem azért, mert a gyakorlásnak nincs biztos helye a napunkban." },
        { h: "Ami a kutatásokból tudható" },
        { p: "Egy londoni vizsgálatban (Lally és munkatársai, 2010) a résztvevők egy új, egyszerű napi szokást vettek fel.\nJellemzően nagyjából két hónap kellett ahhoz, hogy a szokás magától menjen, és egy-egy kimaradt nap nem rontotta el a folyamatot." },
        { p: "Két dolog tűnik a legfontosabbnak: hogy a szokás mindig ugyanabban a helyzetben ismétlődjön, és hogy egy kihagyás után egyszerűen folytasd." },
        { p: "Sokat segít, ha előre eldöntöd, mikor és hol gyakorolsz. Erre jól bevált a „ha, akkor” forma: „Ha reggel lefőtt a teám, akkor leülök két percre.”" },
        { h: "Mai feladat" },
        { p: "Írd le egyetlen ilyen mondatban a saját tervedet. Válassz hozzá egy olyan pontot a napodból, amely biztosan megtörténik, például a fogmosást vagy a reggeli zuhanyt." },
        { link: { key: "abbamarad", label: "Ha segítség kell a rövid napi gyakorlás összeállításához, itt találsz hozzá egy egyszerű útmutatót." } },
        { p: "Bálint" },
        { ui: "Két nap múlva arról írok, mekkora az a legkisebb gyakorlás, amely még számít, és mi a teendő a rossz napokon." },
      ],
    },
    {
      id: "sub-abbamarad:2",
      subject: "A legkisebb gyakorlás, amely még számít",
      preview: "A rossz napokra is legyen egy változatod.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "A gyakorlás leggyakrabban egy rossz napon szakad meg. Fáradt vagy, késésben vagy, és a tervezett negyedóra elérhetetlennek tűnik." },
        { p: "Ezért érdemes két változatot tartani: egy rendeset és egy egészen kicsit.\nA kicsi annyira rövid, hogy a legrosszabb napon is belefér." },
        { h: "A kicsi változat" },
        {
          ol: [
            "Ülj le, vagy maradj állva ott, ahol vagy.",
            "Vegyél három nyugodt légvételt: orron át be négy számolásig, és ki hat számolásig.",
            "Vedd észre, hol érzed a légzést a testedben, aztán folytasd a napodat.",
          ],
        },
        { p: STOP_BREATH },
        { p: "Ez kevésnek tűnhet, de a szokás szempontjából többet ér, mint egy kihagyott nap. A helyzet és az időpont ismétlődik, és holnap könnyebb lesz újra leülni." },
        { p: "Ha mégis kimarad egy nap, ne pótold, és ne kezdd elölről. Másnap egyszerűen folytasd ott, ahol tartottál." },
        { p: "Egy dolgot azonban a legjobb terv sem pótol. Erről szól az utolsó levél." },
        { p: "Bálint" },
        { ui: "Két nap múlva megírom, mi tart meg akkor, amikor a lelkesedés már elfogyott." },
      ],
    },
    {
      id: "sub-abbamarad:3",
      subject: "Amikor a lelkesedés elfogy",
      preview: "Egy közös időpont többet tart meg, mint a legjobb szándék.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "A lelkesedés egyszer elfogy. Ez természetes, és mindenkivel megtörténik." },
        { p: "Ilyenkor az tart meg, ha a gyakorlásnak van egy közös időpontja, és mások is számítanak rád. Egy megbeszélt alkalmat sokkal nehezebb kihagyni, mint egy magadnak tett ígéretet." },
        { p: "Ha személyesen kezdenéd újra, havonta tartok Meditációs Estet Budapesten, kis csoportban.\nMinden alkalomnak más a témája, és bármelyikhez csatlakozhatsz. Egy közös este jó újrakezdés, és utána otthon is könnyebb folytatni." },
        EST_KEREM,
        { link: { key: "est", label: "Ha inkább rögtön megnéznéd, itt találod a következő estet." } },
        { p: "Ha hosszabb távon keresel keretet, az Upāya Társaság online közösségében hetente van élő közös meditáció.\nA három modul sorrendben vezet végig, így mindig tudod, mi a következő lépés, és nem kell egyedül kitartanod." },
        { p: `A tagság 7 napig ingyen kipróbálható. Utána ${SKOOL_FROM}, és bármikor lemondható.` },
        { link: { key: "skool", label: "Kipróbálom az Upāya Társaságot 7 napig ingyen" } },
        { p: "Ha most egyiket sem érzed időszerűnek, az is rendben van. A kicsi változat a rossz napokon is veled marad." },
        { p: "Bálint" },
        { ui: "Ha megírod válaszlevélben, mi szokott közbejönni, amikor abbamarad a gyakorlás, személyesen válaszolok." },
      ],
    },
  ],
  "sub-halado": [
    {
      id: "sub-halado:1",
      subject: "Tizenhárom év után is volt mit tanulnom",
      preview: "Néhány gondolat azoknak, akik már régóta gyakorolnak.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az első levélben azt jelezted, hogy régóta gyakorolsz, és felfrissítenéd az alapjaidat.\nA következő három levél neked szól." },
        { p: "2009 óta meditálok. 2022 tavaszán, tizenhárom év gyakorlás után vettem részt az első kifejezetten légzéstechnikai műhelyfoglalkozásomon.\nEgy alapokról szóló alkalom hozott változást, amikor a legnagyobb szükségem volt rá." },
        { p: "Azóta tudom, hogy az alapokat a hosszú gyakorlás után is érdemes újra megnézni." },
        { h: "Két jellegzetes elakadás" },
        { p: "Az egyik, amikor a gyakorlás rutinná válik.\nLeülsz, letelik az idő, felállsz, és közben semmi új nem történik." },
        { p: "A másik, amikor a párna és a hétköznapok két külön világ maradnak.\nÜlés közben nyugodt vagy, a munkában és a kapcsolataidban viszont ugyanúgy elsodor a stressz." },
        { p: "Mindkettőre ugyanaz a válasz: irány és sorrend. Tudni, mit gyakorolsz, miért, és mi jön utána." },
        { h: "Mai feladat" },
        { p: "Írd le egy mondatban, mit adott neked eddig a gyakorlás, és egy másikban, mit szeretnél, hogy a következő évben adjon." },
        { link: { key: "meditaciok", label: "Ha addig böngésznél, a Meditációk Gyűjteményében a világ meditációs hagyományait mutatom be." } },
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
            "Jelenlét: a figyelem és a test stabil alapja. Ebből a két hét alatt már kaptál egy kis ízelítőt.",
            "Tudatosság: a gondolatok, az érzelmek és a megszokott reakciók tisztább látása.",
            "Szabadság: amikor a gyakorlás már a mindennapjaidban él, és nem csak a párnán.",
          ],
        },
        { p: "Mindegyik modulban van egy tréning és egy 8+1 hetes integrációs program.\nAz integráció a lényeg: az, hogy amit megértettél, az életedben is működjön." },
        { p: "A programot a jóga gyakorlataiból és az életmódorvoslás szemléletéből állítottam össze. Két irányból nézem ugyanazt: mi a gyakorlat, és mi történik közben a testben." },
        { p: "Ha régóta gyakorolsz, valószínűleg az első modul ismerős lesz. Mégis érdemes vele kezdeni: a jelenlét az, amire a másik kettő épül." },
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
        { p: "Az Út a Belső Szabadságig az Upāya Társaságban, az online közösségemben él, a Skoolon." },
        { p: "Itt a saját tempódban végigjárhatod a három modult.\nMellette heti élő közös meditáció, lótuszülés mesterkurzus, ászana-videótár és egészséges recepttár vár, valamint havi közös túra és negyedévente személyes találkozó Budapesten." },
        { p: "A hosszú gyakorlásban a közösség is számít: olyanok között, akik ugyanabba az irányba haladnak, könnyebb mélyíteni, és a hétköznapokba is könnyebb átvinni, amit a párnán megtapasztaltál." },
        { p: `A tagság 7 napig ingyen kipróbálható. Utána ${SKOOL_FROM}, és bármikor lemondható.` },
        { link: { key: "skool", label: "Kipróbálom az Upāya Társaságot 7 napig ingyen" } },
        { p: "Ha előbb személyesen találkoznál, havonta tartok Meditációs Estet Budapesten." },
        { link: { key: "est", label: "Megnézem a Meditációs Esteket" } },
        { p: "Ha most egyik sem időszerű, az is rendben van. Köszönöm, hogy velem tartottál." },
        { p: "Bálint" },
        { ui: "Ha megírod válaszlevélben, mióta és hogyan gyakorolsz, szívesen segítek eldönteni, melyik út illik hozzád." },
      ],
    },
  ],
};

export type SubSosKey = keyof typeof SUB_SOS;
export const isSubSos = (k: string): k is SubSosKey => k in SUB_SOS;
