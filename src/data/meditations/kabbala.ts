import type { Meditation } from "@/types/meditation";

/** L. Zsidó misztikus (kabbalisztikus, haszid) hagyomány (96–98.) */
export const kabbala: Meditation[] = [
  {
    slug: "hitbodedut",
    number: 96,
    name: "Hitbodedut (elvonult, személyes ima)",
    original: { text: "הִתְבּוֹדְדוּת hitbodedut", language: "héber" },
    international: "Hitbodedut",
    tradition: "kabbala",
    lineage: "Breszlovi haszidizmus (Nachman rabbi)",
    categories: ["kontemplativ", "sziv"],
    difficulty: 1,
    requiresInitiation: false,
    goals: ["erzelmi", "egzisztencialis", "stressz"],
    states: ["onkritikus", "keresgelo", "ragodo"],
    summary:
      "Nachman breszlovi rabbi tanítása: naponta legalább egy óra elvonult, őszinte beszélgetés Istennel, a saját anyanyelven, lehetőleg a természetben. Spontán, kötetlen ima, amelyben a gyakorló kimondja mindazt, ami a szívében van, és csendben is marad.",
    history: {
      period: "18-19. század fordulója, Ukrajna (Breszlov)",
      figures: ["Nachman breszlovi rabbi (1772-1810)", "Nátán rabbi (Nachman tanítványa)", "Baál Sém Tov (a haszidizmus alapítója)"],
      texts: ["Nachman rabbi: Likutéi Moharan", "Nátán rabbi: Szichot HaRán (Nachman rabbi beszélgetései)", "Nachman rabbi: Hisztapchut HaNefes (A lélek kiöntése)"],
      body: "Nachman rabbi, a haszidizmus alapítójának, Baál Sém Tovnak dédunokája az elvonult, személyes imát a vallási élet legfontosabb gyakorlatának tartotta. Szerinte az ember a saját szavaival, anyanyelvén, mint egy jó baráthoz, mondja el Istennek mindazt, ami a szívét nyomja.\n\nA gyakorlat a breszlovi haszidok körében ma is központi, és a zsidó megújulási mozgalmakban is elterjedt.",
    },
    method: {
      anchor: "A saját szavak, a természet csendje és a személyes kapcsolat Istennel.",
      body: "A gyakorló lehetőleg egyedül, a természetben (mezőn, erdőben) vagy egy csendes szobában beszél Istennel, a saját anyanyelvén, spontán módon: elmondja gondjait, örömeit, vágyait, nehézségeit, kudarcait. Ha nem talál szavakat, egyetlen szót ismételhet (pl. „Ribonó sel olam”, a világ Ura), vagy egyszerűen csendben marad.\n\nNachman rabbi szerint a gyakorlás akkor is érték, ha a gyakorló csak annyit tud mondani, hogy nem tud imádkozni. A csend és a beszéd váltakozik; idővel a beszéd elcsendesedik, és a hagyomány szerint a gyakorló „az önmegsemmisülés” (bitul) csendjébe ér.",
      handling:
        "A nehéz érzelmeket a gyakorló kimondja, és Isten elé viszi; Nachman rabbi szerint a szívet „kiönteni” kell, mint a vizet.",
    },
    science: {
      body: "A hitbodedutra nincs célzott kontrollált kutatás. Az érzelmek szóbeli vagy írásbeli kifejezése (expresszív írás) Pennebaker kutatásai szerint javítja a lelki és testi egészséget, a természetben töltött idő pedig csökkenti a stresszt és a rágódást (Bratman és mtsai, 2015, PNAS). A gyakorlat e két jól vizsgált mechanizmust kapcsolja össze.",
      mechanisms: [
        "Érzelmek kifejezése (expresszív beszéd)",
        "Természeti környezet: stresszcsökkenés, kevesebb rágódás",
        "Vallási kapcsolat, bizalom",
      ],
      evidence: "nincs",
    },
    indications: [
      "Felgyűlt érzelmek, magány, gondok",
      "Személyes istenkapcsolat elmélyítése",
      "Azoknak, akiknek a formális ima idegen",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Súlyos depresszióban a negatív érzelmek ismételt kimondása rágódássá válhat: ilyenkor szakember kísérete szükséges.",
        "Az egyedüli tartózkodás a természetben biztonsági kockázatot jelenthet (időjárás, terep).",
        "Vallási keretben értelmes; szekuláris formában naplóírással helyettesíthető.",
      ],
      safety: "Biztonságos helyet válassz, és ha a gyakorlás után rosszabbul érzed magad, válts hálával kezdődő vagy rövidebb formára.",
    },
    practice: {
      posture: "Séta vagy ülés a természetben, illetve egy csendes szobában.",
      duration: "A hagyomány szerint naponta egy óra; kezdetben 10-20 perc.",
      equipment: "Nem szükséges.",
      prerequisites: "Nincs.",
    },
    related: ["hitbonenut", "lectio-divina", "csankama"],
  },
  {
    slug: "hitbonenut",
    number: 97,
    name: "Hitbonenut (intellektuális kontempláció)",
    original: { text: "הִתְבּוֹנְנוּת hitbonenut", language: "héber" },
    international: "Hitbonenut · Chabad Contemplation",
    tradition: "kabbala",
    lineage: "Chabad (Lubavics) haszidizmus",
    categories: ["kontemplativ", "sziv"],
    difficulty: 3,
    requiresInitiation: false,
    goals: ["onkutatas", "egzisztencialis", "erzelmi"],
    states: ["keresgelo", "szetszort"],
    summary:
      "A Chabad haszidizmus meditációs gyakorlata, amelyben a gyakorló egy vallási-filozófiai gondolatot (pl. Isten egysége, a teremtés folyamatos megújulása) részletesen, elmélyülten átgondol, amíg az értelmi megértés érzelmi átéléssé (szeretetté és tiszteletté) nem válik.",
    history: {
      period: "18. század vége, Fehéroroszország (Ljadi, Lubavics)",
      figures: ["Snéur Zálmán ljadi rabbi (1745-1812)", "DovBer rabbi (a Közép-rebbe)", "Menachem Mendel Schneerson rabbi"],
      texts: ["Snéur Zálmán: Tanja", "DovBer rabbi: Értekezés az extázisról (Kuntresz HaHitpaalut)", "DovBer rabbi: Sáár HaJichud (Az egység kapuja)"],
      body: "A Chabad név a három felső szefira (chochmá: bölcsesség, biná: megértés, daat: tudás) kezdőbetűiből ered, és kifejezi a mozgalom intellektuális irányultságát. Snéur Zálmán rabbi szerint az érzelmek (szeretet, félelem Istentől) a megértésből fakadnak, ezért a meditáció a gondolkodással kezdődik.\n\nFia, DovBer rabbi részletesen leírta a kontemplatív élmények fokozatait, és különbséget tett az önző, felületes és a valódi, „Istent szolgáló” elragadtatás között.",
    },
    method: {
      anchor: "Egy kabbalisztikus vagy haszid gondolat (pl. „minden pillanatban Isten szava tartja létben a világot”), részletesen átgondolva.",
      body: "A gyakorló a reggeli ima előtt kiválaszt egy tanítást, amelyet korábban tanult, és lassan, minden részletében átgondolja, a lehető legkonkrétabban és legszemléletesebben. A cél nem az új információ, hanem a megértés mélyítése, amíg a gondolat „élővé” nem válik.\n\nA hagyomány szerint a megértés (biná) természetes módon érzelmeket ébreszt: szeretetet (ahava) és tiszteletet (jira) Isten iránt. A gyakorlás az imában folytatódik, ahol ezek az érzelmek kifejeződnek. A kontempláció lehet általános (a teljes gondolatmenet áttekintése) vagy részletes (egy részletbe való elmélyülés).",
      handling:
        "Az elkalandozó gondolatokat a gyakorló a kiválasztott téma részleteihez való visszatéréssel kezeli; a felületes érzelmi „lelkesedést” a hagyomány óvatosan kezeli, a mély, csendes átélést tartja értékesnek.",
    },
    science: {
      body: "A hitbonenutra nincs célzott kutatás. A gyakorlat a kognitív újraértékelés és a mély, reflektív feldolgozás pszichológiai mechanizmusaival rokon; az elmélyült gondolkodás és az érzelmek kapcsolatát a kognitív érzelemelméletek is leírják. A hosszú, összpontosított gondolkodás a fenntartott figyelmet edzi.",
      mechanisms: [
        "Fenntartott, elmélyült gondolkodás",
        "Kognitív átkeretezés: a megértés érzelmi hatása",
        "Vallási jelentésadás",
      ],
      evidence: "nincs",
    },
    indications: [
      "Zsidó vallásos gyakorlók a Chabad hagyomány keretében",
      "Intellektuális alkatú gyakorlók, akiket a gondolkodás vezet el az érzelmi átéléshez",
      "Az ima elmélyítése",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Kényszeres hajlamnál az ismételt gondolkodás rágódássá válhat.",
        "A gyakorlat előzetes tanulmányokat (Tanja, haszid filozófia) igényel.",
        "Vallási keretben értelmes.",
      ],
      safety: "Tanítóval és közösségben gyakorold, a hagyomány tanulmányozásával együtt.",
    },
    practice: {
      posture: "Ülés, gyakran a reggeli ima előtt.",
      duration: "15-60 perc.",
      equipment: "Tanult szöveg (pl. Tanja).",
      prerequisites: "A haszid filozófia alapjainak ismerete.",
    },
    related: ["hitbodedut", "tzeruf", "lectio-divina"],
  },
  {
    slug: "tzeruf",
    number: 98,
    name: "Betű- és névpermutációs meditáció (Ceruf, Ábrahám Abulafia)",
    original: { text: "צֵרוּף הָאוֹתִיּוֹת tzeruf ha-otiyot", language: "héber" },
    international: "Letter Permutation (Abulafian Prophetic Kabbalah)",
    tradition: "kabbala",
    lineage: "Prófétai (extatikus) kabbala, Ábrahám Abulafia",
    categories: ["mantra", "vizualizacios", "szomatikus"],
    difficulty: 5,
    requiresInitiation: true,
    intense: true,
    goals: ["onkutatas", "fokusz"],
    states: ["keresgelo"],
    summary:
      "Ábrahám Abulafia 13. századi extatikus kabbalájának gyakorlata: a héber betűk és az isteni nevek kombinálása, írása és kiejtése, meghatározott magánhangzókkal, légzéssel és fejmozdulatokkal. A hagyomány szerint a „csomók kioldásához” és prófétai tudatállapotokhoz vezet; maga Abulafia is óv a veszélyeitől.",
    history: {
      period: "13. század, Spanyolország, Itália, Szicília",
      figures: ["Ábrahám Abulafia (1240-1291 körül)", "Joszef Gikatilla", "Moshe Idel (kutató)", "Aryeh Kaplan"],
      texts: ["Abulafia: Az eljövendő világ élete (Chajé HaOlam HaBá)", "Abulafia: Az értelem fénye (Or HaszeChel)", "Széfer Jecira (A teremtés könyve)", "Aryeh Kaplan: Meditáció és kabbala"],
      body: "Abulafia a Széfer Jecira betűmisztikájára és Maimonidész filozófiájára építve dolgozta ki „prófétai kabbaláját”, amely a többi kabbalista iskolával szemben nem a szefirák teozófiájára, hanem a meditációs technikára és a prófétai élményre összpontosított. Tanításait sok kortársa, köztük a befolyásos Slomo ben Adret rabbi is elítélte.\n\nA 20. században Gershom Scholem és különösen Moshe Idel kutatásai tárták fel újra, Aryeh Kaplan pedig gyakorlati szempontból mutatta be.",
    },
    method: {
      anchor: "A héber betűk és isteni nevek kombinációi, a hozzájuk rendelt magánhangzók, a légzés és a fej mozdulatai.",
      body: "Abulafia rendszere fokozatos: a betűk kombinálása írásban (miktav), kiejtésben (mivta) és gondolatban (machsav). A gyakorló tiszta, fehér ruhában, elvonultan, egy tintatartóval és pergamennel kombinálja a betűket meghatározott szabályok szerint, egyre gyorsabb ütemben.\n\nA kiejtés során minden betűhöz egy magánhangzó, egy légzési egység és egy fejmozdulat (fel, le, jobbra, balra, előre, hátra) tartozik, a magánhangzó-pontok alakjának megfelelően. Abulafia leírja, hogy a gyakorlás során a gyakorló félelmet, remegést, fényeket és belső hangot tapasztalhat.",
      handling:
        "A gondolatokat a betűk egyre bonyolultabb, gyors kombinációja szorítja ki; Abulafia szerint ha a gyakorló félelmet érez, abba kell hagynia, és csak később folytathatja.",
    },
    science: {
      body: "A ceruf-meditációra nincs tudományos kutatás. A bonyolult, gyors verbális és motoros feladatok a munkamemóriát erősen terhelik, ami a gondolati zaj kiszorításával és a „flow” állapottal járhat. A ritmikus légzés és fejmozgás a vegetatív idegrendszert és a vesztibuláris rendszert is befolyásolja; az Abulafia által leírt élmények (remegés, fények, hangok) részben a megváltozott tudatállapotok ismert jelenségei.",
      mechanisms: [
        "Munkamemória erős terhelése: a gondolati zaj kiszorítása",
        "Ritmikus légzés és mozgás",
        "Megváltozott tudatállapotok",
      ],
      evidence: "nincs",
    },
    indications: [
      "A zsidó misztika elmélyült, tanulmányokkal megalapozott gyakorlói, tanítóval",
      "A kabbala történetének tapasztalati megismerése (egyszerű, írásbeli formában)",
      "Koncentráció fejlesztése a héber betűk elmélyült szemlélésével (egyszerű formában)",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "Pszichózis, bipoláris zavar, disszociáció: ellenjavallt (Abulafia saját figyelmeztetése szerint is a gyakorlat a tudatot veszélyeztetheti).",
        "Nyaki problémák esetén a gyors fejmozdulatok sérülést okozhatnak.",
        "Szív- és érrendszeri betegségben a légzésszabályozás óvatosságot igényel.",
        "A hagyomány szerint tanító és megalapozott vallási háttér nélkül nem végezhető.",
      ],
      safety: "Csak tanítóval, a vallási és erkölcsi előfeltételek mellett; félelem vagy rossz közérzet esetén azonnal abba kell hagyni.",
    },
    practice: {
      posture: "Ülés elvonultan, fehér ruhában, írószerekkel.",
      duration: "A hagyomány szerint éjszakai, órákig tartó ülések.",
      equipment: "Pergamen vagy papír, tinta, héber szövegek.",
      prerequisites: "Héber nyelvtudás, vallási tanulmányok, tanító.",
    },
    related: ["hitbonenut", "japa", "jiddam-joga"],
  },
];
