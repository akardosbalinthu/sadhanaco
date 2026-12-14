/**
 * Mérőeszközök kalauza (Tudástár, 2026. december 13.): a kutatásokban gyakran használt kérdőívek rövid leírása.
 * Szándékosan nincs benne kérdés, pontozás és határérték: a kérdőívek szerzői joga a szerzőké, és önállóan kitöltve,
 * értelmezés nélkül félrevezetők lehetnek. Nem diagnosztikai eszköz és nem önteszt.
 */
export type InstrumentGroup = "stressz" | "alvas" | "figyelem" | "legzes";

export type Instrument = {
  slug: string;
  abbr: string;
  /** Eredeti (angol) név. */
  name: string;
  /** Magyar körülírás. */
  hu: string;
  group: InstrumentGroup;
  /** Mit mér, egy-két mondatban. */
  measures: string;
  /** Kérdések száma és változatai. */
  items: string;
  /** Milyen időszakra kérdez. */
  period: string;
  /** Mire használják a kutatásokban. */
  use: string;
  /** Mire figyelj, ha egy kutatásban találkozol vele. */
  note?: string;
  source: { cite: string; title: string; journal: string; doi?: string; pmid?: string };
  related?: { href: string; label: string };
};

export const INSTRUMENT_GROUPS: Record<InstrumentGroup, string> = {
  stressz: "Stressz, szorongás és hangulat",
  alvas: "Alvás",
  figyelem: "Tudatos jelenlét és önegyüttérzés",
  legzes: "Légzés",
};

export const INSTRUMENT_GROUP_ORDER: InstrumentGroup[] = ["stressz", "alvas", "figyelem", "legzes"];

export const INSTRUMENTS: Instrument[] = [
  {
    slug: "pss",
    abbr: "PSS",
    name: "Perceived Stress Scale",
    hu: "Észlelt stressz kérdőív",
    group: "stressz",
    measures: "Azt, mennyire éli meg valaki az életét kiszámíthatatlannak, kontrollálhatatlannak és túlterhelőnek. A stresszt kiváltó eseményeket nem kérdezi, csak azok megélését.",
    items: "Eredetileg 14 kérdés; ma főként a 10 és a 4 kérdéses rövid változatot használják.",
    period: "Az elmúlt egy hónap.",
    use: "A meditációs és jógakutatások egyik leggyakoribb kimeneti mérője: a program előtt és után kitöltve mutatja a változást.",
    source: { cite: "Cohen, Kamarck és Mermelstein, 1983", title: "A global measure of perceived stress", journal: "Journal of Health and Social Behavior", doi: "10.2307/2136404", pmid: "6668417" },
    related: { href: "/fogalomtar/allosztatikus-terheles", label: "Allosztatikus terhelés" },
  },
  {
    slug: "gad-7",
    abbr: "GAD-7",
    name: "Generalized Anxiety Disorder 7",
    hu: "Szorongásszűrő kérdőív",
    group: "stressz",
    measures: "A szorongásos tünetek gyakoriságát: aggódás, feszültség, nyugtalanság, ingerlékenység.",
    items: "7 kérdés.",
    period: "Az elmúlt két hét.",
    use: "Az alapellátásban szűrésre, a kutatásokban a szorongás változásának követésére használják.",
    note: "Szűrőeszköz: megmutatja, kinél érdemes alaposabb szakmai vizsgálat, de diagnózist nem ad.",
    source: { cite: "Spitzer és mtsai, 2006", title: "A brief measure for assessing generalized anxiety disorder: the GAD-7", journal: "Archives of Internal Medicine", doi: "10.1001/archinte.166.10.1092", pmid: "16717171" },
    related: { href: "/tudastar/segitseg", label: "Mikor kérj segítséget?" },
  },
  {
    slug: "phq-9",
    abbr: "PHQ-9",
    name: "Patient Health Questionnaire 9",
    hu: "Depressziószűrő kérdőív",
    group: "stressz",
    measures: "A depresszió kilenc jellemző tünetének gyakoriságát, köztük a hangulatot, az alvást, az étvágyat és az összpontosítást.",
    items: "9 kérdés.",
    period: "Az elmúlt két hét.",
    use: "Az alapellátásban szűrésre és a tünetek súlyosságának követésére; a kutatásokban gyakori kimeneti mérő.",
    note: "Szűrőeszköz, diagnózist nem ad. Ha az utóbbi időben sokszor érzel reménytelenséget, a Mikor kérj segítséget? oldalon megtalálod, kihez fordulhatsz. Ha önsértő gondolataid vannak, most hívd a 116-123-as lelki elsősegély-vonalat (éjjel-nappal, ingyenes), veszély esetén a 112-t.",
    source: { cite: "Kroenke, Spitzer és Williams, 2001", title: "The PHQ-9: validity of a brief depression severity measure", journal: "Journal of General Internal Medicine", doi: "10.1046/j.1525-1497.2001.016009606.x", pmid: "11556941" },
    related: { href: "/tudastar/segitseg", label: "Mikor kérj segítséget?" },
  },
  {
    slug: "dass-21",
    abbr: "DASS-21",
    name: "Depression Anxiety Stress Scales",
    hu: "Depresszió, szorongás és stressz skálák",
    group: "stressz",
    measures: "Három egymással rokon, de elkülöníthető állapotot külön skálán: a levertséget, a testi szorongást és a feszültséget.",
    items: "Eredetileg 42 kérdés; a gyakran használt rövid változat 21 kérdés, skálánként 7.",
    period: "Az elmúlt egy hét.",
    use: "Akkor választják, amikor a kutatók a stressz, a szorongás és a hangulat változását egyszerre, mégis külön szeretnék látni.",
    source: { cite: "Lovibond és Lovibond, 1995", title: "The structure of negative emotional states: comparison of the Depression Anxiety Stress Scales (DASS) with the Beck Depression and Anxiety Inventories", journal: "Behaviour Research and Therapy", doi: "10.1016/0005-7967(94)00075-u", pmid: "7726811" },
  },
  {
    slug: "who-5",
    abbr: "WHO-5",
    name: "WHO-5 Well-Being Index",
    hu: "A WHO jóllét-indexe",
    group: "stressz",
    measures: "A jóllétet, pozitív irányból: jókedv, nyugalom, energia, kipihentség és érdeklődés.",
    items: "5 kérdés.",
    period: "Az elmúlt két hét.",
    use: "Rövidsége miatt nagy felmérésekben és klinikai vizsgálatokban is gyakori; a jóllét változásának egyszerű mérője.",
    source: { cite: "Topp és mtsai, 2015", title: "The WHO-5 Well-Being Index: a systematic review of the literature", journal: "Psychotherapy and Psychosomatics", doi: "10.1159/000376585", pmid: "25831962" },
  },
  {
    slug: "psqi",
    abbr: "PSQI",
    name: "Pittsburgh Sleep Quality Index",
    hu: "Pittsburghi alvásminőség-index",
    group: "alvas",
    measures: "Az alvás minőségét hét összetevő mentén: szubjektív alvásminőség, elalvási idő, alvásidő, alvási hatékonyság, zavaró tényezők, altatószer-használat és nappali működés.",
    items: "19 önkitöltős kérdés, és 5 kérdés az ágytársnak (ez utóbbi nem számít bele az összesítésbe).",
    period: "Az elmúlt egy hónap.",
    use: "Az alváskutatás egyik legelterjedtebb kérdőíve, a meditációs és mozgásos vizsgálatokban is az alvásminőség fő mérője.",
    source: { cite: "Buysse és mtsai, 1989", title: "The Pittsburgh Sleep Quality Index: a new instrument for psychiatric practice and research", journal: "Psychiatry Research", doi: "10.1016/0165-1781(89)90047-4", pmid: "2748771" },
    related: { href: "/eletmodorvoslas/alvas", label: "Az alvás pillére" },
  },
  {
    slug: "isi",
    abbr: "ISI",
    name: "Insomnia Severity Index",
    hu: "Álmatlanság-súlyossági index",
    group: "alvas",
    measures: "Az álmatlanság súlyosságát: az elalvás és az átalvás nehézségét, a korai ébredést, az elégedettséget és a nappali következményeket.",
    items: "7 kérdés.",
    period: "Az elmúlt két hét.",
    use: "Az álmatlanság kezelésének kutatásaiban, például a CBT-I vizsgálataiban az egyik fő kimeneti mérő.",
    source: { cite: "Bastien, Vallières és Morin, 2001", title: "Validation of the Insomnia Severity Index as an outcome measure for insomnia research", journal: "Sleep Medicine", doi: "10.1016/s1389-9457(00)00065-4", pmid: "11438246" },
    related: { href: "/fogalomtar/cbt-i", label: "CBT-I" },
  },
  {
    slug: "ess",
    abbr: "ESS",
    name: "Epworth Sleepiness Scale",
    hu: "Epworth-féle aluszékonysági skála",
    group: "alvas",
    measures: "A nappali aluszékonyságot: mennyire valószínű az elszunyókálás nyolc hétköznapi helyzetben, például olvasás vagy utazás közben.",
    items: "8 helyzet.",
    period: "A közelmúlt szokásos napjai.",
    use: "Az alvászavarok, például az alvási apnoé vizsgálatában és követésében; a meditációs kutatásokban ritkábban.",
    source: { cite: "Johns, 1991", title: "A new method for measuring daytime sleepiness: the Epworth sleepiness scale", journal: "Sleep", doi: "10.1093/sleep/14.6.540", pmid: "1798888" },
  },
  {
    slug: "ffmq",
    abbr: "FFMQ",
    name: "Five Facet Mindfulness Questionnaire",
    hu: "Ötfaktoros tudatos jelenlét kérdőív",
    group: "figyelem",
    measures: "A tudatos jelenlét öt összetevőjét: megfigyelés, leírás (szavakba öntés), tudatos cselekvés, ítélkezésmentesség és a belső élményekre adott reakciók hiánya.",
    items: "39 kérdés; rövidebb változatai is vannak.",
    period: "Általában, nincs megadott időszak.",
    use: "A meditációs programok hatásmechanizmusának kutatásában: melyik összetevő változik, és ez összefügg-e a stressz csökkenésével.",
    note: "A megfigyelés skála kezdőknél és gyakorló meditálóknál eltérően viselkedhet; ezért az összesített pontszám helyett gyakran a skálákat külön elemzik.",
    source: { cite: "Baer és mtsai, 2006", title: "Using self-report assessment methods to explore facets of mindfulness", journal: "Assessment", doi: "10.1177/1073191105283504", pmid: "16443717" },
    related: { href: "/fogalomtar/mindfulness", label: "Mindfulness" },
  },
  {
    slug: "maas",
    abbr: "MAAS",
    name: "Mindful Attention Awareness Scale",
    hu: "Tudatos figyelem és tudatosság skála",
    group: "figyelem",
    measures: "A jelen pillanatra irányuló figyelem hétköznapi gyakoriságát, fordított irányból: milyen gyakran csinál valaki dolgokat „robotpilóta” üzemmódban.",
    items: "15 kérdés.",
    period: "Általában, nincs megadott időszak.",
    use: "Egyszerűsége miatt a tudatos jelenlét és a jóllét összefüggését vizsgáló kutatásokban gyakori.",
    source: { cite: "Brown és Ryan, 2003", title: "The benefits of being present: mindfulness and its role in psychological well-being", journal: "Journal of Personality and Social Psychology", doi: "10.1037/0022-3514.84.4.822", pmid: "12703651" },
    related: { href: "/fogalomtar/mindfulness", label: "Mindfulness" },
  },
  {
    slug: "scs",
    abbr: "SCS",
    name: "Self-Compassion Scale",
    hu: "Önegyüttérzés skála",
    group: "figyelem",
    measures: "Az önmagunkhoz való viszonyt nehéz helyzetekben, hat skálán: önmagunkkal szembeni kedvesség és ítélkezés, közös emberi tapasztalat és elszigeteltség, tudatos jelenlét és túlazonosulás.",
    items: "26 kérdés; a rövid változat (Raes és mtsai, 2011) 12 kérdés.",
    period: "Általában, nincs megadott időszak.",
    use: "Az önegyüttérzés-programok (például az MSC) hatásának és a szégyen, az önkritika csökkenésének mérésére.",
    source: { cite: "Neff, 2003", title: "The development and validation of a scale to measure self-compassion", journal: "Self and Identity", doi: "10.1080/15298860309027" },
    related: { href: "/meditaciok/msc", label: "MSC program" },
  },
  {
    slug: "nijmegen",
    abbr: "NQ",
    name: "Nijmegen Questionnaire",
    hu: "Nijmegeni kérdőív",
    group: "legzes",
    measures: "A diszfunkcionális légzéssel, például a túllégzéssel gyakran együtt járó tüneteket: zsibbadás, szédülés, mellkasi szorítás, légszomjérzet.",
    items: "16 tünet.",
    period: "A tünetek szokásos gyakorisága.",
    use: "Eredetileg a hiperventilációs szindróma felismerésére készült; ma a légzésfizioterápiában és az asztma mellett előforduló légzészavarok kutatásában használják.",
    note: "A tünetek más betegség jelei is lehetnek; mellkasi fájdalom vagy légszomj esetén mindig orvoshoz fordulj.",
    source: { cite: "van Dixhoorn és Duivenvoorden, 1985", title: "Efficacy of Nijmegen Questionnaire in recognition of the hyperventilation syndrome", journal: "Journal of Psychosomatic Research", doi: "10.1016/0022-3999(85)90042-x", pmid: "4009520" },
    related: { href: "/fogalomtar/hiperventilacio", label: "Hiperventiláció" },
  },
];
