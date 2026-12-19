import "server-only";
import { approxHuf, MEMBERSHIPS } from "@/lib/community";
import { formatHuf } from "@/lib/site";
import { STOP_BREATH } from "@/lib/intro-letters";
import type { ArmLetter } from "@/lib/arm/render";

/**
 * Mellékszálak (sub-SOS, ARM 3.0): háromleveles minisorozatok a fő érdeklődési körökre. Kiváltó ok: a feliratkozó
 * az e01 profilozó kérdésénél (vagy később egy levélben) a témára kattintott (int:alvas, int:stressz, int:kezdo,
 * int:abbamarad, int:halado). A fő sorozat után indulnak (arm_enroll_sub_sos), csak hozzájárulással, kétnaponta egy levél; mindenki
 * legfeljebb egy mellékszálat kap (a legelső érdeklődéséhez tartozót).
 *
 * Felépítés (ARM: context + click = intent): 1. a kattintás felidézése és egy mélyebb magyarázat, 2. egy gyakorlati
 * eszköz a hétköznapokra, 3. a természetes következő lépés (a ház ajánlási sorrendjében: Tréning, Meditációs Est,
 * Upāya Társaság), nyomás nélkül. Aki most kezdi, annak a Tréning a fő ajánlat; a régóta gyakorlóknak az Upāya Társaság.
 */

const SKOOL_FROM_USD = Math.min(...MEMBERSHIPS.map((m) => m.monthlyUsd));
const SKOOL_FROM = `havi ${SKOOL_FROM_USD} dollártól (kb. ${formatHuf(approxHuf(SKOOL_FROM_USD))})`;

export const SUB_SOS: Record<"sub-alvas" | "sub-stressz" | "sub-kezdo" | "sub-abbamarad" | "sub-halado", ArmLetter[]> = {
  "sub-alvas": [
    {
      id: "sub-alvas:1",
      subject: "Három levél az alvásról",
      preview: "Az első levélben az alvásra kattintottál. Ez a három levél neked szól.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az első levélben azt jelezted, hogy nehezen alszol el, vagy éjjel felébredsz.\nEz a három levél most erről szól." },
        { p: "Tudom, milyen ez belülről. 2021 késő tavaszától közel egy évig krónikus álmatlansággal éltem, és 2022 végén egy időre vissza is tért." },
        { p: "A legfontosabbal kezdem: ha már több mint három hónapja, hetente legalább háromszor rosszul alszol, beszélj róla orvossal.\nAz álmatlanságnak gyakran jól kezelhető okai vannak, és létezik hatékony, gyógyszer nélküli kezelése is." },
        { h: "Az alvás két alapszabálya" },
        { p: "Az alvásszakmai társaságok felnőtteknek éjszakánként hét és kilenc óra közötti alvást ajánlanak.\nLegalább ennyire számít a rendszeresség: hogy a tested tudja, mire számíthat." },
        {
          ul: [
            "Minden nap ugyanakkor kelj, hétvégén is. A belső órádat leginkább a reggeli ébredés és a reggeli fény állítja be.",
            "Az utolsó koffeines italt legalább hat órával lefekvés előtt idd meg.",
          ],
        },
        { p: "Ma este csak figyeld meg, mikor kezdesz el lelassulni, és mi az utolsó dolog, amit lefekvés előtt csinálsz." },
        { link: { key: "alvas", label: "Az elalvásról részletesebben ebben a cikkemben írtam.", before: "" } },
        { p: "Bálint" },
        { ui: "Két nap múlva arról írok, mit tegyél, ha éjjel felébredsz, és nem jön vissza az álom. Ilyenkor a legtöbben ösztönösen éppen azt tesszük, ami nem segít." },
      ],
    },
    {
      id: "sub-alvas:2",
      subject: "Ha éjjel felébredsz",
      preview: "Az ösztönös megoldás ilyenkor ritkán segít.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Ha éjjel felébredsz, és nem jön vissza az álom, a legtöbben az ágyban maradunk, és erőnek erejével próbálunk elaludni.\nMinél jobban akarjuk, annál éberebbek leszünk." },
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
        { p: "Ne nézd az órát. A „már csak négy órám van” gondolat önmagában is ébren tart." },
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
        { p: "Két dolgot a legnehezebb egyedül észrevenni: ha a légzésed lassítás közben megfeszül, és ha ülés vagy fekvés közben öntudatlanul tartod magad valahol." },
        { p: "Mindkettő apróság, mégis ezen múlik, hogy a gyakorlás este megnyugtat, vagy csak egy újabb feladattá válik." },
        { p: "Ezeket a legkönnyebb személyesen rendbe tenni.\nA Bevezetés a Jelenlétbe egynapos Tréningen megtanulunk egy kezdőbarát meditációt, amelyet lefekvés előtt is használhatsz, a napot pedig egy vezetett mély pihenéssel zárjuk." },
        { link: { key: "trening", label: "Megnézem a Bevezető Tréning következő időpontját" } },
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
      subject: "Amikor a stressz nem kapcsol ki",
      preview: "Az első levélben a stresszre kattintottál. Erről szól ez a három levél.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az első levélben azt jelezted, hogy sok a stressz a napjaidban, és nehezen kapcsolsz ki.\nEz a három levél erről szól." },
        { p: "A stresszválasz önmagában nem hiba. Rövid távon élesít, felpörget, és segít helytállni." },
        { p: "A gond akkor kezdődik, amikor nem kapcsol ki.\nHa a tested hetekig, hónapokig készenlétben marad, megsínyli az alvás, az emésztés, a hangulat és a figyelem is." },
        { p: "A krónikus stressz ezért ritkán jelez egyetlen nagy tünettel.\nInkább sok apró jellel: feszes váll, felületes légzés, fogyó türelem, nehezebb elalvás." },
        { p: "A nehéz kikapcsolás a fejben is megjelenik.\nEste is a munkán jár az eszed, újra és újra lejátszol egy beszélgetést, vagy előre aggódsz a holnap miatt. Ez a rágódás ugyanannak a készenléti állapotnak a része, és a test felől is lehet rajta lazítani." },
        { link: { key: "kronikus-stressz", label: "A krónikus stressz jeleiről részletesen ebben a cikkemben írtam." } },
        { h: "Mai feladat" },
        { p: "Írj össze három helyzetet a hétről, amikor a legjobban felhúztad magad, vagy nem tudtál kikapcsolni. Mi történt előtte a testedben: a válladdal, az állkapcsoddal, a légzéseddel?" },
        { p: "Bálint" },
        { ui: "Két nap múlva kapsz egy eszközt, amelyet ilyen helyzetekben, akár munka közben is észrevétlenül használhatsz." },
      ],
    },
    {
      id: "sub-stressz:2",
      subject: "Egy fék, amely mindig nálad van",
      preview: "Három helyzet, egy eszköz, és senki nem veszi észre.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Emlékszel a hosszabb kilégzésre a két hétből? Most bevisszük a hétköznapjaidba." },
        { p: "A kilégzés a tested saját fékje. Ha kicsit tovább fújod ki a levegőt, mint ameddig beszívod, a tested könnyebben vált nyugalmi működésre." },
        { h: "Három helyzet, amelyben kipróbálhatod" },
        {
          ul: [
            "Egy nehéz beszélgetés előtt: három nyugodt légvétel, négy számolásig be, hatig ki.",
            "Ha egy levél felhúzott, a válasz elküldése előtt: ugyanez.",
            "Dugóban vagy sorban állva: amíg vársz, egy percig.",
          ],
        },
        { p: "Senki nem veszi észre, és csend sem kell hozzá." },
        { p: STOP_BREATH },
        { link: { key: "stressz", label: "Itt további, stresszes helyzetben is használható légzéstechnikákról írtam, a kockázataikkal együtt." } },
        { p: "Bálint" },
        { ui: "Az utolsó levélben arról írok, miért megy ez egyedül lassabban, és mi segít, hogy hamarabb a tiéd legyen." },
      ],
    },
    {
      id: "sub-stressz:3",
      subject: "Hogy stresszben is kéznél legyen",
      preview: "Egy légzés akkor segít, ha a nehéz pillanatban eszedbe jut.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Egy légzéstechnika akkor segít igazán, ha a nehéz pillanatban eszedbe jut, és a tested már ismeri.\nEhhez ismétlés kell, és jó, ha valaki legalább egyszer ránéz, hogyan csinálod." },
        { p: "A Bevezetés a Jelenlétbe egynapos Tréningen egy kíméletes légzést tanulunk, amelyet a legtöbb stresszes helyzetben használhatsz.\nKis csoportban dolgozunk Budapesten, így látom, hogyan lélegzel, és ott helyben segítek." },
        { link: { key: "trening", label: "Megnézem a Bevezető Tréning következő időpontját" } },
        { p: "Ha előbb egy esti alkalmon ismerkednél, havonta tartok Meditációs Estet Budapesten." },
        { link: { key: "est", label: "Megnézem a Meditációs Esteket" } },
        { p: "Ha most egyiket sem érzed időszerűnek, az is rendben van." },
        { p: "Bálint" },
        { ui: "Ha megírod válaszlevélben, melyik helyzet a legnehezebb neked, személyesen válaszolok." },
      ],
    },
  ],
  "sub-kezdo": [
    {
      id: "sub-kezdo:1",
      subject: "Ha most kezded a meditációt",
      preview: "Három levél azoknak, akik szilárd alapokat szeretnének.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az első levélben azt jelezted, hogy most kezded a meditációt, és szilárd alapokat szeretnél építeni.\nEz a három levél neked szól." },
        { p: "Az elején a legtöbben ugyanazokba a hibákba esünk. Ha tudsz róluk, könnyebb elkerülni őket." },
        { h: "Három gyakori kezdő hiba" },
        {
          ul: [
            "Túl hosszan kezdeni. Napi öt vagy tíz perc, amelyet tényleg megcsinálsz, többet ér egy óránál, amelyre végül nem jut idő.",
            "Üres fejet várni. A gondolatok jönni fognak. A gyakorlás a visszatérés, nem a csend kikényszerítése.",
            "Folyton technikát váltani. Egy egyszerű gyakorlat hetekig ismételve mélyebbre visz, mint ha minden nap újat próbálsz.",
          ],
        },
        { p: "A mai feladat csak annyi, hogy a két hét napi gyakorlását ugyanabban az időpontban végezd el, ha kell, rövidebb változatban." },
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
        { p: "Ha a gyakorlás kifejezetten rossz érzést kelt, például szédülsz, szorongani kezdesz, vagy régi, nehéz emlékek jönnek elő, az nem a kitartás próbája. Nyisd ki a szemed, érezd a talpadat, és hagyd abba. Ha ez gyakran előfordul, beszélj róla szakemberrel." },
        { p: "Bálint" },
        { ui: "Az utolsó levélben megírom, mit tehetsz, ha az alapokat személyesen, biztos kézből szeretnéd elsajátítani." },
      ],
    },
    {
      id: "sub-kezdo:3",
      subject: "Az alapok személyesen",
      preview: "Ha szeretnéd, hogy valaki ránézzen, hogyan gyakorolsz.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az alapokat levélből is el lehet kezdeni. Két dolgot azonban egyedül nehéz észrevenni: ha a légzésed gyakorlás közben megfeszül, és ha az ülésed kényelmetlen, de már megszoktad." },
        { p: "Ezeket a legkönnyebb személyesen rendbe tenni.\nA Bevezetés a Jelenlétbe egynapos Tréninget éppen azoknak tartom, akik most kezdenek, és biztos alapokat szeretnének." },
        { p: "Egy kíméletes légzést és egy kezdőbarát meditációt tanulunk, a napot pedig egy vezetett mély pihenéssel zárjuk.\nKis csoportban dolgozunk, így látom, hogyan ülsz és lélegzel, és ott helyben segítek." },
        { link: { key: "trening", label: "Megnézem a Bevezető Tréning következő időpontját" } },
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
        { p: "Az első levélben azt jelezted, hogy belekezdesz a gyakorlásba, de mindig abbamarad.\nEz a három levél neked szól." },
        { p: "Az elején a legfontosabb: ez nem jellemhiba. A legtöbben nem az akaraterő hiánya miatt hagyjuk abba, hanem azért, mert a gyakorlásnak nincs biztos helye a napunkban." },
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
        { p: "Bálint" },
        { ui: "Az utolsó levélben arról írok, mi az, ami egyedül a legnehezebb, és miért könnyebb ez másokkal együtt." },
      ],
    },
    {
      id: "sub-abbamarad:3",
      subject: "Együtt könnyebb",
      preview: "Egy közös időpont többet tart meg, mint a legjobb szándék.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "A legjobb szándék is elfogy egyszer. Ilyenkor az tart meg, ha a gyakorlásnak van egy közös időpontja, és mások is számítanak rád." },
        { p: "Ha személyesen kezdenéd, havonta tartok Meditációs Estet Budapesten, kis csoportban.\nEgy közös este jó újrakezdés, és könnyebb utána otthon is folytatni." },
        { link: { key: "est", label: "Megnézem a Meditációs Esteket" } },
        { p: "Ha hosszabb távon keresel keretet, az Upāya Társaság online közösségében hetente van élő közös meditáció.\nA három modul sorrendben vezet végig, így mindig tudod, mi a következő lépés." },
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
      subject: "Amikor a gyakorlás megakad",
      preview: "Néhány gondolat azoknak, akik már régóta gyakorolnak.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Az első levélben azt jelezted, hogy régóta gyakorolsz, és felfrissítenéd az alapjaidat.\nEz a három levél neked szól." },
        { p: "Én 2009 óta meditálok. A hosszú gyakorlásnak is megvannak a maga jellegzetes elakadásai." },
        { p: "Az egyik, amikor a gyakorlás rutinná válik.\nLeülsz, letelik az idő, felállsz, és közben semmi új nem történik." },
        { p: "A másik, amikor a párna és a hétköznapok két külön világ maradnak.\nÜlés közben nyugodt vagy, a munkában és a kapcsolataidban viszont ugyanúgy elsodor a stressz." },
        { p: "Mindkettőre ugyanaz a válasz: irány és sorrend. Tudni, mit gyakorolsz, miért, és mi jön utána." },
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
