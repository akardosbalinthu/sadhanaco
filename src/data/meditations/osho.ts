import type { Meditation } from "@/types/meditation";

/**
 * H. Osho aktív és katarzis-alapú meditációi (65–75.).
 * Az „Osho” az Osho International Foundation védjegye; a leírások ismeretterjesztő célú, tárgyilagos bemutatások.
 */

const OSHO_FIGURE = "Osho (Rajneesh Chandra Mohan Jain, 1931-1990)";
const OSHO_BOOK = "Osho: Meditáció. Az első és utolsó szabadság";

/** A hiperventilációs, katarzis-alapú technikák közös kizáró okai. */
const HYPERVENTILATION_RISKS = [
  "Szív- és érrendszeri betegség, magas vérnyomás, aneurizma, stroke az előzményekben: ellenjavallt.",
  "Terhesség: ellenjavallt.",
  "Epilepszia: a hiperventiláció rohamot provokálhat, ellenjavallt.",
  "Zöldhályog, retinaleválás, friss műtét: ellenjavallt.",
];

export const osho: Meditation[] = [
  {
    slug: "osho-dinamikus",
    number: 64,
    name: "Osho Dinamikus Meditáció",
    original: { text: "Osho Dynamic Meditation", language: "angol" },
    international: "Osho Dynamic Meditation",
    tradition: "osho",
    lineage: "Osho aktív meditációi",
    categories: ["szomatikus"],
    difficulty: 4,
    requiresInitiation: false,
    intense: true,
    goals: ["feszultsegoldas", "testtudat"],
    states: [],
    summary:
      "Ötfázisú, 60 perces, reggeli aktív meditáció: kaotikus orrlégzés, érzelmi katarzis, „Hú!” kiáltással kísért ugrálás, teljes mozdulatlanság, végül ünneplő tánc. Osho legismertebb módszere, amely a felgyűlt feszültség intenzív levezetése után vezet a csendes megfigyeléshez; fizikailag és pszichésen is erősen megterhelő.",
    history: {
      period: "1970-es évek eleje, India (Mumbai, majd Púna)",
      figures: [OSHO_FIGURE, "Georg Deuter (zeneszerző)"],
      texts: [OSHO_BOOK, "Osho: A narancssárga könyv", "Osho: A meditáció útja"],
      body: "Rajneesh Chandra Mohan Jain filozófiatanár az 1970-es évektől „Bhagwan Shree Rajneesh”, később Osho néven tanított. A dinamikus meditációt 1970 körül vezette be, abból kiindulva, hogy a modern ember elfojtott érzelmei és feszültségei miatt képtelen közvetlenül csendben ülni, ezért előbb „ki kell dobnia” mindazt, ami benne felgyűlt.\n\nMozgalmát számos ellentmondás kísérte, köztük az oregoni Rajneeshpuram közösség (1981-1985) körüli botrányok és az 1984-es, a közösség vezetői által elkövetett szalmonellás merénylet. A meditációs technikák ma az Osho International Foundation gondozásában, védjegyoltalom alatt terjednek, és sok, a mozgalomtól független tanár is alkalmazza őket.",
    },
    method: {
      anchor: "Fázisonként változik: a kilégzés, az érzelmi kifejezés, a „Hú!” hang és a talp becsapódása, a mozdulatlanság, a tánc.",
      phases: [
        { name: "Kaotikus légzés", duration: "10 perc", description: "Gyors, mély, rendszertelen légzés az orron át, a hangsúly a kilégzésen; a test mozgása segíti az energia felépülését." },
        { name: "Katarzis", duration: "10 perc", description: "Az érzelmek és testi késztetések szabad kifejezése: kiabálás, sírás, nevetés, rázkódás, rugdalózás, tudatos jelenléttel." },
        { name: "Hú", duration: "10 perc", description: "Felemelt karokkal, helyben ugrálva a „Hú!” hang kiáltása, minden alkalommal teljes talppal érkezve." },
        { name: "Állj", duration: "15 perc", description: "Egy jelre a gyakorló abban a testhelyzetben, amelyben van, teljesen mozdulatlanná merevedik, és figyeli, ami benne történik." },
        { name: "Ünneplés", duration: "15 perc", description: "Zenére szabad, örömteli tánc, amely a csendben megélt állapotot a mozgásba viszi." },
      ],
      body: "A gyakorlás reggel, éhgyomorra, csoportban vagy egyedül, a hozzá komponált zenére (Deuter) zajlik; bekötött szemmel ajánlott. Osho szerint a gyakorló az első három fázisban „teljesen” benne van a cselekvésben, mégis tanúként figyeli magát.",
      handling:
        "Az elfojtott érzelmeket a gyakorló nem elemzi, hanem testileg kifejezi; a negyedik fázisban a felszínre került tartalmakat mozdulatlanul, beavatkozás nélkül figyeli.",
    },
    science: {
      body: "A dinamikus meditációra csak kis, főként nem kontrollált vizsgálatok vannak (pl. kortizolszint- és stressz-skála-változások), amelyekből erős következtetés nem vonható le. A gyors, mély légzés hiperventilációt okoz: a vér szén-dioxid-szintje csökken (hipokapnia), lúgos irányú eltolódás jön létre, az agyi erek összehúzódnak, ami szédülést, zsibbadást, izomgörcsöt, ritkán eszméletvesztést okozhat.\n\nA katarzis-hipotézis tudományosan vitatott: Bushman (2002, Personality and Social Psychology Bulletin) szerint a düh „kiadása” (pl. ütés) rövid távon növelheti az agressziót. Más megközelítések (pl. szomatikus terápiák) a felgyűlt feszültség testi levezetésének szerepét hangsúlyozzák. Az intenzív fizikai aktivitást követő csend paraszimpatikus visszarendeződéssel járhat.",
      mechanisms: [
        "Hiperventiláció: hipokapnia, szimpatikus aktiváció, megváltozott tudatállapot",
        "Intenzív fizikai terhelés, majd paraszimpatikus visszarendeződés",
        "Érzelmi kifejezés (a katarzis hatása vitatott)",
        "Mozdulatlanság közbeni interoceptív megfigyelés",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Egészséges, fizikailag terhelhető felnőttek, akiknél a csendes ülés tartósan nem működik",
      "Elfojtott, testben tartott feszültség, tompaság (tapasztalt vezetővel)",
      "Csoportos elvonulások strukturált keretében",
    ],
    contraindications: {
      level: "magas",
      items: [
        ...HYPERVENTILATION_RISKS,
        "Kezeletlen trauma, PTSD, disszociatív zavar: a katarzis retraumatizálhat, elárasztó élményeket okozhat.",
        "Pszichózis, bipoláris zavar (különösen mánia), súlyos depresszió, öngyilkossági gondolatok: ellenjavallt.",
        "Ízületi, gerinc- vagy térdproblémák: az ugrálás sérülést okozhat.",
        "Asztma: a gyors légzés rohamot provokálhat.",
      ],
      safety: "Csak egészséges felnőtteknek, lehetőleg tapasztalt vezetővel. Az ugrálás puha, csúszásmentes talajon történjen, a katarzis során senki ne sértse magát vagy mást. Szédülés, mellkasi fájdalom vagy pánik esetén azonnal térj át nyugodt légzésre. Állva végzett gyors légzésnél szédülés, zsibbadás vagy látászavar esetén azonnal ülj vagy feküdj le, és lélegezz lassan orron át: állva a túllégzés ájulást és elesést okozhat. Traumával élők ne kezdjenek katarzis-alapú gyakorlatba szakember nélkül.",
    },
    practice: {
      posture: "Állva, szabad mozgással, bekötött szemmel; a negyedik fázisban mozdulatlan állás.",
      duration: "60 perc, reggel.",
      equipment: "A technikához komponált zene, szemkötő, nagy, biztonságos tér.",
      prerequisites: "Fizikai terhelhetőség, a kizáró okok gondos átgondolása.",
    },
    related: ["osho-kundalini", "osho-csakra-legzes", "somatic-experiencing", "tummo"],
  },
  {
    slug: "osho-kundalini",
    number: 65,
    name: "Osho Kundalini Meditáció",
    original: { text: "Osho Kundalini Meditation", language: "angol" },
    international: "Osho Kundalini Meditation",
    tradition: "osho",
    lineage: "Osho aktív meditációi",
    categories: ["szomatikus"],
    difficulty: 2,
    requiresInitiation: false,
    intense: true,
    goals: ["feszultsegoldas", "stressz", "testtudat"],
    states: ["befagyott", "tulporgott"],
    summary:
      "Négyfázisú, egyórás esti meditáció: 15 perc testrázás, 15 perc szabad tánc, 15 perc csendes ülés és megfigyelés, 15 perc mozdulatlan fekvés. A nap feszültségeinek levezetésére szolgál; a dinamikus meditációnál jóval kíméletesebb.",
    history: {
      period: "1970-es évek, India",
      figures: [OSHO_FIGURE],
      texts: [OSHO_BOOK, "Osho: A narancssárga könyv"],
      body: "Osho a kundalini meditációt a dinamikus meditáció esti, lágyabb párjának szánta, amely a nap végén a felgyűlt feszültséget oldja. A név nem a tantrikus kundaliní-jógára utal, hanem a testben felszabaduló energia áramlására.\n\nA testrázás hasonló a több kultúrában (pl. a kalahári szan népnél, egyes sámáni hagyományokban) megtalálható rázó gyakorlatokhoz és a modern TRE (feszültség- és traumaoldó gyakorlatok) módszerhez.",
    },
    method: {
      anchor: "A test spontán rázkódása, a tánc, majd a csend és a mozdulatlanság.",
      phases: [
        { name: "Rázás", duration: "15 perc", description: "Laza térdekkel állva a gyakorló hagyja, hogy a rázkódás a talptól felfelé átjárja a testet; nem „csinálja”, hanem engedi." },
        { name: "Tánc", duration: "15 perc", description: "Szabad tánc a zenére, a test vezetésével." },
        { name: "Csendes ülés", duration: "15 perc", description: "Csukott szemmel, mozdulatlanul ül vagy áll, és tanúként figyeli, ami belül és kívül történik." },
        { name: "Fekvés", duration: "15 perc", description: "Mozdulatlan fekvés csukott szemmel, csendben." },
      ],
      body: "A gyakorlás késő délután vagy kora este, a hozzá komponált zenére zajlik. Az első két fázis aktív, de nem kimerítő; a második fele csendes, megfigyelő jellegű.",
      handling:
        "A felszínre kerülő érzéseket a rázkódás és a tánc engedi kifejeződni; a csendes fázisokban a gyakorló beavatkozás nélkül megfigyeli őket.",
    },
    science: {
      body: "Az Osho kundalini meditációra nincs kontrollált kutatás. A rázó gyakorlatok (pl. TRE) kis vizsgálatokban stresszcsökkenést és jobb jóllétet mutattak, de a bizonyíték gyenge. A tánc és a ritmikus mozgás hangulatjavító hatása jól dokumentált (táncterápiás metaanalízisek, Koch és mtsai, 2019, Frontiers in Psychology).\n\nAz aktív szakaszt követő csend és fekvés a paraszimpatikus visszarendeződést segítheti.",
      mechanisms: [
        "Ritmikus mozgás, izomfeszültség oldása",
        "Mozgás utáni paraszimpatikus visszarendeződés",
        "Interoceptív megfigyelés a csendes fázisokban",
      ],
      evidence: "nincs",
    },
    indications: [
      "Napi feszültség levezetése este",
      "Tompaság, testi merevség, ülő életmód",
      "Azoknak, akiknek a csendes ülés előtt mozgásra van szükségük",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "Egyensúlyzavar, szédülés, ízületi problémák esetén a rázást kíméletesen, széken ülve is lehet végezni.",
        "Traumatúlélőknél a rázkódás erős érzelmeket, emlékeket hozhat: lassan, rövid szakaszokkal kezdj.",
        "Pszichózis, disszociatív zavar esetén nem ajánlott.",
        "Terhesség késői szakaszában a rázás és az intenzív tánc kerülendő.",
      ],
      safety: "A rázás legyen laza, ne erőltetett; ha szédülsz, lassíts vagy ülj le.",
    },
    practice: {
      posture: "Állás laza térdekkel, tánc, ülés, fekvés.",
      duration: "60 perc, késő délután vagy este.",
      equipment: "A technikához komponált zene.",
      prerequisites: "Nincs.",
    },
    related: ["osho-dinamikus", "osho-nataraj", "somatic-experiencing"],
  },
  {
    slug: "osho-nadabrahma",
    number: 66,
    name: "Osho Nadabrahma Meditáció",
    original: { text: "Osho Nadabrahma Meditation", language: "angol (szanszkrit: nāda-brahman)" },
    international: "Osho Nadabrahma Meditation",
    tradition: "osho",
    lineage: "Osho aktív meditációi, tibeti eredetre hivatkozva",
    categories: ["mantra", "szomatikus"],
    difficulty: 1,
    requiresInitiation: false,
    goals: ["stressz", "erzelmi", "alvas"],
    states: ["tulporgott", "kimerult", "ragodo"],
    summary:
      "Háromfázisú, egyórás zümmögő meditáció: 30 perc csukott szájú zümmögés, 15 perc lassú, körkörös kézmozdulat, végül 15 perc csend. Osho egy régi tibeti technikára vezette vissza; lágy, harmonizáló gyakorlat, amely este és nappal is végezhető.",
    history: {
      period: "1970-es évek, India",
      figures: [OSHO_FIGURE],
      texts: [OSHO_BOOK, "Hatha-jóga-pradípiká II. 68. (bhrámarí, a „méhzümmögés” légzése)"],
      body: "A „náda-brahman” (hang-Brahman) a hindu filozófiában a hangot a végső valóság megnyilvánulásának tekinti. Osho a zümmögést egy régi tibeti gyakorlatra vezette vissza; rokon a hatha-jóga bhrámarí pránájámájával.\n\nPárban végzett változata is ismert („pároknak szóló Nadabrahma”), amelyben a résztvevők egymással szemben ülnek.",
    },
    method: {
      anchor: "A zümmögés rezgése a testben, a kéz lassú mozgása, majd a csend.",
      phases: [
        { name: "Zümmögés", duration: "30 perc", description: "Csukott szemmel, csukott szájjal, egyenletes zümmögés, amelyet a gyakorló a testében rezgésként érez." },
        { name: "Kézmozdulat", duration: "15 perc", description: "Az első 7,5 percben a tenyerek felfelé néznek, és a köldöktől kifelé, nagyon lassú körökben mozognak (adás); a második 7,5 percben lefelé néznek, és befelé köröznek (befogadás)." },
        { name: "Csend", duration: "15 perc", description: "Mozdulatlan, csendes ülés vagy fekvés." },
      ],
      body: "A gyakorlás bármikor végezhető, üres gyomorral és utána némi pihenéssel. A zümmögés hangmagassága és ritmusa kötetlen; a test mozgása (enyhe ringás) megengedett.",
      handling:
        "A gondolatokat a zümmögés rezgése szorítja ki; a gyakorló a hang és a test érzetére figyel.",
    },
    science: {
      body: "A zümmögés több mint tizenötszörösére növeli az orrüreg nitrogén-monoxid-termelését (Weitzberg és Lundberg, 2002, American Journal of Respiratory and Critical Care Medicine), ami értágító és antimikrobiális hatású lehet. A bhrámarí pránájáma kis vizsgálatokban csökkentette a pulzust és a vérnyomást, és lassította a légzést.\n\nA hosszú, zümmögő kilégzés a lassú légzéssel és a vagális aktivációval járhat; magára a Nadabrahmára nincs kontrollált kutatás.",
      mechanisms: [
        "Hosszú, zümmögő kilégzés: lassú légzés, vagális aktiváció",
        "Orrüregi nitrogén-monoxid-termelés növekedése",
        "Vibrációs testérzékelés, a figyelem lekötése",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Feszültség, nyugtalanság, túlpörgés",
      "Kimerültség, este a lecsendesedés",
      "Kezdők, akik egyszerű, nem megterhelő aktív meditációt keresnek",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Orrdugulás, akut légúti fertőzés esetén a csukott szájú zümmögés kényelmetlen.",
        "Fülfertőzés esetén a rezgés fájdalmat okozhat.",
        "Ha a hosszú zümmögés szédülést okoz, rövidíteni kell.",
      ],
      safety: "Kényelmes hangerővel, erőltetés nélkül zümmögj; szédülésnél tarts szünetet.",
    },
    practice: {
      posture: "Ülés kényelmes testhelyzetben.",
      duration: "60 perc; rövidített változatban 20-30 perc.",
      equipment: "A technikához komponált zene (opcionális).",
      prerequisites: "Nincs.",
    },
    related: ["nadanuszandhana", "osho-csakra-hangok", "hat-gyogyito-hang"],
  },
  {
    slug: "osho-nataraj",
    number: 67,
    name: "Osho Nataraj Meditáció",
    original: { text: "Osho Nataraj Meditation", language: "angol (szanszkrit: naṭarāja)" },
    international: "Osho Nataraj Meditation",
    tradition: "osho",
    lineage: "Osho aktív meditációi",
    categories: ["szomatikus"],
    difficulty: 2,
    requiresInitiation: false,
    intense: true,
    goals: ["feszultsegoldas", "testtudat", "erzelmi"],
    states: ["befagyott"],
    summary:
      "Háromfázisú, 65 perces táncmeditáció: 40 perc teljes odaadással végzett tánc, amelyben a táncos „eltűnik”, 20 perc mozdulatlan, csendes fekvés, végül 5 perc ünneplő tánc. A tánc maga a meditáció, a hangsúly a tudatos kontroll elengedésén van.",
    history: {
      period: "1970-es évek, India",
      figures: [OSHO_FIGURE],
      texts: [OSHO_BOOK],
      body: "A „Natarádzsa”, a tánc királya, Siva táncoló alakja, amely a teremtés és a pusztulás kozmikus ritmusát jelképezi. Osho szerint a táncban az ember akkor jut meditációba, amikor a táncos és a tánc között nincs többé különbség.\n\nA tánc mint meditáció több hagyományban is jelen van, például a szúfi kerengésben és a sámáni hagyományokban.",
    },
    method: {
      anchor: "A tánc mozgása, a zene, majd a csend.",
      phases: [
        { name: "Tánc", duration: "40 perc", description: "Csukott szemmel, a tudatos irányítás elengedésével, mintha a tánc „vinné” a testet." },
        { name: "Csend", duration: "20 perc", description: "A zene hirtelen elhallgat; a gyakorló azonnal lefekszik, és mozdulatlanul, csendben figyel." },
        { name: "Ünneplés", duration: "5 perc", description: "Rövid, örömteli tánc." },
      ],
      body: "A gyakorlás bármikor végezhető, a hozzá komponált zenére. A tánc nem koreografált, és nincs „jó” mozdulat.",
      handling:
        "A gondolatok és ítéletek (hogy nézek ki?) elengedése a gyakorlat része; az érzelmek a mozgásban fejeződnek ki.",
    },
    science: {
      body: "A Natarajra nincs célzott kutatás. A táncterápia és a táncos mozgás metaanalízisei (Koch és mtsai, 2019, Frontiers in Psychology) a depresszió és a szorongás csökkenését, valamint az életminőség javulását mutatták ki. A ritmikus, intenzív mozgás kis vizsgálatok szerint az endokannabinoid- és az endorfinrendszer aktiválódásával járhat, majd a fekvés a paraszimpatikus visszarendeződést segíti.",
      mechanisms: [
        "Aerob mozgás: feltételezett endokannabinoid- és endorfinhatás (kis vizsgálatok)",
        "Az önmegfigyelő, kritikus gondolkodás csökkenése flow-élményben",
        "Mozgás utáni paraszimpatikus visszarendeződés",
      ],
      evidence: "nincs",
    },
    indications: [
      "Testi merevség, gátlások, a test kifejezőképességének keresése",
      "Tompaság, enyhe lehangoltság",
      "Mozgáskedvelő gyakorlók",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "Szív- és érrendszeri betegség esetén a 40 perces intenzív tánc orvosi egyeztetést igényel.",
        "Ízületi problémáknál kíméletes mozgás ajánlott.",
        "Csukott szemmel táncolva ütközés, elesés veszélye: biztonságos teret kell kialakítani.",
        "Szédülés, egyensúlyzavar esetén nyitott szemmel végezd.",
      ],
      safety: "Akadálymentes térben, a saját tempódban táncolj; ha elfáradsz, lassíts.",
    },
    practice: {
      posture: "Állás, szabad tánc, majd fekvés.",
      duration: "65 perc.",
      equipment: "A technikához komponált zene, nagy, biztonságos tér.",
      prerequisites: "Alapszintű fizikai terhelhetőség.",
    },
    related: ["sama", "osho-kundalini", "osho-dinamikus"],
  },
  {
    slug: "osho-csakra-legzes",
    number: 68,
    name: "Osho Csakra Légzés",
    original: { text: "Osho Chakra Breathing Meditation", language: "angol" },
    international: "Osho Chakra Breathing Meditation",
    tradition: "osho",
    lineage: "Osho aktív meditációi",
    categories: ["szomatikus", "vizualizacios"],
    difficulty: 3,
    requiresInitiation: false,
    intense: true,
    goals: ["feszultsegoldas", "testtudat"],
    states: [],
    summary:
      "Egyórás aktív meditáció, amelyben a gyakorló mély, gyors, nyitott szájú légzéssel a hét csakrán halad végig a gerinc tövétől a fejtetőig és vissza, csengőhangok jelzésére. Utána 15 perc csendes ülés következik. A gyors szájlégzés hiperventilációt okoz.",
    history: {
      period: "1980-as évek, India (Púna)",
      figures: [OSHO_FIGURE],
      texts: [OSHO_BOOK],
      body: "A gyakorlat a tantrikus csakrarendszer hét központját (lásd csakra-meditáció) kapcsolja össze az intenzív légzéssel. Osho szerint a légzés „felébreszti” és tudatossá teszi az egyes központokat.\n\nRokon a nyugati intenzív légzéses módszerekkel (pl. holotróp légzés, rebirthing), amelyek szintén a hiperventiláció által kiváltott megváltozott tudatállapotra építenek.",
    },
    method: {
      anchor: "A légzés és a figyelem az egyes csakrák helyén, a zene és a csengők jelzése szerint.",
      phases: [
        { name: "Csakra légzés", duration: "45 perc", description: "Állva, laza térdekkel, mély és gyors légzés nyitott szájon át, egyenletes ritmusban; a figyelem csengőjelzésre a következő csakrához lép, a gerinc tövétől a fejtetőig, majd lefelé. A ciklus háromszor ismétlődik; a test mozgása segítheti a légzést." },
        { name: "Csendes ülés", duration: "15 perc", description: "Csukott szemmel, csendben, tanúként figyelve." },
      ],
      body: "A légzés felfelé haladva egyre gyorsabb és finomabb; a gyakorló a csakrák helyén érzékelt érzetekre figyel.",
      handling:
        "Az érzelmek és testi érzetek (bizsergés, hőség, remegés) a gyakorlás természetes kísérői; a gyakorló nem keresi és nem nyomja el őket.",
    },
    science: {
      body: "Erre a technikára nincs célzott kutatás. A gyors, nyitott szájú légzés hiperventilációt okoz: hipokapnia, lúgos irányú eltolódás, agyi érösszehúzódás, zsibbadás, görcsös kéz- és arcizom-összehúzódás (tetánia), szédülés. Ezek a tünetek a „csakra-élmények” egy részét magyarázhatják.\n\nA holotróp légzésről kis vizsgálatok csökkent halálszorongást és jobb önismeretet írtak le, de a módszertan gyenge, és nemkívánatos események (pl. pszichotikus epizód) is előfordultak.",
      mechanisms: [
        "Hiperventiláció: hipokapnia, szimpatikus aktiváció",
        "Megváltozott tudatállapot a légzési alkalózis miatt",
        "Testtájakra irányuló interoceptív figyelem",
      ],
      evidence: "nincs",
    },
    indications: [
      "Egészséges, tapasztalt gyakorlók intenzív testtudati munkája, vezetővel",
      "Tompaság, a test „elzsibbadt” érzése (csak a kizáró okok átgondolása után)",
      "Csoportos elvonulások strukturált keretében",
    ],
    contraindications: {
      level: "magas",
      items: [
        ...HYPERVENTILATION_RISKS,
        "Pánikbetegség, szorongásos zavar: a hiperventiláció rohamot válthat ki.",
        "Asztma, krónikus légzőszervi betegség: ellenjavallt.",
        "Pszichózis, bipoláris zavar, disszociáció, kezeletlen trauma: ellenjavallt.",
      ],
      safety: "Csak egészséges felnőtteknek, tapasztalt vezetővel. Ha zsibbadás, görcs vagy szédülés jelentkezik, lassíts, és lélegezz nyugodtan az orron át. Soha ne gyakorold vízben vagy vezetés előtt. Állva végzett gyors légzésnél szédülés, zsibbadás vagy látászavar esetén azonnal ülj vagy feküdj le, és lélegezz lassan orron át: állva a túllégzés ájulást és elesést okozhat.",
    },
    practice: {
      posture: "Állás laza térdekkel, majd ülés.",
      duration: "60 perc.",
      equipment: "A technikához komponált, csengőjelzéses zene.",
      prerequisites: "Egészségi alkalmasság, a kizáró okok átgondolása.",
    },
    related: ["osho-dinamikus", "csakra-kundalini", "osho-csakra-hangok"],
  },
  {
    slug: "osho-csakra-hangok",
    number: 69,
    name: "Osho Csakra Hangok",
    original: { text: "Osho Chakra Sounds Meditation", language: "angol" },
    international: "Osho Chakra Sounds Meditation",
    tradition: "osho",
    lineage: "Osho aktív meditációi",
    categories: ["mantra", "vizualizacios"],
    difficulty: 2,
    requiresInitiation: false,
    goals: ["testtudat", "erzelmi", "stressz"],
    states: ["tulporgott", "befagyott"],
    summary:
      "Egyórás hangalapú meditáció, amelyben a gyakorló a zenére a hét csakra helyén hangokat ad ki (vagy belül hallgatja őket), a gerinc tövétől felfelé és vissza. Utána 15 perc csend következik; a csakra légzésnél jóval kíméletesebb.",
    history: {
      period: "1980-as évek, India",
      figures: [OSHO_FIGURE],
      texts: [OSHO_BOOK],
      body: "A technika a csakrák és a hangok kapcsolatára épít, amely a tantrikus hagyomány bídzsa-mantráiban is megjelenik. Osho változata nem rögzített szótagokat, hanem a zene által sugallt, szabadon választott hangokat használja.\n\nRokon a nyugati hangterápiás és tonizáló gyakorlatokkal.",
    },
    method: {
      anchor: "A saját hang rezgése az egyes csakrák helyén, a zene hangmagassága szerint.",
      phases: [
        { name: "Csakra hangok", duration: "45 perc", description: "Csukott szemmel, ülve vagy állva a gyakorló a zene által jelzett hangmagasságon hangot ad ki, és a csakra helyén érzi a rezgést; alulról felfelé, majd lefelé, háromszor." },
        { name: "Csend", duration: "15 perc", description: "Csendes ülés, a hangok utáni rezgések és a csend megfigyelése." },
      ],
      body: "A hangadás lehet hangos vagy halk; a gyakorló ugyanazt a technikát belső hallgatással is végezheti.",
      handling:
        "A gondolatokat a hangadás és a rezgés érzete szorítja ki. A felmerülő érzelmek a hangban kifejeződhetnek.",
    },
    science: {
      body: "Erre a technikára nincs célzott kutatás. A hosszú kilégzéssel járó hangadás (éneklés, zümmögés) lassítja a légzést és vagális aktivációval járhat; a közös éneklés kutatásai szorongáscsökkenést és jobb hangulatot írtak le. A test egyes részeire irányított figyelem az interoceptív tudatosságot fejleszti.",
      mechanisms: [
        "Hangadás hosszú kilégzéssel: lassú légzés, vagális aktiváció",
        "Vibrációs testérzékelés",
        "Interoceptív figyelem testtájakra",
      ],
      evidence: "nincs",
    },
    indications: [
      "Feszültség, nyugtalanság",
      "Gátolt önkifejezés, a hang szabad használatának gyakorlása",
      "Testtudat fejlesztése",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Hangszálbetegség esetén a hosszú hangadás kerülendő; belső hallgatással végezhető.",
        "Pánikbetegségben a testi érzetekre irányuló figyelem eleinte fokozhatja a szorongást.",
        "Ha szédülés jelentkezik, rövidíts a hangadáson.",
      ],
      safety: "Kényelmes hangerővel, erőltetés nélkül adj hangot.",
    },
    practice: {
      posture: "Ülés vagy állás.",
      duration: "60 perc.",
      equipment: "A technikához komponált zene.",
      prerequisites: "Nincs.",
    },
    related: ["osho-nadabrahma", "csakra-kundalini", "osho-csakra-legzes"],
  },
  {
    slug: "osho-no-mind",
    number: 70,
    name: "Osho No-Mind (meditációs terápia)",
    original: { text: "Osho No-Mind Meditative Therapy", language: "angol" },
    international: "Osho No-Mind",
    tradition: "osho",
    lineage: "Osho meditációs terápiái",
    categories: ["szomatikus", "nyitott"],
    difficulty: 3,
    requiresInitiation: false,
    intense: true,
    goals: ["feszultsegoldas", "onkutatas"],
    states: ["ragodo"],
    summary:
      "Hétnapos folyamat, naponta két órával: egy óra halandzsa (gibberish, értelmetlen hangok és szavak szabad áradása mozgással), majd egy óra mozdulatlan, csendes ülés. A racionális elme „kiürítése” után a gyakorló a csendben figyel.",
    history: {
      period: "1980-as évek vége, India (Púna)",
      figures: [OSHO_FIGURE],
      texts: [OSHO_BOOK, "Osho: No-Mind, a nap virágai"],
      body: "A „meditációs terápiák” Osho életének utolsó éveiben születtek, és hosszabb, több napos vagy hetes folyamatként épülnek fel. Osho szerint a halandzsa egy 8. századi szúfi misztikus, Dzsabbar nevéhez köthető „Dzsibberis” gyakorlatára vezethető vissza; ez a történeti állítás nem igazolt.\n\nA halandzsa a dinamikus meditáció katarzisához hasonlóan a felgyűlt gondolati és érzelmi feszültség kiadására szolgál, a nyelv kontrolljának elengedésével.",
    },
    method: {
      anchor: "Az első órában az értelmetlen hangok szabad áradása és a test mozgása; a második órában a csend és a mozdulatlanság.",
      phases: [
        { name: "Halandzsa", duration: "1 óra", description: "Csukott szemmel, értelmetlen hangok és nem létező szavak kimondása, kiabálása, a test szabad mozgásával; a gyakorló mindent kiad, ami benne van, értelmes nyelv nélkül." },
        { name: "Csendes ülés", duration: "1 óra", description: "Teljes mozdulatlanság, csukott szem, a gondolatok és érzések tanúként való figyelése. A végén egy jelre a gyakorló hátrahanyatlik, és elengedi magát." },
      ],
      body: "A folyamat hét egymást követő napon zajlik, általában csoportban, vezetővel. A gyakorló a hét alatt nem beszél sokat a tapasztalatairól.",
      handling:
        "A gondolatokat nem elemzi: a halandzsa „kiüríti” a verbális folyamatot, a csendben a maradékot tanúként figyeli.",
    },
    science: {
      body: "Erre a technikára nincs célzott kutatás. A glosszolália (nyelveken szólás) képalkotó vizsgálata szerint a frontális lebeny aktivitása csökken, ami a szándékos kontroll lazulásával járhat (Newberg és mtsai, 2006, Psychiatry Research: Neuroimaging). A hosszú, mozdulatlan ülés a nyitott monitorozás kategóriájába tartozik.\n\nAz érzelmek nem verbális kifejezésének hatása vegyes a kutatásokban (lásd a katarzis-hipotézis vitáját).",
      mechanisms: [
        "A verbális, szándékos kontroll lazulása (frontális aktivitás csökkenése)",
        "Érzelmi és testi kifejezés (vitatott hatás)",
        "Nyitott monitorozás a csendes szakaszban",
      ],
      evidence: "nincs",
    },
    indications: [
      "Gondolati túlpörgés, erős belső monológ",
      "Gátolt önkifejezés",
      "Elvonulási keretben végzett, intenzív önismereti munka",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "Pszichózis, bipoláris zavar: a kontroll elengedése destabilizálhat, ellenjavallt.",
        "Kezeletlen trauma, PTSD: az érzelmi kisülés elárasztó lehet.",
        "Hangszálbetegség esetén a kiabálás kerülendő.",
        "Az egyórás mozdulatlan ülés hát- és ízületi panaszokat okozhat; szék használható.",
      ],
      safety: "Csoportban, tapasztalt vezetővel végezd, a kizáró okok átgondolása után.",
    },
    practice: {
      posture: "Ülés vagy állás, szabad mozgással; a második órában mozdulatlan ülés.",
      duration: "7 nap, naponta 2 óra.",
      equipment: "Csendes, zavartalan tér; vezető.",
      prerequisites: "Pszichés stabilitás, vezető.",
    },
    related: ["osho-devavani", "osho-misztikus-rozsa", "osho-dinamikus"],
  },
  {
    slug: "osho-misztikus-rozsa",
    number: 71,
    name: "Osho Misztikus Rózsa (Mystic Rose)",
    original: { text: "Osho Mystic Rose Meditative Therapy", language: "angol" },
    international: "Osho Mystic Rose",
    tradition: "osho",
    lineage: "Osho meditációs terápiái",
    categories: ["szomatikus", "nyitott"],
    difficulty: 4,
    requiresInitiation: false,
    intense: true,
    goals: ["feszultsegoldas", "erzelmi", "onkutatas"],
    states: ["ragodo"],
    summary:
      "Háromhetes, intenzív meditációs folyamat, naponta három órával: az első héten nevetés, a második héten sírás, a harmadik héten csendes szemlélődés („A hegyek figyelője”). Az érzelmek mélyrétegű kifejezésére és elengedésére épül; jelentős pszichés terhelés.",
    history: {
      period: "1988, India (Púna)",
      figures: [OSHO_FIGURE],
      texts: [OSHO_BOOK, "Osho: A misztikus rózsa"],
      body: "Osho 1988-ban vezette be, egyik utolsó nagy módszereként, azzal a céllal, hogy a résztvevők a felgyűlt fájdalmat és a nevetés elfojtott képességét is felszínre hozzák. Az első héten a „Buddha nevetése”, a másodikon a „fájdalom könnyei”, a harmadikon a csendes megfigyelés következik.\n\nA folyamatot ma képzett facilitátorok vezetik, jellemzően elvonulásos keretben.",
    },
    method: {
      anchor: "Hetenként változik: a nevetés, a sírás, majd a csendes tanúság.",
      phases: [
        { name: "Nevetés", duration: "1. hét, napi 3 óra", description: "Ok nélküli nevetés, amely kezdetben mesterséges, később spontánná válik; a gyakorló hagyja, hogy a nevetés átjárja." },
        { name: "Sírás", duration: "2. hét, napi 3 óra", description: "A sírás, a fájdalom és a szomorúság szabad kifejezése; a gyakorló nem keresi az okát, csak engedi." },
        { name: "A hegyek figyelője", duration: "3. hét, napi 3 óra", description: "Csendes ülés, a tapasztalat tanúként való megfigyelése, mint aki a hegyről nézi a völgyet." },
      ],
      body: "A folyamat napi rendje szigorú; a résztvevők a három hét alatt nem végeznek más intenzív terápiás munkát.",
      handling:
        "Az érzelmeket a gyakorló nem elemzi és nem értelmezi, hanem testileg kifejezi, majd a harmadik héten tanúként figyeli.",
    },
    science: {
      body: "Erre a technikára nincs célzott kutatás. A nevetés-jóga és a nevetésterápia vizsgálatai a stressz és a depressziós tünetek csökkenését írták le (pl. van der Wal és Kok, 2019, Social Science & Medicine metaanalízis), bár a bizonyíték mérsékelt. A sírás kutatásai szerint a sírás egyes helyzetekben önmegnyugtató, paraszimpatikus hatású lehet (Gračanin és mtsai, 2014, Frontiers in Psychology).\n\nA háromhetes intenzív érzelmi munka kockázatait (elárasztás, destabilizáció) a kutatások nem vizsgálták.",
      mechanisms: [
        "Nevetés: stresszcsökkenés; egy kis, 2017-es PET-vizsgálat a közös nevetés után a szervezet saját opioidjainak felszabadulására utaló jelet írt le",
        "Sírás: lehetséges önmegnyugtató, paraszimpatikus hatás",
        "Érzelmi kifejezés, majd nyitott monitorozás",
      ],
      evidence: "nincs",
    },
    indications: [
      "Elfojtott érzelmek, régóta tartott gyász vagy fájdalom (stabil lelkiállapotban)",
      "Érzelmi „lefagyottság”, a nevetés és a sírás képességének elvesztése",
      "Elvonulásos önismereti munka képzett facilitátorral",
    ],
    contraindications: {
      level: "magas",
      items: [
        "Kezeletlen trauma, PTSD: a sírás és a fájdalom felszínre hozása elárasztó, retraumatizáló lehet.",
        "Súlyos depresszió, öngyilkossági gondolatok: ellenjavallt.",
        "Pszichózis, bipoláris zavar: ellenjavallt.",
        "Friss gyász vagy akut krízis esetén csak terapeutával egyeztetve.",
      ],
      safety: "Csak képzett facilitátorral, előzetes egészségi és pszichés szűréssel, stabil lelkiállapotban. A folyamat során és utána legyen elérhető szakmai támogatás.",
    },
    practice: {
      posture: "Ülés, fekvés, szabad mozgás.",
      duration: "21 nap, naponta 3 óra.",
      equipment: "Elvonulási keret, képzett facilitátor.",
      prerequisites: "Pszichés stabilitás, előzetes szűrés.",
    },
    related: ["osho-no-mind", "osho-dinamikus", "rain"],
  },
  {
    slug: "osho-devavani",
    number: 72,
    name: "Osho Devavani Meditáció",
    original: { text: "Osho Devavani Meditation", language: "angol (szanszkrit: deva-vāṇī)" },
    international: "Osho Devavani Meditation",
    tradition: "osho",
    lineage: "Osho aktív meditációi",
    categories: ["mantra", "szomatikus"],
    difficulty: 2,
    requiresInitiation: false,
    goals: ["feszultsegoldas", "stressz", "erzelmi"],
    states: ["ragodo", "tulporgott"],
    summary:
      "Négyfázisú, egyórás esti meditáció, amelynek középpontjában a glosszolália, a spontán, értelmetlen hangadás áll („mint egy kisgyerek gügyögése”). Az elme kontrolljának ellazítását és a belső csendet szolgálja.",
    history: {
      period: "1970-es évek, India",
      figures: [OSHO_FIGURE],
      texts: [OSHO_BOOK],
      body: "A „dévavání” jelentése „isteni hang”. A glosszolália (nyelveken szólás) több vallási hagyományban, például a pünkösdi kereszténységben is jelen van. Osho változata vallási tartalom nélkül, a verbális kontroll elengedésének eszközeként használja.",
    },
    method: {
      anchor: "A spontán hangadás és a test mozgása, majd a csend.",
      phases: [
        { name: "Csendes ülés", duration: "15 perc", description: "Csukott szemmel, lágy zenére, csendben ül." },
        { name: "Hangadás ülve", duration: "15 perc", description: "Értelmetlen, lágy hangok („la la la”), amelyek folyamatosan, ismeretlen nyelvként áradnak; a gyakorló nem formál szavakat." },
        { name: "Hangadás állva", duration: "15 perc", description: "Állva folytatja a hangadást, és hagyja, hogy a test lágyan mozogjon vele." },
        { name: "Fekvés", duration: "15 perc", description: "Mozdulatlan, csendes fekvés." },
      ],
      body: "A gyakorlás este, lefekvés előtt végezhető; a hangok legyenek lágyak, nem kiabálók.",
      handling:
        "A gondolkodás verbális csatornáját a hangadás „lefoglalja”, így a gondolatok elcsendesednek.",
    },
    science: {
      body: "A glosszolália képalkotó vizsgálata szerint a frontális lebeny aktivitása csökken, ami a szándékos verbális kontroll lazulásával járhat (Newberg és mtsai, 2006, Psychiatry Research: Neuroimaging). Pünkösdi közösségekben végzett vizsgálatokban a nyelveken szólás alacsonyabb stresszhormon-szinttel járt (Lynn és mtsai, 2010). Magára a Devavanira nincs célzott kutatás.",
      mechanisms: [
        "A verbális, szándékos kontroll lazulása",
        "Hosszú kilégzéses hangadás: lassú légzés",
        "Lágy mozgás és csend: paraszimpatikus túlsúly",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Gondolati túlpörgés, erős belső monológ",
      "Esti lecsendesedés",
      "A hang és az önkifejezés gátlásainak oldása",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Pszichózis esetén a nyelv kontrolljának elengedése destabilizálhat.",
        "Vallási meggyőződéssel ütközhet (a glosszolália egyes közösségekben szent gyakorlat).",
        "Hangszálbetegség esetén halk hangadás javasolt.",
      ],
      safety: "Lágy hangerővel, kényelmes ritmusban gyakorold.",
    },
    practice: {
      posture: "Ülés, állás, fekvés.",
      duration: "60 perc, este.",
      equipment: "A technikához komponált zene.",
      prerequisites: "Nincs.",
    },
    related: ["osho-no-mind", "japa", "osho-csakra-hangok"],
  },
  {
    slug: "osho-gourishankar",
    number: 73,
    name: "Osho Gourishankar Meditáció",
    original: { text: "Osho Gourishankar Meditation", language: "angol" },
    international: "Osho Gourishankar Meditation",
    tradition: "osho",
    lineage: "Osho aktív meditációi",
    categories: ["szomatikus", "fokuszalt"],
    difficulty: 3,
    requiresInitiation: false,
    intense: true,
    goals: ["feszultsegoldas", "fokusz", "testtudat"],
    states: ["befagyott", "szetszort"],
    summary:
      "Négyfázisú, egyórás esti meditáció: mély légzés visszatartással, a tekintet lágy rögzítése egy fénypontra (trátaka-elemekkel), spontán, lassú mozgás (latihan), végül mozdulatlan fekvés. A légzés megváltoztatja a test vérgáz-összetételét, ezért óvatosságot igényel.",
    history: {
      period: "1970-es évek, India",
      figures: [OSHO_FIGURE],
      texts: [OSHO_BOOK],
      body: "A gyakorlat nevét a Himalája egyik csúcsáról kapta. A harmadik fázis a latihanra, az indonéz Subud mozgalom spontán mozgásgyakorlatára utal, amelyet Muhammad Subuh Sumohadiwidjojo alapított a 20. század elején.\n\nA második fázis a jógikus trátaka lágyabb, villódzó fényt használó változata.",
    },
    method: {
      anchor: "A légzés, egy lágy fény (pl. kék fény vagy gyertya), a spontán mozgás, majd a csend.",
      phases: [
        { name: "Légzés", duration: "15 perc", description: "Mély belégzés az orron, a levegő visszatartása, amíg kényelmes, majd lassú kilégzés a szájon; a ciklus ismétlődik." },
        { name: "Fény", duration: "15 perc", description: "Csendes ülés, a tekintet lágyan egy villódzó fényre (vagy gyertyára) irányul, a test mozdulatlan." },
        { name: "Latihan", duration: "15 perc", description: "Állva a gyakorló hagyja, hogy a test magától, lassan, lágyan mozogni kezdjen; nem irányítja a mozgást." },
        { name: "Fekvés", duration: "15 perc", description: "Mozdulatlan, csendes fekvés." },
      ],
      body: "A gyakorlás este végezhető, a hozzá komponált zenére. Osho szerint az első fázis légzése megváltoztatja a vér szén-dioxid-szintjét, ami a hegymászáshoz hasonló könnyed állapotot okoz.",
      handling:
        "A második fázisban a gondolatokat a fényre irányuló lágy figyelem csendesíti; a harmadikban a test spontán mozgása veszi át az irányítást.",
    },
    science: {
      body: "Erre a technikára nincs célzott kutatás. A mély légzés és a visszatartás váltakozása a vérgázok átmeneti változását (mély légzésnél hipokapnia, visszatartásnál szén-dioxid-felhalmozódás) okozza, ami szédülést és megváltozott tudatállapotot eredményezhet. A villódzó fény a fényérzékeny epilepsziában rohamot provokálhat.\n\nA tekintet rögzítése és a lassú, spontán mozgás a trátaka és a mozgásos meditációk rokon hatásaival írható le.",
      mechanisms: [
        "Légzésvisszatartás és mély légzés: vérgázváltozás",
        "Vizuális fixáció: a szemmozgások és a gondolati váltások csökkenése",
        "Spontán mozgás: a tudatos kontroll lazulása",
      ],
      evidence: "nincs",
    },
    indications: [
      "Egészséges gyakorlók, akik az esti aktív és csendes elemek kombinációját keresik",
      "Szétszórt figyelem, tompaság",
      "Testi merevség, a spontán mozgás felfedezése",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "Epilepszia (különösen fényérzékeny): a villódzó fény miatt ellenjavallt.",
        "Szív- és érrendszeri betegség, magas vérnyomás, terhesség: a légzésvisszatartás ellenjavallt.",
        "Zöldhályog, szembetegség: a fényfixáció kerülendő.",
        "Pszichózis, disszociáció esetén a spontán mozgás és a megváltozott tudatállapot destabilizálhat.",
      ],
      safety: "A visszatartás soha ne legyen erőltetett. Villódzás nélküli, lágy fényt használj. Szédülés esetén lélegezz természetesen.",
    },
    practice: {
      posture: "Ülés, állás, fekvés.",
      duration: "60 perc, este.",
      equipment: "A technikához komponált zene, lágy fényforrás.",
      prerequisites: "Egészségi alkalmasság.",
    },
    related: ["trataka", "osho-kundalini", "osho-mandala"],
  },
  {
    slug: "osho-mandala",
    number: 74,
    name: "Osho Mandala Meditáció",
    original: { text: "Osho Mandala Meditation", language: "angol (szanszkrit: maṇḍala)" },
    international: "Osho Mandala Meditation",
    tradition: "osho",
    lineage: "Osho aktív meditációi",
    categories: ["szomatikus", "fokuszalt"],
    difficulty: 3,
    requiresInitiation: false,
    intense: true,
    goals: ["feszultsegoldas", "fokusz", "testtudat"],
    states: ["befagyott", "szetszort"],
    summary:
      "Négyfázisú, egyórás aktív meditáció: helyben futás, a felsőtest körkörös ringatása ülve, a szemgolyók körkörös mozgatása nyitott szemmel fekve, végül mozdulatlan csend. A cél az energia „középpontba gyűjtése”, a mozgás egyre finomabb köreivel.",
    history: {
      period: "1970-es évek, India",
      figures: [OSHO_FIGURE],
      texts: [OSHO_BOOK],
      body: "A „mandala” kört, középpontot jelent; a technika körkörös mozgásai a figyelem és az energia középpontba gyűjtését jelképezik. Osho a dinamikus meditáció egyik alternatívájának szánta.",
    },
    method: {
      anchor: "Fázisonként: a futás, a törzs körzése, a szem körzése, majd a csend.",
      phases: [
        { name: "Futás helyben", duration: "15 perc", description: "Nyitott szemmel helyben futás, lassan indulva, fokozatosan gyorsulva, a térdeket magasra emelve; mély, egyenletes légzés." },
        { name: "Törzskörzés", duration: "15 perc", description: "Csukott szemmel ülve a felsőtest lassú, körkörös ringatása, mint a nád a szélben, a köldöktől." },
        { name: "Szemkörzés", duration: "15 perc", description: "Hanyatt fekve, nyitott szemmel, mozdulatlan fejjel a szemgolyók lassú, körkörös mozgatása az óramutató járásával egyezően, mintha egy nagy órán követnék a mutatót." },
        { name: "Csend", duration: "15 perc", description: "Csukott szemmel, mozdulatlan fekvés." },
      ],
      body: "A gyakorlás bármikor végezhető, a hozzá komponált zenére. A mozgás köre fázisról fázisra kisebb lesz: a test egésze, a törzs, a szem, végül a mozdulatlanság.",
      handling:
        "A gondolatokat a ritmikus mozgás és a fokozatosan szűkülő fókusz csendesíti.",
    },
    science: {
      body: "Erre a technikára nincs célzott kutatás. A helyben futás aerob terhelés, amely hangulatjavító hatású; a szemmozgásokkal kapcsolatban az EMDR-kutatások szerint a kétoldali szemmozgás csökkentheti az érzelmi emlékek intenzitását, de ez a mechanizmus itt nem vizsgált.\n\nA mozgás utáni csend a paraszimpatikus visszarendeződést segítheti.",
      mechanisms: [
        "Aerob mozgás: hangulatjavulás (feltételezett endokannabinoid- és endorfinhatás)",
        "Ritmikus, körkörös mozgás: vesztibuláris stimuláció",
        "Szűkülő figyelmi fókusz, majd csend",
      ],
      evidence: "nincs",
    },
    indications: [
      "Tompaság, energiahiány",
      "Szétszórt figyelem",
      "A dinamikus meditáció kíméletesebb, hiperventiláció nélküli alternatívája",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "Szív- és érrendszeri betegség esetén a 15 perces futás orvosi egyeztetést igényel.",
        "Térd- és ízületi problémáknál a futás kíméletes, lassú változata vagy gyaloglás javasolt.",
        "Egyensúlyzavar, szédülés: a törzs- és szemkörzés rosszullétet okozhat.",
        "Zöldhályog, szembetegség, migrén: a szemkörzés kerülendő.",
      ],
      safety: "A futást a saját tempódban végezd; ha szédülsz, lassíts. A szemkörzés legyen lassú és laza.",
    },
    practice: {
      posture: "Állás (futás), ülés, fekvés.",
      duration: "60 perc.",
      equipment: "A technikához komponált zene, puha talaj.",
      prerequisites: "Alapszintű fizikai terhelhetőség.",
    },
    related: ["osho-dinamikus", "osho-gourishankar"],
  },
];
