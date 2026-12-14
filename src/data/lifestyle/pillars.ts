import type { LifestylePillar } from "@/types/lifestyle";

/**
 * Az életmódorvoslás hat pillére (2026. december 13.). A sorrend az Életmód-térképével azonos.
 * Szabály: orvosnak nem nevezzük magunkat, gyógyítást nem ígérünk; minden állításnál forrás.
 */
export const LIFESTYLE_PILLARS: LifestylePillar[] = [
  {
    id: "taplalkozas",
    slug: "taplalkozas",
    name: "Táplálkozás",
    tagline: "Sok zöldség, gyümölcs, hüvelyes és teljes értékű gabona, kevés erősen feldolgozott étel.",
    intro:
      "Az életmódorvoslás nem diétát ajánl, hanem egy étkezési mintázatot, amelyet hosszú távon is meg lehet tartani: a tányér nagyobb része növényi eredetű, kevéssé feldolgozott étel. A legtöbb kutatás nem egyetlen tápanyagról, hanem erről a mintázatról szól.\n\nA nagy összefoglaló vizsgálatokban a több zöldség és gyümölcs kisebb szív- és érrendszeri kockázattal járt együtt (Aune és mtsai, 2017), a több rost és teljes értékű gabona szintén (Reynolds és mtsai, 2019). Az erősen feldolgozott ételek nagy aránya ezzel szemben sok kedvezőtlen egészségi kimenettel járt együtt (Lane és mtsai, 2024), és egy kórházi kísérletben ugyanannyi kínált kalória mellett is többet ettek belőlük a résztvevők (Hall és mtsai, 2019).\n\nA legtöbb adat megfigyeléses vizsgálatból származik, ezért óvatosan fogalmazunk: együttjárásról beszélünk, nem bizonyított okról. Az irány viszont évtizedek óta következetes, és a szakmai ajánlások is erre épülnek.",
    recommendations: [
      { text: "Naponta legalább 400 gramm, nagyjából öt adag zöldség és gyümölcs (a burgonyafélék nélkül).", source: "WHO: Healthy diet, tájékoztató (2020)" },
      { text: "A hozzáadott cukor legfeljebb a napi energiabevitel 10 százaléka, még jobb, ha 5 százalék alatt marad.", source: "WHO: Sugars intake for adults and children, irányelv (2015)" },
      { text: "Napi 5 grammnál kevesebb só, ami kb. egy lapos teáskanálnyi.", source: "WHO: Healthy diet, tájékoztató (2020)" },
      { text: "Naponta legalább 25 gramm élelmi rost, elsősorban teljes értékű gabonából, hüvelyesekből, zöldségből és gyümölcsből.", source: "WHO: Carbohydrate intake for adults and children, irányelv (2023)" },
    ],
    research: ["aune-2017", "reynolds-2019", "lane-2024", "hall-2019", "estruch-2018"],
    myths: [
      { claim: "Létezik egyetlen legjobb étrend.", answer: "Több étkezési mintázat is jól teljesít a kutatásokban (például a mediterrán és a növényi alapú). A közös bennük: sok növény, kevés erősen feldolgozott étel. A legjobb az, amelyet hosszú távon tartani tudsz." },
      { claim: "A méregtelenítő kúrák kitisztítják a szervezetet.", answer: "A méregtelenítést a máj és a vese végzi, folyamatosan. A léböjtök és a méregtelenítő kúrák hatására nincs megbízható bizonyíték." },
      { claim: "Ha egészséges vagyok, mindegy, mit eszem.", answer: "Az étkezés hatása évek alatt adódik össze, ezért a mai szokások a későbbi kockázatot formálják. Nem a tökéletesség számít, hanem az irány." },
    ],
    yoga:
      "A jóga hagyománya mértékletes, egyszerű étkezést ajánl, és a figyelmes evés gyakorlata ma is az egyik legjobban kutatott terület, ahol a meditáció és a táplálkozás találkozik. A lassabb, figyelmesebb evés segíthet észrevenni a jóllakottság jeleit. Evészavar esetén előbb szakemberrel beszélj.",
  },
  {
    id: "mozgas",
    slug: "mozgas",
    name: "Mozgás",
    tagline: "Heti 150-300 perc közepes intenzitású mozgás, két nap izomerősítés, és kevesebb egyhuzamban töltött ülés.",
    intro:
      "A mozgás az életmódorvoslás egyik legjobban alátámasztott pillére. A WHO 2020-as irányelve szerint minden mozgás többet ér a semminél, és a több mozgás általában több egészségi haszonnal jár (Bull és mtsai, 2020).\n\nA napi lépésszám növelésével fokozatosan csökkent a halálozási kockázat, egy életkortól függő szintig (Paluch és mtsai, 2022). A heti 30-60 perc izomerősítés önmagában is kisebb kockázattal járt (Momma és mtsai, 2022). A sok üléssel járó kockázatot a napi kb. egy óra közepes intenzitású mozgás ellensúlyozta (Ekelund és mtsai, 2016).\n\nA mozgás a lelki állapotra is hat: egy nagy ernyő-áttekintés szerint közepes mértékben csökkentette a depresszió, a szorongás és a lelki megterhelés tüneteit (Singh és mtsai, 2023).",
    recommendations: [
      { text: "Felnőtteknek hetente 150-300 perc közepes intenzitású (például tempós séta) vagy 75-150 perc erős intenzitású mozgás.", source: "WHO: Irányelvek a fizikai aktivitásról és az ülő életmódról (2020)" },
      { text: "Hetente legalább két nap izomerősítő mozgás, amely minden nagy izomcsoportot megdolgoztat.", source: "WHO: Irányelvek a fizikai aktivitásról és az ülő életmódról (2020)" },
      { text: "65 év felett heti háromszor egyensúlyfejlesztő mozgás is, az elesések megelőzésére.", source: "WHO: Irányelvek a fizikai aktivitásról és az ülő életmódról (2020)" },
      { text: "Az ülés idejét érdemes csökkenteni, és könnyű mozgással megtörni.", source: "WHO: Irányelvek a fizikai aktivitásról és az ülő életmódról (2020)" },
    ],
    research: ["bull-2020", "paluch-2022", "momma-2022", "ekelund-2016", "singh-2023"],
    myths: [
      { claim: "Csak az számít, ha legalább 30 percet egyben edzek.", answer: "A 2020-as WHO-irányelv már nem ír elő minimális időtartamot: a rövid mozgások is összeadódnak." },
      { claim: "Ha reggel edzettem, a nap többi részében nyugodtan ülhetek.", answer: "Az edzés sokat ellensúlyoz, de a hosszú, megszakítás nélküli ülés megtörése önálló ajánlás." },
      { claim: "Az izomerősítés csak a fiataloknak és a sportolóknak való.", answer: "Az irányelv minden korosztálynak ajánlja; idősebb korban az izomerő megőrzése különösen fontos." },
    ],
    yoga:
      "Az ászanagyakorlás a mozgékonyságot, az egyensúlyt és az izomerőt is fejlesztheti, idősebb korban az egyensúlyt és a mozgásképességet is javította (Youkhana és mtsai, 2016). Az aerob mozgást (séta, kerékpározás, úszás) azonban a legtöbb jógaóra nem pótolja: a kettő jól kiegészíti egymást.",
  },
  {
    id: "alvas",
    slug: "alvas",
    name: "Alvás",
    tagline: "Felnőttként rendszeresen legalább 7 óra alvás, lehetőleg mindennap hasonló időben.",
    intro:
      "Az alvás alatt rendeződik az emlékezet, regenerálódik a test, és szabályozódik az anyagcsere és az immunrendszer. Az amerikai alvásorvosi és alváskutató társaságok konszenzusa szerint felnőtteknek rendszeresen legalább 7 óra alvás ajánlott (Watson és mtsai, 2015).\n\nA nagy követéses vizsgálatokban a tartósan rövid és a nagyon hosszú alvás is nagyobb halálozási kockázattal járt együtt (Cappuccio és mtsai, 2010); a hosszú alvás azonban gyakran inkább egy betegség jele, mint oka.\n\nAz alvásra sok minden hat, amit a nap folyamán teszünk: a reggeli fény, a koffein időzítése (Drake és mtsai, 2013), az esti képernyő (Chang és mtsai, 2015) és az alkohol (Ebrahim és mtsai, 2013). Tartós álmatlanságban az első választandó módszer a kognitív viselkedésterápia (Trauer és mtsai, 2015).",
    recommendations: [
      { text: "Felnőtteknek rendszeresen legalább 7 óra alvás éjszakánként.", source: "AASM és SRS közös konszenzusa (2015)" },
      { text: "Rendszeres lefekvési és felkelési idő, hétvégén is.", source: "AASM: alvásegészségi ajánlások" },
      { text: "Krónikus álmatlanságban elsőként kognitív viselkedésterápia (CBT-I), gyógyszer csak utána vagy mellette.", source: "American College of Physicians irányelve (2016)" },
    ],
    research: ["watson-2015", "cappuccio-2010", "trauer-2015", "chang-2015", "drake-2013"],
    myths: [
      { claim: "Az alvást hétvégén be lehet pótolni.", answer: "Egy hosszabb alvás enyhíti az álmosságot, de a rendszertelen alvásidő a belső órát is elállítja. A hétvégi „pótlás” nem helyettesíti a rendszeres, elegendő alvást." },
      { claim: "Egy pohár bor segít az alvásban.", answer: "Az alkohol segíthet elaludni, de az éjszaka második felében több az ébredés, és kevesebb a REM-alvás (Ebrahim és mtsai, 2013)." },
      { claim: "Aki keveset alszik, az hozzászokik.", answer: "A szubjektív álmosság csökkenhet, de a laboratóriumi mérésekben a figyelem és a reakcióidő tartós alvásmegvonás alatt is romlik." },
    ],
    yoga:
      "Lefekvés előtt a lassú, megnyújtott kilégzésű légzés és a fekve végzett, vezetett relaxáció (például a jóga nidrá) segíthet lecsendesedni. Ezek az alvás feltételeit javíthatják, de tartós álmatlanságban nem helyettesítik a szakember által vezetett kezelést.",
  },
  {
    id: "stressz",
    slug: "stresszkezeles",
    name: "Stresszkezelés",
    tagline: "A stressz a test természetes válasza; a cél a megterhelés utáni visszarendeződés, nem a stressz teljes elkerülése.",
    intro:
      "A stresszválasz rövid távon védelmet ad: mozgósítja az energiát, élesíti a figyelmet. Ha azonban tartósan vagy túl gyakran kapcsol be, és nincs elég idő a visszarendeződésre, a terhelés a szervezet többféle rendszerében is lerakódhat. Ezt írja le az allosztatikus terhelés modellje (McEwen, 1998).\n\nAz életmódorvoslásban a stresszkezelés két irányból történik: a terhelés forrásainak csökkentésével (ahol lehetséges), és a visszarendeződés képességének edzésével. Ez utóbbira a legtöbbet kutatott eszközök a lassú légzés, a meditációs programok, a mozgás és a természetben töltött idő.\n\nA lassú légzés gyakorlás közben és utána is növelte a vagális aktivitást tükröző mutatókat (Laborde és mtsai, 2022). A meditációs programok kis és mérsékelt mértékben csökkentették a szorongást és a depressziót (Goyal és mtsai, 2014), egészséges felnőtteknél a stresszt is (Khoury és mtsai, 2015).",
    recommendations: [
      { text: "Rendszeres, rövid visszarendeződési szünetek napközben is, ne várj velük a nap végéig.", source: "Életmódorvoslási gyakorlat (American College of Lifestyle Medicine)" },
      { text: "Kevésbé súlyos depresszióban a csoportos mozgásprogram és a mindfulness- vagy meditációs csoport is választható kezelés, szakember irányításával.", source: "NICE: Depresszió felnőttkorban, irányelv (2022)" },
    ],
    research: ["mcewen-1998", "laborde-2022", "goyal-2014", "khoury-2015", "manzoni-2008"],
    myths: [
      { claim: "A stressz mindig káros.", answer: "A rövid, kezelhető stressz a teljesítmény és a fejlődés része. A tartós terhelés és a hiányzó visszarendeződés a gond." },
      { claim: "A meditáció mindig megnyugtat.", answer: "A legtöbb ember számára igen, de intenzív gyakorlás közben nehéz élmények is felszínre jöhetnek (Lindahl és mtsai, 2017). Ezért érdemes rövid, vezetett gyakorlásokkal kezdeni." },
      { claim: "A légzőgyakorlatokkal ki-be lehet kapcsolni a vagusideget.", answer: "A lassú légzés mérhetően növeli a vagális aktivitás mutatóit, de nem kapcsoló: a hatás fokozatos, és a rendszeres gyakorlással erősödik." },
    ],
    yoga:
      "Itt a legszorosabb a kapcsolat a jóga és az életmódorvoslás között. A jóga légzőgyakorlatai és meditációs módszerei pontosan azt edzik, amit a modern stresszkutatás a visszarendeződés képességének nevez. Ez a „két irányból nézem ugyanazt” gondolat lényege: az ősi gyakorlat és a mai élettan ugyanarról beszél.",
  },
  {
    id: "kapcsolatok",
    slug: "kapcsolatok",
    name: "Kapcsolatok",
    tagline: "A támogató társas kapcsolatok az egészség egyik legerősebb, mégis leggyakrabban elfelejtett tényezői.",
    intro:
      "Az életmódorvoslás a kapcsolatokat ugyanolyan egészségtényezőnek tekinti, mint az étkezést vagy a mozgást. Egy 148 vizsgálatot összesítő metaanalízisben az erősebb társas kapcsolatokkal élők túlélési esélye 50 százalékkal nagyobb volt (Holt-Lunstad és mtsai, 2010), és a hatás nagysága más, jól ismert kockázati tényezőkével volt összevethető.\n\nA magány és a társas elszigeteltség a halálozás (Holt-Lunstad és mtsai, 2015), valamint a szívbetegség és a stroke nagyobb kockázatával járt együtt (Valtorta és mtsai, 2016). Egy kísérletben a változatosabb kapcsolatokkal élők kevésbé lettek náthásak egy szándékos vírusexpozíció után (Cohen és mtsai, 1997).\n\nA kapcsolatok minősége legalább annyira számít, mint a mennyiségük. A magány érzése szubjektív: valaki sok ember között is lehet magányos.",
    recommendations: [
      { text: "A társas elszigeteltséget és a magányt egészségi kockázati tényezőként kell kezelni.", source: "WHO: Társas kapcsolatok bizottságának jelentése (2025)" },
      { text: "Rendszeres, személyes kapcsolattartás; a közös tevékenység (önkéntesség, közösségi programok) különösen hasznos lehet.", source: "Életmódorvoslási gyakorlat (American College of Lifestyle Medicine)" },
    ],
    research: ["holt-lunstad-2010", "holt-lunstad-2015", "valtorta-2016", "cohen-1997"],
    myths: [
      { claim: "Aki sok emberrel van körülvéve, nem lehet magányos.", answer: "A magány a kapcsolatok megélt minőségéről szól. A kutatásokban az objektív elszigeteltség és a szubjektív magány is kockázati tényező volt." },
      { claim: "A kapcsolatok csak a lelki egészségre hatnak.", answer: "A nagy követéses vizsgálatokban a szív- és érrendszeri kockázattal és a halálozással is összefüggtek." },
    ],
    yoga:
      "A szerető kedvesség és az együttérzés meditációja a jóindulatot edzi önmagunk és mások felé. A kutatások szerint növelheti a pozitív érzelmeket (Zeng és mtsai, 2015) és a megélt társas kapcsolódást (Kok és mtsai, 2013). A gyakorlás a kapcsolatokat nem helyettesíti, de segíthet nyitottabban fordulni mások felé.",
  },
  {
    id: "szerek",
    slug: "karos-szerek",
    name: "Káros szerek kerülése",
    tagline: "Dohányzás nélkül, minél kevesebb alkohollal: itt a kevesebb mindig jobb.",
    intro:
      "A dohányzás a megelőzhető halálozás egyik vezető oka. A dohányosok legalább tíz évet veszítenek a várható élettartamukból, de a leszokás bármely életkorban számít: 40 éves kor előtt a többletkockázat nagy része eltűnik (Jha és mtsai, 2013).\n\nAz alkoholról sokáig azt gondolták, hogy kis mennyiségben védő hatású. Az újabb elemzések szerint ez a látszat a vizsgálatok torzításaiból adódott (Stockwell és mtsai, 2016), és a globális betegségteher-vizsgálat szerint az egészségi veszteséget a nulla ital minimalizálja (Griswold és mtsai, 2018). A mérsékelt fogyasztás is kedvezőtlen agyi változásokkal járt egy 30 éves követésben (Topiwala és mtsai, 2017).\n\nAz életmódorvoslás itt nem ítélkezik: a változás gyakran lépésről lépésre történik, és a szer sokszor a feszültség levezetését szolgálja. Ezért a stresszkezelés és a káros szerek kerülése szorosan összefügg.",
    recommendations: [
      { text: "Nincs olyan alkoholmennyiség, amely biztonságosnak tekinthető az egészség szempontjából.", source: "WHO Európai Regionális Iroda, közlemény (2023)" },
      { text: "A dohányzás abbahagyása bármely életkorban csökkenti a kockázatot; a leszokást orvosi és pszichológiai támogatás segíti.", source: "WHO: Dohányzás, tájékoztató (2023)" },
    ],
    research: ["jha-2013", "griswold-2018", "stockwell-2016", "topiwala-2017"],
    myths: [
      { claim: "Napi egy pohár vörösbor jót tesz a szívnek.", answer: "A korábbi vizsgálatok látszólagos védőhatása a torzítások figyelembevételével eltűnt (Stockwell és mtsai, 2016)." },
      { claim: "Évtizedek dohányzása után már nem érdemes leszokni.", answer: "A leszokás minden életkorban hosszabb várható élettartammal járt, minél korábban, annál nagyobb haszonnal (Jha és mtsai, 2013)." },
    ],
    yoga:
      "A jóga hagyományában a mértékletesség és a tudatosság központi érték. Erős késztetés idején egy rövid megfigyelő gyakorlat vagy néhány lassú légzés teret adhat a döntésnek. Függőségben azonban ezek a módszerek csak kiegészítők: a leszokáshoz orvosi és szakpszichológiai támogatás kell.",
  },
];

export function getLifestylePillar(slug: string): LifestylePillar | undefined {
  return LIFESTYLE_PILLARS.find((p) => p.slug === slug);
}

export function pillarById(id: LifestylePillar["id"]): LifestylePillar {
  return LIFESTYLE_PILLARS.find((p) => p.id === id)!;
}
