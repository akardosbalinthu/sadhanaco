import type { Mudra } from "@/types/mudras";

/** A bandhák kötelező tiltó helyzetei (nyomásfokozó hatás); minden bandhán szerepelnek. */
export const BANDHA_CONTRAINDICATIONS = [
  "Magas vérnyomás, szív- és érrendszeri betegség, szívritmuszavar: ellenjavallt.",
  "Zöldhályog és ideghártya-betegség: ellenjavallt.",
  "Várandósság: ellenjavallt.",
  "Hasi vagy kismedencei műtét után, sérvnél és fekélynél: ellenjavallt.",
];

const TEACHER = "Tanárral tanulandó; ez az adatlap nem ad végrehajtási útmutatót.";

/** Fej- és testmudrák a hatha-jóga szövegeiből, valamint az öt bandha. */
export const MUDRAS_TEST: Mudra[] = [
  // Fejmudrák
  {
    slug: "sambhavi-mudra",
    name: "Sámbhaví mudrá (szemöldökközi tekintet)",
    original: { text: "शाम्भवी मुद्रा śāmbhavī mudrā", language: "szanszkrit" },
    international: "Shambhavi Mudra",
    synonyms: ["Shambhavi mudra", "Bhrúmadhja dristi"],
    kind: "fej",
    sources: ["Hatha-jóga-pradípiká, 4. fejezet", "Ghéranda-szamhitá, 3. fejezet"],
    summary: "A tekintet a szemöldökköz felé fordul, miközben a figyelem befelé irányul. A meditációs enciklopédiában külön adatlapja van.",
    form: "Nyitott vagy félig nyitott szemmel a tekintet finoman felfelé, a szemöldökköz irányába fordul.",
    history:
      "A Hatha-jóga-pradípiká a befelé forduló figyelem jeleként írja le: a tekintet kifelé irányul, de a gyakorló nem lát. A Ghéranda-szamhitá a mudrák között tárgyalja. Részletes leírása a Meditációk Enciklopédiájában található.",
    science: {
      body: "Célzott kutatás nincs. Hosszan tartva a szemizmok elfáradhatnak, és fejfájást okozhat.",
      evidence: "nincs",
    },
    contraindications: {
      level: "fokozott",
      items: ["Zöldhályog, szemműtét utáni időszak, ideghártya-betegség: kerüld.", "Fejfájásnál vagy szemfáradtságnál azonnal engedd el a tekintetet.", "Kezdőként csak néhány másodpercig, erőltetés nélkül."],
    },
    related: [{ kind: "meditacio", slug: "sambhavi-mudra" }],
  },
  {
    slug: "naszikagra-dristi",
    name: "Nászikágra dristi (orrhegyre néző tekintet)",
    original: { text: "नासिकाग्र दृष्टि nāsikāgra dṛṣṭi", language: "szanszkrit" },
    international: "Nasikagra Drishti · Nose-tip Gazing",
    synonyms: ["Nasikagra drishti", "Agócsarí mudrá"],
    kind: "fej",
    sources: ["Bhagavad-gítá 6.13", "Hatha-jóga-pradípiká, 1. fejezet (a padmászana leírásánál)"],
    summary: "A félig nyitott szem tekintete az orr hegyére irányul. A klasszikus szövegek a meditációs ülés részeként említik.",
    form: "A szemek félig nyitva, a tekintet lazán az orr hegye felé ereszkedik.",
    history:
      "A Bhagavad-gítá a meditáció leírásánál említi, hogy a gyakorló „az orra hegyére tekintsen”, és ne nézzen szét. A Hatha-jóga-pradípiká a lótuszülés leírásában ugyanezt a tekintetet írja elő. Egyes iskolák agócsarí mudrának is nevezik.\n\nAz ászanagyakorlatban is használt tekintetpontok (dristik) egyike.",
    science: { body: "Célzott kutatás nincs. A tekintet rögzítése a figyelem összpontosítását segítheti, de erőltetve a szem elfárad.", evidence: "nincs" },
    contraindications: { level: "alap", items: ["Szemfáradtságnál, fejfájásnál engedd el, vagy csukd be a szemed.", "A tekintet ne kancsalítson erővel; elég a lefelé ereszkedő, lágy tekintet."] },
    related: [{ kind: "meditacio", slug: "trataka" }],
  },
  {
    slug: "khecsari-mudra",
    name: "Khécsarí mudrá (az égben járó pecsét)",
    original: { text: "खेचरी मुद्रा khecarī mudrā", language: "szanszkrit" },
    international: "Khechari Mudra",
    synonyms: ["Khechari mudra", "Kecsari mudrá"],
    kind: "fej",
    sources: ["Hatha-jóga-pradípiká, 3. fejezet", "Ghéranda-szamhitá, 3. fejezet", "Khécsarí-vidjá"],
    summary: "A nyelv visszahajlik a szájpadlás felé. A klasszikus forma a nyelvfék fokozatos bemetszésével jár, ami súlyos kockázattal jár, és nem ajánlott.",
    form: "Klasszikus formájában a nyelv a lágy szájpadlás mögé, az orrgarat felé hajlik vissza. A szelíd, mai változatát (a nyelv hegye a szájpadláson) a dzsihvá bandha adatlapja írja le.",
    history:
      "A Hatha-jóga-pradípiká a mudrák egyik legmagasabbra értékeltjeként írja le, és a nyelvfék fokozatos bemetszését, valamint a nyelv nyújtását is említi, hogy a nyelv elérje az orrgaratot. Egy külön szöveg, a Khécsarí-vidjá teljes egészében ennek a gyakorlatnak szól. A szövegek a hosszú életről és a halhatatlanságról tett ígéreteket is fűznek hozzá; ezek hagyományos, nem tényszerű állítások.\n\nA mai jógaoktatás többsége csak a szelíd, metszés nélküli változatot tanítja.",
    science: {
      body: "Kutatás nincs. A nyelvfék bemetszése vérzéssel, fertőzéssel, a nyelv mozgásának és a beszédnek a zavarával járhat, és nem visszafordítható. Önállóan végezni veszélyes.",
      evidence: "nincs",
    },
    contraindications: {
      level: "magas",
      items: [
        "A klasszikus, nyelvfék-bemetszéses forma nem ajánlott; önállóan soha ne próbáld.",
        "A nyelv erőltetett hátrahajlítása öklendezést, fulladásérzést okozhat.",
        TEACHER,
      ],
    },
  },
  {
    slug: "kaki-mudra",
    name: "Kákí mudrá (varjúcsőr)",
    original: { text: "काकी मुद्रा kākī mudrā", language: "szanszkrit" },
    international: "Kaki Mudra · Crow's Beak",
    synonyms: ["Kaki mudra"],
    kind: "fej",
    sources: ["Ghéranda-szamhitá, 3. fejezet"],
    summary: "Az ajkak csőrszerűen előrecsücsörödnek, és ezen át lassan, hűvösen áramlik be a levegő. Légzéstechnikaként külön adatlapja van.",
    form: "Az ajkak előrecsücsörödnek, mint a varjú csőre; a tekintet lehet az orr hegyén.",
    history:
      "A Ghéranda-szamhitá a mudrák között írja le, a varjú csőréről elnevezve. Hűtő légzésként a szítalí és a szítkárí rokona. Részletes leírása a Légzéstechnikák Enciklopédiájában található.",
    science: { body: "Célzott kutatás nincs. A szájon át végzett, lassú belégzés a lassú légzés általános élettani hatásaival járhat.", evidence: "nincs" },
    contraindications: { level: "alap", items: ["Hideg, poros levegőben vagy légúti fertőzésnél kerüld, mert a szájon át belélegzett levegő nem melegszik és nem szűrődik."] },
    related: [{ kind: "legzes", slug: "kaki-mudra" }],
  },
  {
    slug: "sanmukhi-mudra",
    name: "Sanmukhí mudrá (az érzékek bezárása)",
    original: { text: "षण्मुखी मुद्रा ṣaṇmukhī mudrā", language: "szanszkrit" },
    international: "Shanmukhi Mudra · Yoni Mudra",
    synonyms: ["Shanmukhi mudra", "Jóni mudrá", "Yoni mudra", "Paránmukhí mudrá"],
    kind: "fej",
    sources: ["Hatha-jóga-pradípiká, 4. fejezet (a belső hang hallgatásánál)", "Ghéranda-szamhitá, 3. fejezet (jóni mudrá)"],
    summary: "Az ujjak finoman lezárják a fület, a szemet és az orrlyukakat, hogy a figyelem befelé forduljon. A zümmögő légzéssel együtt is gyakorolják.",
    form: "A hüvelykujjak a fülkagylót zárják, a mutatóujjak a csukott szemhéjon, a középső ujjak az orrlyukak mellett, a gyűrűs- és a kisujjak az ajkak fölött és alatt pihennek.",
    history:
      "A „hat kapu bezárása” a pratjáhára, az érzékek visszavonásának jelképes és gyakorlati formája. A Hatha-jóga-pradípiká a belső hang (nádá) hallgatásával kapcsolja össze, a Ghéranda-szamhitá jóni mudrá néven írja le.",
    science: {
      body: "Magáról a kéztartásról nincs önálló kutatás. A vele gyakran együtt végzett zümmögő légzés vizsgálataiban lassuló szívfrekvenciát és csökkenő vérnyomást írtak le, nagyon alacsony minőségű vizsgálatok alapján (Kuppusamy és mtsai, 2018).",
      evidence: "nincs",
    },
    contraindications: {
      level: "alap",
      items: ["A szemhéjra ne nyomj: a szemgolyóra gyakorolt nyomás zöldhályogban és szemműtét után kerülendő.", "Fülfertőzésnél ne zárd a fület.", "Ha a bezártság szorongást kelt, nyisd ki a szemed, és vedd le a kezed."],
    },
    related: [{ kind: "legzes", slug: "bhramari" }],
  },
  {
    slug: "bhudzsangini-mudra",
    name: "Bhudzsanginí mudrá (a kígyó pecsétje)",
    original: { text: "भुजङ्गिनी मुद्रा bhujaṅginī mudrā", language: "szanszkrit" },
    international: "Bhujangini Mudra",
    synonyms: ["Bhujangini mudra"],
    kind: "fej",
    sources: ["Ghéranda-szamhitá, 3. fejezet"],
    summary: "Levegő nyelése a szájon át, ahogy a kígyó iszik. Légzéstechnikaként külön adatlapja van.",
    form: "A száj enyhén nyitva, a levegő nyelésszerűen jut a nyelőcső felé, majd a böfögéssel távozik.",
    history:
      "A Ghéranda-szamhitá a mudrák között írja le, és az emésztőrendszer erősítését tulajdonítja neki; ez hagyományos állítás. Részletes leírása a Légzéstechnikák Enciklopédiájában található.",
    science: { body: "Kutatás nincs. A levegő nyelése puffadást és gyomorpanaszt okozhat.", evidence: "nincs" },
    contraindications: { level: "fokozott", items: ["Reflux, gyomorfekély, nyelési zavar esetén kerüld.", "Teli gyomorral ne végezd."] },
    related: [{ kind: "legzes", slug: "bhudzsangini-mudra" }],
  },

  // Testmudrák
  {
    slug: "maha-mudra",
    name: "Mahá mudrá (a nagy pecsét)",
    original: { text: "महामुद्रा mahāmudrā", language: "szanszkrit" },
    international: "Maha Mudra · Great Seal",
    synonyms: ["Maha mudra"],
    kind: "test",
    sources: ["Hatha-jóga-pradípiká, 3. fejezet", "Ghéranda-szamhitá, 3. fejezet"],
    summary:
      "Ülő előrehajlás egyik lábon, a hatha-jóga leírása szerint állzárral és légzésvisszatartással. Nem azonos a tibeti buddhizmus mahámudrá nevű meditációs hagyományával.",
    form: "Ülő, egyik lábra irányuló előrehajlás, amelyhez a hagyományos leírás szerint állzár és belégzés utáni légzésvisszatartás társul.",
    history:
      "A Hatha-jóga-pradípiká a tíz fő mudrá közül elsőként írja le, a mahá bandhával és a mahá védhával együtt, amelyek a szöveg szerint egymás után gyakorlandók. A szöveg betegségek elűzését is ígéri hozzá; ez hagyományos, nem tényszerű állítás.\n\nA névazonosság ellenére a tibeti buddhizmus mahámudrá meditációja egészen más gyakorlat.",
    science: {
      body:
        "Célzott kutatás nincs. A légzésvisszatartás a zárt hangrés mellett a Valsalva-manőverhez hasonlóan megemelheti a hasűri nyomást és a vérnyomást (Hackett és Chow, 2013). Az előrehajlás a gerincet és a comb hátsó izmait is terheli.",
      evidence: "nincs",
    },
    contraindications: {
      level: "magas",
      items: [...BANDHA_CONTRAINDICATIONS, "Porckorongsérvnél és derékfájásnál kerüld a mély előrehajlást.", TEACHER],
    },
    related: [{ kind: "aszana", slug: "janu-sirsasana" }],
  },
  {
    slug: "viparita-karani-mudra",
    name: "Viparíta karaní mudrá (a fordítás pecsétje)",
    original: { text: "विपरीतकरणी मुद्रा viparītakaraṇī mudrā", language: "szanszkrit" },
    international: "Viparita Karani Mudra · Inverted Seal",
    synonyms: ["Viparita karani mudra"],
    kind: "test",
    sources: ["Hatha-jóga-pradípiká, 3. fejezet", "Ghéranda-szamhitá, 3. fejezet"],
    summary: "Fordított testhelyzet, amelyben a medence a fej fölé kerül. A mai jógaórák „lábak a falon” helyzete ennek szelíd, támasztott változata.",
    form: "A klasszikus leírásban a test fordított helyzetben, a kezekkel megtámasztott medencével; a mai szelíd változatban hanyatt fekve, a lábak a falnak támasztva.",
    history:
      "A hatha-jóga szövegei szerint a „fordítás” a test „napját” és „holdját” cseréli fel, és az öregedés ellen hat; ezek szimbolikus, hagyományos állítások. A mai jógaórákon a támasztott, „lábak a falon” változat a pihentető helyzetek egyike.",
    science: {
      body:
        "Célzott kutatás nincs. Fejjel lefelé hajló vagy fordított helyzetekben a szemnyomás gyorsan emelkedik, zöldhályogos szemen is (Jasien és mtsai, 2015). A szelíd, falnak támasztott változatnál ez a hatás kisebb, a klasszikus, emelt medencés formánál nagyobb lehet.",
      evidence: "nincs",
    },
    contraindications: {
      level: "fokozott",
      items: ["Zöldhályog, ideghártya-betegség, magas vérnyomás: a klasszikus, emelt medencés formát kerüld.", "Nyaki problémánál csak a falnak támasztott, fekvő változat.", "Várandósság későbbi szakaszában hanyatt fekve ne maradj hosszan."],
    },
    related: [
      { kind: "aszana", slug: "viparita-karani" },
      { kind: "aszana", slug: "sarvangasana" },
    ],
  },
  {
    slug: "asvini-mudra",
    name: "Asviní mudrá (a ló pecsétje)",
    original: { text: "अश्विनी मुद्रा aśvinī mudrā", language: "szanszkrit" },
    international: "Ashwini Mudra · Horse Gesture",
    synonyms: ["Ashwini mudra"],
    kind: "test",
    sources: ["Ghéranda-szamhitá, 3. fejezet"],
    summary: "A végbélzáróizom ritmikus összehúzása és elengedése. Rokona a múla bandhának, de annál felületesebb, ritmikus mozgás.",
    form: "A végbélnyílás körüli izmok ismételt, ritmikus összehúzása és elengedése, ülő helyzetben.",
    history:
      "A Ghéranda-szamhitá a mudrák között írja le, és nevét a lóról kapta, amely ürítés után hasonló mozgást végez. A szöveg erőt és hosszú életet ígér hozzá; ez hagyományos állítás.",
    science: {
      body:
        "Az asviní mudrára célzott kutatás nincs. A medencefenék izmainak tudatos edzése a modern gyógytornában is ismert, de az ott vizsgált programok felépítése eltér ettől a gyakorlattól.",
      evidence: "nincs",
    },
    contraindications: {
      level: "alap",
      items: ["Aranyérnél, végbélrepedésnél, friss kismedencei műtét után kerüld.", "Ha fájdalmat okoz, hagyd abba.", "Medencefenék-panasznál előbb gyógytornásszal egyeztess."],
    },
  },
  {
    slug: "tadagi-mudra",
    name: "Tádágí mudrá (a tó pecsétje)",
    original: { text: "ताडागी मुद्रा tāḍāgī mudrā", language: "szanszkrit" },
    international: "Tadagi Mudra · Pond Gesture",
    synonyms: ["Tadagi mudra"],
    kind: "test",
    sources: ["Ghéranda-szamhitá, 3. fejezet"],
    summary: "Ülő előrehajlás, amelyben a has a hagyományos leírás szerint befelé húzódik, „tó” alakot formálva.",
    form: "Nyújtott lábbal ülve előrehajlás a lábujjak felé, a has befelé húzásával.",
    history: "A Ghéranda-szamhitá a mudrák között írja le, a szöveg szerint öregedés és halál ellen hat; ez hagyományos, szimbolikus állítás.",
    science: { body: "Célzott kutatás nincs. A has befelé húzása az előrehajlásban növeli a hasűri nyomást.", evidence: "nincs" },
    contraindications: {
      level: "fokozott",
      items: ["Várandósság, friss hasi műtét, sérv: ellenjavallt.", "Porckorongsérvnél kerüld a mély előrehajlást.", "Teli gyomorral ne végezd."],
    },
    related: [{ kind: "aszana", slug: "paschimottanasana" }],
  },

  // Bandhák
  {
    slug: "mula-bandha",
    name: "Múla bandha (gyökérzár)",
    original: { text: "मूलबन्ध mūlabandha", language: "szanszkrit" },
    international: "Mula Bandha · Root Lock",
    synonyms: ["Mula bandha", "Gyökérzár"],
    kind: "bandha",
    sources: ["Hatha-jóga-pradípiká, 3. fejezet", "Ghéranda-szamhitá, 3. fejezet"],
    summary: "A gát és a medencefenék izmainak tudatos összehúzása. A hatha-jóga három fő zárának egyike.",
    form: "Érintett testtáj: a gát és a medencefenék izomzata.",
    history:
      "A Hatha-jóga-pradípiká szerint a gyökérzár az apána, a lefelé áramló életerő felfelé fordítását szolgálja, és a prána és az apána egyesítéséhez vezet. Ezek a hatha-jóga belső élettanának fogalmai, nem a modern élettané.\n\nA mai jógaórákon gyakran az ászanák alatti finom, tartós medencefenék-aktivitásként tanítják.",
    science: {
      body:
        "A múla bandhára célzott kutatás nincs. A medencefenék izmai a rekeszizommal és a hasizmokkal együtt szabályozzák a hasűri nyomást, és részt vesznek a törzs stabilitásában (Hodges és Gandevia, 2000). Erőltetve vagy tartósan feszítve a medencefenék túlfeszülhet, ami fájdalommal járhat.",
      evidence: "nincs",
    },
    contraindications: {
      level: "fokozott",
      items: [...BANDHA_CONTRAINDICATIONS, "Kismedencei fájdalomnál, medencefenék-túlfeszülésnél kerüld, vagy gyógytornásszal egyeztess.", TEACHER],
    },
    related: [{ kind: "legzes", slug: "maha-bandha" }],
  },
  {
    slug: "uddijana-bandha",
    name: "Uddijána bandha (felfelé repülő zár)",
    original: { text: "उड्डीयान बन्ध uḍḍīyāna bandha", language: "szanszkrit" },
    international: "Uddiyana Bandha · Abdominal Lock",
    synonyms: ["Uddiyana bandha", "Haszár"],
    kind: "bandha",
    sources: ["Hatha-jóga-pradípiká, 3. fejezet", "Ghéranda-szamhitá, 3. fejezet"],
    summary: "Kilégzés utáni légzésvisszatartásban a has a bordák alá húzódik. Erős nyomásváltozással jár; csak tanárral tanulandó.",
    form: "Érintett testtáj: a hasfal és a rekeszizom, kilégzés utáni légzésvisszatartás közben.",
    history:
      "A név arra utal, hogy a szöveg szerint a zár hatására a prána „felfelé repül” a központi csatornában. A Hatha-jóga-pradípiká a legkiválóbb bandhának nevezi, és az öregedés legyőzését ígéri hozzá; ez hagyományos állítás.\n\nA nauli, a hasizmok elkülönített forgatása erre a zárra épül.",
    science: {
      body:
        "Célzott kutatás nincs. A kilégzés utáni légzésvisszatartás és a „hamis belégzés” a mellkasban erős negatív nyomást hoz létre, ami a vénás visszaáramlást és a szív töltését befolyásolja, a vér oxigénszintje pedig gyorsabban csökken, mint belégzés utáni tartásnál. Ezért bandhás légzésvisszatartásnak minősül.",
      evidence: "nincs",
    },
    contraindications: {
      level: "magas",
      items: [...BANDHA_CONTRAINDICATIONS, "Menstruáció alatt, teli gyomorral, reflux és gyulladásos bélbetegség esetén kerüld.", TEACHER],
    },
    related: [{ kind: "legzes", slug: "agniszara-krija" }],
  },
  {
    slug: "dzsalandhara-bandha",
    name: "Dzsálandhara bandha (állzár)",
    original: { text: "जालन्धर बन्ध jālandhara bandha", language: "szanszkrit" },
    international: "Jalandhara Bandha · Chin Lock",
    synonyms: ["Jalandhara bandha", "Állzár", "Torokzár"],
    kind: "bandha",
    sources: ["Hatha-jóga-pradípiká, 3. fejezet", "Ghéranda-szamhitá, 3. fejezet"],
    summary: "Az áll a szegycsont felé ereszkedik, a nyak elülső része zárul. A hagyományos pránájámában a légzésvisszatartást kíséri.",
    form: "Érintett testtáj: a nyak elülső része és a torok, az áll a szegycsont felé.",
    history:
      "A szöveg szerint a zár „a csatornák hálóját” (dzsála) tartja, és megakadályozza, hogy a „nektár” lefelé csorogjon; ezek a hatha-jóga belső élettanának képei. A hagyományos pránájámában a belégzés utáni visszatartás kísérője, hogy a levegő ne nyomjon a fej felé.",
    science: {
      body:
        "Célzott kutatás nincs. Egy gyakran idézett feltevés szerint a nyaki baroreceptorokra hatva lassíthatja a szívfrekvenciát; ezt közvetlen mérés nem igazolta. A légzésvisszatartással együtt a zárt hangrés a Valsalva-manőverhez hasonlóan emelheti a vérnyomást (Hackett és Chow, 2013).",
      evidence: "nincs",
    },
    contraindications: {
      level: "magas",
      items: [...BANDHA_CONTRAINDICATIONS, "Nyaki gerincprobléma, nyaki sérv: csak módosítva vagy egyáltalán ne.", TEACHER],
    },
    related: [{ kind: "legzes", slug: "nadi-sodhana" }],
  },
  {
    slug: "maha-bandha",
    name: "Mahá bandha (a nagy zár)",
    original: { text: "महाबन्ध mahābandha", language: "szanszkrit" },
    international: "Maha Bandha · Great Lock",
    synonyms: ["Maha bandha", "Bandha traja", "Hármas zár"],
    kind: "bandha",
    sources: ["Hatha-jóga-pradípiká, 3. fejezet", "Ghéranda-szamhitá, 3. fejezet"],
    summary: "A gyökérzár, a haszár és az állzár együttese, jellemzően kilégzés utáni légzésvisszatartásban. Haladó, magas kockázatú gyakorlat.",
    form: "Érintett testtáj: a medencefenék, a hasfal és a nyak együtt, légzésvisszatartás közben.",
    history:
      "A Hatha-jóga-pradípiká a mahá mudrával és a mahá védhával együtt írja le; a szöveg szerint a három zár együtt az életerőt a központi csatornába vezeti. A légzéstechnikák között is van adatlapja.",
    science: {
      body:
        "Célzott kutatás nincs. A három zár együttese kilégzés utáni visszatartásban erős mellkasi és hasűri nyomásváltozással jár, és gyorsan csökkenti a vér oxigénszintjét. A zárt hangréssel végzett nyomásfokozás a vérnyomást is jelentősen emelheti (Hackett és Chow, 2013).",
      evidence: "nincs",
    },
    contraindications: {
      level: "magas",
      items: [...BANDHA_CONTRAINDICATIONS, "Teli gyomorral, menstruáció alatt kerüld.", TEACHER],
    },
    related: [{ kind: "legzes", slug: "maha-bandha" }],
  },
  {
    slug: "dzsihva-bandha",
    name: "Dzsihvá bandha (nyelvzár)",
    original: { text: "जिह्वा बन्ध jihvā bandha", language: "szanszkrit" },
    international: "Jihva Bandha · Tongue Lock",
    synonyms: ["Jihva bandha", "Nabho mudrá", "Nyelvzár"],
    kind: "bandha",
    sources: ["Ghéranda-szamhitá, 3. fejezet (nabho mudrá)", "Mai jógaoktatás, a khécsarí mudrá szelíd változataként"],
    summary: "A nyelv hegye lazán a szájpadláshoz simul. A khécsarí mudrá szelíd, kockázatmentes változata, amelyet sok meditációs hagyomány ajánl.",
    form: "Érintett testtáj: a nyelv és a kemény szájpadlás; a nyelv hegye lazán a felső fogsor mögött vagy a szájpadláson pihen.",
    history:
      "A Ghéranda-szamhitá nabho mudrá néven írja le a nyelv felfelé fordítását. A mai jógaoktatás a khécsarí mudrá kezdő, metszés nélküli változataként tanítja. Számos meditációs hagyomány, a taoista gyakorlattól a zenig, ugyanezt a nyelvtartást ajánlja az ülés alatt.",
    science: {
      body: "Célzott kutatás nincs. A nyugodt, zárt szájú nyelvtartás az orrlégzést segíti, és csökkentheti a nyáltermelés miatti nyelési késztetést meditáció közben.",
      evidence: "nincs",
    },
    contraindications: { level: "alap", items: ["Ne erőltesd a nyelvet hátra; elég a laza érintés.", "Állkapocsízületi panasznál a nyelv és az állkapocs maradjon laza."] },
    related: [{ kind: "meditacio", slug: "sikantaza" }],
  },
];
