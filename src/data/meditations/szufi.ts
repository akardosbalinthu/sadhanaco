import type { Meditation } from "@/types/meditation";

/** J. Szúfi (iszlám misztika) hagyomány (84–88.) */
export const szufi: Meditation[] = [
  {
    slug: "zikr",
    number: 84,
    name: "Dzikr (Istenre való emlékezés)",
    original: { text: "ذِكْر dhikr (dzsalí · khafí)", language: "arab" },
    international: "Dhikr · Remembrance of God",
    tradition: "szufi",
    lineage: "Valamennyi szúfi rend (Naksbandi, Kádiri, Csiszti, Halveti, Mevlevi)",
    categories: ["mantra", "sziv"],
    difficulty: 2,
    requiresInitiation: false,
    goals: ["stressz", "erzelmi", "egzisztencialis"],
    states: ["tulporgott", "keresgelo", "onkritikus"],
    summary:
      "Isten neveinek vagy szent formuláknak (pl. „Lá iláha illa-lláh”) ritmikus ismétlése, a légzéssel és a szívre irányuló figyelemmel összekötve. Végezhető hangosan, közösségben (dzsalí dzikr), vagy csendben, belül (khafí dzikr); a szúfi gyakorlás középpontja.",
    history: {
      period: "A Korán (7. század) · a szúfi rendek kialakulása a 12-14. században",
      figures: ["al-Gazálí (1058-1111)", "Abd al-Kádir al-Dzsílání", "Bahá ad-Dín Naksband (1318-1389)", "Mu’ín ad-Dín Csiszti"],
      texts: ["Korán (pl. 13:28: „a szívek Isten emlékezetében lelnek nyugalmat”)", "al-Gazálí: A vallási tudományok felélesztése (Ihjá)", "Ibn Atá’alláh: Kulcs a megvalósuláshoz (Miftáh al-falah)"],
      body: "A Korán többször felszólít Isten gyakori emlékezetére. A szúfik ezt meditatív gyakorlattá fejlesztették, amelyet a rendek (tarika) saját módszerekkel, a mester (sejk) által adott formulákkal és ismétlésszámokkal gyakorolnak.\n\nA Naksbandi rend a csendes, szívbeli dzikrt részesíti előnyben, más rendek (pl. a Kádiri, a Rifá’i) a hangos, közösségi, ritmikus mozgással kísért dzikrt (hadra) is gyakorolják.",
    },
    method: {
      anchor: "Isten egy neve vagy szent formula, a légzés ritmusa és a szív (kalb) helye a mellkas bal oldalán.",
      body: "A csendes dzikrben a gyakorló csukott szemmel ül, és a formulát belül ismétli, a szívre figyelve. A Naksbandi hagyományban a „lataif” (finom központok) rendszere szerint a dzikr a szívtől más központok felé halad. A légzéshez kapcsolt formában a formula első része a belégzéshez, második része a kilégzéshez illeszkedik.\n\nA hangos, közösségi dzikrben a résztvevők körben ülve vagy állva, ritmikusan ismétlik a formulát, gyakran a fej és a törzs mozgásával, a légzés egyre gyorsuló ritmusával. A mester (sejk) a ritmust és az időtartamot vezeti.",
      handling:
        "A gondolatokat a szúfik „a szív porának” tekintik; a dzikr visszatérő ismétlése „csiszolja” a szívet, amíg az tükörként tükrözi az isteni jelenlétet.",
    },
    science: {
      body: "Bernardi és munkatársai (2001, BMJ) szerint a ritmikus imaformulák ismétlése percenként kb. 6 légvételre lassítja a légzést, ami a HRV és a baroreflex javulásával jár. Muszlim résztvevőkkel végzett kis vizsgálatok a dzikr után csökkent szorongást és stresszt írtak le; a vizsgálatok módszertani minősége változó.\n\nA gyors, ritmikus, közösségi dzikr hiperventilációval járhat, ami a megváltozott tudatállapotok egyik élettani magyarázata.",
      mechanisms: [
        "Ritmikus ismétlés: lassú légzés (csendes forma), nagyobb HRV",
        "Verbális horgony: a belső monológ kiszorítása",
        "Közösségi szinkronizáció, kötődés (hangos forma)",
        "Gyors ritmusnál hiperventiláció",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Szorongás, nyugtalanság a muszlim és szúfi hagyomány keretében",
      "Lelki elmélyülés, istenkapcsolat",
      "Közösségi gyakorlás (hangos dzikr)",
    ],
    contraindications: {
      level: "alap",
      items: [
        "A gyors, hangos dzikr hiperventilációt okozhat: szívbetegség, epilepszia esetén óvatosan.",
        "Kényszerbetegségben az ismétlésszám kényszeres rituálévá válhat.",
        "A gyakorlat vallási keretben értelmes; a hagyomány szerint a rend és a mester útmutatása szükséges.",
      ],
      safety: "A közösségi formákban a ritmust a mester vezeti; ha szédülés jelentkezik, lassíts, vagy csendes dzikrre válts.",
    },
    practice: {
      posture: "Ülés (gyakran térdelve), közösségi formában körben, ülve vagy állva.",
      duration: "Néhány perctől órákig; a rend előírásai szerint.",
      equipment: "Tesbih (imafüzér, 33 vagy 99 szem), opcionálisan.",
      prerequisites: "A hagyományban a rendbe való belépés (bajat) és a mester útmutatása.",
    },
    related: ["muraqaba", "jezus-ima", "japa", "nienfo-nembutsu"],
  },
  {
    slug: "muraqaba",
    number: 85,
    name: "Murákaba (szúfi éber őrködés)",
    original: { text: "مُرَاقَبَة murāqaba", language: "arab" },
    international: "Muraqaba · Sufi Contemplation",
    tradition: "szufi",
    lineage: "Naksbandi, Csiszti és más szúfi rendek",
    categories: ["sziv", "nyitott"],
    difficulty: 2,
    requiresInitiation: false,
    goals: ["onkutatas", "erzelmi", "egzisztencialis"],
    states: ["keresgelo", "ragodo"],
    summary:
      "A szív (kalb) csendes, éber figyelése és nyitottsága a transzcendens jelenlétre. A szó jelentése „őrködés, megfigyelés”: a gyakorló a szívét figyeli, mint a madár a tojásait, és várakozó nyitottsággal fogadja, ami megjelenik.",
    history: {
      period: "Korai szúfizmus (8-10. század) · a Naksbandi rendben a 14. századtól rendszerezve",
      figures: ["al-Muhászibí", "al-Gazálí", "Bahá ad-Dín Naksband", "Ahmad Szirhindí"],
      texts: ["al-Muhászibí: Az Isten iránti kötelességek megtartása", "al-Gazálí: Ihjá (az önvizsgálat és az őrködés fejezete)", "Ahmad Szirhindí levelei (Maktúbát)"],
      body: "A murákaba fogalma a korai szúfik önvizsgálati gyakorlatából (muhászaba) és az isteni jelenlét tudatosításából (ihszán: „imádd Istent úgy, mintha látnád”) fejlődött. A Naksbandi rendben a lataif (a szív és más finom központok) rendszerével összekapcsolt, fokozatos gyakorlattá vált.\n\nA modern Pakisztánban és Indiában az Azímija rend (Kalandar Baba Aulija) a murákabát szélesebb közönségnek is tanítja.",
    },
    method: {
      anchor: "A szív régiója (a mellkas bal oldala) és az isteni jelenlét tudata.",
      body: "A gyakorló csendes helyen, általában térdelve vagy keresztbe tett lábbal ül, lehajtott fejjel, csukott szemmel, és figyelmét a szívére irányítja. Nem ismétel formulát (vagy csak a gyakorlás elején), hanem várakozó, éber nyitottsággal figyel.\n\nA Naksbandi gyakorlatban a murákaba témákhoz kötött is lehet: az isteni egység, az isteni szeretet, a halál vagy egy Korán-vers szemlélése. A fokozatos haladást a mester (sejk) kíséri, aki a lataif egymást követő „megnyílását” is ellenőrzi.",
      handling:
        "A gondolatokat a gyakorló nem követi, hanem visszatér a szív figyeléséhez; a felmerülő érzelmeket isteni jelekként vagy a szív „tisztulásának” részeként szemléli.",
    },
    science: {
      body: "A murákabára nincs célzott kontrollált kutatás. A szívre irányuló figyelem és a pozitív érzelmek felidézése rokon a szívritmus-koherencia gyakorlatokkal és az együttérzés-meditációkkal. A szívverés észlelésére irányuló figyelem (interocepció) az insula aktivitásával jár.",
      mechanisms: [
        "A mellkasi régióra irányuló interoceptív figyelem",
        "Nyitott, várakozó figyelem",
        "Vallási jelentésadás és biztonságérzet",
      ],
      evidence: "nincs",
    },
    indications: [
      "Lelki elmélyülés a szúfi hagyomány keretében",
      "A szív nyitottságának, csendjének gyakorlása",
      "Önvizsgálat és belső figyelem",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Szívbetegséggel összefüggő szorongás esetén a szívre irányuló figyelem fokozhatja a tüneteket.",
        "Pánikbetegségben a mellkasi érzetek figyelése rohamot válthat ki.",
        "A haladó formák a hagyomány szerint mester útmutatását igénylik.",
      ],
      safety: "Ha a szívverés figyelése szorongást kelt, válts a légzés vagy egy formula figyelésére.",
    },
    practice: {
      posture: "Térdelő vagy keresztbe tett lábú ülés, lehajtott fejjel, csukott szemmel.",
      duration: "15-60 perc.",
      equipment: "Nem szükséges.",
      prerequisites: "Nincs; a haladó formákhoz mester.",
    },
    related: ["zikr", "bon-thigle", "kozpontosito-ima"],
  },
  {
    slug: "sama",
    number: 86,
    name: "Szamá (szúfi kerengés, mevlevi hagyomány)",
    original: { text: "سَمَاع samāʿ · sema (török)", language: "arab · török" },
    international: "Sema · Whirling Meditation",
    tradition: "szufi",
    lineage: "Mevlevi rend (Konya)",
    categories: ["szomatikus", "sziv"],
    difficulty: 4,
    requiresInitiation: true,
    intense: true,
    goals: ["testtudat", "egzisztencialis", "fokusz"],
    states: ["befagyott", "keresgelo"],
    summary:
      "A mevlevi dervisek zenével kísért, szertartásos kerengése, amelyben a táncos a saját tengelye körül, a szív felé fordulva forog: jobb tenyere az ég felé, bal tenyere a föld felé néz. A „hallgatás” (szamá) a zene és a mozgás által a szív összpontosítását és az isteni felé fordulást szolgálja.",
    history: {
      period: "13. század, Konya (Anatólia)",
      figures: ["Dzsalál ad-Dín Rúmí (1207-1273)", "Sams-i Tabrízí", "Szultán Valad"],
      texts: ["Rúmí: Maszneví", "Rúmí: Díván-i Sams-i Tabrízí", "Ahmad Aflákí: A tudók erényei"],
      body: "A hagyomány szerint Rúmí, a perzsa nyelvű költő és tudós Sams-i Tabrízível való találkozása után kezdett forogni, és a zene, a költészet és a mozgás az istenszeretet kifejezésévé vált számára. Fia, Szultán Valad formálta a szertartást rendszerré, és alapította meg a mevlevi rendet.\n\nA szertartás jelképes: a dervis magas süvege (szikke) a sírkő, fehér ruhája a halotti lepel, a fekete köpeny levetése az újjászületés. Az UNESCO 2005-ben az emberiség szellemi kulturális örökségének mesterművei közé sorolta a mevlevi szema szertartást.",
    },
    method: {
      anchor: "A test tengelye (a bal láb mint forgópont), a szív, a zene és a forgás ritmusa.",
      body: "A szertartás (mukabele) négy szakaszból (szalám) áll, amelyeket a ney (nádfuvola), a dob és az ének kísér. A dervisek először köszöntik egymást, majd egyenként kezdenek forogni az óramutató járásával ellentétes irányban, a bal lábon fordulva, a jobb lábbal lökve. A fej enyhén jobbra dől, a tekintet lágy.\n\nA belső gyakorlás a szív figyelése és a dzikr: a forgás közben a dervis belül Isten nevét ismétli. A képzés hagyományosan hosszú (a rendben évekig tartó szolgálat része), és a forgást fokozatosan, egy szög köré tett lábbal tanulják.",
      handling:
        "A gondolatokat a forgás ritmusa és a szív felé fordított figyelem csendesíti; a dervis a forgás tengelyében, a középpontban marad, miközben a világ körülötte forog.",
    },
    science: {
      body: "A szamára nincs célzott kontrollált kutatás. A forgás erősen stimulálja a vesztibuláris rendszert; gyakorlott táncosoknál a forgás utáni szédülés-reflex csökkenését és ehhez kapcsolódó agyi strukturális eltéréseket mutattak ki (Nigmatullina és mtsai, 2015, Cerebral Cortex), ami a dervisek esetében is valószínű. A ritmikus zene és mozgás a flow-élményhez és a megváltozott tudatállapotokhoz köthető.",
      mechanisms: [
        "Vesztibuláris stimuláció és adaptáció",
        "Ritmikus zene és mozgás: flow-élmény",
        "Belső dzikr: verbális horgony",
      ],
      evidence: "nincs",
    },
    indications: [
      "A mevlevi hagyomány gyakorlói, a rend keretében",
      "Mozgásos, odaadó meditáció",
      "A test középpontjának, egyensúlyának tapasztalása",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "Egyensúlyzavar, szédülés, belsőfül-betegség (pl. Ménière-betegség): ellenjavallt.",
        "Epilepszia, alacsony vérnyomás, ájulásra való hajlam: a forgás rosszullétet, elesést okozhat.",
        "Terhesség: nem ajánlott.",
        "Szív- és érrendszeri betegség esetén orvosi egyeztetés szükséges.",
      ],
      safety: "A forgást csak fokozatosan, tapasztalt tanítóval tanuld; akadálymentes, puha talajú térben, és utána mindig adj időt a megnyugvásra.",
    },
    practice: {
      posture: "Állva forgás a bal láb körül, a karok kitárva (jobb tenyér fel, bal le).",
      duration: "Egy szertartás kb. 60 perc, benne négy forgási szakasz.",
      equipment: "Hagyományos ruha (tennúre, szikke), élő zene.",
      prerequisites: "A mevlevi rend képzése, tanító.",
    },
    related: ["zikr", "osho-nataraj", "kinhin"],
  },
  {
    slug: "tafakkur",
    number: 87,
    name: "Tafakkur (elmélkedés a teremtésről)",
    original: { text: "تفكّر tafakkur", language: "arab" },
    international: "Tafakkur · Contemplation",
    tradition: "szufi",
    lineage: "Iszlám szemlélődő hagyomány, a Korán és al-Gazálí nyomán; a szúfi rendekben",
    categories: ["kontemplativ"],
    difficulty: 2,
    requiresInitiation: false,
    goals: ["egzisztencialis", "onkutatas", "erzelmi"],
    states: ["keresgelo", "ragodo", "kimerult"],
    summary:
      "Elmélyült, szemlélődő gondolkodás a teremtett világ jelein (a természeten, az égbolton, a saját életünkön és testünkön), amely a hálához és Isten emlékezetéhez vezet. A Korán sokszor felszólít rá; al-Gazálí külön könyvet szentelt neki.",
    history: {
      period: "7. századtól (Korán); rendszerező kifejtése a 11-12. századból",
      figures: ["Haszan al-Baszrí (642-728)", "Abú Hámid al-Gazálí (1058-1111)", "Ibn Kajjim al-Dzsauzijja (1292-1350)"],
      texts: [
        "Korán 3:190-191 („akik Istenre emlékeznek állva, ülve és fekve, és elmélkednek az egek és a föld teremtésén”)",
        "Al-Gazálí: Ihjá ulúm ad-dín, 39. könyv (Kitáb at-tafakkur, Az elmélkedés könyve)",
        "Ibn Kajjim: Miftáh dár asz-szaáda",
      ],
      body: "A Korán gyakran hívja fel olvasóit, hogy „gondolkodjanak el” (jatafakkarún) a természet jelein, és Haszan al-Baszrínak tulajdonítják a mondást, hogy egy óra elmélkedés többet ér egy éjszakai imánál. Al-Gazálí a Vallástudományok felélesztése című nagy művében részletesen leírja, mi az elmélkedés tárgya, és hogyan vezet az ismerettől az érzésen át a cselekvésig.\n\nA tafakkur a szúfi rendekben a dzikr mellett a belső munka egyik alapja, és a hétköznapi hívő számára is ajánlott gyakorlat.",
    },
    method: {
      anchor: "A teremtés egy jele: egy fa, az éjszakai égbolt, a víz körforgása, a saját lélegzet vagy szívverés.",
      body: "A gyakorló csendes helyen, gyakran a szabadban, egy jelenséget választ, és lassan, minden részletében megfigyeli és végiggondolja: hogyan keletkezett, mitől függ, mire szolgál, mi tartja fenn. Al-Gazálí szerint a szemlélődés két ismeretet kapcsol össze, és ezekből egy harmadik, új belátás születik, amely érzést (hálát, alázatot, szeretetet) és végül cselekvést szül.\n\nA tafakkur tárgya lehet a saját élet is: a kapott javak, a hibák és az idő múlása. A gyakorlás nincs időhöz kötve, a napi ima előtt vagy után is végezhető.",
      handling:
        "A szétszórt gondolatokat a gyakorló a választott jelhez vezeti vissza. Al-Gazálí figyelmeztet, hogy Isten lényegén nem lehet elmélkedni, csak a teremtésén; ez a határ a túlzott spekulációt is kizárja.",
    },
    science: {
      body: "A tafakkurra nincs célzott kutatás. Rokon jelenségei, a csodálat (awe) és a természetben töltött szemlélődés vizsgálatai (Keltner és munkatársai) a kisebb, kevésbé önközpontú én-élményt, a nagylelkűség és a jóllét növekedését írták le. A hála gyakorlásának kutatásai mérsékelt jóllét-növekedést mutatnak.",
      mechanisms: [
        "Csodálat (awe): csökkenő önközpontú gondolkodás",
        "Hála és értelemkeresés",
        "A természet megfigyelése: a figyelem pihenése",
      ],
      evidence: "nincs",
    },
    indications: [
      "Értelemkeresés, egzisztenciális kérdések",
      "Hála és csodálat gyakorlása",
      "Természetben végzett, szemlélődő gyakorlat keresőknek",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Súlyos depresszióban a saját hibákon való elmélkedés önvádlóvá válhat; a hangsúly a hálán legyen.",
        "Vallási kényszerbetegségben a vallási tartalmú elmélkedés szorongást erősíthet.",
        "A gyakorlat vallási keretből ered; kívülállóként a hagyomány iránti tisztelettel közelíts hozzá.",
      ],
      safety: "Biztonságos, szelíd gyakorlat; a szabadban az időjárásra és a helyre figyelj.",
    },
    practice: {
      posture: "Ülés, séta, a szabadban is.",
      duration: "10-30 perc.",
      equipment: "Nem szükséges.",
      prerequisites: "Nincs.",
    },
    related: ["muraqaba", "zikr", "erdofurdo"],
  },
  {
    slug: "lataif",
    number: 88,
    name: "Latá'if (a finom központok meditációja, naksbandi)",
    original: { text: "لطائف laṭāʾif", language: "arab" },
    international: "Lataif · Subtle Centers (Naqshbandi)",
    tradition: "szufi",
    lineage: "Naksbandi rend, különösen a mudzsaddidi ág (Ahmad Szirhindí)",
    categories: ["mantra", "szomatikus"],
    difficulty: 4,
    requiresInitiation: true,
    goals: ["egzisztencialis", "onkutatas", "fokusz"],
    states: ["keresgelo"],
    summary:
      "A naksbandi szúfi rend gyakorlata, amelyben a gyakorló a csendes dzikrt (Isten nevének belső ismétlését) sorban a mellkas egy-egy finom központjába (latífa) irányítja: a szívbe, a lélekbe, a titokba, a rejtettbe és a legrejtettebbe. A sejk vezetésével, lépésről lépésre nyitott út.",
    history: {
      period: "14. századtól (Baháuddín Naksband); a mai rendszer a 16-17. századból",
      figures: ["Baháuddín Naksband (1318-1389)", "Ahmad Szirhindí (1564-1624)", "Sáh Valíullah Dihlaví (1703-1762)"],
      texts: [
        "Ahmad Szirhindí: Maktúbát (Levelek)",
        "Sáh Valíullah: Altáf al-Kuds",
        "Nadzsmuddín Kubrá: Fawá'ih al-dzsamál (a finom központok korai, kubravi leírása, 12-13. század)",
      ],
      body: "A szúfi pszichológia a lélek több finom rétegét különbözteti meg, amelyeket a test egy-egy pontjához társít. A kubravi rend már a 13. században írt a fényekről és a finom központokról; a naksbandi rendben Ahmad Szirhindí, a „második évezred megújítója” (mudzsaddid) dolgozta ki azt a rendszert, amelyben a dzikr sorban halad végig az öt (más felosztásban hét) latífán.\n\nA naksbandi rend jellegzetessége a csendes, szívben végzett dzikr (dzikr khafí), szemben a hangos, közösségi dzikrrel. A gyakorlatot a sejk adja át, és ő ellenőrzi a tanítvány haladását.",
    },
    method: {
      anchor: "Isten neve („Alláh”), belsőleg ismételve és egy-egy finom központba irányítva.",
      body: "A hagyományos naksbandi felosztás öt finom központot ír le a mellkasban: a szív (kalb) a bal mell alatt, a lélek (rúh) a jobb mell alatt, a titok (szirr) a bal mell fölött, a rejtett (khafí) a jobb mell fölött, a legrejtettebb (akhfá) a mellkas közepén. A gyakorló egyszerre egy központtal dolgozik, akár hónapokig, és csendben, a nyelvet a szájpadlásnak támasztva ismétli a Nevet, a figyelmét a központra irányítva.\n\nA rendszerben a központok nyitását a sejk engedélyezi; további lépések a lélek (nafsz) és a négy elem (kalab) központjai. A latá'if gyakorlata a rend egyéb elemeivel (a tanítóval való szívbeli kapcsolat, rábita; a lélegzet tudatossága, hús dar dam) együtt értelmezhető.",
      handling:
        "Az elkalandozó gondolatok a naksbandi felfogás szerint a szív „rozsdája”; a gyakorló nem küzd velük, hanem visszatér a Névhez és a központhoz. A szokatlan élményeket (fények, érzetek) a sejkkel beszéli meg.",
    },
    science: {
      body: "A latá'if gyakorlatára nincs célzott kutatás. A csendes dzikr és a szúfi meditáció élettani vizsgálatai kis mintásak (EEG, szívritmus), eltérő módszerekkel. A testhez kötött figyelem az interocepció kutatásaival rokon.",
      mechanisms: [
        "Csendes mantraismétlés: a kalandozó gondolatok csökkenése",
        "A figyelem testi pontokhoz kötése (interocepció)",
        "Tanító-tanítvány kapcsolat: értelmező és megtartó keret",
      ],
      evidence: "nincs",
    },
    indications: [
      "A naksbandi rend tagjainak, sejk vezetésével",
      "A szúfi pszichológia és a szívbeli dzikr hagyományának megismerése",
      "Hosszú távú, elköteleződést igénylő szellemi út",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "Pszichotikus zavar, súlyos disszociáció esetén kerülendő; a szokatlan érzetek destabilizálhatnak.",
        "Szívritmuszavar vagy szívpanasz esetén a szívtájékra irányuló figyelem szorongást kelthet; orvossal egyeztess.",
        "Tanító nélküli, önálló gyakorlás nem ajánlott: a hagyomány átadáshoz köti.",
      ],
      safety: "A gyakorlatot a rend sejkje adja át és kíséri; az enciklopédia csak ismerteti, gyakorlási útmutatót nem ad.",
    },
    practice: {
      posture: "Ülés térdelve vagy keresztbe tett lábbal, csukott szemmel.",
      duration: "A sejk útmutatása szerint, rendszerint napi 15-60 perc.",
      equipment: "Nem szükséges.",
      prerequisites: "Beavatás (bajat) a naksbandi rendbe.",
    },
    related: ["zikr", "muraqaba", "tafakkur"],
  },
];
