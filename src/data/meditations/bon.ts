import type { Meditation } from "@/types/meditation";

/** D. Bön, Tibet ősi szellemi hagyománya (34–37.) */
export const bon: Meditation[] = [
  {
    slug: "a-khrid",
    number: 34,
    name: "A-khrid (A-tri)",
    original: { text: "a khrid (a-tri)", language: "tibeti (bön)" },
    international: "A-Tri Dzogchen",
    tradition: "bon",
    lineage: "Bön dzogcsen, Meu Gongdzö vonala",
    categories: ["nondualis", "fokuszalt"],
    difficulty: 4,
    requiresInitiation: true,
    goals: ["onkutatas", "fokusz"],
    states: ["keresgelo", "szetszort"],
    summary:
      "A bön hagyomány egyik legrégebbi, fokozatosan felépített dzogcsen-rendszere, amely a tibeti A betűre irányuló koncentrációtól a természetes tudatosságban való megmaradásig vezet. Nevét a tibeti ábécé első betűjéről kapta, amely a dzogcsenben az eredendő, nem született tudatosság jelképe.",
    history: {
      period: "11. század, Tibet",
      figures: ["Meu Gongdzö Ritrö Csenpo (1038-1096)", "Sardza Tasi Gyalcen", "Lopön Tenzin Namdak", "Tenzin Wangyal rinpocse"],
      texts: ["Az A-khrid ciklus szövegei", "Per Kværne: The A-khrid System of Meditation (tanulmány)", "Sardza rinpocse: A tér szíve (bön dzogcsen kommentár)"],
      body: "Az A-khrid rendszert Meu Gongdzö Ritrö Csenpo alapozta meg a 11. században. A hagyomány szerint eredetileg 80 ülésből állt, amelyet a későbbi mesterek 30, majd 15 ülésre tömörítettek, hogy a gyakorlók fokozatosan, ellenőrzött lépésekben haladhassanak.\n\nA rendszer a bön szerzetesi kolostorokban (pl. Menri) és a 20. században a száműzetésben (Dolandzsi, Triten Norbutse) maradt fenn; nyugaton Lopön Tenzin Namdak és Tenzin Wangyal rinpocse tanítja.",
    },
    method: {
      anchor: "A fehér tibeti A betű, szivárványos fénykörben, egy kártyán vagy a tér előtt vizualizálva; később maga a tudat természete.",
      body: "A rendszer három nagy szakaszra osztható. Az elsőben (az ülések első harmadában) a gyakorló a nyugalmat fejleszti: kezdetben egy tárgyon (az A betűn) tartja a figyelmet, „erőltetett”, majd „természetes” koncentrációval, végül támaszték nélkül. A második szakaszban a tanító bevezeti a tudat természetébe, és a gyakorló a gondolatok és a tudatosság egységét vizsgálja. A harmadikban a felismerést stabilizálja és kiterjeszti a hétköznapi tevékenységekre.\n\nMinden szakaszhoz meghatározott testtartás, tekintetirány és ülésszám tartozik; a haladás tanári ellenőrzés alapján történik.",
      handling:
        "Kezdetben a gyakorló a figyelmet visszavezeti az A-ra; később a gondolatokat nem kezeli tárgyként, hanem felismeri, hogy a tudat természetéből keletkeznek és oda térnek vissza.",
    },
    science: {
      body: "Az A-khridra nincs tudományos kutatás. A rendszer felépítése (fókuszált figyelem, majd nyitott monitorozás, végül non-duális tudatosság) megfelel a meditációkutatásban használt fő kategóriák sorrendjének. A vizuális tárgyra irányuló koncentráció a figyelmi stabilitást edzi (lásd siné).",
      mechanisms: [
        "Fókuszált vizuális figyelem (figyelmi stabilitás)",
        "Fokozatos átmenet a nyitott, majd a non-duális figyelem felé",
        "Tanári visszajelzésen alapuló, ellenőrzött haladás",
      ],
      evidence: "nincs",
    },
    indications: [
      "Fokozatos, strukturált dzogcsen utat keresők",
      "Szétszórt figyelem stabilizálása vizuális támasztékkal",
      "Bön gyakorlók a hagyomány keretében",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "Pszichotikus előzmények, derealizáció, disszociáció esetén a non-duális szakaszok destabilizálhatnak.",
        "Hosszú elvonuláson szorongás, alvászavar jelentkezhet.",
        "Bevezetés és tanár nélkül a haladó szakaszok értelme elvész.",
      ],
      safety: "Az első szakasz (koncentráció) általában biztonságos, a további szakaszokhoz bevezetés és tanár szükséges.",
    },
    practice: {
      posture: "Öt ponton alapuló meditációs ülés; meghatározott tekintetirányok.",
      duration: "Ülésenként 20-60 perc; a teljes rendszer hónapokig tart.",
      equipment: "Az A betű ábrája kártyán (az első szakaszban).",
      prerequisites: "Bön előgyakorlatok (ngöndro), tanári bevezetés.",
    },
    related: ["sine", "dzogcsen-semde", "zhang-zhung-nyan-gyud"],
  },
  {
    slug: "zhang-zhung-nyan-gyud",
    number: 35,
    name: "Zhang Zhung Nyan Gyud (Szangszung szóbeli hagyomány)",
    original: { text: "zhang zhung snyan rgyud", language: "tibeti (bön)" },
    international: "Oral Transmission of Zhang Zhung",
    tradition: "bon",
    lineage: "Bön dzogcsen, legfőbb tanítási vonal",
    categories: ["nondualis", "vizualizacios"],
    difficulty: 5,
    requiresInitiation: true,
    intense: true,
    goals: ["onkutatas"],
    states: ["keresgelo"],
    summary:
      "A bön hagyomány legfontosabb dzogcsen-vonala, amelyet a hagyomány szerint megszakítás nélkül adtak tovább Zhang Zhung ősi királyságából. Magában foglalja a természetes tudatosság bevezetését, a tögal-jellegű fénygyakorlatokat és a sötét elvonulás (mun mtshams) alapjait.",
    history: {
      period: "A hagyomány szerint a buddhizmus előtti Zhang Zhung (Nyugat-Tibet) · írásban a 8. század után",
      figures: ["Tapihrica", "Gyerpung Nangzher Lödpo", "Lopön Tenzin Namdak", "Tenzin Wangyal rinpocse"],
      texts: ["A szóbeli átadás négy ciklusa (bka' rgyud skor bzhi)", "A tapasztalati átadás (nyams rgyud)", "Tenzin Wangyal: A természetes tudat csodái"],
      body: "A bön hagyomány szerint a tanításokat 24 mester adta tovább szóban, Zhang Zhung nyelven, majd a 8. században Tapihrica mester (aki a hagyomány szerint szivárványtestet ért el) Gyerpung Nangzher Lödpónak tanította. Ő írta le először.\n\nA vonal négy ciklusa a külső (általános tanítás), a belső (lényegi utasítások), a titkos (a tudat bevezetése) és a legtitkosabb (a természetes állapot) tanításokat tartalmazza. A gyakorláshoz a 49 napos sötét elvonulás is hozzátartozik.",
    },
    method: {
      anchor: "A természetes állapot (rigpa), amelyet a tanító bevezet; a haladó szakaszokban spontán fényjelenségek.",
      body: "A gyakorlás a hagyományos előgyakorlatokkal (ngöndro) kezdődik, majd a tanító bevezeti a gyakorlót a tudat természetébe. A gyakorló először a nyugalmat stabilizálja, majd a természetes állapotban való megmaradást gyakorolja, végül a fényjelenségek (a tögal megfelelője) megfigyelésével folytatja.\n\nA sötét elvonulásban a gyakorló hetekig teljes sötétségben él, és a hagyomány szerint a spontán megjelenő fények és képek a tudat saját kifejeződéseiként jelennek meg. A vonal a köztes lét (bardo) tanításait és a halálra való felkészülést is tartalmazza.",
      handling:
        "Bármi jelenik meg (gondolat, érzelem, látomás), azt a gyakorló a természetes állapot kifejeződéseként ismeri fel, és nem követi.",
    },
    science: {
      body: "A Zhang Zhung Nyan Gyudra nincs tudományos kutatás. A sötét elvonulással kapcsolatos ismereteket az érzékszervi megvonás kutatásai adják: hosszabb ingerszegénység után hallucinációk, időérzék-zavar és a cirkadián ritmus felbomlása jelentkezhet (Zubek 1969 összefoglalója; a Siffre-féle barlangkísérletek). A rövidebb, ellenőrzött ingerszegénység (flotációs tank) relaxáló hatású (Feinstein és mtsai, 2018, PLoS One).",
      mechanisms: [
        "Non-duális figyelem",
        "Érzékszervi ingerszegénység hatásai a percepcióra (sötét elvonulás)",
        "A cirkadián ritmus és a melatonin-termelés változása tartós sötétben",
      ],
      evidence: "nincs",
    },
    indications: [
      "Bön dzogcsen gyakorlók, hosszú távú tanítói kapcsolatban",
      "Elvonulásos gyakorlás a hagyomány keretében",
      "A tudat természetének közvetlen felismerése",
    ],
    contraindications: {
      level: "magas",
      items: [
        "A sötét elvonulás pszichózist, súlyos derealizációt, pánikot válthat ki; pszichiátriai előzmények esetén ellenjavallt.",
        "Bipoláris zavar, alvászavar: a cirkadián ritmus felbomlása epizódot provokálhat.",
        "Klausztrofóbia, súlyos szorongás: nem ajánlott.",
        "Bevezetés nélkül a haladó gyakorlatok a hagyomány szerint sem végezhetők.",
      ],
      safety: "Sötét elvonulás csak tapasztalt tanár és napi kapcsolatot tartó kísérő mellett, rövidebb (néhány napos) elvonulásokkal kezdve.",
    },
    practice: {
      posture: "Ülés; a sötét elvonulásban speciális testtartások és alvási pozíciók.",
      duration: "Napi gyakorlás évekig; sötét elvonulás hagyományosan 49 nap.",
      equipment: "Sötét elvonulásra kialakított épület.",
      prerequisites: "Ngöndro, A-khrid vagy más alapozó dzogcsen, bevezetés, tanár.",
    },
    related: ["togal", "sotet-elvonulas", "a-khrid"],
  },
  {
    slug: "tsa-lung",
    number: 36,
    name: "Tsa Lung (bön csatorna- és szélgyakorlatok)",
    original: { text: "rtsa rlung (tsa lung)", language: "tibeti (bön)" },
    international: "Tsa Lung · Channels and Winds",
    tradition: "bon",
    lineage: "Bön Zhang Zhung Nyan Gyud, Trul Khor hagyomány",
    categories: ["szomatikus", "vizualizacios"],
    difficulty: 3,
    requiresInitiation: false,
    intense: true,
    goals: ["testtudat", "feszultsegoldas", "stressz"],
    states: ["befagyott", "kimerult"],
    summary:
      "Légzésvisszatartással, egyszerű mozdulatokkal és vizualizációval végzett gyakorlatsor, amely a tibeti orvoslás öt „szelének” (energetikai mozgásának) harmonizálását célozza. A bön hagyományban a meditáció előkészítése, Tenzin Wangyal rinpocse nyugaton szélesebb közönségnek is tanítja.",
    history: {
      period: "Bön hagyomány, a Zhang Zhung Nyan Gyud részeként · nyugaton a 2000-es évektől",
      figures: ["Tapihrica (a hagyomány szerint)", "Lopön Tenzin Namdak", "Tenzin Wangyal rinpocse"],
      texts: ["Tenzin Wangyal: A szent test felébresztése", "A Zhang Zhung Nyan Gyud trul khor szövegei"],
      body: "A tibeti orvoslás és a jógagyakorlatok szerint a testben öt fő „szél” (rlung) mozog: a felfelé haladó, az életerő-hordozó, a tűzszerű, a mindent átjáró és a lefelé tisztító szél. A tsa lung ezeket gyakorlatokkal harmonizálja.\n\nA bön Trul Khor (mágikus mozgás) összetett mozdulatsorainak egyszerűbb, bevezető formája; Tenzin Wangyal rinpocse könyve és tanfolyamai révén szekulárisabb, egészségközpontú formában is terjed.",
    },
    method: {
      anchor: "Az öt testi központ (fej, torok, szív, köldök, titkos központ), a visszatartott légzés és a mozdulat.",
      body: "Minden gyakorlat azonos szerkezetű: a gyakorló belégez, a levegőt a megfelelő testi központba vezeti és ott visszatartja, közben egy egyszerű mozdulatot végez (pl. fejforgatás, vállkörzés, csípőmozgás), majd erőteljesen kilégez, és elképzeli, hogy az akadályok elhagyják a testet. Utána csendesen megpihen, és figyeli a tér és a nyitottság érzetét.\n\nAz öt gyakorlat sorrendje: felfelé haladó szél (fej, torok), életerő szél (mellkas), tűzszerű szél (köldök), mindent átjáró szél (egész test), lefelé tisztító szél (medence).",
      handling:
        "A gyakorlat után megjelenő érzéseket, érzelmeket a gyakorló a csendes megpihenésben figyeli, és engedi, hogy feloldódjanak a tér érzetében.",
    },
    science: {
      body: "A tsa lungra nincs kontrollált kutatás. A légzésvisszatartás rövid ideig szimpatikus aktivációt okoz, amelyet a kilégzés és a megpihenés során paraszimpatikus visszarendeződés követ. A mozgással kombinált légzésgyakorlatok a jóga és a csikung kutatásai alapján javíthatják a hangulatot és a testi közérzetet.\n\nA hasűri nyomásnövekedéssel járó visszatartás élettani terhelést jelent, ami a kontraindikációk szempontjából fontos.",
      mechanisms: [
        "Rövid légzésvisszatartás okozta szimpatikus aktiváció, majd paraszimpatikus visszarendeződés",
        "Mozgás és légzés összekapcsolása, izomfeszültség oldása",
        "Vizualizációval irányított interoceptív figyelem",
      ],
      evidence: "nincs",
    },
    indications: [
      "Meditáció előtti testi előkészítés",
      "Testi feszültség, tompaság, energiahiány",
      "Érzelmi elakadások testi oldása, a hagyomány szerint",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "Magas vérnyomás, szív- és érrendszeri betegség: a légzésvisszatartás ellenjavallt vagy csak nagyon enyhe formában.",
        "Terhesség: a hasűri nyomással járó gyakorlatok kerülendők.",
        "Zöldhályog, friss műtét, sérv: ellenjavallt.",
        "Pánikbetegség: a légzésvisszatartás rohamot provokálhat.",
      ],
      safety: "Rövid, kényelmes visszatartással kezdd, erőltetés nélkül. Szédülés vagy fejfájás esetén hagyd abba, és lélegezz természetesen.",
    },
    practice: {
      posture: "Ülés keresztbe tett lábbal vagy széken.",
      duration: "15-30 perc; meditáció előtt.",
      equipment: "Nem szükséges.",
      prerequisites: "Tanár ajánlott; Tenzin Wangyal könyve nyilvános bevezetést ad.",
    },
    related: ["tummo", "hat-gyogyito-hang", "nadi-shodhana"],
  },
  {
    slug: "bon-thigle",
    number: 37,
    name: "Bön menedék- és szív-csepp (thigle) meditáció",
    original: { text: "skyabs 'gro · snying gi thig le", language: "tibeti (bön)" },
    international: "Bön Refuge and Heart-Drop Meditation",
    tradition: "bon",
    lineage: "Bön, előgyakorlatok és szívcentrikus gyakorlatok",
    categories: ["vizualizacios", "sziv", "fokuszalt"],
    difficulty: 2,
    requiresInitiation: false,
    goals: ["erzelmi", "fokusz", "egyutterzes"],
    states: ["onkritikus", "tulporgott", "keresgelo"],
    summary:
      "A szívközpontban vizualizált fénycseppre (thigle) irányuló összpontosítás, a bön menedék- és bódhicsitta-gyakorlatokkal összekötve. A gyakorló a csepp fényét fokozatosan kiterjeszti, és a szív nyitottságában, melegében pihen meg.",
    history: {
      period: "Bön hagyomány · előgyakorlatai a 11. századi rendszerezéstől",
      figures: ["Tönpa Senrab Miwocse (a bön hagyomány alapítója a hagyomány szerint)", "Sardza Tasi Gyalcen", "Tenzin Wangyal rinpocse"],
      texts: ["A bön ngöndro szövegei", "Tenzin Wangyal: Az öt harcos szótag", "Tenzin Wangyal: Gyógyítás formával, energiával és fénnyel"],
      body: "A bön hagyomány a buddhizmushoz hasonlóan menedéket vesz a tanítóban, a tanításban és a közösségben, és a bódhicsittát (minden lény javáért vállalt szándék) fejleszti. A thigle (fénycsepp, szanszkrit: bindu) a finom test egyik alapfogalma: a hagyomány szerint a szívben lakozó, tiszta tudatosságot jelképező fény.\n\nTenzin Wangyal rinpocse „öt harcos szótag” gyakorlata (A, OM, HUNG, RAM, DZA) a szívközpontot is a középpontba állítja, és nyugaton szélesebb közönségnek szóló formában terjedt el.",
    },
    method: {
      anchor: "Egy apró, fénylő csepp (gyakran fehér vagy kék) a mellkas közepén, a szívközpontban.",
      body: "A gyakorlás menedékvétellel és bódhicsitta-szándékkal kezdődik. Ezután a gyakorló a szív magasságában, a test közepén egy apró, tiszta, fénylő cseppet vizualizál, és figyelmét lazán rajta tartja. A csepp fénye fokozatosan kitölti a mellkast, majd az egész testet, és a test körüli teret.\n\nA záró szakaszban a gyakorló elengedi a vizualizációt, és a szív nyitottságának, melegének érzetében pihen meg. Az öt harcos szótag gyakorlatában a HUNG szótag a szívben a „határtalan teret” és a nyitottságot jelképezi.",
      handling:
        "Elkalandozáskor a gyakorló a csepp fényéhez tér vissza. Erős érzelmeknél a hagyomány szerint a szív terét tágítja: az érzelem a tágas térben megtartható.",
    },
    science: {
      body: "Erre a gyakorlatra nincs célzott kutatás. A szívközpontra irányuló figyelem és a pozitív érzelmek felidézése a szívritmus-koherencia gyakorlataival rokon (HeartMath-típusú vizsgálatok), és az együttérzés-meditációk kutatásai alapján a pozitív érzelmek erősödésével járhat. A vizualizációs tárgyra irányuló figyelem a fókuszált figyelmet edzi.",
      mechanisms: [
        "Fókuszált figyelem egy belső vizuális tárgyon",
        "Pozitív érzelmek és biztonságérzet felidézése",
        "A mellkasi régióra irányuló interoceptív figyelem",
      ],
      evidence: "nincs",
    },
    indications: [
      "Érzelmi nyugtalanság, a szív „összeszorult” érzése",
      "Az együttérzés és a nyitottság fejlesztése",
      "Bevezető vizualizációs gyakorlat a tibeti hagyományokba",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Szívbetegséggel összefüggő szorongás esetén a mellkasra irányuló figyelem eleinte fokozhatja a szívdobogásérzést.",
        "Pánikbetegségben a mellkasi érzetek figyelése rohamot válthat ki: ilyenkor a figyelem a talpak felé irányítható.",
        "Ha a vizualizáció nehéz, egyszerű testérzet (melegség) is elegendő horgony.",
      ],
      safety: "Ne erőltesd a vizualizációt; a lényeg a lazán megtartott figyelem és a szív melegének érzete.",
    },
    practice: {
      posture: "Ülés, egyenes gerinccel.",
      duration: "10-30 perc.",
      equipment: "Nem szükséges.",
      prerequisites: "Nincs; a hagyományos formához tanári útmutatás.",
    },
    related: ["metta", "a-khrid", "muraqaba"],
  },
];
