/**
 * Magyarul olvasható (Tudástár, 2026. december 13.): magyar nyelven megjelent könyvek és ingyenes szövegek.
 * Minden tétel megjelenési adata könyvesbolti, antikváriumi vagy könyvtári katalógusban ellenőrizve (2026. december 13.).
 * Nem reklám: bolti linket nem adunk, ingyenes szövegnél a Magyar Elektronikus Könyvtárra mutatunk.
 */
export type ReadingCategory = "klasszikus" | "meditacio" | "tudomany" | "program" | "trauma";

export type ReadingItem = {
  title: string;
  author: string;
  /** Fordító, ha ismert. */
  translator?: string;
  publisher: string;
  year: string;
  category: ReadingCategory;
  /** Egy-két mondat: miről szól, kinek ajánlott. */
  note: string;
  /** Ingyenes, jogtiszta elektronikus változat (MEK). */
  free?: string;
  /** Kapcsolódó Tudástár-oldal. */
  related?: { href: string; label: string };
};

export const READING_CHECKED = "2026-12-13";

export const READING_CATEGORIES: Record<ReadingCategory, { label: string; description: string }> = {
  klasszikus: {
    label: "Klasszikus szövegek magyarul",
    description: "A hagyományok alapszövegei magyar fordításban; néhány ingyen is olvasható a Magyar Elektronikus Könyvtárban.",
  },
  meditacio: {
    label: "Meditáció és tudatos jelenlét",
    description: "Tanítók könyvei a gyakorlás szemléletéről, a hétköznapi figyelemről és az elfogadásról.",
  },
  tudomany: {
    label: "Tudományos ismeretterjesztés",
    description: "Kutatókról és kutatásokról szóló, közérthető könyvek az alvásról, a légzésről és az önegyüttérzésről.",
  },
  program: {
    label: "Nyolchetes programok könyvei",
    description: "A klinikai mindfulness-programok hivatalos munkafüzetei és kísérőkönyvei, hanganyagokkal.",
  },
  trauma: {
    label: "Test, stressz és trauma",
    description:
      "Szakkönyvek közérthető nyelven a test szerepéről a megterhelő élmények feldolgozásában. Ha te magad érintett vagy, a legjobb szakember mellett olvasni őket.",
  },
};

export const READING_CATEGORY_ORDER: ReadingCategory[] = ["klasszikus", "meditacio", "tudomany", "program", "trauma"];

export const READING_LIST: ReadingItem[] = [
  // Klasszikus szövegek
  {
    title: "Jóga-szútra",
    author: "Patandzsali",
    translator: "Farkas Attila Márton és Tenigl-Takács László",
    publisher: "A Tan Kapuja (Kelet Kincsei sorozat)",
    year: "2022",
    category: "klasszikus",
    note: "A klasszikus jóga alapszövege a szanszkrit eredetivel és nyelvtani magyarázatokkal.",
    related: { href: "/klasszikus-szovegek/joga-szutrak", label: "A Jóga-szútrák bemutatása" },
  },
  {
    title: "Patandzsali Jóga-szútrája a klasszikus magyarázatok tükrében",
    author: "Edwin F. Bryant",
    translator: "Pintér Ferenc",
    publisher: "L'Harmattan",
    year: "2025",
    category: "klasszikus",
    note: "Részletes, szútránként haladó magyarázat a hagyományos indiai kommentárok alapján; aki elmélyülne a szövegben.",
    related: { href: "/klasszikus-szovegek/joga-szutrak", label: "A Jóga-szútrák bemutatása" },
  },
  {
    title: "A Hatha-jóga lámpása",
    author: "Szvátmárama",
    publisher: "Terebess",
    year: "2000",
    category: "klasszikus",
    note: "A Hatha-jóga-pradípiká első, szanszkrit eredetiből készült magyar fordítása. Ma főként antikváriumban kapható.",
    related: { href: "/klasszikus-szovegek/hatha-joga-pradipika", label: "A Hatha-jóga-pradípiká bemutatása" },
  },
  {
    title: "A Magasztos szózata (Bhagavad-gítá)",
    author: "ismeretlen szerző, a Mahábhárata része",
    translator: "Vekerdi József",
    publisher: "Európa",
    year: "1987",
    category: "klasszikus",
    note: "A Bhagavad-gítá tiszta, jól olvasható prózafordítása.",
    free: "https://mek.oszk.hu/00100/00160/",
    related: { href: "/klasszikus-szovegek/bhagavad-gita", label: "A Bhagavad-gítá bemutatása" },
  },
  {
    title: "A Tan ösvénye (Dhammapada)",
    author: "a páli kánon része",
    translator: "Vekerdi József",
    publisher: "Magyar Elektronikus Könyvtár",
    year: "online",
    category: "klasszikus",
    note: "A Buddha tanításainak rövid, verses gyűjteménye, a magyarázó történetekkel együtt.",
    free: "https://mek.oszk.hu/00100/00165/",
  },
  {
    title: "Az Út és Erény könyve (Tao Te King)",
    author: "Lao-ce",
    translator: "Weöres Sándor, Tőkei Ferenc prózafordítása alapján",
    publisher: "Európa",
    year: "1958 (azóta több kiadásban)",
    category: "klasszikus",
    note: "A taoizmus alapszövegének klasszikus magyar fordítása, Tőkei Ferenc jegyzeteivel.",
    free: "https://mek.oszk.hu/00100/00191/",
    related: { href: "/klasszikus-szovegek/tao-te-king", label: "A Tao Te King bemutatása" },
  },

  // Meditáció és tudatos jelenlét
  {
    title: "Bárhová mész, ott vagy",
    author: "Jon Kabat-Zinn",
    translator: "Veszprémi Krisztina",
    publisher: "Ursus Libris",
    year: "2022 (korábban 2009)",
    category: "meditacio",
    note: "Rövid fejezetekben a tudatos jelenlétről a hétköznapokban; az MBSR alkotójának talán legolvasottabb könyve.",
    related: { href: "/meditaciok/mbsr", label: "MBSR" },
  },
  {
    title: "Az éber figyelemről: örök kezdőknek",
    author: "Jon Kabat-Zinn",
    translator: "Veszprémi Krisztina",
    publisher: "Ursus Libris",
    year: "2016",
    category: "meditacio",
    note: "Rövid bevezetés kezdőknek a tudatos jelenlét szemléletébe.",
  },
  {
    title: "Zen szellem, a kezdő szellem",
    author: "Szuzuki Sunrjú",
    translator: "Boros Dókó László",
    publisher: "Filosz",
    year: "2002, 2007",
    category: "meditacio",
    note: "Rögtönzött beszédek a zen ülő meditációról; a nyugati zen egyik legolvasottabb könyve.",
    related: { href: "/meditaciok/zazen-szuszokukan", label: "Zazen" },
  },
  {
    title: "Sár nélkül nincsen lótusz",
    author: "Thich Nhat Hanh",
    translator: "Máriás Petra",
    publisher: "Ursus Libris",
    year: "2023",
    category: "meditacio",
    note: "A szenvedéssel és a nehéz érzelmekkel való bánásmódról, a tudatos jelenlét gyakorlatán keresztül.",
    related: { href: "/tudastar/ki-kicsoda#thich-nhat-hanh", label: "Thich Nhat Hanh" },
  },
  {
    title: "Az élet művészete: Vipasszaná meditáció S. N. Goenka tanítása alapján",
    author: "William Hart",
    publisher: "Ursus Libris",
    year: "2019",
    category: "meditacio",
    note: "A Goenka-féle vipasszaná tanfolyamok szemléletének összefoglalása.",
    related: { href: "/meditaciok/goenka-vipasszana", label: "Goenka-féle vipasszaná" },
  },
  {
    title: "Radikális elfogadás",
    author: "Tara Brach",
    translator: "Kós Judit",
    publisher: "Ursus Libris",
    year: "2019",
    category: "meditacio",
    note: "Az önkritikáról és a szégyenről, terápiás esetekkel és meditációs gyakorlatokkal.",
    related: { href: "/meditaciok/rain", label: "RAIN" },
  },

  // Tudományos ismeretterjesztés
  {
    title: "Miért alszunk?",
    author: "Matthew Walker",
    translator: "Zentai György",
    publisher: "Akkord",
    year: "2019 (azóta új kiadásban is)",
    category: "tudomany",
    note: "Alváskutató könyve az alvás szerepéről a tanulásban, az egészségben és az érzelmek szabályozásában.",
    related: { href: "/eletmodorvoslas/alvas", label: "Az alvás pillére" },
  },
  {
    title: "Lélegzet",
    author: "James Nestor",
    translator: "Tomori Gábor",
    publisher: "XXI. Század",
    year: "2021",
    category: "tudomany",
    note: "Olvasmányos riportkönyv a légzésről és a légzéstechnikák történetéről. Egyes állításai túlmutatnak azon, amit a kutatások igazolnak; ebben a Kutatástár és a Tévhitek segít eligazodni.",
    related: { href: "/tevhitek", label: "Tévhitek" },
  },
  {
    title: "Együttérzés önmagunkkal",
    author: "Kristin Neff",
    translator: "Malik Tóth István és Veszprémi Krisztina",
    publisher: "Ursus Libris",
    year: "2014",
    category: "tudomany",
    note: "Az önegyüttérzés kutatójának könyve arról, miben más az önegyüttérzés, mint az önsajnálat vagy az önértékelés.",
    related: { href: "/meditaciok/onegyutterzes-szunet", label: "Önegyüttérzés-szünet" },
  },

  // Programok
  {
    title: "Tudatos jelenlét a gyakorlatban",
    author: "John Teasdale, Mark Williams és Zindel Segal",
    publisher: "Kulcslyuk",
    year: "2016",
    category: "program",
    note: "A tudatos jelenléten alapuló kognitív terápia (MBCT) nyolchetes programjának hivatalos munkafüzete.",
    related: { href: "/meditaciok/mbct", label: "MBCT" },
  },
  {
    title: "Tudatos önegyüttérzés",
    author: "Kristin Neff és Christopher Germer",
    translator: "Kós Judit",
    publisher: "Ursus Libris",
    year: "2022",
    category: "program",
    note: "A tudatos önegyüttérzés program (MSC) munkafüzete.",
    related: { href: "/meditaciok/msc", label: "MSC" },
  },
  {
    title: "Mindfulness meditáció a fájdalom enyhítésére",
    author: "Jon Kabat-Zinn",
    translator: "Erdő Orsolya",
    publisher: "Édesvíz",
    year: "2023",
    category: "program",
    note: "Az MBSR szemléletű gyakorlatok krónikus fájdalommal élőknek. A kezelést nem pótolja, kiegészítheti.",
  },

  // Trauma
  {
    title: "A tigris felébresztése",
    author: "Peter A. Levine",
    translator: "Kós Judit",
    publisher: "Ursus Libris",
    year: "2017",
    category: "trauma",
    note: "A Somatic Experiencing módszer alapkönyve a test szerepéről a megterhelő élmények feldolgozásában.",
    related: { href: "/meditaciok/somatic-experiencing", label: "Somatic Experiencing" },
  },
  {
    title: "A test mindent számontart",
    author: "Bessel van der Kolk",
    translator: "Kós Judit",
    publisher: "Ursus Libris",
    year: "2020",
    category: "trauma",
    note: "Pszichiáter könyve az agy, az elme és a test szerepéről a traumafeldolgozásban.",
    related: { href: "/tudastar/segitseg", label: "Mikor kérj segítséget?" },
  },
];
