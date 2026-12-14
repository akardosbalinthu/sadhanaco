/**
 * Egységes ülésbiztonsági útmutató (szakmai lektorálás, 2026. december 13.).
 * A gyűjtemények alapozó részében teljes terjedelemben, azokon az adatlapokon pedig, amelyek testtartásánál
 * keresztezett lábú, lótusz-, térdelő vagy sarkon ülő póz szerepel, a „Gyakorlási keretek” alatt jelenik meg.
 */
import type { SeatingMode, SeatingProp, SeatingSituation } from "@/types/seating";

export const SEATING_TITLE = "Hogyan ülj biztonságosan?";

export const SEATING_TEXT: string[] = [
  "A stabil ülés alapja, hogy a csípőd magasabban legyen a térdednél: ülj párnára, összehajtott takaróra vagy meditációs zsámolyra, így az ágyéki szakasz megtartja természetes ívét. A szék mindig teljes értékű választás.",
  "Keresztezett lábú ülésben a mozgás a csípőből jöjjön. A térdet soha ne feszítsd, ne csavard, és ne told le kézzel. Ha a térd belső vagy külső oldalán éles, szúró fájdalmat érzel, azonnal engedj ki a pózból: ez nem nyújtási érzés, hanem ízületi jelzés.",
  "Fél- és teljes lótusz csak akkor, ha a csípőd szabadon kifelé fordul; térd- vagy meniszkuszsérülés, térd- vagy csípőprotézis után ne gyakorold. Sarkon ülésnél tegyél párnát a sarkad és a feneked közé, a lábfejed alá pedig takarót. Ha a lábad elzsibbad, lassan, tudatosan változtass helyzetet, és csak akkor állj fel, ha már érzed a talpad.",
];

/** Igaz, ha a testtartás leírása olyan ülőpózt említ, amelynél az ízületvédelmi útmutató szükséges. */
export function needsSeatingNote(posture: string): boolean {
  return /lótusz|padmászan|szidhászan|szvasztikászan|vadzsrászan|szeiza|sarkakon|sarkon|térdel|keresztbe tett lábbal|keresztbe tett lábú|keresztezett lábú|törökülés/i.test(posture);
}

/* ------------------------------------------------------------------------------------------------
 * Ülés és kellékek (Tudástár segédoldal: /tudastar/ules, 2026. december 13.)
 * ------------------------------------------------------------------------------------------------ */

export const SEATING_PAGE_INTRO: string[] = [
  "A legtöbb kezdő meditáció nem a figyelmen, hanem a testen akad el: fáj a térd, elzsibbad a láb, megfárad a derék. Jó hír, hogy az ülés nem teljesítmény. A cél egy olyan helyzet, amelyben a tested stabil és nyugodt marad, a légzésed szabadon mozog, és 10, 20 vagy 40 perc után sem kell a fájdalommal foglalkoznod.",
  "Az alábbi ülésmódok mindegyike teljes értékű. A hagyományos szövegek a lótuszülést dicsérik, de ugyanezek a hagyományok a kényelmes, stabil ülést tartják a gyakorlás feltételének: a Jóga-szútra az ászanát úgy írja le, hogy legyen szilárd és könnyű. A szék, a térdelőpad vagy a fekvés ugyanígy alkalmas a figyelem gyakorlására.",
];

/** Az ülés alapelvei, minden ülésmódra érvényesek. */
export const SEATING_PRINCIPLES: { title: string; text: string }[] = [
  {
    title: "A medence a térd fölött",
    text: "Ha az ülőcsontjaid magasabban vannak a térdednél, a medence kissé előre billen, és az ágyéki gerinc megtartja természetes ívét. Ha a térd magasabban van, a medence hátrabillen, a derék kigömbölyödik, a hátizmok pedig folyamatosan dolgoznak. Ezért ül szinte mindenki jobban párnán, mint a puszta földön.",
  },
  {
    title: "Stabil alap",
    text: "A keresztezett lábú üléseknél a legstabilabb alap egy háromszög: a két térd és az ülőcsontok. Ha a térd a levegőben marad, támaszd alá párnával vagy takaróval, különben a csípő és a térd izmai feszülnek, és a térdízületet csavaró erő terheli.",
  },
  {
    title: "Egyenes, de nem merev gerinc",
    text: "A gerinc természetes görbületeivel egyenes: a fejtető felfelé nyúlik, az áll kissé behúzott, a váll laza, a kéz a combon vagy az ölben pihen. A katonás, hátrahúzott vállú tartás ugyanúgy fáraszt, mint a görnyedés.",
  },
  {
    title: "A has szabadon mozog",
    text: "Jó ülésben a belégzés a hasat és az alsó bordákat is kitágítja. Ha a has összenyomódik (görnyedés, szoros öv, túl alacsony ülés), a légzés a mellkas felső részébe szorul.",
  },
  {
    title: "Fájdalom nélkül, váltani szabad",
    text: "A nyújtás enyhe, tompa érzése rendben van; az ízület éles, szúró vagy égő fájdalma nem. Ha a láb elzsibbad vagy fájni kezd, lassan és tudatosan változtass helyzetet. Ez a gyakorlás része, nem kudarc.",
  },
];

export const SEATING_MODES: SeatingMode[] = [
  {
    slug: "szek",
    name: "Ülés széken",
    synonyms: ["széken ülve", "irodai szék", "chair meditation"],
    summary:
      "Teljes értékű meditációs ülés, a legkevésbé terheli az ízületeket. Kezdőknek, ízületi panasszal, idősebb korban és munkahelyen is ez a legjobb kiindulópont.",
    goodFor: ["kezdőknek", "térd-, csípő- és derékpanasszal", "csípő- vagy térdprotézis után", "várandósság alatt", "rövid, munkahelyi gyakorláshoz"],
    props: ["stabil, nem guruló szék", "ékpárna vagy összehajtott takaró az ülés hátsó részére", "alacsony zsámoly a talp alá, ha a láb nem éri a földet"],
    watch: [
      "Ülj a szék elülső harmadára, hogy a hátad magától tartson; ha támaszkodsz, a deréknál legyen egy kis párna.",
      "A talp teljes felülete a földön, a térd körülbelül a csípő magasságában vagy kicsit alatta.",
      "A combok ne nyomódjanak a szék élének: a térdhajlat alatt maradjon egy ujjnyi hely.",
    ],
    avoidIf: ["Guruló, billegő széken ne meditálj csukott szemmel."],
    caution: "alap",
  },
  {
    slug: "fal-mellett",
    name: "Ülés fal mellett, támasztott háttal",
    synonyms: ["támasztott ülés", "falnak dőlve"],
    summary: "A párnán vagy a földön ülve a hát a falnak támaszkodik. Hasznos, ha a hátizmok hamar elfáradnak, vagy betegség után lábadozol.",
    goodFor: ["fáradékony háttal", "lábadozás idején", "hosszabb ülésekhez kezdőknek"],
    props: ["ülőpárna vagy összehajtott takaró", "vékony párna a derék és a fal közé"],
    watch: [
      "A medence közel legyen a falhoz, a hát egyenesen támaszkodjon; ne csússz le, mert akkor a derék kigömbölyödik.",
      "A fej ne dőljön hátra a falnak, a nyak maradjon a gerinc meghosszabbításában.",
    ],
    avoidIf: ["Ha a keresztezett láb fáj, nyújtsd ki a lábad, vagy válts székre."],
    caution: "alap",
  },
  {
    slug: "torokules-parnan",
    name: "Törökülés párnán (könnyű ülés)",
    synonyms: ["szukhászana", "sukhasana", "könnyű ülés", "keresztezett lábú ülés", "törökülés"],
    summary:
      "A legismertebb keresztezett lábú ülés. Párnán ülve a legtöbb embernek kényelmes, párna nélkül viszont a térd gyakran a levegőben marad, és a derék kigömbölyödik.",
    goodFor: ["kezdőknek, ha a csípő kellően mozgékony", "rövidebb ülésekhez"],
    props: ["ülőpárna (12-20 cm)", "alátét a bokák alá", "kis párnák a térdek alá, ha a levegőben vannak"],
    watch: [
      "Az ülőcsontok a párna elülső szélén, hogy a medence enyhén előre billenjen.",
      "Ha a térdek magasabban vannak a csípőnél, emelj az ülésen.",
      "Hosszabb ülésnél félidőben válts lábat, hogy a terhelés kiegyenlítődjön.",
    ],
    avoidIf: ["Friss térdsérülésnél és csípőprotézis után (a műtéti óvatossági szabályok idején) válassz széket."],
    caution: "alap",
    asana: "sukhasana",
  },
  {
    slug: "burmai-ules",
    name: "Burmai ülés",
    synonyms: ["burmese position", "burmai póz"],
    summary:
      "Mindkét lábszár a földön fekszik, egyik a másik előtt, a lábak nem keresztezik egymást. A térdeket kevésbé csavarja, mint a lótusz vagy a félig lótusz, ezért a zen és a théraváda gyakorlók körében is népszerű.",
    goodFor: ["akinek a törökülés kényelmetlen", "hosszabb ülésekhez", "a lótusz kímélő alternatívájaként"],
    props: ["ülőpárna", "puha alátét a bokák és a lábszár alá"],
    watch: [
      "Mindkét térd érje a földet vagy az alátétet; ha nem éri, emelj az ülésen, vagy tégy párnát alá.",
      "A külső bokacsont ne nyomódjon kemény felülethez: ehhez kell az alátét.",
    ],
    avoidIf: ["Ha a térd vagy a boka fáj, válts térdelő ülésre paddal vagy székre."],
    caution: "alap",
  },
  {
    slug: "szvasztikaszana-sziddhaszana",
    name: "Szerencsés ülés és tökéletes ülés",
    synonyms: ["szvasztikászana", "svastikasana", "sziddhászana", "siddhasana", "tökéletes póz"],
    summary:
      "A hatha-jóga két klasszikus meditációs ülése: a lábfejek a combok és a lábszárak közé, illetve a gát elé kerülnek. Stabil, zárt alapot adnak, de nagyobb csípőmozgást igényelnek a törökülésnél.",
    goodFor: ["mozgékony csípővel, rendszeres gyakorlóknak", "a lótusz előkészítéseként"],
    props: ["ülőpárna", "alátét a bokák alá", "párna a térd alá, ha nem éri a földet"],
    watch: [
      "A mozdulat a csípő kifelé forgatásából jön; a lábfejet ne told a helyére erővel.",
      "A boka maradjon semleges helyzetben, ne hajoljon ki oldalra.",
    ],
    avoidIf: ["Térdfájdalomnál, meniszkuszsérülés után és csípőprotézissel kerüld."],
    caution: "alap",
    asana: "siddhasana",
  },
  {
    slug: "felig-lotusz",
    name: "Félig lótusz",
    synonyms: ["ardha padmászana", "ardha padmasana", "fél lótusz"],
    summary:
      "Az egyik lábfej a szemközti combon nyugszik, a másik a földön, a comb alatt. Stabil, de aszimmetrikus ülés: a felső láb térde a csípő külső forgatásán múlik.",
    goodFor: ["mozgékony csípővel", "akinek a teljes lótusz még nem kényelmes"],
    props: ["ülőpárna", "párna a földön lévő térd alá, ha nem éri a földet"],
    watch: [
      "Ha a csípő nem fordul ki eléggé, a térd fordul helyette, és ez a meniszkuszt terheli: ezt jelzi a térd belső oldalán érzett húzás vagy szúrás.",
      "Az ülés közben váltogasd, melyik láb van felül.",
    ],
    avoidIf: [
      "Térd- vagy meniszkuszsérülés, térd- vagy csípőprotézis után ne gyakorold.",
      "Ha a térd belső vagy külső oldalán éles fájdalmat érzel, azonnal engedj ki belőle.",
    ],
    caution: "fokozott",
    asana: "padmasana",
  },
  {
    slug: "lotusz",
    name: "Lótuszülés",
    synonyms: ["padmászana", "padmasana", "teljes lótusz", "lotus"],
    summary:
      "Mindkét lábfej a szemközti combon nyugszik. A hagyomány legismertebb meditációs ülése, de csak a jóga gyakorlóinak kisebb részénél kényelmes: a csípőízület felépítése egyénenként eltér, és van, akinél nyújtással sem jön létre a szükséges külső forgatás.",
    goodFor: ["akinek a csípője magától, erőltetés nélkül kifelé fordul", "évek óta rendszeresen gyakorlóknak"],
    props: ["ülőpárna vagy összehajtott takaró", "puha alátét"],
    watch: [
      "Csak akkor lépj bele, ha a félig lótusz mindkét oldalon fájdalommentes.",
      "A lábfejet ne húzd és ne told a combra; ha csak erővel megy, a csípő még nem engedi.",
      "Hosszú ülésnél a lábak elzsibbadhatnak: lassan, a kezeddel segítve engedd ki őket.",
    ],
    avoidIf: [
      "Térd- vagy meniszkuszsérülés, térd- vagy csípőprotézis, bokasérülés után ne gyakorold.",
      "Éles térdfájdalomnál azonnal engedj ki belőle: a lótuszülés okozta meniszkuszsérülés ismert sportorvosi eset.",
    ],
    caution: "fokozott",
    asana: "padmasana",
  },
  {
    slug: "terdelo-pad",
    name: "Térdelő ülés meditációs paddal",
    synonyms: ["szeiza-pad", "seiza bench", "meditációs zsámoly", "térdelőpad"],
    summary:
      "Térdelve, a sarkak fölé helyezett kis padon ülsz. A pad átveszi a test súlyát, így a térd és a boka kevésbé hajlik meg, mint sarkon ülve, a gerinc pedig magától egyenes marad.",
    goodFor: ["merev csípővel, akinek a keresztezett lábú ülés nem megy", "derékpanasszal", "hosszabb ülésekhez"],
    props: ["meditációs pad (15-20 cm, kissé előre döntött ülőlap)", "puha alátét a térd és a lábszár alá"],
    watch: [
      "A pad magassága akkor jó, ha a térdedben nincs feszülés, és a lábfej nem nyomódik.",
      "A súly az ülőcsontokon legyen, ne a térden.",
    ],
    avoidIf: ["Térdprotézissel és friss térdsérülésnél válassz széket.", "Ha a lábfej vagy a lábszár zsibbad, emeld a padot, vagy válts helyzetet."],
    caution: "alap",
  },
  {
    slug: "sarkon-ules",
    name: "Sarkon ülés",
    synonyms: ["vadzsrászana", "vajrasana", "szeiza", "seiza", "gyémántülés"],
    summary:
      "Térdelve, a sarkakon ülsz. Rövid ideig sokaknak kényelmes, és a jóga hagyományosan étkezés után is ajánlja, de hosszabb ülésnél a mély térdhajlítás és a lábszár összenyomódása zsibbadást okozhat.",
    goodFor: ["rövid gyakorláshoz", "akinek a térde a mély hajlítást fájdalom nélkül bírja"],
    props: ["párna vagy feltekert takaró a sarkak és a fenék közé", "takaró a lábfej alá"],
    watch: [
      "A párna a sarkak és a fenék között csökkenti a térd hajlítását.",
      "A lábfej felső része alá tegyél takarót, ha a boka nyomódik.",
    ],
    avoidIf: [
      "Térdprotézissel, friss térd- vagy bokasérülésnél ne gyakorold.",
      "Hosszan, párna nélkül ne ülj így: a térdhajlat körüli tartós nyomás a lábszár idegét is nyomhatja.",
    ],
    caution: "alap",
    asana: "vajrasana",
  },
  {
    slug: "hos-ules",
    name: "Hős ülés",
    synonyms: ["vírászana", "virasana"],
    summary: "Térdelve, a lábfejek a combok mellett, a fenék a földön vagy párnán, a lábfejek között. A térdet a sarkon ülésnél is jobban terheli.",
    goodFor: ["mozgékony térddel, rendszeres gyakorlóknak"],
    props: ["magas párna vagy jógatégla a fenék alá", "takaró a lábfej alá"],
    watch: [
      "Mindig ülj alátámasztásra, amíg a fenék kényelmesen és fájdalom nélkül el nem éri a földet.",
      "A lábszár egyenesen hátrafelé mutasson, a lábfej ne forduljon kifelé.",
    ],
    avoidIf: ["Térdfájdalomnál, meniszkuszsérülés után és térdprotézissel kerüld."],
    caution: "fokozott",
    asana: "virasana",
  },
  {
    slug: "fekve",
    name: "Fekve",
    synonyms: ["savászana", "shavasana", "fekvő meditáció", "hanyatt fekve", "oldalt fekve"],
    summary:
      "Hanyatt vagy oldalt fekve. Testpásztázáshoz, relaxációhoz és lefekvés előtti gyakorláshoz természetes választás, ülni nem tudóknak pedig a teljes értékű megoldás. Hátránya, hogy könnyebb elaludni.",
    goodFor: ["testpásztázáshoz és relaxációhoz", "fájdalommal, lábadozás idején", "esti gyakorláshoz"],
    props: ["vékony párna a fej alá", "henger vagy párna a térdek alá (hanyatt fekve)", "takaró, mert nyugalomban hamar lehűl a test"],
    watch: [
      "Hanyatt fekve a térdek alá tett párna tehermentesíti a derekat.",
      "Ha el akarsz kerülni az elalvást, fekhetsz behajlított térddel, talpon, vagy gyakorolj nyitott szemmel.",
    ],
    avoidIf: [
      "Várandósság második felében ne feküdj hosszan a hátadon, mert a méh nyomhatja a nagy visszaeret, és szédülést okozhat: feküdj inkább a bal oldaladra.",
      "Reflux esetén emeld meg a felsőtestet, vagy ülj.",
    ],
    caution: "alap",
    asana: "savasana",
  },
  {
    slug: "allva",
    name: "Állva",
    synonyms: ["álló meditáció", "álló oszlop", "állás"],
    summary:
      "Állva is lehet meditálni: a csikungban és a zen hagyományban ismert, és álmosság ellen, ülőmunka után vagy ülni nem tudóknak is jó választás.",
    goodFor: ["álmosság ellen", "ülőmunka után", "derékpanasszal, ha az ülés fáj"],
    props: ["nincs szükség kellékre; egy szék a közelben, ha megszédülsz"],
    watch: [
      "A talpak csípőszélességben, a térd enyhén hajlított, sosem zárt: a zárt térd akadályozza a vénás visszaáramlást, és ájuláshoz vezethet.",
      "Időnként mozdítsd meg a lábujjaidat és a vádlidat.",
    ],
    avoidIf: ["Szédülésre, alacsony vérnyomásra hajlamosan rövid ideig, szék közelében gyakorolj, vagy ülj."],
    caution: "alap",
  },
];

export const SEATING_PROPS: SeatingProp[] = [
  {
    slug: "ulo-parna",
    name: "Ülőpárna (zafu)",
    synonyms: ["zafu", "meditációs párna", "hajdinahéjas párna"],
    purpose: "Megemeli a medencét a térd fölé, így a derék megtartja természetes ívét. A legtöbb keresztezett lábú üléshez ez az alapkellék.",
    choose: "12-20 cm magas, szilárd, de alakítható töltettel (hajdinahéj vagy kapok). Otthon két-három szorosan összehajtott takaró is megfelel.",
  },
  {
    slug: "alatet",
    name: "Alátét (zabuton)",
    synonyms: ["zabuton", "meditációs matrac"],
    purpose: "Puha, lapos alátét a párna alá: védi a térdet, a bokát és a lábszárat a kemény padlótól.",
    choose: "Egy összehajtott takaró vagy vastagabb jógaszőnyeg is jó, ha elég puha a bokacsontnak.",
  },
  {
    slug: "meditacios-pad",
    name: "Meditációs pad",
    synonyms: ["szeiza-pad", "térdelőpad", "meditációs zsámoly"],
    purpose: "Térdelő üléshez: átveszi a test súlyát, és csökkenti a térd és a boka hajlítását.",
    choose: "15-20 cm magas, kissé előre döntött ülőlappal. Ha a térded vagy a lábfejed nyomódik, magasabb pad kell.",
  },
  {
    slug: "takaro",
    name: "Takaró",
    synonyms: ["pléd", "összehajtott takaró"],
    purpose: "A legsokoldalúbb kellék: emeli az ülést, alátámasztja a térdet, védi a bokát, és melegen tart, mert nyugalomban a test hamar lehűl.",
    choose: "Sűrű szövésű gyapjú- vagy pamuttakaró, amely összehajtva megtartja a formáját.",
  },
  {
    slug: "joga-tegla",
    name: "Jógatégla",
    synonyms: ["jógablokk", "téglák"],
    purpose: "Magas alátámasztás a hős üléshez, illetve a levegőben maradó térd alá.",
    choose: "Parafa vagy sűrű hab; két tégla együtt is használható.",
  },
  {
    slug: "henger",
    name: "Henger (bolster)",
    synonyms: ["bolster", "jógahenger"],
    purpose: "Fekvő gyakorláshoz a térd alá, illetve ülésnél a párna helyett.",
    choose: "Szilárd, nem összenyomódó henger; feltekert takaróval helyettesíthető.",
  },
  {
    slug: "ekparna",
    name: "Ékpárna",
    synonyms: ["ülésék", "ékes ülőpárna"],
    purpose: "Széken ülve a medencét enyhén előre billenti, így a hát támla nélkül is egyenes marad.",
    choose: "Elöl vékonyabb, hátul vastagabb párna; az összehajtott takaró hátsó szélének kétszer hajtása is ugyanezt adja.",
  },
];

export const SEATING_SITUATIONS: SeatingSituation[] = [
  {
    slug: "merev-csipo",
    title: "Merev a csípőd",
    text: "Ha a térd keresztezett lábú ülésben a levegőben marad, a csípő kifelé forgatása korlátozott. Ilyenkor ne a térdet erőltesd: emeld az ülést, vagy térdelj.",
    recommended: ["terdelo-pad", "szek", "burmai-ules"],
    avoid: ["felig-lotusz", "lotusz", "hos-ules"],
  },
  {
    slug: "terdpanasz",
    title: "Fáj a térded, vagy térdsérülésed volt",
    text: "A mély térdhajlítás és a térd csavarása terheli a meniszkuszt. A székben a térd derékszögben pihen, csavaró erő nélkül.",
    recommended: ["szek", "fal-mellett", "fekve"],
    avoid: ["lotusz", "felig-lotusz", "hos-ules", "sarkon-ules"],
  },
  {
    slug: "derekpanasz",
    title: "Fáj a derekad, vagy porckorongsérved van",
    text: "Alacsony, kigömbölyített hátú ülésben a porckorongokra nagyobb nyomás jut. Magasabb ülés, széken ékpárna vagy térdelőpad segít; ha ülve is fáj, feküdj vagy állj.",
    recommended: ["szek", "terdelo-pad", "fekve", "allva"],
    avoid: ["torokules-parnan"],
  },
  {
    slug: "protezis",
    title: "Csípő- vagy térdprotézised van",
    text: "A csípőprotézis után sokáig érvényes, hogy a csípő ne hajoljon 90 foknál jobban, és a lábak ne keresztezzék egymást; térdprotézissel a térdelés gyakran nem lehetséges. Az orvosod vagy a gyógytornászod szabályai az irányadók.",
    recommended: ["szek", "fekve", "allva"],
    avoid: ["torokules-parnan", "burmai-ules", "szvasztikaszana-sziddhaszana", "felig-lotusz", "lotusz", "sarkon-ules", "hos-ules", "terdelo-pad"],
  },
  {
    slug: "csontritkulas",
    title: "Csontritkulásod van",
    text: "Csontritkulásnál a kigömbölyített hátú, előrehajló helyzet a csigolyákat terheli. Válassz egyenes hátat támogató ülést, és kerüld a földről felállást segítség nélkül, ha az egyensúlyod bizonytalan.",
    recommended: ["szek", "fal-mellett", "fekve"],
    avoid: ["lotusz", "hos-ules"],
  },
  {
    slug: "varandossag",
    title: "Várandós vagy",
    text: "A szalagok lazábbak, ezért ne nyújts a megszokott határon túl. A második felében a hosszú hanyatt fekvés helyett feküdj a bal oldaladra, és a széken ülés is mindig jó választás.",
    recommended: ["szek", "fal-mellett", "terdelo-pad"],
    avoid: ["lotusz", "hos-ules"],
  },
  {
    slug: "zsibbado-lab",
    title: "Hamar elzsibbad a lábad",
    text: "A zsibbadást többnyire az ideg vagy az erek összenyomódása okozza a térdhajlatban vagy a lábszár külső oldalán. Emeld az ülést, válts gyakrabban helyzetet, és zsibbadó lábra ne állj rá hirtelen: előbb mozgasd át, várd meg, hogy visszatérjen az érzés. Ha felállás után néhány perccel is zsibbad a lábad, vagy nem tudod a lábfejed felemelni (járás közben a lábujjaid leérnek), ne ülj többet így, és fordulj orvoshoz: ez a térd alatt futó ideg nyomási sérülésének jele lehet.",
    recommended: ["szek", "terdelo-pad", "burmai-ules"],
    avoid: ["sarkon-ules", "lotusz"],
  },
];
