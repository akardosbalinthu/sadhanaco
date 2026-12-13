import type { Breathwork } from "@/types/breathwork";

/** E. Szúfi légzésgyakorlatok (43.) */
export const szufi: Breathwork[] = [
  {
    slug: "inayat-khan-elemi-legzesek",
    number: 40,
    name: "A négy elem légzései (Inájat Khán)",
    original: { text: "Elemental Purification Breaths", language: "angol" },
    international: "Four Elemental Breaths (Hazrat Inayat Khan)",
    synonyms: ["Elemental breaths", "Purification breaths", "Elemi légzések", "Tisztító légzések", "Inayat Khan légzés", "Szúfi légzés", "Föld, víz, tűz, levegő légzés"],
    school: "szufi",
    lineage: "Inájati szúfi hagyomány (Hazrat Inájat Khán, Sufi Order International, Sufi Movement)",
    effects: ["egyensuly", "paraszimpatikus"],
    difficulty: 1,
    goals: ["stressz", "energia", "fokusz"],
    states: ["ragodo", "faradt"],
    rhythm: {
      ratio: "4:0:4:0",
      steps: [
        { kind: "be", seconds: 4, label: "Belégzés (az elem szerinti úton)" },
        { kind: "ki", seconds: 4, label: "Kilégzés (az elem szerinti úton)" },
      ],
      route: "valtozo",
      routeNote: "föld: orron be, orron ki; víz: orron be, szájon ki; tűz: szájon be, orron ki; levegő: szájon be, szájon ki",
      rate: "kb. 7-8/perc, elemenként 5 légzés",
      pattern: "Négy sorozat, mindegyik öt nyugodt, teljes légzésből: a föld, a víz, a tűz és a levegő légzése, amelyek a be- és kilégzés útjában (orr vagy száj) különböznek, és mindegyikhez egy kép (az elem áramlásának iránya) tartozik.",
      pacer: true,
      dose: { unit: "perc", options: [1, 3], default: 3 },
    },
    summary:
      "Négy rövid, egyenként öt légzésből álló sorozat, amelyekben a légzés útja (orron vagy szájon át) és a hozzá kapcsolt kép a föld, a víz, a tűz és a levegő elemét idézi. Hazrat Inájat Khán indiai zenész és szúfi tanító a nyugati tanítványainak adta át a 20. század elején; az inájati szúfi közösségek napi reggeli gyakorlata.",
    history: {
      period: "1910-1927, Európa és Észak-Amerika; az inájati közösségekben ma is",
      figures: ["Hazrat Inájat Khán (1882-1927)", "Pír Viláját Inájat Khán (1916-2004)", "Pír Zia Inájat Khán (1971)"],
      texts: [
        "Inájat Khán: Gathas (a belső körnek szánt tanítások, köztük a légzésről szóló sorozat)",
        "The Sufi Message of Hazrat Inayat Khan, 1-14. kötet",
        "Pír Viláját Inájat Khán: Toward the One (1974)",
      ],
      body: "Inájat Khán Barodában született, az indiai klasszikus zene kiemelkedő művésze volt, és a csisztí szúfi rend tanítójaként 1910-ben érkezett nyugatra azzal a megbízással, hogy a szúfi üzenetet egyetemes formában adja át. A szúfi hagyományban a lélegzet tudatossága (pász-i anfász) régi elem, és Inájat Khán a légzést a szív és a test harmóniájának eszközeként tanította.\n\nAz elemi tisztító légzések az általa alapított közösségekben (ma Inayatiyya, Sufi Movement, Sufi Ruhaniat) a napi gyakorlat bevezető részei, gyakran a reggeli imádság előtt.",
    },
    method: {
      body: "A gyakorló állva vagy ülve, egyenes gerinccel végzi a négy sorozatot. A föld légzésében orron be és orron ki lélegzik, és elképzeli, hogy a belégzés a földből emelkedik fel a testébe, a kilégzés pedig visszaáramlik a földbe. A víz légzésében orron be, szájon ki lélegzik, a víz lefelé áramló, tisztító képével. A tűz légzésében szájon be, orron ki, a napfonattól felfelé szálló melegséggel és fénnyel. A levegő légzésében szájon be és szájon ki, a test minden pórusán átáramló könnyedség képével.\n\nA légzés nyugodt, teljes és ritmikus; minden elemhez öt légzés tartozik. A sorozatot rövid csend zárja.",
      mechanics: [
        "Négy eltérő légzési útvonal az orr és a száj kombinációival",
        "Nyugodt, teljes, egyenletes ritmusú légzés",
        "Az elemekhez kapcsolt képek és a figyelem iránya (fel, le, ki)",
        "Elemenként öt légzés, utána csendes megfigyelés",
      ],
      cycle: "4 × 5 légzés, kb. 3-5 perc.",
    },
    science: {
      body: "Az elemi légzésekre nincs célzott kutatás. A rövid, nyugodt légzéssorozat és a képek a figyelmet a test érzeteire irányítják; a szájon át végzett belégzés kevésbé szűri és párásítja a levegőt, ezért a hosszú szájlégzés nem ajánlott.",
      mechanisms: [
        "Nyugodt, ritmikus légzés: enyhe paraszimpatikus hatás",
        "Képzeletben irányított figyelem a testérzetekre",
        "Rövid, rituális kezdés a napi gyakorlásban",
      ],
      evidence: "nincs",
    },
    indications: [
      "Reggeli ráhangolódás, a napi gyakorlás kezdete",
      "Rövid, szelíd légzéssorozat keresőknek",
      "A szúfi hagyomány légzésgyakorlatainak megismerése",
    ],
    contraindications: {
      level: "alap",
      risks: [],
      items: [
        "Ha a légzés túl mély vagy gyors lesz, szédülés jelentkezhet; lassíts, és tarts szünetet.",
        "Asztmában és hideg, száraz levegőn a szájon át végzett belégzés hörgőszűkületet válthat ki; ilyenkor orrlégzéssel végezd.",
        "A gyakorlat vallási hagyományból ered; kívülállóként a hagyomány iránti tisztelettel közelíts hozzá.",
      ],
      safety: "A légzések legyenek nyugodtak és kényelmesek, erőltetés nélkül.",
    },
    practice: {
      posture: "Állás vagy egyenes ülés.",
      beginner: "Egy sorozat, elemenként 5 légzés.",
      advanced: "A napi szúfi gyakorlat (dzikr, meditáció) bevezetéseként.",
      prerequisites: "Nincs.",
    },
    related: ["dirgha", "szama-vritti", "koherens-legzes"],
    meditation: "zikr",
  },
  {
    slug: "hus-dar-dam",
    number: 90,
    name: "Hús dar dam (tudatosság a lélegzetben)",
    original: { text: "هوش در دم · hūsh dar dam", language: "perzsa" },
    international: "Hush dar Dam · Awareness in the Breath",
    synonyms: ["Hush dar dam", "Hosh dar dam", "Tudatosság a lélegzetben", "A lélegzet őrzése", "Pász-i anfász"],
    school: "szufi",
    lineage: "Naksbandi szúfi rend (Abd al-Hálik Gudzsduváni nyolc alapelve, 12. század)",
    effects: ["paraszimpatikus", "egyensuly"],
    difficulty: 1,
    goals: ["fokusz", "stressz"],
    states: ["ragodo"],
    rhythm: {
      ratio: "változó",
      route: "orr",
      rate: "természetes, nem szabályozott",
      pattern: "A légzés ritmusa nem változik: minden be- és kilégzést tudatosan, figyelemmel kísér a gyakorló, hogy egyetlen lélegzet se teljen el figyelmetlenül.",
      pacer: false,
    },
    summary:
      "A naksbandi szúfi rend első alapelve: egyetlen lélegzet se teljen el figyelmetlenül. Nem szabályozott légzés, hanem a lélegzet folyamatos, éber kísérése a hétköznapokban. A hagyományban a szív figyelmének és Isten emlékezetének része.",
    history: {
      period: "12. század, Közép-Ázsia; a naksbandi rendben a 14. századtól",
      figures: ["Abd al-Hálik Gudzsduváni (megh. 1179)", "Bahá ad-Dín Naksband (1318-1389)"],
      texts: ["Rasahát ajn al-haját (Ali ibn Huszain Sáfí, 1503)"],
      body: "Abd al-Hálik Gudzsduváni nyolc rövid perzsa alapelvet hagyott tanítványaira; ezek közül az első a hús dar dam, a tudatosság a lélegzetben. Bahá ad-Dín Naksband, akiről a rend a nevét kapta, három további elvvel egészítette ki a listát.\n\nA naksbandi tanítók szerint a lélegzetek számon tartása a figyelem hétköznapi gyakorlása: aki tudja, milyen állapotban vette és engedte el a lélegzetét, az a jelenben él.",
    },
    method: {
      body: "A gyakorló a légzés ritmusán nem változtat. Figyelmét a be- és kilégzésre irányítja, és igyekszik minden lélegzetet tudatosan kísérni: járás, munka, beszélgetés közben is. A hagyományban a lélegzetet a csendes dzikrrel, Isten nevének belső ismétlésével kapcsolják össze, sejk vezetésével.\n\nA figyelem elkalandozása nem kudarc: a gyakorló észreveszi, és visszatér a következő lélegzethez.",
      mechanics: [
        "Természetes, nem irányított légzés",
        "Folyamatos, éber figyelem a be- és kilégzés váltására",
        "Gyakorlás ülve és a hétköznapi tevékenységek közben is",
      ],
      cycle: "Folyamatos, egész napos gyakorlat; kezdetben rövid, tudatosan vállalt időszakokban.",
    },
    science: {
      body: "Magáról a naksbandi gyakorlatról nincs vizsgálat. A lélegzet nem irányított figyelése a légzésre figyelő meditációk közös eleme, amelyeknél a figyelmi kontroll és a kóborló gondolatok csökkenése a vizsgált hatás.",
      mechanisms: [
        "A légzésre irányított figyelem csökkenti a kóborló, rágódó gondolatok idejét",
        "A természetes légzés megfigyelése gyakran magától is lassítja a légzést",
      ],
      evidence: "nincs",
    },
    indications: [
      "Szétszórtság, rágódás, a jelenlét gyakorlása a hétköznapokban",
      "Meditáció és csendes ima előkészítése a hagyományon belül",
      "Egyszerű, eszköz nélküli figyelmi gyakorlat",
    ],
    contraindications: {
      level: "alap",
      risks: [],
      items: [
        "Pánikbetegségben a légzés figyelése eleinte felerősítheti a szorongást; ilyenkor külső horgony (hangok, talp) segíthet.",
        "Traumánál a testi érzetekre irányuló figyelem nyugtalanságot kelthet; ilyenkor nyitott szemmel, rövid szakaszokban érdemes.",
        "Vallási gyakorlatként tanítói kapcsolatban, a hagyomány keretében tanítják.",
      ],
      safety: "Ha a légzés figyelése feszültséget kelt, irányítsd a figyelmedet a környezetedre.",
    },
    practice: {
      posture: "Bármilyen helyzet, járás és munka közben is.",
      beginner: "Napi néhány tudatosan vállalt perc, például séta közben.",
      advanced: "Folyamatos jelenlét a lélegzetben a nap nagy részében.",
      prerequisites: "Vallási gyakorlatként tanítói kapcsolat.",
    },
    related: ["inayat-khan-elemi-legzesek", "dirgha", "koherens-legzes"],
    meditation: "zikr",
  },
];
