import type { Meditation } from "@/types/meditation";

/** B. Mahájána és zen (csan, szon, thien) hagyomány (14–19.) */
export const mahajanaZen: Meditation[] = [
  {
    slug: "zazen-szuszokukan",
    number: 14,
    name: "Zazen: szuszokukan (légzésszámlálás)",
    original: { text: "数息観 susokukan · 坐禅 zazen", language: "japán" },
    international: "Zazen Breath Counting",
    tradition: "mahajana-zen",
    lineage: "Japán zen (Rinzai és Szótó alapozó gyakorlat)",
    categories: ["fokuszalt"],
    difficulty: 1,
    requiresInitiation: false,
    goals: ["fokusz", "stressz"],
    states: ["szetszort", "ragodo", "tulporgott"],
    summary:
      "A zen ülőmeditáció alapozó formája: a gyakorló a kilégzéseket egytől tízig számolja, majd újrakezdi. Az egyszerű keret pontosan megmutatja, mikor kalandozik el a figyelem, és gyorsan stabilizálja a tudatot.",
    history: {
      period: "Kínai gyökerek (Tiantai, 6. század) · japán zen-gyakorlat a 13. századtól",
      figures: ["Zhiyi", "Dógen", "Hakuin Ekaku", "Shunryu Suzuki", "Philip Kapleau"],
      texts: ["Zhiyi: Xiao zhiguan (Rövid útmutató a nyugalomhoz és a belátáshoz)", "Dógen: Fukanzazengi", "Philip Kapleau: A zen három pillére"],
      body: "A légzésszámlálás már az indiai meditációs kézikönyvekben szerepel; Kínában Zhiyi rendszerezte, ahonnan a csan és a japán zen alapgyakorlata lett. A zen kolostorokban a kezdők ma is ezzel kezdenek, mielőtt koanra vagy sikantazára térnének át.\n\nA zazen testtartása (teljes vagy fél lótusz, szeiza, egyenes gerinc, kozmikus mudrá) kidolgozott, és maga is a gyakorlat része.",
    },
    method: {
      anchor: "A kilégzés és a hozzá rendelt szám, a hasban (hara) érzékelve.",
      body: "A gyakorló felveszi a zazen tartást: egyenes gerinc, behúzott áll, a kezek a köldök előtt kozmikus mudrában (a bal kéz a jobb tenyerében, a hüvelykujjak hegye összeér), a szemek félig nyitva, 45 fokos szögben lefelé néznek. Néhány mély légzés után a légzés természetessé válik.\n\nMinden kilégzésnél egy számot „mond” magában, egytől tízig, majd újrakezdi. Változatok: csak a belégzések számolása, be- és kilégzés együtt egy számmal, majd a számolás elhagyása és a légzés puszta követése (zuisokukan).",
      handling:
        "Ha a gyakorló elveszíti a számolást vagy túlmegy a tízen, egyszerűen visszatér az egyeshez, értékelés nélkül. A zen hagyomány a gondolatokat „felhőknek” tekinti: jönnek és mennek, nem kell elhajtani őket.",
    },
    science: {
      body: "A légzésszámlálás a mindfulness mérésének is eszköze: Levinson és munkatársai (2014, Frontiers in Psychology) a számolási pontosságot a vonásszintű mindfulness objektív mutatójaként validálták, és gyakorlással javult. A zen meditálókon végzett korai EEG-vizsgálatok (Kasamatsu és Hirai, 1966) fokozott alfa-, majd théta-aktivitást írtak le.\n\nPagnoni és munkatársai (2008, PLoS One) szerint a zen gyakorlók gyorsabban tértek vissza a fogalmi feldolgozásból (DMN-aktiváció) a jelenhez.",
      mechanisms: [
        "Fenntartott figyelem és munkamemória terhelése (a számolás)",
        "A DMN gyorsabb lecsendesedése elkalandozás után",
        "Lassuló, hasi légzés: paraszimpatikus túlsúly",
      ],
      evidence: "mersekelt",
    },
    indications: [
      "Kezdő meditálók, szétszórt figyelem",
      "Gondolati túlterheltség, rágódás",
      "Strukturált keretet igénylő gyakorlók",
    ],
    contraindications: {
      level: "alap",
      items: [
        "A hosszú lótuszülés térdsérülést okozhat: széken vagy zsámolyon is végezhető.",
        "Kényszeres hajlamnál a számolás pontosságára való túlzott törekvés feszültséget kelthet.",
        "Légzéshez kötött szorongásban a számolás eleinte fokozhatja a légzés tudatos kontrollját.",
      ],
      safety: "Ne erőltesd a tartást: a stabil, kényelmes, egyenes gerinc a lényeg, nem a lótusz.",
    },
    practice: {
      posture: "Zafun (kerek párna), szeiza zsámoly vagy szék; egyenes gerinc, félig nyitott szem, fal felé fordulva (Szótó) vagy a terem közepe felé (Rinzai).",
      duration: "Egy ülés (egy füstölőpálca) kb. 25-40 perc; otthon napi 10-30 perc.",
      equipment: "Zafun és zabuton (alátét), opcionálisan.",
      prerequisites: "Nincs.",
    },
    related: ["sikantaza", "kinhin", "anapanaszati"],
  },
  {
    slug: "sikantaza",
    number: 15,
    name: "Sikantaza („csak ülés”)",
    original: { text: "只管打坐 shikantaza", language: "japán" },
    international: "Just Sitting",
    tradition: "mahajana-zen",
    lineage: "Szótó zen (Dógen) · kínai előzménye a caodong „csendes megvilágosodás”",
    categories: ["nyitott", "nondualis"],
    difficulty: 3,
    requiresInitiation: false,
    goals: ["onkutatas", "erzelmi"],
    states: ["ragodo", "keresgelo"],
    summary:
      "Tárgy nélküli, éber ülés: a gyakorló nem figyel semmi különösre, nem számol, nem keres, hanem teljes jelenléttel ül. A Szótó zen szerint az ülés nem eszköz a megvilágosodáshoz, hanem maga a megvilágosodás kifejeződése.",
    history: {
      period: "12. század (Kína, Hongzhi Zhengjue) · 13. század (Japán, Dógen)",
      figures: ["Hongzhi Zhengjue", "Rujing", "Eihei Dógen (1200-1253)", "Kódó Szavaki", "Shunryu Suzuki"],
      texts: ["Dógen: Fukanzazengi", "Dógen: Sóbógenzó (Zazenshin, Genjókóan)", "Hongzhi: Mozhao ming (A csendes megvilágosodás felirata)", "Shunryu Suzuki: Zen elme, kezdő elme"],
      body: "Hongzhi Zhengjue kínai caodong mester a „csendes megvilágosodást” (mozhao) tanította. Dógen Kínában Rujing mester mellett tanult, és hazatérve Japánban megalapította a Szótó iskolát, amelynek központi gyakorlata a „csak ülés” lett, a gyakorlás és a megvalósulás egységének (susó-icsinyo) elvével.\n\nA 20. században Shunryu Suzuki (San Francisco Zen Center) hozta nyugatra.",
    },
    method: {
      anchor: "Nincs kijelölt tárgy: maga a testtartás és a teljes, osztatlan jelenlét.",
      body: "A gyakorló a zazen testtartásban ül, félig nyitott szemmel, falnak fordulva. Dógen szavaival: „gondolj a nem-gondolkodásra… túl a gondolkodáson” (hisirjó). A figyelem nem szűkül egy pontra, de nem is kalandozik: a tudat széles, éber, és nem kapaszkodik semmibe.\n\nA testtartás pontossága (egyenes gerinc, kozmikus mudrá, nyugodt légzés) a gyakorlat hordozója: amikor a figyelem elmerül, a testtartás „emlékeztet”. A gyakorlást nem az eredmények szerint értékelik.",
      handling:
        "A gondolatok jönnek és mennek; a gyakorló nem nyomja el és nem követi őket. Ha belemerül egy gondolatmenetbe, a testtartás és a légzés érzékelése által visszatér a puszta üléshez.",
    },
    science: {
      body: "A sikantaza a nyitott monitorozás vagy a „tárgy nélküli figyelem” kategóriájába tartozik. Az ilyen gyakorlatokat folytatók kevésbé ragadnak le érzelmi ingereknél, és szélesebb a figyelmük. A non-duális, tárgy nélküli állapotokban a külső és belső figyelmi hálózatok közötti szokásos szembenállás csökken (Josipovic, 2014, Annals of the New York Academy of Sciences).\n\nTapasztalt zen meditálóknál kisebb fájdalomérzékenységet írtak le, a fájdalom értékelésében részt vevő területek gyengébb aktivációjával (Grant és mtsai, 2011, Pain).",
      mechanisms: [
        "Figyelmi rugalmasság, kevesebb leragadás",
        "A belső (DMN) és külső figyelmi hálózatok szokásos szembenállásának csökkenése",
        "A fájdalom értékelő feldolgozásának csökkenése tapasztalt gyakorlóknál",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Megalapozott gyakorlók, akik a technikák „mögé” szeretnének menni",
      "Teljesítménykényszer oldása a gyakorlásban",
      "Elfogadás és jelenlét elmélyítése",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "Kezdőknek a struktúra hiánya miatt nehéz, és könnyen álmodozássá vagy tompaságba csúszik.",
        "Hosszú elvonuláson (seszin) a tárgy nélküli ülés deperszonalizációt, szorongást hozhat.",
        "Kezeletlen trauma vagy disszociáció esetén a horgony nélküli figyelem destabilizálhat.",
      ],
      safety: "Légzésszámlálással és tanárral alapozz. Seszinen naponta lehetőség van a tanárral való négyszemközti beszélgetésre (dokuszan).",
    },
    practice: {
      posture: "Zazen tartás, falnak fordulva, félig nyitott szemmel.",
      duration: "25-40 perces ülések, kinhinnel váltakozva; seszinen napi 8-10 óra.",
      equipment: "Zafun, zabuton.",
      prerequisites: "Alapozó zazen-gyakorlat, tanár.",
    },
    related: ["zazen-szuszokukan", "kinhin", "trekcso", "valasztas-nelkuli-tudatossag"],
  },
  {
    slug: "koan",
    number: 16,
    name: "Koan-meditáció (huatou)",
    original: { text: "公案 kōan · 話頭 huàtóu", language: "japán · kínai" },
    international: "Koan Practice · Hua Tou",
    tradition: "mahajana-zen",
    lineage: "Rinzai zen (Japán) · Linji csan (Kína) · Kanhwa szon (Korea)",
    categories: ["nondualis", "fokuszalt"],
    difficulty: 4,
    requiresInitiation: true,
    goals: ["onkutatas", "fokusz"],
    states: ["keresgelo"],
    summary:
      "Paradox kérdésekkel vagy rövid mesteri párbeszédekkel (pl. „Mi a hangja egy tenyér tapsának?”, „Mu”) végzett meditáció, amelyet a fogalmi gondolkodás nem tud megoldani. A koan körül összegyűlő „nagy kétely” a hagyomány szerint áttöréshez, a saját természet közvetlen felismeréséhez (kensó) vezet.",
    history: {
      period: "Tang- és Szung-kori Kína (9-12. század) · Japán Rinzai a 13. századtól, Hakuin reformja a 18. században",
      figures: ["Linji Yixuan", "Dahui Zonggao", "Wumen Huikai", "Hakuin Ekaku", "Chinul (Korea)"],
      texts: ["Wumenguan (Mumonkan, A kapu nélküli kapu)", "Biyan lu (A Kék Szikla Gyűjtemény)", "Hakuin: Orategama", "Dahui levelei"],
      body: "A koanok eredetileg csan mesterek és tanítványaik párbeszédei voltak, amelyeket gyűjteményekbe rendeztek. A 12. században Dahui Zonggao a huatou (a kérdés „feje”, kulcsszava) módszerét tanította, amely a koan egyetlen szavára összpontosít (pl. „Wu” / „Mu”).\n\nHakuin a japán Rinzai iskolában rendszerezte a koan-tanulmányt: a tanítvány egymás után több száz koant dolgoz fel, mindegyiket a mesterrel folytatott négyszemközti találkozón (dokuszan) kell bemutatnia.",
    },
    method: {
      anchor: "Egy koan vagy huatou (pl. „Mu”, „Ki az, aki a Buddha nevét ismétli?”) és a belőle fakadó kétely.",
      body: "A gyakorló a koant nem elemzi, hanem egész lényével „belé ül”: a kérdést a hasba (hara) viszi, és a légzéssel összekapcsolva folyamatosan, minden tevékenységben tartja. A fogalmi válaszok sorra elégtelennek bizonyulnak, és kialakul a „kétely tömege” (daigi), egy intenzív, kérdező feszültség.\n\nA dokuszan során a mester megvizsgálja, közvetlen tapasztalatból felel-e a tanítvány. A hagyomány szerint a kétely egy ponton „összeomlik”, és megtörténik a felismerés. A Rinzai rendszerben ezt további koanok követik a belátás finomítására és beépítésére.",
      handling:
        "Minden gondolatot és érzelmet a kérdés üzemanyagaként használ: „Ki gondolja ezt?”, „Mi ez?”. A kétely nem elhárítandó, hanem szándékosan táplált.",
    },
    science: {
      body: "A koan-gyakorlásra nincs kontrollált kutatás. A belátásos problémamegoldás (insight problem solving) kutatásai szerint a megoldhatatlannak tűnő feladatok és az „aha-élmény” a jobb féltekei elülső temporális lebeny gamma-aktivitásával járnak (Jung-Beeman és mtsai, 2004, PLoS Biology), ami rokon lehet a koan-áttörés leírásával.\n\nA kognitív disszonancia és a fogalmi kategóriák fellazulása elméletileg a kreativitást is segítheti.",
      mechanisms: [
        "A fogalmi, kategorizáló feldolgozás telítődése és fellazulása",
        "Fenntartott, intenzív figyelmi feszültség",
        "Belátásos problémamegoldás (aha-élmény) idegi mintázata",
      ],
      evidence: "nincs",
    },
    indications: [
      "Elkötelezett zen gyakorlók tanári kapcsolatban",
      "Egzisztenciális kérdések intenzív, közvetlen vizsgálata",
      "A fogalmi gondolkodáshoz erősen kötődő, intellektuális alkatú gyakorlók",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "Az intenzív kétely és a seszinek terhelése szorongást, deperszonalizációt, alvászavart okozhat; a hagyomány ezt „zen betegségnek” (zenbjó) nevezi, és Hakuin maga is leírta.",
        "Pszichotikus előzmények vagy instabil identitásérzet esetén nem ajánlott.",
        "Tanár nélkül nem gyakorolható érdemben: az önálló értelmezés könnyen intellektuális játékká vagy kényszeres rágódássá válik.",
      ],
      safety: "Kizárólag képesített zen tanárral (rósi), rendszeres dokuszan mellett. Ha túlfeszültség jelentkezik, a hagyomány a figyelmet a hasba és a talpakba vezető, földelő gyakorlatokat (Hakuin naikan) ajánlja.",
    },
    practice: {
      posture: "Zazen tartás; a koan minden tevékenységben kíséri a gyakorlót.",
      duration: "Ülésenként 25-40 perc; a koan-tanulmány évekig, évtizedekig tart.",
      equipment: "Zafun, zabuton.",
      prerequisites: "Tanár, aki a koant kijelöli és a felismerést ellenőrzi; alapozó zazen.",
    },
    related: ["zazen-szuszokukan", "atma-vicsara", "sikantaza"],
  },
  {
    slug: "kinhin",
    number: 17,
    name: "Kinhin (zen sétáló meditáció)",
    original: { text: "経行 kinhin", language: "japán" },
    international: "Zen Walking Meditation",
    tradition: "mahajana-zen",
    lineage: "Szótó és Rinzai zen",
    categories: ["szomatikus", "fokuszalt"],
    difficulty: 1,
    requiresInitiation: false,
    goals: ["testtudat", "fokusz", "stressz"],
    states: ["befagyott", "szetszort", "tulporgott"],
    summary:
      "A zazen ülések közötti, a légzéssel összehangolt sétáló meditáció. A Szótó hagyományban nagyon lassú (egy fél lépés légzésenként), a Rinzaiban élénk, gyors tempójú; mindkettő a jelenlét folytonosságát viszi át a mozgásba.",
    history: {
      period: "Kínai csan kolostorok · japán zen a 13. századtól",
      figures: ["Dógen", "Keizan Dzsókin", "Thích Nhất Hạnh (vietnámi változat)"],
      texts: ["Dógen: Bendóhó", "Keizan: Zazen jódzsinki", "Thích Nhất Hạnh: A tudatos járás hosszú útja"],
      body: "A kinhin a buddhista sétáló meditáció (csankama) kelet-ázsiai formája, amely a zendóban (meditációs teremben) körben, sorban haladva zajlik. Dógen részletesen leírta a kéztartást és a lépéstechnikát.\n\nA vietnámi Thích Nhất Hạnh a szabadban, mosolyogva végzett tudatos járással tette széles körben ismertté.",
    },
    method: {
      anchor: "A lépések és a légzés összehangolt ritmusa, a talpak érintése.",
      body: "A kezek sasusu tartásban vannak: a bal kéz ökölbe zárva a mellkas előtt, a jobb kéz ráborul, alkarok vízszintesen. A gyakorló a zendóban az óramutató járásával megegyező irányban halad.\n\nSzótóban minden légzéssel egy fél lábfejnyi lépést tesz (belégzésre emel, kilégzésre letesz), a súlyáthelyezést lassan követve. Rinzaiban élénken, határozott lépésekkel járnak, ami felfrissíti a testet az ülések között. A tekintet lefelé irányul, a figyelem a mozgásban marad.",
      handling:
        "A gondolatokat a gyakorló a következő lépéssel engedi el; a mozgás folyamatos visszavezetést ad a testhez.",
    },
    science: {
      body: "A kinhinre célzott vizsgálat kevés; a sétáló meditáció általános kutatásai szerint javul a hangulat, az egyensúly és a fizikai erőnlét, különösen idősebbeknél. A lassú, ritmikus mozgás és a hosszú kilégzés összehangolása paraszimpatikus hatású.\n\nA mozgásos meditációk segíthetnek azoknak, akiknek a hosszú, mozdulatlan ülés szorongást vagy fájdalmat okoz.",
      mechanisms: [
        "Légzés és mozgás összehangolása (ritmikus, lassú légzés)",
        "Propriocepció, testtudat",
        "Keringés és izomtónus helyreállítása hosszú ülés után",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Hosszú ülések közötti átmenet",
      "Álmosság vagy nyugtalanság",
      "Mozgásos jelenlét-gyakorlat a hétköznapokban",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Egyensúlyzavar esetén a nagyon lassú (Szótó) tempó elesési kockázatot jelent.",
        "Ízületi problémáknál rövidebb időtartam ajánlott.",
        "Szédülés esetén azonnal állj meg.",
      ],
      safety: "Csoportban tartsd a távolságot, és ne csukd be a szemed.",
    },
    practice: {
      posture: "Egyenes tartás, sasusu kéztartás, lefelé irányuló tekintet.",
      duration: "5-10 perc két zazen-ülés között; önállóan 10-30 perc.",
      equipment: "Nem szükséges.",
      prerequisites: "Nincs.",
    },
    related: ["csankama", "zazen-szuszokukan", "sikantaza"],
  },
  {
    slug: "nienfo-nembutsu",
    number: 18,
    name: "Nienfo / Nembucu (Amitábha nevének ismétlése)",
    original: { text: "念佛 niànfó · 念仏 nenbutsu", language: "kínai · japán" },
    international: "Buddha-Name Recitation · Pure Land Practice",
    tradition: "mahajana-zen",
    lineage: "Tiszta Föld buddhizmus (Kína, Japán: Dzsódo-sú, Dzsódo Sinsú)",
    categories: ["mantra", "sziv"],
    difficulty: 1,
    requiresInitiation: false,
    goals: ["stressz", "erzelmi", "egzisztencialis"],
    states: ["tulporgott", "keresgelo", "kimerult"],
    summary:
      "Amitábha (Amida) Buddha nevének ritmikus ismétlése („Namo Amituofo”, „Namu Amida Butsu”), hittel és odaadással. Kelet-Ázsia legelterjedtebb buddhista gyakorlata; egyszerre odaadó ima, mantraszerű koncentráció és a halálra való felkészülés.",
    history: {
      period: "Kína: 4-7. század (Huiyuan, Shandao) · Japán: 12-13. század (Hónen, Sinran)",
      figures: ["Huiyuan", "Tanluan", "Shandao", "Hónen (1133-1212)", "Sinran (1173-1263)"],
      texts: ["A Nagyobb és a Kisebb Szukhávatívjúha-szútra", "Amitájurdhjána-szútra (A szemlélés szútrája)", "Hónen: Szencsakusú"],
      body: "A Tiszta Föld szútrák szerint Amitábha Buddha fogadalmat tett, hogy mindenkit, aki őszintén hívja a nevét, a „Tiszta Földre” (Szukhávatí) vezet, ahol a megvilágosodás könnyen elérhető. Kínában Shandao a név szóbeli ismétlését tette fő gyakorlattá.\n\nJapánban Hónen szerint ez az egyetlen biztos út a „Dharma hanyatló korában”; tanítványa, Sinran a hitet és a hálát hangsúlyozta, a gyakorlatot pedig az Amida iránti hála kifejezésének tekintette.",
    },
    method: {
      anchor: "Amitábha neve (kimondva, suttogva vagy belül), gyakran mala (gyöngysor) segítségével.",
      body: "A gyakorló ritmikusan, egyenletes tempóban ismétli a nevet, gyakran a légzéshez igazítva, vagy hosszabb, dallamos kántálásként, csoportosan. Számolhatja az ismétléseket (napi több ezer is lehet), vagy folyamatosan, minden tevékenység közben „hordozza” a nevet.\n\nA kínai hagyományban a csan-nal összekapcsolt formája is ismert: a gyakorló a „Ki az, aki a Buddha nevét ismétli?” huatou-t vizsgálja. A szemlélődő változatban Amitábha és a Tiszta Föld vizualizációja is része a gyakorlásnak.",
      handling:
        "Az elkalandozásra egyszerűen a név újbóli, tiszta kimondásával válaszol. A Dzsódo Sinsú hagyományban a kudarcok és szétszórtság nem akadályok: Amida fogadalma éppen a tökéletlen embert öleli fel.",
    },
    science: {
      body: "Bernardi és munkatársai (2001, BMJ) kimutatták, hogy a rózsafüzér és a buddhista mantra ritmikus kántálása kb. percenként 6 légvételre lassítja a légzést, ami a baroreflex-érzékenység és a HRV növekedésével jár. A Tiszta Föld gyakorlatra vonatkozó kis, főként kínai vizsgálatok szorongáscsökkenést írtak le, és egy EEG-vizsgálat a név ismétlése közben a frontális théta-aktivitás változását találta.\n\nAz odaadó, vallási gyakorlatok hatását a hit, a közösség és a jelentésadás is befolyásolja.",
      mechanisms: [
        "Ritmikus, lassú légzés (kb. 6/perc) a kántálás során",
        "Verbális ismétlés: a belső monológ kiszorítása",
        "Hit, biztonságérzet, közösségi kötődés",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Szorongás, nyugtalanság (egyszerű, ritmikus gyakorlat)",
      "Odaadó, vallásos beállítódású gyakorlók",
      "Idősek, haldoklók és hozzátartozóik támogatása a hagyományon belül",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Kényszerbetegségben az ismétlés számolása kényszeres rituálévá válhat.",
        "Vallási meggyőződéssel ellentétes lehet; a gyakorlat vallási keretben értelmes.",
        "Hosszú, hangos kántálás hangszálterhelést okozhat.",
      ],
      safety: "Ha a számolás szorongást kelt, hagyd el, és egyszerűen, ritmikusan ismételj.",
    },
    practice: {
      posture: "Ülés, állás, járás vagy leborulások közben; templomban vagy otthoni oltár előtt.",
      duration: "Néhány perctől órákig; egyes hagyományokban 7 napos intenzív nienfo-elvonulás.",
      equipment: "Mala (108 szemes gyöngysor), opcionálisan fakalapács (mokugjo) a ritmushoz.",
      prerequisites: "Nincs; a hagyomány szerint hit és őszinteség.",
    },
    related: ["japa", "zikr", "jezus-ima"],
  },
  {
    slug: "zhiguan",
    number: 19,
    name: "Szamatha-vipasszaná a Tiantai és Tendai hagyományban (Zhiguan)",
    original: { text: "止觀 zhǐguān · 止観 shikan", language: "kínai · japán" },
    international: "Calming and Insight (Tiantai Zhiguan)",
    tradition: "mahajana-zen",
    lineage: "Tiantai (Kína) · Tendai (Japán)",
    categories: ["fokuszalt", "nyitott", "kontemplativ"],
    difficulty: 3,
    requiresInitiation: false,
    goals: ["fokusz", "onkutatas"],
    states: ["szetszort", "keresgelo"],
    summary:
      "Zhiyi 6. századi kínai mester rendszerezett meditációs útja, amely a nyugalmat (zhi) és a belátást (guan) egymásba fonódó, kiegyensúlyozandó képességként tanítja. Az előkészületektől (életmód, étkezés, alvás) a négy meditációs forma és a „háromszoros igazság” szemléléséig teljes rendszert ad.",
    history: {
      period: "6. század, Kína (Szuj-dinasztia) · Japánban a 9. századtól (Szaicsó)",
      figures: ["Zhiyi (538-597)", "Guanding", "Szaicsó (767-822)"],
      texts: ["Zhiyi: Mohe zhiguan (A nagy nyugalom és belátás)", "Zhiyi: Xiao zhiguan (Rövid nyugalom és belátás)", "Lótusz-szútra"],
      body: "Zhiyi, a Tiantai iskola alapítója az indiai meditációs irodalmat és a Lótusz-szútra tanítását egységes rendszerbe foglalta. A Xiao zhiguan rövid kézikönyv kezdőknek, a Mohe zhiguan monumentális, haladó mű.\n\nA japán Tendai a Hiei-hegyi kolostorban őrzi tovább; számos későbbi iskola (zen, Tiszta Föld, Nicsiren) alapítója itt tanult. A légzésszámlálás zen gyakorlata is a Tiantai kézikönyvekből ered.",
    },
    method: {
      anchor: "Változó: légzés, egy pont a testben, egy tanítás vagy maga a tudat; a „négy szamádhi” formája szerint.",
      body: "A Xiao zhiguan tíz előkészítő és gyakorlati lépést ír le: a külső feltételek rendezése, az érzéki vágyak mérséklése, az öt akadály elhagyása, a táplálkozás, az alvás, a test, a légzés és a tudat „szabályozása”, majd maga a nyugalom és belátás gyakorlása, és a meditációs nehézségek (pl. „démoni” látomások, betegségek) kezelése.\n\nA Mohe zhiguan „négy szamádhija” különböző formákat ír le: állandó ülés (90 nap), állandó járás (90 napos Amitábha-gyakorlat), félig ülés és félig járás (bűnbánati szertartás), valamint „sem ülés, sem járás” (meditáció minden tevékenységben). A belátás csúcsa a „háromszoros igazság” (üresség, konvencionális lét, középút) egyidejű szemlélése egyetlen gondolatpillanatban.",
      handling:
        "Zhiyi diagnosztikus szemlélete szerint ha a tudat tompa, a belátást kell erősíteni; ha szétszórt, a nyugalmat. A gondolatokat a gyakorló keletkezésükben vizsgálja: honnan jönnek, hová mennek.",
    },
    science: {
      body: "A Tiantai módszerre nincs célzott kutatás; komponensei (légzésszámlálás, fókuszált figyelem, nyitott monitorozás) jól vizsgáltak. A nyugalom és a belátás kiegyensúlyozásának elve megfelel a modern meditációkutatás két fő kategóriájának (fókuszált figyelem és nyitott monitorozás), amelyek eltérő agyi hálózatokat edzenek (Lutz és mtsai, 2008, Trends in Cognitive Sciences).",
      mechanisms: [
        "A fókuszált figyelem és a nyitott monitorozás kombinációja",
        "Életmódi keretek (alvás, táplálkozás) mint a gyakorlás alapja",
        "Metakognitív önszabályozás (tompaság és szétszórtság felismerése)",
      ],
      evidence: "nincs",
    },
    indications: [
      "Rendszerezett, teljes meditációs utat keresők",
      "Elmélyült gyakorlók, akik a nyugalmat és belátást egyensúlyban akarják fejleszteni",
      "A buddhista meditáció történeti-filozófiai tanulmányozása",
    ],
    contraindications: {
      level: "fokozott",
      items: [
        "A 90 napos intenzív formák (állandó ülés vagy járás) komoly fizikai és pszichés terhelést jelentenek, csak kolostori keretben.",
        "Pszichotikus előzmények esetén a látomásos élmények kezelése szakértelmet igényel.",
        "Krónikus betegségben az intenzív formák orvosi egyeztetést igényelnek.",
      ],
      safety: "A Xiao zhiguan szintű gyakorlás önállóan is végezhető, a Mohe zhiguan szerinti formák tanárt és közösséget igényelnek.",
    },
    practice: {
      posture: "Ülés (fél- vagy teljes lótusz), járás, a négy szamádhi szerint.",
      duration: "Napi 20-60 perctől a 90 napos intenzív gyakorlásig.",
      equipment: "Nem szükséges; a szertartásos formákhoz templomi környezet.",
      prerequisites: "Alapozó gyakorlás; a haladó formákhoz tanár.",
    },
    related: ["zazen-szuszokukan", "anapanaszati", "sine", "lhaktong"],
  },
];
