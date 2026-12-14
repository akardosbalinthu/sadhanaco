/**
 * A jógastílusok gyűjteménye (2026. december 13.): a ma tanított fő jógastílusok rövid, tényszerű bemutatása.
 * Csak nyilvánosan dokumentált adat (alapító, keletkezés, jellemzők). Bálint döntése: vitatott ügyek (perek,
 * visszaélési vádak) nem szerepelnek; a Bikram-stílus az ászanagyűjteménnyel összhangban csak a „forró jóga”
 * általános tételében, név nélkül. Gyakorlási útmutatót, óravázlatot nem ad.
 * Ellenőrzés: npx tsx scripts/check-yoga-styles.ts
 */

export type StyleTempo = "lassu" | "kozepes" | "dinamikus";
export type StyleGoal = "nyugalom" | "ero" | "hajlekonysag" | "pontossag" | "legzes-meditacio" | "kozosseg";

export const STYLE_TEMPOS: Record<StyleTempo, string> = {
  lassu: "Lassú, csendes",
  kozepes: "Közepes tempó",
  dinamikus: "Dinamikus, folyamatos",
};

export const STYLE_GOALS: Record<StyleGoal, string> = {
  nyugalom: "Nyugalom, ellazulás",
  ero: "Erő és állóképesség",
  hajlekonysag: "Hajlékonyság",
  pontossag: "Pontos testtartás",
  "legzes-meditacio": "Légzés és meditáció",
  kozosseg: "Játék, kapcsolódás",
};

export type StyleLink = { label: string; href: string };

export type YogaStyle = {
  slug: string;
  name: string;
  /** Más nevek, ahogy az órarendekben előfordul. */
  aka?: string;
  /** Alapító, hely, idő, röviden. */
  origin: string;
  /** Mi jellemzi, két-három mondatban. */
  character: string;
  /** Mire épül általában egy óra (általános leírás, nem óravázlat). */
  classes: string;
  tempo: StyleTempo;
  /** Fizikai igénybevétel: 1 enyhe, 2 közepes, 3 erős. */
  intensity: 1 | 2 | 3;
  goals: StyleGoal[];
  /** Kinek ajánlják jellemzően. */
  suits: string;
  /** Mire figyelj. */
  caution: string;
  links?: StyleLink[];
};

export const YOGA_STYLES: YogaStyle[] = [
  {
    slug: "hatha",
    name: "Hatha jóga",
    origin:
      "A testhelyzetekre és a légzésre épülő jóga gyűjtőneve. A középkori hatha-kézikönyvekből (például a Hatha-jóga-pradípikából, 15. század) ered; ma a legtöbb testhelyzetes jógastílus ebből a hagyományból nőtt ki.",
    character:
      "Az órarendekben a „hatha” többnyire kiegyensúlyozott, közepes tempójú órát jelent, ahol a helyzeteket egyenként veszik fel és tartják ki, légzőgyakorlattal és záró ellazulással.",
    classes: "Ráhangolódás, bemelegítés, álló, ülő és fekvő helyzetek, légzőgyakorlat, záró relaxáció.",
    tempo: "kozepes",
    intensity: 2,
    goals: ["hajlekonysag", "nyugalom", "legzes-meditacio"],
    suits: "Kezdőknek jó kiindulópont, és annak, aki kiegyensúlyozott, nem túl megterhelő gyakorlást keres.",
    caution: "A név tartalma oktatónként nagyon eltér; érdemes megkérdezni, milyen tempójú az óra.",
    links: [
      { label: "A Hatha-jóga-pradípiká ászanái", href: "/asanak?sorozat=hatha-pradipika" },
      { label: "Hatha-jóga a Fogalomtárban", href: "/fogalomtar/hatha-joga" },
    ],
  },
  {
    slug: "astanga-vinyasza",
    name: "Astanga vinjásza jóga",
    aka: "Ashtanga, Mysore-stílus",
    origin:
      "K. Pattabhi Jois tanította Mysore-ban (India), T. Krishnamacharya tanítványaként; az intézetét 1948-ban alapította. A nyugati világban az 1970-es évektől terjedt el.",
    character:
      "Rögzített sorrendű sorozatokra épül, amelyekben a mozdulatokat a légzés köti össze (vinjásza). Mindig ugyanazt a sorrendet gyakorolják, és csak az előző helyzet biztos ismerete után lépnek tovább.",
    classes:
      "Napüdvözletek, álló sorozat, az első sorozat helyzetei, záró sorozat. A „Mysore-stílusú” órán mindenki a saját tempójában gyakorol, az oktató egyénileg segít.",
    tempo: "dinamikus",
    intensity: 3,
    goals: ["ero", "hajlekonysag", "legzes-meditacio"],
    suits: "Annak, aki szereti a rendszerességet és a fizikai kihívást, és hosszú távon építené a gyakorlását.",
    caution: "Fizikailag megterhelő; kezdőként rövidített sorozattal, tapasztalt oktatóval érdemes indulni. Ízületi panasznál jelezd az oktatónak.",
    links: [
      { label: "Az astanga sorozatai az Ászanák Gyűjteményében", href: "/asanak?sorozat=astanga-elso" },
      { label: "Astanga napüdvözlet", href: "/asanak?sorozat=astanga-napudvozlet" },
    ],
  },
  {
    slug: "vinyasza",
    name: "Vinjásza jóga",
    aka: "Vinyasa flow, flow jóga",
    origin: "Az astanga vinjászából fejlődött ki az 1980-as, 1990-es években, főként az Egyesült Államokban; nincs egyetlen alapítója.",
    character:
      "A helyzetek a légzés ritmusára, folyamatosan követik egymást, de az astangától eltérően a sorrend óráról órára változik. Gyakran zenével tartják.",
    classes: "Bemelegítés, napüdvözlet-változatok, változó álló és egyensúlyozó sorozatok, levezetés, relaxáció.",
    tempo: "dinamikus",
    intensity: 3,
    goals: ["ero", "hajlekonysag"],
    suits: "Annak, aki mozgásos, változatos, kissé edzésszerű órát keres.",
    caution: "A gyors váltásoknál könnyebb rossz helyzetben terhelni az ízületeket; kezdőként válassz kezdő szintű órát.",
    links: [{ label: "A napüdvözlet a hatha-hagyományban", href: "/asanak?sorozat=hatha-szurja-namaszkar" }],
  },
  {
    slug: "iyengar",
    name: "Iyengar jóga",
    origin:
      "B. K. S. Iyengar (1918-2014) dolgozta ki Punában (India), szintén Krishnamacharya tanítványaként. Light on Yoga (A jóga fényében) című könyve 1966-ban jelent meg, és a modern jóga egyik alapművévé vált.",
    character:
      "A pontos testtartásra és a helyzetek hosszabb kitartására figyel. Kellékeket (téglát, hevedert, takarót, széket, falat) használ, hogy mindenki a saját testéhez igazítva vehesse fel a helyzeteket.",
    classes: "Kevesebb helyzet, hosszabb kitartással, részletes útmutatással; a helyzetek gyakran kellékkel módosítva.",
    tempo: "lassu",
    intensity: 2,
    goals: ["pontossag", "hajlekonysag", "ero"],
    suits: "Annak, aki alaposan szeretné megérteni a helyzeteket, és sérülés vagy mozgáskorlátozottság mellett is biztonságosan gyakorolna.",
    caution: "Az oktatóképzés hosszú és szabályozott; érdemes képesített Iyengar-oktatót keresni.",
    links: [{ label: "Iyengar-helyzetek az Ászanák Gyűjteményében", href: "/asanak?hagyomany=iyengar" }],
  },
  {
    slug: "viniyoga",
    name: "Viniyoga, egyénre szabott jóga",
    origin:
      "T. Krishnamacharya kései tanítására épül, amelyet fia, T. K. V. Desikachar (1938-2016) adott tovább Csennaiban; a Krishnamacharya Yoga Mandiram 1976-ban alakult.",
    character:
      "A gyakorlást az egyén életkorához, testéhez és céljához igazítják. A légzés és a mozdulat összehangolása, az ismétlés és a helyzetek módosítása központi.",
    classes: "Gyakran egyéni órák; csoportban lassú, légzéshez kötött ismétlések, légzőgyakorlat és csendes ülés.",
    tempo: "lassu",
    intensity: 1,
    goals: ["legzes-meditacio", "nyugalom"],
    suits: "Annak, aki egyéni figyelmet, terápiás szemléletet vagy kíméletes gyakorlást keres.",
    caution: "Ritkábban érhető el csoportos óraként.",
  },
  {
    slug: "sivananda",
    name: "Sivánanda jóga",
    origin:
      "Swami Sivánanda (1887-1963) tanítását tanítványa, Swami Vishnudevananda vitte nyugatra; az első Sivánanda jóga védánta központ 1959-ben nyílt Montrealban.",
    character:
      "Kötött felépítésű óra tizenkét alapászanával, légzőgyakorlattal és ellazulással. Az öt alapelve: helyes testgyakorlás, légzés, ellazulás, táplálkozás, valamint pozitív gondolkodás és meditáció.",
    classes: "Napüdvözlet, a tizenkét alapászana állandó sorrendben, köztük rövid pihenőkkel, légzőgyakorlat, záró relaxáció.",
    tempo: "kozepes",
    intensity: 2,
    goals: ["nyugalom", "hajlekonysag", "legzes-meditacio"],
    suits: "Annak, aki kiszámítható, ismétlődő szerkezetű, kiegyensúlyozott órát keres.",
    caution: "A tizenkét alapászana között fordított helyzetek is vannak (fejállás, vállállás); ezeket csak fokozatosan, szükség esetén kihagyva érdemes gyakorolni.",
    links: [{ label: "A sivánanda jóga 12 alapászanája", href: "/asanak?sorozat=hatha-sivananda" }],
  },
  {
    slug: "satyananda",
    name: "Satyananda jóga",
    aka: "Bihari jógaiskola",
    origin: "Swami Satyananda Saraswati (1923-2009), Swami Sivánanda tanítványa alapította a Bihari Jógaiskolát (Munger, India) 1964-ben.",
    character:
      "A testhelyzetek mellett nagy hangsúlyt kap a légzés, a koncentráció és a relaxáció. A jóga nidrá mai, elterjedt formája ebből az iskolából származik.",
    classes: "Ászanák, légzőgyakorlat, koncentrációs gyakorlat és vezetett relaxáció.",
    tempo: "lassu",
    intensity: 1,
    goals: ["nyugalom", "legzes-meditacio"],
    suits: "Annak, aki a mozgás mellett a relaxációra és a figyelem gyakorlására is vágyik.",
    caution: "Az iskola kiadványai haladó tisztító- és légzőgyakorlatokat is leírnak; ezeket csak tapasztalt oktató mellett érdemes kipróbálni.",
    links: [{ label: "Jóga nidrá a Meditációk Gyűjteményében", href: "/meditaciok/joga-nidra" }],
  },
  {
    slug: "kundalini",
    name: "Kundaliní jóga",
    origin: "Az 1960-as évek végétől Jógi Bhadzsan tanította az Egyesült Államokban, 1969-től saját szervezetben; a név a hatha- és tantrikus szövegek kundaliní fogalmára utal.",
    character:
      "Az órák rögzített gyakorlatsorokra (krijákra) épülnek, amelyekben mozgás, erőteljes légzés, mantraéneklés és meditáció váltja egymást.",
    classes: "Ráhangolódó mantra, bemelegítés, egy krija, relaxáció, meditáció, záró ének.",
    tempo: "kozepes",
    intensity: 2,
    goals: ["legzes-meditacio", "kozosseg"],
    suits: "Annak, aki a mozgást énekkel, légzéssel és meditációval együtt szeretné gyakorolni.",
    caution:
      "Gyakoriak benne az erőteljes, gyors légzések (például a tűzlégzés), amelyek szédülést okozhatnak; várandósság, magas vérnyomás, szívbetegség, epilepszia és pánikbetegség esetén előbb kérdezd meg az orvosodat.",
    links: [
      { label: "Kundaliní a Fogalomtárban", href: "/fogalomtar/kundalini" },
      { label: "A Légzéstechnikák Gyűjteménye", href: "/legzestechnikak" },
    ],
  },
  {
    slug: "jin",
    name: "Jin jóga",
    aka: "Yin yoga",
    origin:
      "Az 1970-es, 1980-as években Paulie Zink taoista alapú gyakorlataiból indult, Paul Grilley és Sarah Powers fejlesztette tovább; Grilley könyve 2002-ben jelent meg.",
    character:
      "Kevés, többnyire ülő és fekvő helyzet, izomerő nélkül, ellazult testtel, percekig kitartva. A cél a lassú, csendes nyúlás és a figyelem befelé fordítása.",
    classes: "Négy-nyolc helyzet, egyenként három-öt percig kitartva, köztük rövid pihenőkkel, csendben vagy halk zenével.",
    tempo: "lassu",
    intensity: 1,
    goals: ["hajlekonysag", "nyugalom"],
    suits: "Annak, aki pörgős napok mellé csendes ellensúlyt, vagy dinamikus mozgás mellé lassú kiegészítést keres.",
    caution:
      "A hosszú kitartásnál könnyű túlnyújtani; éles vagy szúró fájdalomnál azonnal lazíts. Túlmozgékony ízületeknél, friss sérülésnél óvatosan.",
  },
  {
    slug: "restorativ",
    name: "Restoratív jóga",
    aka: "Regeneráló jóga",
    origin: "Az Iyengar-hagyományból nőtt ki; Judith Hanson Lasater, Iyengar tanítványa tette ismertté az 1990-es években (Relax and Renew, 1995).",
    character:
      "Teljesen alátámasztott, kényelmes helyzetek párnákkal, takarókkal, hengerpárnákkal, hosszan, akár tíz-húsz percig. Nincs benne nyújtás vagy erőkifejtés.",
    classes: "Néhány alátámasztott helyzet hosszan, csendben, gyakran vezetett relaxációval.",
    tempo: "lassu",
    intensity: 1,
    goals: ["nyugalom"],
    suits: "Kimerültségben, betegség vagy megterhelő időszak után, idősebbeknek, és bárkinek, aki pihenésre vágyik.",
    caution: "Nagyon kíméletes; a hosszú fekvés előtt jelezd, ha hát- vagy derékpanaszod van, hogy jó alátámasztást kapj.",
    links: [{ label: "Hullapóz az Ászanák Gyűjteményében", href: "/asanak/savasana" }],
  },
  {
    slug: "forro-joga",
    name: "Forró jóga",
    aka: "Hot yoga",
    origin: "Gyűjtőnév: a fűtött, többnyire 35-40 fokos teremben tartott jógaórák az 1970-es évektől terjedtek el.",
    character:
      "A meleg teremben a test gyorsan átmelegszik, és bőségesen izzad. A sorozat stúdiónként eltér, gyakran vinjásza vagy állandó sorozat.",
    classes: "Változó: állandó sorozat vagy vinjásza, fűtött teremben.",
    tempo: "kozepes",
    intensity: 3,
    goals: ["ero", "hajlekonysag"],
    suits: "Egészséges, edzett felnőtteknek, akik bírják a meleget.",
    caution:
      "A hőség megterheli a keringést: kiszáradás, szédülés, ájulás előfordulhat. Várandósság alatt ne gyakorolj fűtött teremben, mert a test túlmelegedése a magzatra is kockázatos. Szív- és érrendszeri betegség, alacsony vagy magas vérnyomás, illetve hőérzékenységet okozó gyógyszer szedése esetén előbb kérdezd meg az orvosodat. Igyál előtte és utána, és ha fejfájást, hányingert, zavartságot érzel, vagy megszűnik a verejtékezésed, azonnal hagyd el a termet, és hűtsd le magad.",
  },
  {
    slug: "power",
    name: "Power jóga",
    origin:
      "Az 1990-es években alakult ki az Egyesült Államokban, az astangára építve; Beryl Bender Birch Power Yoga című könyve 1995-ben jelent meg, Bryan Kest is ezzel a névvel tanított.",
    character: "Erőteljes, edzésszerű vinjásza-gyakorlás, rögzített sorrend nélkül, az erő és az állóképesség fejlesztésére összpontosítva.",
    classes: "Bemelegítés, gyors napüdvözletek, erőt igénylő álló és kartámaszos helyzetek, levezetés.",
    tempo: "dinamikus",
    intensity: 3,
    goals: ["ero"],
    suits: "Sportos, fitt felnőtteknek, akik edzésként is tekintenek a jógára.",
    caution: "Kezdőknek megterhelő lehet; a gyors tempóban figyelj az ízületekre, és pihenj, ha kell.",
  },
  {
    slug: "jivamukti",
    name: "Jivamukti jóga",
    origin: "Sharon Gannon és David Life alapította 1984-ben New Yorkban.",
    character:
      "Vinjásza-alapú, zenével kísért óra, amelyben a mozgás mellett éneklés, meditáció és a jóga filozófiájából vett havi téma is szerepel. Az etikai elvek, például az erőszakmentesség, hangsúlyosak.",
    classes: "Ének, havi téma, vinjásza sorozat, relaxáció, meditáció.",
    tempo: "dinamikus",
    intensity: 2,
    goals: ["ero", "legzes-meditacio", "kozosseg"],
    suits: "Annak, aki a dinamikus mozgást a jóga filozófiájával és énekkel együtt keresi.",
    caution: "Közepesen megterhelő; kezdőként nyitott, kezdő szintű órával érdemes indulni.",
  },
  {
    slug: "integral",
    name: "Integrál jóga",
    origin: "Swami Satchidananda (1914-2002), Swami Sivánanda tanítványa alapította az Integrál Jóga Intézetet 1966-ban New Yorkban.",
    character: "Szelíd hatha-óra, amely a testhelyzeteket légzőgyakorlattal, relaxációval, énekkel és meditációval egészíti ki.",
    classes: "Ászanák, mély relaxáció, légzőgyakorlat, rövid meditáció.",
    tempo: "lassu",
    intensity: 1,
    goals: ["nyugalom", "legzes-meditacio"],
    suits: "Kezdőknek és annak, aki szelíd, kiegyensúlyozott gyakorlást keres.",
    caution: "Kevés helyen érhető el külön óraként.",
  },
  {
    slug: "joga-terapia",
    name: "Jógaterápia",
    aka: "Terápiás jóga",
    origin: "Nem egy stílus, hanem alkalmazási terület: a jóga eszközeinek egészségi célra szabott, egyéni vagy kiscsoportos használata.",
    character:
      "A gyakorlatokat egy adott panaszhoz (például derékfájás, mozgáskorlátozottság) igazítják, gyakran egészségügyi szakemberrel együttműködve.",
    classes: "Egyéni felmérés után személyre szabott, többnyire kíméletes gyakorlás.",
    tempo: "lassu",
    intensity: 1,
    goals: ["pontossag", "nyugalom"],
    suits: "Annak, aki valamilyen panasz mellett, egyéni figyelemmel szeretne gyakorolni.",
    caution:
      "A „jógaterapeuta” megnevezés nem mindenhol szabályozott; kérdezz rá a képzettségre, és orvosi kezelést ne helyettesíts vele.",
  },
  {
    slug: "varandos",
    name: "Várandós jóga",
    aka: "Kismama jóga, prenatális jóga",
    origin: "Gyűjtőnév a várandósságra szabott jógaórákra.",
    character:
      "A várandósság hetéhez igazított, kíméletes helyzetek, a hason fekvés, a mély csavarások és a megterhelő hasizommunka nélkül; légzés és relaxáció.",
    classes: "Kíméletes mozgás, támasztott helyzetek, légzés, relaxáció; gyakran beszélgetés a csoporttal.",
    tempo: "lassu",
    intensity: 1,
    goals: ["nyugalom", "legzes-meditacio", "kozosseg"],
    suits: "Várandósoknak, a kezelőorvos vagy szülésznő jóváhagyásával.",
    caution:
      "Csak a kezelőorvos jóváhagyásával, várandós jógára képzett oktatóval. Vérzés, fájdalom, szédülés vagy magzatmozgás-változás esetén azonnal állj meg, és hívd az orvost.",
  },
  {
    slug: "szekjoga",
    name: "Székjóga",
    aka: "Ülő jóga",
    origin: "Gyűjtőnév a széken ülve vagy széket támasztékul használva végzett jógaórákra; Iyengar a széket kellékként is használta.",
    character: "A helyzeteket széken ülve vagy a székbe kapaszkodva végzik, így a talajra lemenés és felállás nélkül is lehet gyakorolni.",
    classes: "Ülő és széktámaszos helyzetek, légzés, rövid relaxáció.",
    tempo: "lassu",
    intensity: 1,
    goals: ["hajlekonysag", "nyugalom"],
    suits: "Idősebbeknek, mozgáskorlátozottaknak, irodai szünetekre és bárkinek, akinek nehéz a földre lemenni.",
    caution: "Stabil, nem guruló széket használj, és a csúszásmentes aljzatra figyelj.",
    links: [{ label: "Ülés és kellékek", href: "/tudastar/ules" }],
  },
  {
    slug: "akrojoga",
    name: "Akrojóga",
    aka: "AcroYoga",
    origin: "Jason Nemer és Jenny Sauer-Klein alapította 2003-ban San Franciscóban; az akrobatika, a jóga és a thai masszázs elemeit ötvözi.",
    character: "Páros vagy hármas gyakorlás: az egyik fél (bázis) a földön fekve emeli és egyensúlyozza a másikat (repülő), egy harmadik (vigyázó) biztosít.",
    classes: "Bemelegítés, páros egyensúlygyakorlatok, emelések, a végén gyakran terápiás, masszázsszerű rész.",
    tempo: "kozepes",
    intensity: 3,
    goals: ["kozosseg", "ero"],
    suits: "Annak, aki játékos, bizalomra és együttműködésre épülő mozgást keres.",
    caution: "Esés és sérülés kockázata van; csak vigyázóval, képzett oktató mellett, és ne vállalj olyan emelést, amelyben bizonytalan vagy.",
  },
  {
    slug: "legijoga",
    name: "Légijóga",
    aka: "Aerial yoga, antigravity jóga",
    origin: "A 2000-es években alakult ki; Christopher Harrison mennyezetre függesztett selyemhintás módszere (AntiGravity) tette ismertté.",
    character: "A helyzeteket mennyezetről lelógó, teherbíró selyemkendőben végzik, amely tartja a testsúly egy részét; sok benne a fordított helyzet.",
    classes: "Bemelegítés, helyzetek a kendőben, fordított és függő helyzetek, relaxáció a kendőben fekve.",
    tempo: "kozepes",
    intensity: 2,
    goals: ["kozosseg", "hajlekonysag", "ero"],
    suits: "Annak, aki játékos, újszerű mozgást keres, és jól bírja a fejjel lefelé lógást.",
    caution:
      "A sok fordított helyzet miatt magas vérnyomás, zöldhályog, szívbetegség, várandósság és friss fej- vagy nyaksérülés esetén nem ajánlott.",
  },
];

export function getYogaStyle(slug: string): YogaStyle | undefined {
  return YOGA_STYLES.find((s) => s.slug === slug);
}
