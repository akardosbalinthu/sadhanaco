import type { Meditation } from "@/types/meditation";

/** G. Taoista és kínai kontemplatív hagyományok (65–70.). A kínai nemzetközi átírása pinjin. */
export const taoista: Meditation[] = [
  {
    slug: "zuowang",
    number: 65,
    name: "Zuowang („ülés és felejtés”)",
    original: { text: "坐忘 zuòwàng", language: "kínai" },
    international: "Sitting and Forgetting",
    tradition: "taoista",
    lineage: "Klasszikus taoizmus (Zsuang-ce), Sima Chengzhen",
    categories: ["nondualis", "nyitott"],
    difficulty: 3,
    requiresInitiation: false,
    goals: ["onkutatas", "stressz"],
    states: ["ragodo", "keresgelo"],
    summary:
      "Zsuang-ce klasszikus taoista meditációja: a gyakorló „elfelejti” a testi és értelmi korlátait, az erkölcsi és fogalmi kategóriákat, és „eggyé válik a nagy áthatóval”. Tárgy nélküli, erőfeszítés nélküli ülés, amely a természetes spontaneitáshoz (ziran) vezet.",
    history: {
      period: "Kr. e. 4. század (Zsuang-ce) · Tang-kori rendszerezés (Sima Chengzhen, 8. század)",
      figures: ["Zsuang-ce (Zhuangzi)", "Jen Huj (a szöveg szereplője)", "Sima Chengzhen (647-735)"],
      texts: ["Zsuang-ce 6. fejezet (A nagy ős tanítómester)", "Zsuang-ce 4. fejezet (a „szív böjtje”, xinzhai)", "Sima Chengzhen: Zuowang lun (Értekezés az ülésről és felejtésről)"],
      body: "A Zsuang-ce hatodik fejezetében Konfuciusz tanítványa, Jen Huj elmondja mesterének, hogy „elfelejtette” a jóindulatot és az igazságosságot, majd a szertartásokat és a zenét, végül „ül és felejt”: „Elhagyom a testemet, elvetem az értelmemet, elszakadok a formától, eldobom a tudást, és eggyé válok a nagy áthatóval.” Konfuciusz ekkor kéri, hogy tanítványa lehessen.\n\nA Tang-korban Sima Chengzhen hét fokozatú, rendszerezett meditációs úttá formálta, a hit és az elhatározás kialakításától az elmélyült megvilágosodásig.",
    },
    method: {
      anchor: "Nincs tárgy: a gyakorló elengedi az érzékszervi, gondolati és fogalmi kapaszkodókat.",
      body: "A gyakorló csendesen ül, és fokozatosan elengedi azonosulásait: a test érzetét, a gondolatokat, a fogalmi és erkölcsi kategóriákat. Nem koncentrál, nem keres, és nem nyom el semmit. Zsuang-ce „szív böjtje” leírása szerint a gyakorló „ne füllel hallgasson, hanem a szívvel; ne a szívvel, hanem a csi-vel (az életerővel)”, amely üres, és mindent befogad.\n\nSima Chengzhen hét fokozata: tisztelet és hit, a karma (okok) elvágása, a szív megszelídítése, a dolgok elkülönítése, az igazi megfigyelés, a nagy megállapodás és a tao elérése.",
      handling:
        "A gondolatokat és érzelmeket a gyakorló nem kergeti el és nem követi; hagyja, hogy maguktól lecsillapodjanak, mint a zavaros víz, amely magától kitisztul, ha nem kavarják.",
    },
    science: {
      body: "A zuowangra nincs célzott kutatás. A tárgy nélküli, erőfeszítés nélküli figyelem a nyitott monitorozás és a non-duális tudatosság kategóriájába tartozik, amelyek kutatásai (Lutz és mtsai, 2008; Josipovic, 2014) relevánsak. Az erőfeszítés nélküliség (wu wei) a flow-élmény és a csökkent önmegfigyelés pszichológiai fogalmaival rokon.",
      mechanisms: [
        "Tárgy nélküli figyelem, a kapaszkodás csökkenése",
        "Az önreferenciális feldolgozás csökkenése",
        "Erőfeszítés nélküli, nyitott figyelem",
      ],
      evidence: "nincs",
    },
    indications: [
      "Túlzott kontrolligény, teljesítménykényszer a gyakorlásban",
      "Rágódás, fogalmi túlterhelés",
      "A taoista filozófia tapasztalati megismerése",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "Deperszonalizációra, derealizációra hajlamos személyeknél a „test elhagyása” élmény destabilizálhat.",
        "Kezdőknek a struktúra hiánya miatt nehéz, és könnyen tompaságba csúszik.",
        "Pszichotikus előzmények esetén nem ajánlott.",
      ],
      safety: "Légzés- vagy testfigyeléssel alapozz, és rövid ülésekkel kezdj.",
    },
    practice: {
      posture: "Kényelmes, egyenes ülés.",
      duration: "20-60 perc.",
      equipment: "Nem szükséges.",
      prerequisites: "Alapszintű meditációs gyakorlat ajánlott.",
    },
    related: ["sikantaza", "neidan", "valasztas-nelkuli-tudatossag"],
  },
  {
    slug: "belso-mosoly",
    number: 66,
    name: "Belső Mosoly",
    original: { text: "內笑 nèixiào", language: "kínai" },
    international: "Inner Smile",
    tradition: "taoista",
    lineage: "Taoista belső gyakorlatok, Mantak Chia „Healing Tao” rendszere",
    categories: ["vizualizacios", "sziv", "szomatikus"],
    difficulty: 1,
    requiresInitiation: false,
    goals: ["stressz", "erzelmi", "testtudat"],
    states: ["tulporgott", "onkritikus", "kimerult"],
    summary:
      "A gyakorló egy belső, meleg mosolyt irányít a teste egyes részeire, különösen a belső szervekre, és elismeréssel, hálával fordul feléjük. A hagyományos kínai orvoslás szerint az egyes szervekhez érzelmek tartoznak, és a mosoly ezeket kiegyensúlyozza.",
    history: {
      period: "Taoista gyökerek · mai formájában az 1980-as évek (Mantak Chia)",
      figures: ["Mantak Chia", "Yi Eng (Chia tanítója, a hagyomány szerint)"],
      texts: ["Mantak Chia: A tao felébresztése a gyógyító energia által", "Mantak Chia: A belső mosoly", "Huangdi Neijing (a szervek és érzelmek kapcsolata)"],
      body: "A szervek és érzelmek kapcsolata a Huangdi Neijing (A Sárga Császár belső klasszikusa, Kr. e. 2-1. század) óta a hagyományos kínai orvoslás alapja: a máj a haraghoz, a szív a túlzott izgalomhoz, a lép a töprengéshez, a tüdő a szomorúsághoz, a vese a félelemhez kapcsolódik.\n\nA Belső Mosoly mai formáját Mantak Chia thaiföldi-kínai tanító tette népszerűvé „Healing Tao” (később Universal Healing Tao) rendszerében, a taoista belső gyakorlatok bevezető lépéseként.",
    },
    method: {
      anchor: "A belső mosoly érzése, amelyet a gyakorló egymás után a test egyes részeire irányít.",
      body: "A gyakorló a szemöldökköz és az arc lazításával egy enyhe mosolyt idéz fel, mintha egy szeretett személy vagy egy kellemes emlék mosolyogna rá. Ezt a meleg, elfogadó érzést a szemen át befelé „irányítja”.\n\nA hagyományos sorrendben három vonalon halad: az elülső vonalon (arc, nyak, szív, tüdő, máj, lép, vese, nemi szervek), a középső vonalon (az emésztőrendszer) és a hátsó vonalon (a gerinc csigolyái). Minden szervnél megköszöni annak munkáját. A végén az energiát a köldök alatt (alsó dantian) gyűjti össze.",
      handling:
        "Ha egy testrészben feszültség, fájdalom vagy nehéz érzelem van, a gyakorló oda is mosolyt küld, elfogadással, a változtatás kényszere nélkül.",
    },
    science: {
      body: "A Belső Mosolyra nincs célzott kutatás. Elemei rokonok a testpásztázással és az önegyüttérzés-gyakorlatokkal, amelyek csökkentik a stresszt és az önkritikát. Az „arcvisszacsatolás” hipotézis szerint a mosoly enyhén javíthatja a hangulatot; egy nagy, több laboratóriumos vizsgálat (Coles és mtsai, 2022, Nature Human Behaviour) kis, de kimutatható hatást talált.\n\nA szervekhez kötött érzelmek a hagyományos kínai orvoslás fogalmai, élettani megfelelőjük nem igazolt.",
      mechanisms: [
        "Testtájakra irányuló, elfogadó interoceptív figyelem",
        "Pozitív érzelmek felidézése (önegyüttérzés)",
        "Arcvisszacsatolás (kis hatás)",
      ],
      evidence: "nincs",
    },
    indications: [
      "Stressz, feszültség",
      "Önkritika, a test iránti negatív viszony",
      "Kezdők, akik egyszerű, kellemes gyakorlatot keresnek",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Súlyos depresszióban a mosoly „erőltetése” kudarcélményt kelthet.",
        "Testi betegség esetén a gyakorlat nem helyettesíti az orvosi kezelést.",
        "Traumatúlélőknél egyes testrészek felé fordulás nehéz érzéseket hozhat fel.",
      ],
      safety: "Ha egy testrészre nehéz figyelni, hagyd ki, és térj vissza egy semleges vagy kellemes területre.",
    },
    practice: {
      posture: "Ülés egy szék szélén, egyenes gerinccel, a talpak a földön.",
      duration: "10-20 perc.",
      equipment: "Nem szükséges.",
      prerequisites: "Nincs.",
    },
    related: ["body-scan", "msc", "mikrokozmikus-palya", "hat-gyogyito-hang"],
  },
  {
    slug: "mikrokozmikus-palya",
    number: 67,
    name: "Mikrokozmikus Pálya",
    original: { text: "小周天 xiǎo zhōutiān", language: "kínai" },
    international: "Microcosmic Orbit",
    tradition: "taoista",
    lineage: "Taoista belső alkímia (neidan), Wu-Liu iskola, Mantak Chia",
    categories: ["vizualizacios", "szomatikus"],
    difficulty: 3,
    requiresInitiation: false,
    goals: ["testtudat", "fokusz", "onkutatas"],
    states: ["keresgelo", "szetszort"],
    summary:
      "A csi (életerő) keringetése a test középvonalán: a gerinc mentén felfelé haladó Kormányzó csatornában (Du Mai) és a test elején lefelé haladó Befogadó csatornában (Ren Mai). A belső alkímia egyik alapgyakorlata, amely a figyelem és a légzés összehangolásával zajlik.",
    history: {
      period: "Taoista belső alkímia, Szung-kortól (10-13. század) · Ming- és Csing-kori kézikönyvek",
      figures: ["Zhang Boduan", "Wu Shouyang", "Liu Huayang", "Mantak Chia"],
      texts: ["Zhang Boduan: Wuzhen pian (Értekezés az igazság megértéséről)", "Liu Huayang: Huiming jing (A tudat és élet könyve)", "A Taiyi jinhua zongzhi (Az arany virág titka)", "Mantak Chia: A tao felébresztése"],
      body: "A „kis égi körforgás” a taoista belső alkímia (neidan) egyik alapfogalma: a hagyomány szerint a csi a két fő csatornában kering, és a gyakorlat ezt a keringést tudatossá és erősebbé teszi. A Wu-Liu iskola kézikönyvei (17-18. század) részletesen leírják.\n\nA 20. század második felében Mantak Chia egyszerűsített formában tette nyugaton ismertté. Az „Arany virág titka” Richard Wilhelm fordításában, Carl Gustav Jung előszavával (1929) a nyugati pszichológiára is hatott.",
    },
    method: {
      anchor: "A test középvonalán elhelyezkedő pontok: köldök alatti dantian, gát, keresztcsont, a gerinc pontjai, fejtető, szemöldökköz, majd lefelé a torok, a szív és vissza a dantianig.",
      body: "A gyakorló a nyelvét a szájpadlásra helyezi (a hagyomány szerint ez köti össze a két csatornát), és figyelmét először az alsó dantianban (a köldök alatt) gyűjti össze, amíg melegség vagy telítettség érzése jelenik meg.\n\nEzután a figyelmet lassan, pontról pontra viszi: a gáthoz, a keresztcsonthoz, a gerinc mentén felfelé a fejtetőig, majd a homlokon át a szemöldökközig, a nyelven át a torokba, a szívhez, a napfonathoz és vissza a dantianhoz. A légzés kísérheti (belégzéskor felfelé, kilégzéskor lefelé), de a hagyomány szerint a figyelem a fő eszköz. A gyakorlás végén a gyakorló az energiát a dantianban „gyűjti össze”.",
      handling:
        "Ha egy ponton elakad a figyelem, vagy erős érzet jelentkezik, a gyakorló nem erőlteti, hanem türelmesen ott marad, majd lágyan továbbhalad.",
    },
    science: {
      body: "A mikrokozmikus pályára nincs célzott kontrollált kutatás. A meridiánoknak és a csinek nincs igazolt anatómiai megfelelője. A testtájakra irányuló, sorrendben haladó figyelem az interoceptív tudatosságot fejleszti, és a figyelt területen érzetváltozást (melegség, bizsergés) okozhat.\n\nA kínai pszichiátriai osztályozás (CCMD) és a DSM-IV kultúrához kötött szindrómái között szerepelt a „csikung okozta pszichotikus reakció”, amelyet nem megfelelően végzett, intenzív energetikai gyakorlatokhoz kötöttek.",
      mechanisms: [
        "Sorrendben haladó interoceptív figyelem",
        "Légzés és figyelem összekapcsolása",
        "Elvárás és szuggesztió hatása a testi érzetekre",
      ],
      evidence: "nincs",
    },
    indications: [
      "Taoista belső gyakorlatok iránt érdeklődők",
      "Testtudat, a test középvonalának érzékelése",
      "Koncentráció fejlesztése vizualizációval",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "Pszichózis, bipoláris zavar, disszociáció: az intenzív energetikai élmények destabilizálhatnak (csikung okozta pszichotikus reakció).",
        "Magas vérnyomás, migrén: a fejbe irányuló, ott megtartott figyelem panaszokat okozhat; a hagyomány a dantianba való visszavezetést hangsúlyozza.",
        "Szorongásos zavarban az erős testi érzetek pánikot válthatnak ki.",
      ],
      safety: "A gyakorlást mindig a köldök alatti dantianban zárd. Ha fejfájás, nyomás vagy szorongás jelentkezik, vidd a figyelmet a talpakba, és hagyd abba.",
    },
    practice: {
      posture: "Ülés egy szék szélén vagy keresztbe tett lábbal, egyenes gerinccel, a nyelv a szájpadláson.",
      duration: "15-30 perc.",
      equipment: "Nem szükséges.",
      prerequisites: "A dantian-légzés és a belső mosoly alapjai ajánlottak; tanár hasznos.",
    },
    related: ["neidan", "belso-mosoly", "krija-joga", "tummo"],
  },
  {
    slug: "zhan-zhuang",
    number: 68,
    name: "Zhan Zhuang („állás, mint egy fa”)",
    original: { text: "站樁 zhàn zhuāng", language: "kínai" },
    international: "Standing Like a Tree · Standing Post",
    tradition: "taoista",
    lineage: "Csikung és belső harcművészetek (Yiquan, taiji)",
    categories: ["szomatikus", "fokuszalt"],
    difficulty: 2,
    requiresInitiation: false,
    goals: ["testtudat", "stressz", "fokusz"],
    states: ["befagyott", "tulporgott", "szetszort"],
    summary:
      "Statikus, álló meditáció, amelyben a gyakorló hosszan, mozdulatlanul áll egy meghatározott testtartásban, például mintha egy nagy labdát ölelne a mellkasa előtt. A belső harcművészetek (Yiquan, taiji) alapgyakorlata, amely a testtartást, a lazaságot és a belső figyelmet fejleszti.",
    history: {
      period: "Régi kínai harcművészeti és egészségmegőrző gyakorlatok · mai formájában a 20. század eleje (Wang Xiangzhai)",
      figures: ["Wang Xiangzhai (1885-1963)", "Yu Yongnian", "Lam Kam Chuen"],
      texts: ["Wang Xiangzhai: A Yiquan igazi jelentése", "Lam Kam Chuen: Az energia útja (The Way of Energy)", "Yu Yongnian: Zhan zhuang"],
      body: "Az álló gyakorlatok a kínai harcművészetekben évszázadok óta az erő és a belső tudatosság alapjai. Wang Xiangzhai a 20. század elején a formagyakorlatok helyett az álló meditációt tette rendszere (Yiquan, „szándékököl”) központjává.\n\nTanítványa, Yu Yongnian orvos az 1950-es évektől kórházakban is alkalmazta egészségmegőrző gyakorlatként; Lam Kam Chuen könyve tette nyugaton ismertté.",
    },
    method: {
      anchor: "A testtartás finom érzékelése, a lazaság és a talajjal való kapcsolat.",
      body: "A gyakorló vállszélességű terpeszben áll, enyhén hajlított térddel, egyenes, de nem merev gerinccel, a fej tetejét felfelé „függesztve”. A karok a mellkas előtt kör alakban, mintha egy nagy labdát vagy egy fát ölelnének (cheng bao zhuang). A vállak és a könyök lazák, a légzés természetes.\n\nA gyakorló mozdulatlanul áll, és belülről figyeli a testet: a feszültségeket, a súly eloszlását, a lazaság és a tartás egyensúlyát. Az időtartam fokozatosan nő néhány perctől akár egy óráig. A haladó formákban képzeletbeli ellenállások és erőirányok is a gyakorlás részei.",
      handling:
        "A fáradtság, a remegés és a feszültség a gyakorlás természetes része; a gyakorló nem harcol ellenük, hanem lazít, és figyeli, hogyan változnak.",
    },
    science: {
      body: "A csikung és a taiji metaanalízisei (Jahnke és mtsai, 2010, American Journal of Health Promotion) javult egyensúlyt, csontsűrűséget, szív- és érrendszeri mutatókat, valamint csökkent stresszt és szorongást mutattak ki. Magára a zhan zhuangra kevés, többnyire kis vizsgálat van, amelyek a testtartás és az egyensúly javulását írták le.\n\nA statikus, izometrikus terhelés erősíti a lábizmokat, és rövid távon emeli a vérnyomást.",
      mechanisms: [
        "Propriocepció és testtartás-szabályozás",
        "Izometrikus izomterhelés",
        "Interoceptív figyelem, a felesleges izomfeszültség felismerése",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Testtudat és testtartás fejlesztése",
      "Ülő életmód, tompaság",
      "Stressz, nyugtalanság (a test felől közelítve)",
      "Harcművészek, mozgásos gyakorlók",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Magas vérnyomás, szívbetegség esetén a hosszú, izometrikus állás orvosi egyeztetést igényel; rövid időtartammal kezdj.",
        "Térd- és csípőproblémáknál a térdhajlítás mértéke csökkentendő.",
        "Ájulásra hajlamosaknál a hosszú állás vérnyomásesést okozhat: ne zárd zárva a térdet.",
      ],
      safety: "Néhány perccel kezdd, és fokozatosan növeld. Ha szédülés vagy fájdalom jelentkezik, lazíts vagy ülj le.",
    },
    practice: {
      posture: "Álló helyzet, enyhén hajlított térddel, a karok kör alakban a mellkas előtt.",
      duration: "Kezdetben 5-10 perc, fokozatosan 20-60 percig.",
      equipment: "Nem szükséges.",
      prerequisites: "Nincs; tanár hasznos a testtartás korrekciójához.",
    },
    related: ["csankama", "neidan", "hat-gyogyito-hang"],
  },
  {
    slug: "neidan",
    number: 69,
    name: "Neidan (belső alkímia, alapozó csendmeditáció)",
    original: { text: "內丹 nèidān", language: "kínai" },
    international: "Neidan · Internal Alchemy",
    tradition: "taoista",
    lineage: "Taoista belső alkímia (Zhong-Lü, Quanzhen, Wu-Liu iskolák)",
    categories: ["vizualizacios", "fokuszalt", "nondualis"],
    difficulty: 4,
    requiresInitiation: true,
    goals: ["onkutatas", "testtudat"],
    states: ["keresgelo"],
    summary:
      "A taoista belső alkímia a test három „kincsét”, a dzsinget (lényeg), a csit (életerő) és a sent (szellem) finomítja, és az alsó dantianra (a köldök alatti központra) irányuló csendes figyelemmel indul. A hagyomány szerint a fokozatos átalakítás a tao felé vezet; tanítói átadáshoz kötött.",
    history: {
      period: "Tang- és Szung-kor (8-13. század) · Quanzhen iskola (12. század)",
      figures: ["Zhongli Quan és Lü Dongbin (a hagyomány szerint)", "Zhang Boduan (987?-1082)", "Wang Chongyang (1113-1170)", "Liu Yiming"],
      texts: ["Zhang Boduan: Wuzhen pian (1075)", "Cantong qi (a Csou-kori változások könyvén alapuló alkímiai szöveg)", "Az arany virág titka (Taiyi jinhua zongzhi)", "Liu Yiming kommentárjai"],
      body: "A külső alkímia (waidan) a halhatatlanság elixírjét kémiai úton kereste, gyakran mérgező higany- és ólomvegyületekkel. A Tang-kortól a hangsúly a belső alkímiára helyeződött át, amely ugyanazokat a fogalmakat (kemence, üst, ólom, higany) a test és a tudat folyamataira alkalmazta.\n\nA Quanzhen („teljes igazság”) iskola, amelyet Wang Chongyang alapított, a belső alkímiát szerzetesi életformával és a taoizmus, a buddhizmus és a konfucianizmus egységével kötötte össze.",
    },
    method: {
      anchor: "Az alsó dantian (a köldök alatt, a test belsejében), a légzés és a csend.",
      body: "Az alapozó szakaszban a gyakorló csendesen ül, a nyelv a szájpadláson, és figyelmét az alsó dantianba „ereszti”. A légzés lassú, mély és természetes; a figyelem nem erőlködik, hanem „gyengéden őrzi” a központot, mint a tyúk a tojást.\n\nA hagyományos fokozatok: a dzsing átalakítása csivé, a csi átalakítása senné, a sen visszavezetése az ürességbe, végül az üresség és a tao egysége. A haladó szakaszokban a mikrokozmikus és a makrokozmikus pálya, valamint összetett vizualizációk következnek, amelyeket a hagyomány tanítótól tanítványnak ad át.",
      handling:
        "A gondolatokat a gyakorló nem nyomja el, hanem a dantianba való visszatéréssel engedi lecsillapodni. A hagyomány szerint a „tűz” (a figyelem) se ne legyen túl erős, se túl gyenge.",
    },
    science: {
      body: "A neidanra nincs célzott kontrollált kutatás. Alapozó szakasza, a hasi központra irányuló csendes figyelem és a lassú hasi légzés a rokon gyakorlatok alapján a paraszimpatikus túlsúllyal és a stresszcsökkenéssel járhat. A dzsing, a csi és a sen fogalmainak nincs igazolt élettani megfelelője.\n\nA csikung-gyakorlatokkal kapcsolatban leírt „csikung okozta pszichotikus reakció” az intenzív, helytelen gyakorlás kockázatát jelzi.",
      mechanisms: [
        "Hasi légzés és hasi figyelem: paraszimpatikus túlsúly",
        "Fókuszált interoceptív figyelem",
        "A haladó szakaszokban összetett vizualizáció",
      ],
      evidence: "nincs",
    },
    indications: [
      "A taoista hagyomány elkötelezett gyakorlói, tanítóval",
      "Csendes, test-központú meditációs alapozás (az alapozó szakasz)",
      "A test és a tudat összefüggéseinek hosszú távú vizsgálata",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "Pszichózis, bipoláris zavar, disszociáció: az intenzív energetikai gyakorlatok destabilizálhatnak.",
        "A haladó szakaszok tanító nélkül a hagyomány szerint is kockázatosak.",
        "Szorongásos zavarban az erős testi érzetek pánikot válthatnak ki.",
      ],
      safety: "Az alapozó szakasz (dantian-figyelem, természetes légzés) önállóan is végezhető; a haladó szakaszokhoz tanító szükséges.",
    },
    practice: {
      posture: "Ülés keresztbe tett lábbal vagy széken, egyenes gerinccel.",
      duration: "20-60 perc.",
      equipment: "Nem szükséges.",
      prerequisites: "Az alapozó szakaszhoz nincs; a haladókhoz tanítói átadás.",
    },
    related: ["mikrokozmikus-palya", "zuowang", "zhan-zhuang"],
  },
  {
    slug: "hat-gyogyito-hang",
    number: 70,
    name: "Hat Gyógyító Hang (Liu Zi Jue)",
    original: { text: "六字訣 liù zì jué", language: "kínai" },
    international: "Six Healing Sounds",
    tradition: "taoista",
    lineage: "Taoista egészségmegőrző gyakorlatok, Health Qigong",
    categories: ["szomatikus", "mantra"],
    difficulty: 1,
    requiresInitiation: false,
    goals: ["stressz", "erzelmi", "testtudat"],
    states: ["tulporgott", "kimerult", "onkritikus"],
    summary:
      "Hat különböző, kilégzéssel kiejtett hang (szü, ho, hu, szi, csuj, hszi), amelyek a hagyományos kínai orvoslás szerint egy-egy szervhez és érzelemhez kapcsolódnak, egyszerű mozdulatokkal kísérve. A hosszú, hangos kilégzés lassítja a légzést és nyugtat.",
    history: {
      period: "Legkorábbi leírása Tao Hongjing (456-536) művében · 2003-ban szabványosított Health Qigong forma",
      figures: ["Tao Hongjing", "Sun Simiao", "Mantak Chia (nyugati népszerűsítés)"],
      texts: ["Tao Hongjing: Yangxing yanming lu (Feljegyzések a természet táplálásáról és az élet meghosszabbításáról)", "Sun Simiao: Qianjin yaofang", "Kínai Egészség-Csikung Szövetség: Liu Zi Jue"],
      body: "Tao Hongjing taoista orvos és tudós a 6. században írta le a hat hangot, amelyeket a hagyomány szerint a szervek „felesleges hőjének” kiengedésére használtak. A Tang-kori orvos, Sun Simiao az évszakokhoz is hozzárendelte őket.\n\n2003-ban a Kínai Egészség-Csikung Szövetség szabványosította a gyakorlatsort, amely ma Kínában kórházi és közösségi egészségprogramok része.",
    },
    method: {
      anchor: "A kilégzéssel kiejtett hang, a hozzá tartozó mozdulat és a szerv helye.",
      body: "A hat hang és a hagyományos megfeleltetés: szü (xu): máj, harag; ho (he): szív, túlzott izgalom; hu: lép, töprengés; szi (si): tüdő, szomorúság; csuj (chui): vese, félelem; hszi (xi): a „hármas melegítő” (a test három üregének összhangja).\n\nA gyakorló lassan, mélyen belélegez az orron át, majd a hangot a szájon át, lassan, hosszan, halkan vagy hangosan kiejtve lélegzik ki, miközben egy egyszerű kar- és testmozdulatot végez. Minden hangot többször (pl. hatszor) ismétel, utána természetes légzéssel pihen.",
      handling:
        "A gyakorló a kilégzéssel jelképesen „elengedi” a szervhez tartozó nehéz érzelmet, és a pihenőben az ellentétes minőséget (pl. a harag helyett kedvességet) idézi fel.",
    },
    science: {
      body: "Kínai randomizált vizsgálatok krónikus obstruktív tüdőbetegségben (COPD) a Liu Zi Jue gyakorlása után javuló légzésfunkciót, terhelhetőséget és életminőséget írtak le; a vizsgálatok módszertani minősége változó. A hosszú, hangos kilégzés a légzést lassítja, a kilégzési fázis meghosszabbítása pedig vagális aktivációval jár.\n\nA szervek és érzelmek kapcsolata a hagyományos kínai orvoslás fogalma, élettani megfelelője nem igazolt.",
      mechanisms: [
        "Meghosszabbított kilégzés: lassú légzés, vagális aktiváció",
        "Légzőizmok edzése (COPD-ben vizsgálva)",
        "Mozgás és légzés összehangolása",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Stressz, feszültség, nyugtalanság",
      "Krónikus légzőszervi betegségek melletti kiegészítő légzőtorna (orvosi egyeztetéssel)",
      "Idősek, kezdők egyszerű, kíméletes gyakorlata",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Akut légúti fertőzés, láz esetén nem javasolt.",
        "Súlyos légzőszervi betegségben csak orvosi egyeztetéssel.",
        "Hangszálbetegség esetén a halk (suttogó) változat ajánlott.",
      ],
      safety: "A kilégzés legyen kényelmes, ne erőltetett; szédülés esetén tarts szünetet.",
    },
    practice: {
      posture: "Állás vagy ülés, egyszerű kar- és törzsmozdulatokkal.",
      duration: "10-20 perc.",
      equipment: "Nem szükséges.",
      prerequisites: "Nincs.",
    },
    related: ["belso-mosoly", "osho-nadabrahma", "tsa-lung", "koherens-legzes"],
  },
];
