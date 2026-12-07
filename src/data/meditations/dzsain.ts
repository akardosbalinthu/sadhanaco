import type { Meditation } from "@/types/meditation";

/** F. Dzsain hagyomány (62–63.) */
export const dzsain: Meditation[] = [
  {
    slug: "preksa-dhjana",
    number: 62,
    name: "Prékszá dhjána",
    original: { text: "प्रेक्षा ध्यान prekṣā dhyāna", language: "szanszkrit, prákrit" },
    international: "Preksha Meditation",
    tradition: "dzsain",
    lineage: "Svétámbara Térápanthí rend, Ácsárja Mahápragja és Ácsárja Tulszí rendszere (Dzsain Visva Bháratí, Ladnun)",
    categories: ["szomatikus", "fokuszalt"],
    difficulty: 2,
    requiresInitiation: false,
    goals: ["testtudat", "stressz", "fokusz", "onkutatas"],
    states: ["tulporgott", "szetszort", "ragodo"],
    summary:
      "A dzsain hagyomány 20. században rendszerezett meditációs módszere, amelynek neve „mély észlelést” jelent: a gyakorló ellazulással kezd, majd sorban a légzést, a testet, a test kitüntetett pontjait figyeli, és a végén szemlélődő önreflexióval zár. A régi dzsain szövegek elvét, „lásd önmagad által önmagad”, mai, ismeretterjesztő nyelven tanítja.",
    history: {
      period: "1970-es évek, Rádzsasztán (India); a régi szövegek forrása a Kr. e. 5-4. századig nyúlik vissza",
      figures: ["Mahávíra (Kr. e. 6-5. század)", "Ácsárja Tulszí (1914-1997)", "Ácsárja Mahápragja (1920-2010)"],
      texts: [
        "Ácsáránga-szútra (a legrégebbi dzsain kánoni szöveg)",
        "Daszavaikálika-szútra",
        "Ácsárja Mahápragja: Preksha Dhyana. Theory and Practice (angolul 1980-as évektől)",
      ],
      body: "A dzsain szerzetesi hagyományban a meditáció (dhjána) a lélek (dzsíva) megtisztításának egyik eszköze, Mahávíra életrajza hosszú, szótlan, álló vagy guggoló elmélyüléseket ír le. A középkorra a laikus gyakorlatban a meditáció háttérbe szorult a rituálé mögött.\n\nÁcsárja Tulszí, a Térápanthí rend vezetője megbízta tanítványát, a későbbi Ácsárja Mahápragját, hogy a kánoni szövegekből és a jóga gyakorlataiból egy mindenki számára tanítható rendszert állítson össze. Így született az 1970-es években a prékszá dhjána, amelyet ma a ladnuni Dzsain Visva Bháratí intézet és táborai tanítanak, vallási megtérés nélkül is.",
    },
    method: {
      anchor: "Az észlelés maga: a légzés, a testérzetek és a test egyes pontjainak tárgyilagos, reakció nélküli megfigyelése.",
      body: "Egy teljes ülés több, egymásra épülő részből áll. Az első a kájotszarga, a test tudatos ellazítása és elengedése. Ezt követi az antarjátrá („belső utazás”), amelyben a figyelem a gerinc mentén halad fel és le, majd a légzés észlelése (svásza prékszá), egyes változatokban a hosszú, lassú légzés és a váltott orrlyukas légzés megfigyelése. A test észlelése (saríra prékszá) során a gyakorló testrészről testrészre halad.\n\nA haladóbb elemek a test kitüntetett pontjainak (csaitanja-kéndra) észlelése, a színek elképzelésére épülő lésja-dhjána és az anuprékszá, a szemlélődő önreflexió például az állandótlanságról vagy egy kívánt jellemvonásról. A rendszer a jóga testhelyzeteit, légzésgyakorlatait és a mantraismétlést is magában foglalja.",
      phases: [
        { name: "Kájotszarga", description: "A test tudatos ellazítása, a testtel való azonosulás lazítása." },
        { name: "Antarjátrá és svásza prékszá", description: "A figyelem útja a gerinc mentén, majd a légzés megfigyelése." },
        { name: "Saríra prékszá", description: "A test végigészlelése, az érzetek tárgyilagos megfigyelése." },
        { name: "Anuprékszá", description: "Szemlélődő önreflexió egy választott témáról." },
      ],
      handling:
        "A módszer kulcsszava a reakció nélküli észlelés: a gyakorló az érzéseket és a gondolatokat kedvelés és elutasítás nélkül figyeli, ami a dzsain tanításban a szenvedélyek (kasája) csökkentését szolgálja.",
    },
    science: {
      body: "A prékszá dhjánáról főként indiai, kis mintás vizsgálatok készültek (például vérnyomásra, szorongásra, a figyelem mérőszámaira), ezek módszertana gyakran gyenge, ezért a bizonyíték előzetes. Az egyes elemek (testpásztázás, lassú légzés, relaxáció) a jobban kutatott rokon gyakorlatok hatásait hordozzák.",
      mechanisms: [
        "Relaxáció és lassú légzés: csökkenő szimpatikus aktivitás",
        "Interoceptív figyelem a testérzetekre",
        "Reakció nélküli megfigyelés: csökkenő érzelmi reaktivitás",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Stressz, feszültség, nyugtalanság",
      "A testtudat és a figyelem fejlesztése",
      "A dzsain szemlélődő hagyomány megismerése",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Feldolgozatlan trauma esetén a test hosszas figyelése nehéz érzéseket hozhat fel; rövid ülésekkel kezdj.",
        "Pszichotikus zavar vagy súlyos disszociáció esetén a hosszabb táborok csak orvosi egyeztetéssel.",
        "A légzésgyakorlatokat erőltetés nélkül végezd; szédülésnél térj vissza a természetes légzéshez.",
      ],
      safety: "Kezdetben vezetéssel, rövid ülésekben gyakorold; a haladó elemeket tanárral tanuld.",
    },
    practice: {
      posture: "Egyenes gerincű ülés a földön vagy széken; a kájotszarga fekve is végezhető.",
      duration: "30-60 perc egy teljes ülés, rövidebb részgyakorlatok 10-15 perc.",
      equipment: "Nem szükséges.",
      prerequisites: "Bevezető tábor vagy tanár ajánlott.",
    },
    related: ["szamajika", "body-scan", "goenka-vipasszana"],
  },
  {
    slug: "szamajika",
    number: 63,
    name: "Számájika (a kiegyensúlyozottság ideje)",
    original: { text: "सामायिक sāmāyika", language: "prákrit, szanszkrit" },
    international: "Samayika",
    tradition: "dzsain",
    lineage: "Valamennyi dzsain irányzat (svétámbara és digambara) napi gyakorlata",
    categories: ["kontemplativ", "mantra"],
    difficulty: 2,
    requiresInitiation: false,
    goals: ["erzelmi", "onkutatas", "egzisztencialis"],
    states: ["ragodo", "onkritikus", "keresgelo"],
    summary:
      "A dzsain hagyomány alapgyakorlata: egy meghatározott időre, hagyományosan 48 percre a gyakorló félreteszi a hétköznapi teendőit, és a kiegyensúlyozottság (szamatá) állapotában marad, minden élőlény iránt barátsággal. Az idő imával, szemlélődéssel, olvasással vagy csendes üléssel telik.",
    history: {
      period: "Mahávíra korától (Kr. e. 6-5. század); a laikus fogadalmak rendszerében a középkortól",
      figures: ["Mahávíra", "Kundakunda (digambara tanító, kb. 2-3. század)", "Hémacsandra (1088-1173)"],
      texts: [
        "Ávasjaka-szútra (a hat napi kötelesség szövege)",
        "Hémacsandra: Jógasásztra",
        "Kundakunda: Nijamaszára",
      ],
      body: "A számájika a dzsain „hat kötelesség” (ávasjaka) közül az első. A szerzetesek és apácák számára egész életre szóló fogadalom, a világi hívők (srávakák) számára a tizenkét laikus fogadalom egyike, amelyet naponta, sokan reggel és este gyakorolnak.\n\nA 48 perc (egy muhúrta) hagyományos időegység. A gyakorlás kezdetén a gyakorló kimondja a számájika fogadalmát, a végén pedig a megbocsátás és a bocsánatkérés formuláival zár, ami a dzsain erkölcs központi eleme.",
    },
    method: {
      anchor: "A kiegyensúlyozottság (szamatá) szándéka: sem vonzódás, sem ellenszenv, barátság minden élőlény iránt.",
      body: "A gyakorló egyszerű, tiszta ruhában, csendes helyen leül, sok közösségben egy kis szőnyegen, a szerzetesi szokás szerint seprűcskét (rádzsoharana) és szájkendőt (muhpatti) tartva, hogy apró élőlényeknek se ártson. A fogadalom kimondása után az időt vallásos olvasással, a Navkár mantra ismétlésével, szemlélődéssel vagy csendes üléssel tölti, és tartózkodik minden ártó szótól, cselekvéstől és gondolattól.\n\nA szemlélődés gyakori tárgyai a tizenkét elmélkedés (bhávaná, anuprékszá), például az állandótlanság, a magány, a test és a lélek különbözősége, valamint a négy szívbeli magatartás: barátság, öröm mások erényein, együttérzés és kiegyensúlyozottság.",
      handling:
        "A felbukkanó haragot, sóvárgást vagy önvádat a gyakorló észreveszi, és a kiegyensúlyozottsághoz, a megbocsátás szándékához tér vissza.",
    },
    science: {
      body: "A számájikára nincs célzott kutatás. A szerkezete (rendszeres, időhöz kötött csendes elvonulás, jóindulatra és megbocsátásra irányuló szemlélődés) rokon a megbocsátás és a jóindulat-gyakorlatok kutatásaival, amelyek a harag és a rágódás csökkenését írták le.",
      mechanisms: [
        "Rendszeres, időhöz kötött kivonulás a hétköznapi ingerekből",
        "Jóindulatra és megbocsátásra irányuló szemlélődés",
        "Önreflexió és értékrendhez igazodás",
      ],
      evidence: "nincs",
    },
    indications: [
      "Napi rendszeresség, nyugodt időszak kialakítása",
      "Harag, sértettség oldása a megbocsátás gyakorlásával",
      "A dzsain hagyomány megismerése",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Vallási kényszerbetegségben a fogadalmak és a hibák számbavétele szorongást erősíthet.",
        "Súlyos depresszióban az önvizsgálat önvádlóvá válhat; a hangsúly a barátságon és a megbocsátáson legyen.",
        "A hosszú, mozdulatlan ülés ízületi panaszoknál széken is végezhető.",
      ],
      safety: "A gyakorlat a saját vallási közösséged útmutatása szerint értelmezendő; kívülállóként rövidebb idővel is kipróbálható a csendes, jóindulatú ülés.",
    },
    practice: {
      posture: "Ülés a földön kis szőnyegen vagy széken.",
      duration: "Hagyományosan 48 perc.",
      equipment: "A hagyomány szerint szőnyeg, mála, szájkendő, seprűcske; kívülállónak nem szükséges.",
      prerequisites: "Nincs; a fogadalmat a dzsain közösségben tanulják.",
    },
    related: ["preksa-dhjana", "metta", "upekkha"],
  },
];
