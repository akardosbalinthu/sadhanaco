import type { ClassicText, TextTradition } from "@/types/texts";

/**
 * Klasszikus szövegek kalauza (Tudástár, 2026. december 13.). Saját összefoglalók; a fordításokat nem idézzük,
 * a rövid szövegközlés saját, szó szerinti fordítás. Ellenőrzés: npx tsx scripts/check-texts.ts 8
 */
export const TEXT_TRADITIONS: Record<TextTradition, { label: string; description: string }> = {
  joga: {
    label: "Jóga",
    description: "A klasszikus jóga és a hatha-jóga alapszövegei, amelyekre a mai ászana-, légzés- és meditációs gyakorlat hivatkozik.",
  },
  buddhista: {
    label: "Buddhizmus",
    description: "A páli kánon két meditációs alapszövege és a théraváda hagyomány nagy kézikönyve.",
  },
  taoista: {
    label: "Taoizmus",
    description: "A taoista gondolkodás alapműve, amelyre a kínai meditációs és belső gyakorlatok is visszavezetik magukat.",
  },
};

export const TEXT_TRADITION_ORDER: TextTradition[] = ["joga", "buddhista", "taoista"];

const ENGLISH_NOTE = "Angol nyelvű, tudományos igényű fordítás bevezetővel és jegyzetekkel.";

export const CLASSIC_TEXTS: ClassicText[] = [
  {
    slug: "joga-szutrak",
    title: "Patandzsali: Jóga-szútrák",
    original: { text: "योगसूत्र Yogasūtra", language: "szanszkrit" },
    international: "Yoga Sutras of Patanjali",
    tradition: "joga",
    author: "Patandzsali",
    period: "Nagyjából az Kr. u. 4-5. század (a keletkezés vitatott)",
    year: 400,
    summary:
      "A klasszikus jógafilozófia alapszövege: 195 tömör mondat (szútra) arról, hogyan csendesedik el az elme hullámzása. Innen származik a jóga nyolc ágának rendszere.",
    origin:
      "A szerzőről szinte semmit sem tudunk; a Patandzsali név több indiai hagyományban is felbukkan, és a késői legendák különböző személyeket mosnak össze. A szöveg a szánkhja filozófia fogalmait használja, és sok ponton a korabeli buddhista meditációs tanításokkal is párbeszédet folytat.\n\nA szútrák annyira tömörek, hogy kommentár nélkül alig érthetők. A legrégebbi kommentár a Vjászának tulajdonított Jógabhásja; Philipp Maas filológiai kutatásai szerint a szútrák és ez a kommentár eredetileg egyetlen művet alkottak (Pátandzsala-jóga-sásztra). A szöveg a középkorban sok kommentárt kapott, majd háttérbe szorult, és csak a 19-20. század fordulóján, Vivékánanda Rádzsa-jóga című könyvével (1896) lett a nyugati jógairodalom központi műve.",
    structure:
      "Négy fejezet (páda), összesen 195 szútra (egyes kiadásokban 196). Az első a meditációs elmélyülésről, a második a gyakorlás útjáról, a harmadik az elmélyülés fokairól és a vele járó képességekről, a negyedik a felszabadulásról szól.",
    chapters: [
      {
        title: "I. Szamádhi-páda: az elmélyülés",
        summary:
          "A második szútra adja a jóga meghatározását: a jóga az elme hullámzásainak (csitta-vritti) megfékezése. A fejezet öt fajta elmetevékenységet sorol fel, és két eszközt ad a megfékezésükhöz: a kitartó gyakorlást (abhjásza) és a ragaszkodás elengedését (vairágja). A gyakorlás akadályai között a betegség, a kétely és a szétszórtság is szerepel, és a fejezet a barátságos, együttérző, örvendező és kiegyensúlyozott hozzáállást ajánlja az elme kitisztítására.",
      },
      {
        title: "II. Szádhana-páda: a gyakorlás útja",
        summary:
          "A szenvedés öt okát (klésa) írja le, élükön a nem-tudással. Itt jelenik meg a nyolc ág: jama és nijama (az erkölcsi és az önfegyelmi irányelvek), ászana, pránájáma, pratjáhára. Az ászanáról mindössze néhány szútra szól: a testtartás legyen stabil és kényelmes (szthira-szukha). A pránájáma a be- és kilégzés folyamának szabályozása, hosszával, számával és helyével.",
      },
      {
        title: "III. Vibhúti-páda: az elmélyülés fokai",
        summary:
          "A nyolc ág utolsó hármát (dháraná, dhjána, szamádhi) együtt szamjamának nevezi: ez a figyelem rögzítésének, folyamatossá válásának és a tárgyban való teljes elmerülésnek a sora. A fejezet nagyobb része a hagyomány szerint ebből fakadó rendkívüli képességeket (sziddhi) sorolja fel, és figyelmeztet, hogy ezek a felszabadulás útján akadályt jelenthetnek.",
      },
      {
        title: "IV. Kaivalja-páda: a felszabadulás",
        summary:
          "A legrövidebb és legelvontabb fejezet a karma, az emléknyomok és a tudat természetéről szól. Végpontja a kaivalja, a tiszta tudat elkülönülése a változó természettől. Ez a rész inkább filozófiai, mint gyakorlati.",
      },
    ],
    reading:
      "A Jóga-szútrák elsősorban meditációs és lélektani mű, nem ászanakönyv: a mai testtartás-központú jóga csak nagyon lazán vezethető vissza rá. Érdemes kommentárral együtt olvasni, mert a tömör mondatok sokféleképpen fordíthatók. A sziddhikről szóló részeket a hagyomány saját állításaként olvasd.",
    builtOn: [
      { kind: "fogalom", slug: "a-joga-nyolc-aga", note: "II. 29.: a nyolc ág felsorolása" },
      { kind: "fogalom", slug: "jama-nijama", note: "II. 30-45.: az öt jama és az öt nijama" },
      { kind: "fogalom", slug: "vritti", note: "I. 2-11.: az elme hullámzásai" },
      { kind: "fogalom", slug: "pratjahara", note: "II. 54-55.: az érzékek visszavonása" },
      { kind: "meditacio", slug: "dharana-dhyana-szamadhi", note: "III. 1-4.: a figyelem rögzítése, a meditáció és az elmélyülés" },
      { kind: "legzes", slug: "kevala-kumbhaka", note: "II. 51.: a negyedik pránájáma, amelyet a hatha-jóga később a kévala kumbhakával azonosított" },
      { kind: "mudra", slug: "csin-mudra", note: "A meditációs ülés későbbi, hagyományos kéztartása; maga a szöveg nem említi" },
    ],
    editions: [
      { label: "Edwin F. Bryant: The Yoga Sūtras of Patañjali (North Point Press, 2009)", note: `${ENGLISH_NOTE} A klasszikus kommentárok tartalmát is összefoglalja.` },
      { label: "Szvámí Vivékánanda: Rádzsa-jóga (1896)", note: "A szöveg nyugati ismertségét elindító könyv, fordítással és magyarázattal; a 19. század végi indiai reformgondolkodás szemével." },
    ],
  },
  {
    slug: "hatha-joga-pradipika",
    title: "Szvátmárama: Hatha-jóga-pradípiká",
    original: { text: "हठयोगप्रदीपिका Haṭhayogapradīpikā", language: "szanszkrit" },
    international: "Hatha Yoga Pradipika",
    tradition: "joga",
    author: "Szvátmárama",
    period: "15. század",
    year: 1450,
    summary:
      "A hatha-jóga legismertebb kézikönyve: ászanák, tisztító eljárások, légzésvisszatartások, mudrák és bandhák, végül a belső hangra figyelés. A mai légzőgyakorlatok és bandhák jó része innen ered.",
    origin:
      "Szvátmárama a korábbi hatha-szövegekből válogatott és rendszerezett; a kutatók (James Mallinson és mások) kimutatták, hogy a versek jelentős része régebbi művekből származik. A cím jelentése „lámpás a hatha-jógához”.\n\nA mű a test és a légzés gyakorlatait a rádzsa-jóga, vagyis a meditatív elmélyülés előkészítésének tekinti: a hatha a cél felé vezető lépcső. Számos versben egészségi hatásokat ígér; ezek a korabeli hagyomány állításai, és kutatással nem igazoltak.",
    structure:
      "Négy fejezet (upadésa, „tanítás”), kiadástól függően nagyjából 390 vers. Az egyes fejezetek sorra a testtartásokkal, a légzéssel, a mudrákkal és a meditatív elmélyüléssel foglalkoznak.",
    chapters: [
      {
        title: "I. Ászanák",
        summary:
          "A gyakorlás helye, a mértékletes étkezés és az életmód után 15 ászanát ír le, köztük a sziddhászanát és a padmászanát mint a legfontosabb ülő helyzeteket. A testtartásokat a stabilitás és az egészség eszközének tekinti, nem öncélnak.",
      },
      {
        title: "II. Pránájáma és tisztító eljárások",
        summary:
          "A légzés szabályozása a nádík, a finom csatornák megtisztítását szolgálja. Hat tisztító eljárást (satkarma) ismertet, köztük a kapálabhátit, majd nyolc kumbhakát, vagyis légzésvisszatartással járó gyakorlatot: szúrja-bhédana, uddzsáji, szítkári, szítalí, bhasztriká, bhrámarí, múrcshá és plávini. A fejezet maga is figyelmeztet, hogy a helytelen gyakorlás bajt okoz, és a légzést fokozatosan, mint egy vadállatot, lassan kell megszelídíteni.",
      },
      {
        title: "III. Mudrák és bandhák",
        summary:
          "Tíz mudrát sorol fel, köztük a mahá-mudrát, a mahá-bandhát, a khécsarít, a viparíta-karanít és a három bandhát (múla, uddíjána, dzsálandhara). Ezek célja a hagyomány szerint a kundaliní felébresztése. Több leírásuk ma is használt, néhány (például a khécsarí nyelvbemetszése) ma már nem követendő.",
      },
      {
        title: "IV. Szamádhi és a belső hang",
        summary:
          "A légzés, a gondolkodás és a figyelem elcsendesedését a rádzsa-jóga céljaként írja le. Részletesen tárgyalja a nádánuszandhánát, a belső hangokra figyelést, amelyet a legegyszerűbb elmélyítő eszköznek tart.",
      },
    ],
    reading:
      "A szöveg technikai kézikönyv, ezért az olvasás és a gyakorlás itt különösen elválik: a kumbhakák és a bandhák tanárral tanulandók, és a szöveg egészségi ígéreteit hagyományos állításként kezeld. A Tudástár adatlapjai minden itt leírt technikánál jelzik, mit tudunk róla ma, és mikor nem ajánlott.",
    builtOn: [
      { kind: "sorozat", slug: "hatha-pradipika", note: "I. fejezet: a 15 ászana a szöveg sorrendjében" },
      { kind: "aszana", slug: "siddhasana", note: "I. fejezet: a legfontosabb ülő helyzet" },
      { kind: "legzes", slug: "kapalabhati", note: "II. fejezet: a hat tisztító eljárás egyike" },
      { kind: "legzes", slug: "szurja-bhedana", note: "II. fejezet: az első kumbhaka" },
      { kind: "legzes", slug: "uddzsaji", note: "II. fejezet: kumbhaka" },
      { kind: "legzes", slug: "szitkari", note: "II. fejezet: kumbhaka" },
      { kind: "legzes", slug: "szitali", note: "II. fejezet: kumbhaka" },
      { kind: "legzes", slug: "bhasztrika", note: "II. fejezet: kumbhaka" },
      { kind: "legzes", slug: "bhramari", note: "II. fejezet: kumbhaka" },
      { kind: "legzes", slug: "murcsha", note: "II. fejezet: kumbhaka" },
      { kind: "legzes", slug: "plavini", note: "II. fejezet: kumbhaka" },
      { kind: "mudra", slug: "maha-mudra", note: "III. fejezet: a tíz mudrá egyike" },
      { kind: "mudra", slug: "maha-bandha", note: "III. fejezet: a tíz mudrá egyike" },
      { kind: "mudra", slug: "khecsari-mudra", note: "III. fejezet: a tíz mudrá egyike" },
      { kind: "mudra", slug: "uddijana-bandha", note: "III. fejezet: a tíz mudrá egyike" },
      { kind: "mudra", slug: "mula-bandha", note: "III. fejezet: a tíz mudrá egyike" },
      { kind: "mudra", slug: "dzsalandhara-bandha", note: "III. fejezet: a tíz mudrá egyike" },
      { kind: "mudra", slug: "viparita-karani-mudra", note: "III. fejezet: a tíz mudrá egyike" },
      { kind: "meditacio", slug: "nadanuszandhana", note: "IV. fejezet: a belső hangra figyelés" },
    ],
    editions: [
      { label: "Szvámí Muktibódhánanda: Hatha Yoga Pradipika (Bihar School of Yoga, 1985)", note: "Angol nyelvű fordítás a Bihari Jógaiskola részletes gyakorlati magyarázatával; a magyarázat a saját iskolájuk szemléletét tükrözi." },
      { label: "Brian Dana Akers: The Hatha Yoga Pradipika (YogaVidya.com, 2002)", note: "Tömör, jól olvasható angol fordítás, magyarázat nélkül." },
    ],
  },
  {
    slug: "gheranda-szamhita",
    title: "Ghéranda-szamhitá",
    original: { text: "घेरण्डसंहिता Gheraṇḍasaṃhitā", language: "szanszkrit" },
    international: "Gheranda Samhita",
    tradition: "joga",
    author: "A szöveg szerint Ghéranda bölcs tanítása Csanda Kapáli számára",
    period: "17. század vége",
    year: 1690,
    summary:
      "Késői hatha-kézikönyv, amely a gyakorlást hét lépésben (szapta-szádhana) rendezi el, a tisztító eljárásoktól a szamádhiig. 32 ászanája és 25 mudrája a hatha-szövegek legbővebb listái közé tartozik.",
    origin:
      "A mű Ghéranda bölcs és tanítványa, Csanda Kapáli párbeszédeként tanít. Sok anyagot átvesz a Hatha-jóga-pradípikából, de a saját rendszerét „a test edényének jógájaként” (ghata-szthajóga) mutatja be: a testet mint agyagedényt kell kiégetni, hogy megtartsa a tartalmát. A keletkezést James Mallinson a 17. század végére teszi, Bengálba.\n\nA szöveg a hatha-jóga késői, rendszerező szakaszát képviseli, és a 19-20. századi jógareneszánsz egyik fontos forrása lett.",
    structure:
      "Hét fejezet, a hét lépés szerint: tisztító eljárások, ászanák, mudrák, pratjáhára, pránájáma, dhjána (meditáció) és szamádhi. Kiadástól függően nagyjából 350 vers.",
    chapters: [
      {
        title: "I. Satkarma: tisztító eljárások",
        summary:
          "Hat tisztító eljárás (dhauti, baszti, néti, laukikí, trátaka, kapálabhátí) részletes, sokszor ma már nem követendő leírása. A trátaka, a rögzített tekintetű nézés, a meditációs gyakorlatok között is él.",
      },
      {
        title: "II. Ászanák",
        summary:
          "A szöveg szerint az ászanák száma annyi, ahány élőlény van, ebből 84 kiemelkedő, és 32 hasznos az emberek számára. A 32 ászana sokban egyezik a Pradípikáéval, de több állatról elnevezett helyzetet is leír.",
      },
      {
        title: "III. Mudrák",
        summary: "25 mudrát és bandhát ír le, köztük a khécsarít, a viparíta-karanít, az asvinít, a sámbhavít és a tadágít.",
      },
      {
        title: "IV. Pratjáhára",
        summary: "Rövid fejezet: az elmét, valahányszor elkalandozik, vissza kell vezetni, és az én irányítása alá kell vonni.",
      },
      {
        title: "V. Pránájáma",
        summary:
          "A gyakorlás helyével, idejével és étrendjével kezdődik, majd nyolc kumbhakát ír le; ezek egy része egyezik a Pradípikáéval (szúrja-bhédana, uddzsáji, szítalí, bhasztriká, bhrámarí, múrcshá), új elem a szahita és a kévalí kumbhaka.",
      },
      {
        title: "VI. Dhjána: meditáció",
        summary:
          "Háromféle meditációt különböztet meg: a durva (szthúla) egy belső kép, például az istenség alakjának szemlélése; a fény (dzsjotir) meditációja egy belső fényre irányul; a finom (szúkszma) meditáció a legnehezebb, és a sámbhaví mudrával kapcsolja össze.",
      },
      {
        title: "VII. Szamádhi",
        summary: "A szamádhi több útját sorolja fel (például a mudrák, a bhakti és a belső hang útján), és mindet a hét lépés betetőzésének tekinti.",
      },
    ],
    reading:
      "A Ghéranda-szamhitá a hatha-jóga rendszerét áttekinthető lépcsőkbe rendezi, ezért jó térkép. A tisztító eljárások egy része (például a hosszú szövetcsík lenyelése) ma orvosilag kockázatos; ezeket a szöveg történeti részeként olvasd.",
    builtOn: [
      { kind: "sorozat", slug: "hatha-gheranda", note: "II. fejezet: a 32 ászana" },
      { kind: "meditacio", slug: "trataka", note: "I. fejezet: a tisztító eljárások egyike" },
      { kind: "legzes", slug: "kevala-kumbhaka", note: "V. fejezet: a kévalí kumbhaka" },
      { kind: "legzes", slug: "bhramari", note: "V. fejezet: a nyolc kumbhaka egyike" },
      { kind: "mudra", slug: "asvini-mudra", note: "III. fejezet: a 25 mudrá egyike" },
      { kind: "mudra", slug: "tadagi-mudra", note: "III. fejezet: a 25 mudrá egyike" },
      { kind: "mudra", slug: "sambhavi-mudra", note: "III. és VI. fejezet: a finom meditáció" },
      { kind: "mudra", slug: "kaki-mudra", note: "III. fejezet: a 25 mudrá egyike" },
      { kind: "mudra", slug: "bhudzsangini-mudra", note: "III. fejezet: a 25 mudrá egyike" },
    ],
    editions: [
      { label: "James Mallinson: The Gheranda Samhita (YogaVidya.com, 2004)", note: `${ENGLISH_NOTE} A keletkezés kérdéseit is tárgyalja.` },
    ],
  },
  {
    slug: "bhagavad-gita",
    title: "Bhagavad-gítá",
    original: { text: "भगवद्गीता Bhagavadgītā", language: "szanszkrit" },
    international: "Bhagavad Gita",
    tradition: "joga",
    author: "A hagyomány szerint Vjásza; valójában több réteg összedolgozása",
    period: "Nagyjából Kr. e. 2. század és Kr. u. 2. század között",
    year: 0,
    summary:
      "A Mahábhárata eposz része: Krisna és Ardzsuna párbeszéde a csata előtt a kötelességről, a cselekvésről és a jóga útjairól. A hatodik fejezet a meditációs ülés egyik legrégebbi leírása.",
    origin:
      "A Gítá a Mahábhárata hatodik könyvében (Bhísma-parva) áll. A kerettörténet szerint Ardzsuna harcos a csata kezdetén elbizonytalanodik, mert rokonai ellen kellene harcolnia; kocsihajtója, Krisna, tanítással válaszol. A szöveg több filozófiai iskola (szánkhja, védánta, a korai jóga) gondolatait egyesíti, és a hindu hagyomány egyik legtöbbet kommentált műve lett.\n\nA jóga szó itt tágabb, mint a Jóga-szútrákban: a cselekvés jógája (karma-jóga) a tettek gyümölcséhez való ragaszkodás nélküli cselekvést, a tudás jógája (dzsnyána-jóga) a belátást, az odaadás jógája (bhakti-jóga) a szeretetteljes odafordulást jelenti.",
    structure:
      "18 fejezet, 700 vers. A hagyományos olvasat szerint az első hat fejezet főként a cselekvés, a középső hat az odaadás, az utolsó hat a tudás útjáról szól, de a témák az egész szövegben keverednek.",
    chapters: [
      {
        title: "1-2. Ardzsuna válsága és a kiegyensúlyozott bölcs",
        summary:
          "Az első fejezet Ardzsuna kétségbeesését írja le. A második fejezet a tanítás alapja: a halhatatlan én és a múlandó test különbsége, valamint a „szilárd bölcsességű” ember portréja, aki örömben és bánatban is kiegyensúlyozott marad (II. 54-72.).",
      },
      {
        title: "3-5. A cselekvés jógája",
        summary:
          "A tétlenség nem megoldás: a cselekvést el kell végezni, de a végeredményhez való ragaszkodás nélkül. Ez a gondolat ma is sok gyakorló számára a teljesítménykényszer ellenszere.",
      },
      {
        title: "6. A meditáció jógája",
        summary:
          "A meditációs ülés leírása: tiszta, szilárd ülőhely, se túl magas, se túl alacsony; a test, a fej és a nyak egy vonalban, a tekintet az orrhegyre irányul (VI. 10-14.). A nyugtalan elmét kitartó gyakorlással (abhjásza) és a ragaszkodás elengedésével (vairágja) lehet megfékezni (VI. 35.), ugyanazzal a két eszközzel, mint a Jóga-szútrákban. A fejezet a mértékletességet is hangsúlyozza: a jóga nem azé, aki túl sokat vagy túl keveset eszik vagy alszik (VI. 16-17.).",
      },
      {
        title: "7-12. Az odaadás útja",
        summary:
          "Krisna isteni természetének kinyilatkoztatása; a 11. fejezet a kozmikus alak látomása. A 12. fejezet az odaadás jógáját tartja a legkönnyebben járható útnak, és leírja a szerető, jóindulatú, kiegyensúlyozott ember tulajdonságait.",
      },
      {
        title: "13-18. A tudás és a megkülönböztetés",
        summary:
          "A test és a benne lakó tudat megkülönböztetése, a természet három minősége (guna), és a záró összegzés a lemondásról és az önátadásról.",
      },
    ],
    reading:
      "A Gítá vallási szöveg, és minden fordítása valamilyen hagyomány magyarázatát közvetíti; érdemes tudni, melyikét. A meditációs gyakorlat szempontjából a 2., 6. és 12. fejezet a legfontosabb: a kiegyensúlyozottság, az ülés és a figyelem fegyelmezése.",
    builtOn: [
      { kind: "fogalom", slug: "bhagavad-gita", note: "A szöveg rövid fogalomtári leírása" },
      { kind: "fogalom", slug: "bhakti", note: "7-12. fejezet: az odaadás útja" },
      { kind: "fogalom", slug: "dhjana", note: "6. fejezet: a meditáció jógája" },
      { kind: "mudra", slug: "naszikagra-dristi", note: "VI. 13.: a tekintet az orrhegyre irányul" },
    ],
    editions: [
      { label: "Barbara Stoler Miller: The Bhagavad-Gita (Bantam Books, 1986)", note: "Olvasmányos, irodalmi igényű angol fordítás, felekezeti magyarázat nélkül." },
      { label: "A. C. Bhaktivedanta Swami Prabhupáda: A Bhagavad-gítá úgy, ahogy van", note: "Magyarul is elérhető, a Krisna-tudat mozgalom magyarázatával; egy hagyomány olvasata, nem filológiai fordítás." },
    ],
  },
  {
    slug: "anapanaszati-szutta",
    title: "Ánápánaszati-szutta",
    original: { text: "Ānāpānasati Sutta", language: "páli" },
    international: "Mindfulness of Breathing Discourse (MN 118)",
    tradition: "buddhista",
    author: "A páli kánon szerint Gótama Buddha beszéde",
    period: "Szóbeli hagyomány az Kr. e. 5. századtól; írásban az Kr. e. 1. században, Srí Lankán",
    year: -450,
    summary:
      "A légzésfigyelem alapszövege: tizenhat lépés, négy négyes csoportban, a légzés hosszának észrevevésétől az elengedés szemléléséig. A Madzshima-nikája 118. beszéde.",
    origin:
      "A beszéd a kerettörténet szerint az esős évszak végén hangzott el, egy holdtölte éjszakáján, Szávatthí mellett, a szerzetesek nagy gyülekezete előtt. A páli kánon többi részéhez hasonlóan évszázadokig szóban hagyományozódott, és az Kr. e. 1. században írták le Srí Lankán.\n\nA légzésfigyelem a kánonban a Buddha saját gyakorlataként is szerepel, és a théraváda hagyomány ma is az egyik legfontosabb meditációs tárgynak tekinti, mert nyugalmat (szamatha) és belátást (vipasszaná) egyaránt fejleszt.",
    structure:
      "Rövid beszéd három részben: a bevezető a gyülekezet dicséretével, a tizenhat lépés leírása, végül annak bemutatása, hogyan teljesíti be a légzésfigyelem a figyelem négy alapját és a megvilágosodás hét tényezőjét.",
    chapters: [
      {
        title: "1-4. lépés: a test",
        summary:
          "A gyakorló észreveszi a hosszú és a rövid légzést, majd az egész testet érezve lélegzik, végül a test mozgásait lecsendesítve. A légzést nem irányítja, csak tisztán észleli.",
      },
      {
        title: "5-8. lépés: az érzések",
        summary:
          "Az elmélyülésből fakadó örömöt és boldogságot, majd az elme mozgásait érzékelve és lecsendesítve lélegzik. A figyelem a légzésről a kísérő érzésminőségre tágul.",
      },
      {
        title: "9-12. lépés: az elme",
        summary: "Az elme állapotát érzékelve, felderítve, összeszedve és elengedve lélegzik.",
      },
      {
        title: "13-16. lépés: a jelenségek",
        summary:
          "A múlandóság, a szenvedélytől való elfordulás, a megszűnés és az elengedés szemlélése a légzés kísérőjeként. Ez a belátás (vipasszaná) oldala.",
      },
      {
        title: "Összegzés: a figyelem négy alapja és a hét tényező",
        summary:
          "A beszéd végül megmutatja, hogy a négy négyes csoport a figyelem négy alapjának (szatipatthána) felel meg, és ezek gyakorlása kibontakoztatja a megvilágosodás hét tényezőjét (például a figyelmet, az energiát, a nyugalmat és a kiegyensúlyozottságot).",
      },
    ],
    reading:
      "A szutta nagyon rövid, egy ülésben elolvasható, és ma is a légzésfigyelem legjobb térképe. Az első négy lépés bárki számára követhető; a további lépések a hagyomány szerint elmélyült gyakorlást feltételeznek. A légzés figyelése nem légzéstechnika: a szöveg nem kér lassítást vagy visszatartást.",
    builtOn: [
      { kind: "meditacio", slug: "anapanaszati", note: "A tizenhat lépés a mai gyakorlatban" },
      { kind: "meditacio", slug: "szatipatthana-vipasszana", note: "A beszéd a figyelem négy alapjára vezet" },
      { kind: "fogalom", slug: "szati", note: "A figyelem, amelyre a gyakorlat épül" },
      { kind: "fogalom", slug: "szamatha", note: "A nyugalom oldala" },
      { kind: "fogalom", slug: "vipasszana", note: "13-16. lépés: a belátás oldala" },
    ],
    editions: [
      { label: "Bhikkhu Ñāṇamoli és Bhikkhu Bodhi: The Middle Length Discourses of the Buddha (Wisdom Publications, 1995)", note: "A Madzshima-nikája teljes angol fordítása, a 118. beszéddel; a szakirodalom alapkiadása." },
      { label: "Buddhadásza bhikkhu: Mindfulness with Breathing (1988)", note: "Neves thai tanító gyakorlati magyarázata a tizenhat lépésről." },
    ],
  },
  {
    slug: "szatipatthana-szutta",
    title: "Szatipatthána-szutta",
    original: { text: "Satipaṭṭhāna Sutta", language: "páli" },
    international: "The Foundations of Mindfulness (MN 10)",
    tradition: "buddhista",
    author: "A páli kánon szerint Gótama Buddha beszéde",
    period: "Szóbeli hagyomány az Kr. e. 5. századtól; írásban az Kr. e. 1. században, Srí Lankán",
    year: -450,
    summary:
      "A figyelem négy alapjáról szóló beszéd: test, érzésminőség, elmeállapot és jelenségek. A mai mindfulness-gyakorlatok legfontosabb történeti forrása.",
    origin:
      "A beszéd a kerettörténet szerint a kuruk földjén, Kammászadhamma városában hangzott el. A Madzshima-nikája 10. beszéde; bővebb változata, a Mahászatipatthána-szutta, a Dígha-nikája 22. beszéde, amely a négy nemes igazságot részletesebben tárgyalja.\n\nA szöveg a 19-20. századi burmai meditációs megújulás alapjává vált (Lédi szajadó, Mahászi szajadó), és ezen keresztül hatott a nyugati vipasszaná-mozgalomra és a mindfulness-alapú programokra.",
    structure:
      "Bevezetés („egyenes út” a megtisztuláshoz), a négy terület gyakorlatainak leírása egy visszatérő refrénnel (belül, kívül, a keletkezés és az elmúlás szemlélése, a ragaszkodás nélküli figyelem), végül a hagyományos ígéret a gyakorlás gyümölcséről.",
    chapters: [
      {
        title: "A test (kája)",
        summary:
          "A leghosszabb rész: a légzés figyelése, a négy testhelyzet (járás, állás, ülés, fekvés), a tiszta tudatosság minden tevékenységben, a test részeinek és elemeinek szemlélése, valamint kilenc temetői szemlélődés a holttest bomlásáról.",
      },
      {
        title: "Az érzésminőség (védaná)",
        summary: "Annak észrevevése, hogy egy élmény kellemes, kellemetlen vagy semleges, és hogy testi vagy lelki eredetű.",
      },
      {
        title: "Az elme (csitta)",
        summary:
          "Az elmeállapot felismerése: vágyakozó vagy attól mentes, haragos vagy attól mentes, szétszórt vagy összeszedett, és így tovább, tizenhat szempont szerint.",
      },
      {
        title: "A jelenségek (dhammá)",
        summary:
          "A tapasztalat elemzése a tan kategóriáival: az öt akadály, az öt halmaz, a hat érzékterület, a megvilágosodás hét tényezője és a négy nemes igazság.",
      },
    ],
    reading:
      "A szutta gyakorlatgyűjtemény, nem egyetlen technika: a különféle hagyományok más-más részét helyezik előtérbe. A temetői és a testrészekre irányuló szemlélődés érzékeny gyakorlat, amelyet a hagyomány is tanár mellett, bizonyos alkatúaknak ajánl; trauma vagy erős szorongás esetén ezeket kerüld.",
    builtOn: [
      { kind: "meditacio", slug: "szatipatthana-vipasszana", note: "A négy terület a mai gyakorlatban" },
      { kind: "meditacio", slug: "mahaszi-modszer", note: "A burmai megújulás egyik ága" },
      { kind: "meditacio", slug: "goenka-vipasszana", note: "Az érzetek szemlélése a szutta alapján" },
      { kind: "meditacio", slug: "csankama", note: "A négy testhelyzet közül a járás" },
      { kind: "meditacio", slug: "dhatu-manaszikara", note: "A test elemeinek szemlélése" },
      { kind: "meditacio", slug: "asubha-bhavana", note: "A testrészek és a temetői szemlélődés" },
      { kind: "fogalom", slug: "mindfulness", note: "A mai fogalom történeti forrása" },
      { kind: "fogalom", slug: "harom-ismertetojel", note: "A keletkezés és az elmúlás szemlélése" },
    ],
    editions: [
      { label: "Análajo bhikkhu: Satipaṭṭhāna. The Direct Path to Realization (Windhorse Publications, 2003)", note: "A szutta részletes, filológiai és gyakorlati elemzése." },
      { label: "Nyanaponika théra: The Heart of Buddhist Meditation (1954)", note: "A szutta fordítása és a figyelem gyakorlatának klasszikus nyugati bemutatása." },
    ],
  },
  {
    slug: "viszuddhimagga",
    title: "Buddhaghósza: Viszuddhimagga",
    original: { text: "Visuddhimagga", language: "páli" },
    international: "The Path of Purification",
    tradition: "buddhista",
    author: "Buddhaghósza",
    period: "5. század, Srí Lanka",
    year: 430,
    summary:
      "„A megtisztulás útja”: a théraváda buddhizmus nagy rendszerező kézikönyve az erkölcsről, a meditációs elmélyülésről és a bölcsességről. 40 meditációs tárgyat ír le, a gyakorló alkatához igazítva.",
    origin:
      "Buddhaghósza indiai származású szerzetes volt, aki Srí Lankán, Anurádhapura Mahávihára kolostorában dolgozott, és a szingaléz nyelvű kommentárokat páli nyelvre ültette át. A Viszuddhimagga e kommentárirodalom összegzése, és ma is a théraváda meditációs tanítás egyik fő tekintélye.\n\nA mű egy korábbi, csak kínai fordításban fennmaradt kézikönyvvel, a Vimuttimaggával rokon, és sok ponton annak anyagát rendszerezi tovább.",
    structure:
      "23 fejezet három nagy részben: erkölcs (síla, 1-2.), elmélyülés (szamádhi, 3-13.) és bölcsesség (paññá, 14-23.). A belátás fejlődését hét megtisztulási fokozat (viszuddhi) rendezi sorba.",
    chapters: [
      {
        title: "1-2. Erkölcs",
        summary: "Az erkölcsi fegyelem és a szigorúbb aszketikus gyakorlatok (dhutanga), mint az elmélyülés alapja.",
      },
      {
        title: "3. A meditációs tárgy kiválasztása",
        summary:
          "A tanító megválasztása és hat személyiségtípus (carita), a vágyakozótól a töprengőig; mindegyikhez más meditációs tárgy illik. A 40 tárgy: tíz kásina, tíz visszataszító tárgy, tíz felidézés, a négy határtalan állapot, a négy forma nélküli állapot, az étel visszataszítóságának észlelése és a négy elem meghatározása.",
      },
      {
        title: "4-5. A kásinák",
        summary:
          "A földkorong (pathaví-kásina) részletes leírásán keresztül mutatja be, hogyan alakul ki a belső kép és a dzshána, az elmélyülés fokai; majd a többi kásinát röviden.",
      },
      {
        title: "6-8. Visszataszító tárgyak és felidézések",
        summary:
          "A test bomlásának szemlélése, a Buddha, a tan és a közösség felidézése, a halál felidézése, a testrészek szemlélése és a VIII. fejezet végén a légzésfigyelem részletes, lépésről lépésre haladó kommentárja (például a légzés számlálása).",
      },
      {
        title: "9-11. A határtalan állapotok, a forma nélküli elmélyülés, az elemek",
        summary:
          "A szerető kedvesség, az együttérzés, az együttörvendés és a kiegyensúlyozottság fejlesztése, majd a forma nélküli elmélyülések és a négy elem meghatározása.",
      },
      {
        title: "12-13. A rendkívüli képességek",
        summary: "A hagyomány szerint az elmélyülésből fakadó képességek leírása; a szöveg ezeket mellékterméknek tekinti.",
      },
      {
        title: "14-23. Bölcsesség",
        summary:
          "A halmazok, az érzékterületek, az elemek és a függő keletkezés elemzése, majd a belátás fokozatai a múlandóság, a szenvedés és a nem-én megértéséig.",
      },
    ],
    reading:
      "Nagy terjedelmű, aprólékos mű, amelyet ritkán olvasnak végig; érdemes egy-egy fejezetet a vonatkozó gyakorlat mellett fellapozni. A légzésfigyelésről szóló rész a VIII. fejezetben a legrészletesebb régi gyakorlati leírás.",
    builtOn: [
      { kind: "meditacio", slug: "kasina", note: "IV-V. fejezet" },
      { kind: "meditacio", slug: "anusszati", note: "VII. fejezet: a felidézések" },
      { kind: "meditacio", slug: "marananuszati", note: "VIII. fejezet: a halál felidézése" },
      { kind: "meditacio", slug: "anapanaszati", note: "VIII. fejezet: a légzésfigyelem kommentárja" },
      { kind: "meditacio", slug: "asubha-bhavana", note: "VI. fejezet" },
      { kind: "meditacio", slug: "metta", note: "IX. fejezet" },
      { kind: "meditacio", slug: "upekkha", note: "IX. fejezet" },
      { kind: "meditacio", slug: "dhatu-manaszikara", note: "XI. fejezet: a négy elem meghatározása" },
      { kind: "fogalom", slug: "dzshana", note: "Az elmélyülés fokai" },
      { kind: "fogalom", slug: "brahmaviharak", note: "IX. fejezet: a négy határtalan állapot" },
    ],
    editions: [
      { label: "Bhikkhu Ñāṇamoli: The Path of Purification (1956)", note: "A teljes mű angol fordítása; a Buddhist Publication Society kiadásában ma is kapható." },
    ],
  },
  {
    slug: "tao-te-king",
    title: "Lao-ce: Tao Te King",
    original: { text: "道德經 Dàodéjīng", language: "kínai" },
    international: "Tao Te Ching · Daodejing",
    tradition: "taoista",
    author: "A hagyomány szerint Lao-ce",
    period: "A legkorábbi kéziratok Kr. e. 300 körüliek; a szöveg Kr. e. 4-3. századi",
    year: -350,
    summary:
      "Az Út (tao) és az Erény (te) könyve: 81 rövid fejezet a nem-erőltetésről (vu-vej), az ürességről és a természetes egyszerűségről. Néhány fejezete a légzés és a test elcsendesítésének korai leírása.",
    origin:
      "A hagyomány szerint Lao-ce, Konfuciusz idősebb kortársa írta, mielőtt nyugat felé elhagyta Kínát; a kutatás szerint a szöveg fokozatosan, több szerző gondolataiból formálódott. A legrégebbi ismert kéziratok a Kuotien sírból előkerült bambuszcsíkok (Kr. e. 300 körül, 1993-ban találták meg) és a Mawangdui selyemkéziratok (Kr. e. 2. század, 1973), amelyekben az Erény könyve áll elöl.\n\nA mű a taoista filozófia és vallás alapszövege lett, és a későbbi kínai meditációs hagyományok, a „leülés és felejtés” és a belső alkímia is rá hivatkoznak.",
    structure:
      "81 rövid, verses fejezet két részben: az Út könyve (1-37.) és az Erény könyve (38-81.). A fejezetek önállóan is olvashatók, és nem épülnek egymásra.",
    chapters: [
      {
        title: "1-37. Az Út könyve",
        summary:
          "Az első fejezet szerint a kimondható út nem az örök út: a tao megnevezhetetlen. A fejezetek a víz hasonlatával a lágyság erejéről, az üresség hasznáról (a kerék agyáról, az edény belsejéről) és a vágyak csökkentéséről szólnak.",
      },
      {
        title: "10. fejezet",
        summary:
          "Meditációs szempontból az egyik legfontosabb rész: kérdések sora arról, meg tudja-e a gyakorló tartani a test és a szellem egységét, és tudja-e a légzését (csi) olyan lággyá tenni, mint egy csecsemőé.",
      },
      {
        title: "16. fejezet",
        summary:
          "Az üresség és a nyugalom megtartása, a dolgok visszatérése a gyökerükhöz. A taoista meditáció ezt a „visszatérést” tekinti a gyakorlás irányának.",
      },
      {
        title: "38-81. Az Erény könyve",
        summary:
          "A te a tao megnyilvánulása a cselekvésben. Ez a rész inkább az uralkodásról, a mértékletességről és az egyszerű életről szól; ide tartozik a 48. fejezet (a tanulás gyarapít, a tao gyakorlása csökkent) és az 56. fejezet (aki tudja, nem beszél).",
      },
    ],
    reading:
      "A Tao Te King nem gyakorlati kézikönyv; a fordítások nagyon eltérnek, mert a régi kínai szöveg sok értelmezést enged. Meditációs szempontból a nem-erőltetés gondolata a legfontosabb: a gyakorlás itt elengedés és visszatérés, nem teljesítmény.",
    builtOn: [
      { kind: "meditacio", slug: "zuowang", note: "A taoista „leülés és felejtés”, a Tao Te King gondolataira építve" },
      { kind: "legzes", slug: "embrionalis-legzes", note: "10. fejezet: a csecsemő lágy légzése mint eszmény" },
      { kind: "fogalom", slug: "csi", note: "10. fejezet" },
    ],
    editions: [
      { label: "Lao-ce: Tao Te King. Az Út és Erény könyve (Weöres Sándor fordítása, Tőkei Ferenc prózai fordítása alapján)", note: "A legismertebb magyar fordítás: költői, Tőkei Ferenc filológiai munkájára épül." },
    ],
  },
];

export function getClassicText(slug: string): ClassicText | undefined {
  return CLASSIC_TEXTS.find((t) => t.slug === slug);
}
