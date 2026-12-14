import type { GlossaryEntry } from "@/types/glossary";

/** A jóga hagyományának fogalmai (szövegek, a nyolc ág, a hatha-jóga szakszavai). */
export const JOGA: GlossaryEntry[] = [
  {
    slug: "a-joga-nyolc-aga",
    term: "A jóga nyolc ága",
    original: "aṣṭāṅga yoga",
    synonyms: ["astánga jóga (Patandzsali)", "nyolcágú jóga"],
    category: "joga",
    short:
      "Patandzsali Jóga-szútrájának gyakorlati útja: jáma (önmegtartóztatások), nijama (vállalások), ászana (ülés, testhelyzet), pránájáma (a légzés szabályozása), pratjáhára (az érzékek visszavonása), dháraná (összpontosítás), dhjána (meditáció), szamádhi (elmélyedés).",
    body:
      "A nyolc ág egymásra épül: az etikai alapoktól a test és a légzés rendezésén át a figyelem egyre finomabb gyakorlásáig vezet. Az utolsó három ágat Patandzsali együtt szamjamának nevezi.\n\nA Tudástár sorrendje ezt az ívet követi: az ászanák előkészítik a légzést, a légzés a meditációt. A Pattabhi Jois nevéhez kötődő „astanga vinyasa” mozgásos jógastílus nevét innen kölcsönözte, de az más.",
    related: ["jama-nijama", "aszana", "pranajama", "pratjahara", "dharana", "dhjana", "szamadhi", "joga-szutra"],
    match: ["nyolc ág*", "nyolcágú*"],
  },
  {
    slug: "jama-nijama",
    term: "Jáma és nijama",
    original: "yama, niyama",
    synonyms: ["jáma", "nijama", "ahimszá", "erkölcsi alapelvek"],
    category: "joga",
    short:
      "A jóga nyolc ágának első kettője. Az öt jáma a másokkal való viszonyt rendezi (erőszakmentesség, igazmondás, a nem-lopás, mértékletesség, a sóvárgás elengedése), az öt nijama az önmagunkhoz való viszonyt (tisztaság, elégedettség, önfegyelem, önismeret, odaadás).",
    body:
      "A jáma első és legismertebb eleme az ahimszá, az erőszakmentesség, amelyet a modern jógaoktatás gyakran a saját test tiszteletére is kiterjeszt: ne erőltesd a pózt fájdalomig.\n\nA hagyomány szerint ezek nem merev szabályok, hanem a gyakorlás alapjai, amelyek nélkül a meditáció nyugtalan marad.",
    related: ["a-joga-nyolc-aga", "joga-szutra"],
    match: ["jáma", "jámák*", "nijam*", "ahimszá*"],
  },
  {
    slug: "aszana",
    term: "Ászana",
    original: "āsana",
    synonyms: ["testhelyzet", "jógapóz", "ülés"],
    category: "joga",
    short:
      "Szó szerint ülés, ülőhely. Patandzsalinál a meditációs ülés, amely legyen szilárd és könnyű; a hatha-jógában a testhelyzetek összefoglaló neve.",
    body:
      "A Jóga-szútra egyetlen ászanát sem nevez meg, csak a minőségét írja le. A középkori hatha-jóga szövegei már több tucat testhelyzetet sorolnak fel, a mai jógaórák sokféle álló, hajlító és egyensúlyozó helyzete pedig nagyrészt a 20. században alakult ki.",
    related: ["a-joga-nyolc-aga", "hatha-joga", "drishti"],
    match: ["ászan*"],
  },
  {
    slug: "pranajama",
    term: "Pránájáma",
    original: "prāṇāyāma",
    synonyms: ["légzésszabályozás", "jógalégzés"],
    category: "joga",
    short:
      "A jóga nyolc ágának negyedike: a légzés tudatos szabályozása. A szó a prána (életerő, lélegzet) és az ájáma (kiterjesztés, megfékezés) szavakból áll.",
    body:
      "Patandzsalinál a pránájáma a be- és kilégzés folyamának szabályozása, különösen a légzés megállítása, megnyújtása és finomítása. A hatha-jóga szövegei konkrét technikákat írnak le, gyakran légzésvisszatartással (kumbhaka) és zárakkal (bandha).\n\nA modern kutatás a lassú, megnyújtott kilégzésű formák nyugtató hatását támasztja alá a legjobban.",
    related: ["prana", "kumbhaka", "bandha", "a-joga-nyolc-aga"],
    match: ["pránájám*"],
  },
  {
    slug: "pratjahara",
    term: "Pratjáhára",
    original: "pratyāhāra",
    synonyms: ["az érzékek visszavonása"],
    category: "joga",
    short:
      "A jóga nyolc ágának ötödike: az érzékek visszavonása a külső tárgyakról, ahogy a teknős behúzza a végtagjait. A külső figyelemtől a belső felé fordulás átmenete.",
    body:
      "A gyakorlatban nem az érzékelés kikapcsolását jelenti, hanem azt, hogy a hangok, a látvány és a testi ingerek nem rántják el a figyelmet. A jóga nidrá és sok relaxációs gyakorlat ezt a lépést gyakoroltatja.",
    related: ["dharana", "a-joga-nyolc-aga"],
    match: ["pratjáhár*"],
  },
  {
    slug: "dharana",
    term: "Dháraná",
    original: "dhāraṇā",
    synonyms: ["összpontosítás", "koncentráció"],
    category: "joga",
    short: "A jóga nyolc ágának hatodika: a figyelem egyetlen tárgyhoz kötése, például a légzéshez, egy hanghoz vagy egy képhez.",
    body:
      "A dháraná a szándékos összpontosítás erőfeszítése: a figyelem elkalandozik, észrevesszük, visszahozzuk. Amikor ez a visszahozás egyre kevesebb erőfeszítést igényel, a hagyomány szerint a dháraná dhjánába megy át.",
    related: ["dhjana", "szamadhi", "szamatha"],
    match: ["re:dháran[áa]\\p{L}*"],
  },
  {
    slug: "dhjana",
    term: "Dhjána",
    original: "dhyāna",
    synonyms: ["meditáció", "elmélyedés"],
    category: "joga",
    short:
      "A jóga nyolc ágának hetedike: a figyelem töretlen áramlása a tárgy felé. A szó a meditáció klasszikus neve; belőle ered a kínai csan és a japán zen iskola neve.",
    body:
      "Patandzsalinál a dhjána a dháraná folytatása: a figyelem már nem szakadozik. A buddhista hagyományban a rokon páli dzshána szó az elmélyedés meghatározott fokozatait jelöli.",
    related: ["dharana", "szamadhi", "dzshana"],
    match: ["re:dhján(?!abindu)\\p{L}*"],
  },
  {
    slug: "szamadhi",
    term: "Szamádhi",
    original: "samādhi",
    synonyms: ["elmélyedés", "egybeolvadás"],
    category: "joga",
    short:
      "A jóga nyolc ágának utolsója: olyan mély elmélyedés, amelyben a meditáló és a meditáció tárgya közötti különbség elhalványul.",
    body:
      "A hagyományok a szamádhinak sok fokozatát írják le. A Tudástár ezt a fogalmat hagyományos leírásként közli; a megélt tapasztalatról tudományosan keveset tudunk, és nem cél, amelyet sietve el kellene érni.",
    related: ["dhjana", "dharana", "a-joga-nyolc-aga"],
    match: ["szamádhi*"],
  },
  {
    slug: "hatha-joga",
    term: "Hatha-jóga",
    original: "haṭha yoga",
    synonyms: ["hatha"],
    category: "joga",
    short:
      "A jóga testre és légzésre épülő ága, amely a 11-15. század között jelent meg Indiában. Fő szövegei a Hatha-jóga-pradípiká és a Ghéranda-szamhitá.",
    body:
      "A hatha szó jelentése „erő, erőfeszítés”. A korai hatha-jóga a testhelyzetek mellett a légzésvisszatartásra, a zárakra (bandhák) és a pecsétekre (mudrák) épített. A mai jógaórák zöme hatha-jóga, de mozgássorai nagyrészt modernek.",
    related: ["aszana", "pranajama", "bandha", "mudra", "kundalini"],
    match: ["hatha-jóg*", "hatha"],
  },
  {
    slug: "joga-szutra",
    term: "Jóga-szútra",
    original: "Yogasūtra",
    synonyms: ["Patandzsali", "Pátandzsala-jóga-szútra"],
    category: "joga",
    short:
      "Patandzsali 195 tömör mondatból (szútrából) álló műve a jógáról, nagyjából az i. sz. 4-5. századból. A klasszikus jógafilozófia alapszövege.",
    body:
      "A mű második szútrája határozza meg a jógát: „a jóga az elme hullámzásainak (csitta-vritti) megfékezése”. A második és harmadik fejezet írja le a nyolc ágat.\n\nA keletkezés pontos ideje vitatott; a kutatók többsége ma a 4-5. század körülire teszi.",
    related: ["a-joga-nyolc-aga", "vritti", "jama-nijama"],
    match: ["Jóga-szútr*", "jógaszútr*", "Patandzsali*"],
  },
  {
    slug: "upanisadok",
    term: "Upanisadok",
    original: "upaniṣad",
    synonyms: ["upanisad"],
    category: "joga",
    short:
      "Az indiai filozófia ókori szövegei (a legrégebbiek nagyjából i. e. 800-500 körül), amelyek az én (átman) és a világ alapja (brahman) viszonyáról szólnak. Bennük jelenik meg először a légzés és a figyelem befelé fordításának gondolata.",
    body: "Több upanisad tárgyalja az Óm szótagot és a légzést mint a meditáció tárgyát. A védánta filozófia ezekre a szövegekre épül.",
    related: ["vedanta", "bhagavad-gita"],
    match: ["upanisad*"],
  },
  {
    slug: "bhagavad-gita",
    term: "Bhagavad-gítá",
    original: "Bhagavadgītā",
    synonyms: ["Gítá"],
    category: "joga",
    short:
      "A Mahábhárata eposz része, a hindu hagyomány egyik legismertebb szövege (nagyjából i. e. 2. század és i. sz. 2. század között). Krisna és Ardzsuna párbeszéde a cselekvés, a tudás és az odaadás jógájáról.",
    body: "A Gítá hatodik fejezete részletesen leírja a meditációs ülést: tiszta, nem túl magas és nem túl alacsony ülőhely, egyenes test, a figyelem befelé fordítása.",
    related: ["upanisadok", "bhakti"],
    match: ["Bhagavad"],
  },
  {
    slug: "tantra",
    term: "Tantra",
    original: "tantra",
    synonyms: ["tantrikus hagyomány"],
    category: "joga",
    short:
      "A középkori indiai vallási hagyományok (hindu és buddhista) széles áramlata, amely szertartásokkal, mantrákkal, vizualizációval és testközpontú gyakorlatokkal dolgozik.",
    body:
      "A hatha-jóga, a csakrák és a kundaliní tana is tantrikus gyökerű. A nyugati köznyelvben a tantra szót gyakran a szexualitással azonosítják; ez a hagyomány egy kis szeletének torz képe.",
    related: ["kundalini", "csakra", "mantra", "hatha-joga"],
    match: ["tantr*"],
  },
  {
    slug: "vedanta",
    term: "Védánta",
    original: "vedānta",
    synonyms: ["advaita védánta"],
    category: "joga",
    short: "Az upanisadokra épülő indiai filozófiai iskolák gyűjtőneve. Legismertebb ága az advaita (nem-kettősség) védánta, amely szerint az egyéni én és a világ alapja nem különbözik.",
    body: "Az önkutatás (például Ramana Maharsi „Ki vagyok én?” gyakorlata) és több nondualista meditáció ebből a hagyományból ered.",
    related: ["upanisadok", "bhagavad-gita"],
    match: ["védánt*"],
  },
  {
    slug: "kundalini",
    term: "Kundaliní",
    original: "kuṇḍalinī",
    synonyms: ["kundaliní-energia", "kundaliní-jóga"],
    category: "joga",
    short:
      "A tantrikus és hatha-jóga hagyományban a gerinc alján „feltekeredve alvó” erő, amely a gyakorlás során a központi csatornán felfelé emelkedik. A kundaliní-jóga ma egy 20. századi gyakorlati rendszer neve is.",
    body:
      "A kundaliní tana hagyományos, szimbolikus leírás; az adatlapok nem tudományos tényként közlik. A Yogi Bhajan által terjesztett kundaliní-jóga dinamikus légzésekre, mantrákra és testhelyzetekre épül.",
    known:
      "A „kundaliní-ébredés” néven leírt intenzív élmények (hőhullám, remegés, erős érzelmek, alvászavar) a szakirodalomban főleg esetleírásokból ismertek. Ilyen tünetek esetén a gyakorlás szüneteltetése és szakember bevonása javasolt; a jelenségnek nincs elfogadott élettani magyarázata.",
    related: ["tantra", "csakra", "nadi", "hatha-joga"],
    match: ["kundalin*"],
  },
  {
    slug: "prana",
    term: "Prána",
    original: "prāṇa",
    synonyms: ["életerő", "lélegzet"],
    category: "joga",
    short:
      "A jóga hagyományában a lélegzet és az életerő neve. A hatha-jóga szövegei szerint a csatornákban (nádík) áramlik, és a légzéssel befolyásolható.",
    body:
      "A prána hagyományos, nem élettani fogalom. A modern értelmezés a légzés, a keringés és az idegrendszer összjátékát látja benne; az adatlapok a hagyományos leírást és az élettani magyarázatot külön jelölik.",
    known:
      "A prána mint mérhető energia létezésére nincs tudományos bizonyíték, és nincs olyan műszer, amely kimutatná. Ami vizsgálható, az a légzőgyakorlatok hatása a légzésre, a szívritmusra, a vér gázösszetételére és az idegrendszerre. Ezek a hatások valósak, de nem a prána igazolásai.",
    related: ["pranajama", "nadi", "csakra"],
    match: ["re:prán[aá](?!j)\\p{L}*"],
  },
  {
    slug: "nadi",
    term: "Nádí",
    original: "nāḍī",
    synonyms: ["energiacsatorna", "idá", "pingalá", "szusumná"],
    category: "joga",
    short:
      "A hatha-jóga hagyományában a prána áramlási csatornái. A három legfontosabb a gerinc mentén futó központi szusumná, valamint a bal oldali idá és a jobb oldali pingalá.",
    body:
      "A váltott orrlyukas légzés hagyományos célja az idá és a pingalá kiegyensúlyozása. A nádí szimbolikus, anatómiailag nem azonosítható rendszer; az orrlyukak váltakozó dugulása (az orrciklus) viszont valós élettani jelenség.",
    known:
      "A nádíknak nincs anatómiai megfelelőjük: sem az idegek, sem az erek, sem a nyirokerek rendszerével nem azonosíthatók, bár ilyen párhuzamokat gyakran olvasni. Az orrciklus és a váltott orrlyukas légzés élettani hatásai kutathatók, és vannak rájuk kisebb vizsgálatok; ezek a légzésről szólnak, nem a nádík létezéséről.",
    related: ["prana", "csakra", "kundalini"],
    match: ["nádí*", "szusumn*", "pingal*"],
  },
  {
    slug: "csakra",
    term: "Csakra",
    original: "cakra",
    synonyms: ["energiaközpont"],
    category: "joga",
    short:
      "Szó szerint kerék. A tantrikus és hatha-jóga hagyományban a központi csatorna mentén elképzelt központok, amelyekhez szótagok, színek és képek tartoznak, és amelyekre a meditáció figyelmet irányíthat.",
    body:
      "A hagyományos szövegek eltérő számú csakrát írnak le; a ma elterjedt hétcsakrás rendszer és a szivárványszínek jórészt a 20. századi nyugati ezoterikus irodalomból származnak.\n\nAz adatlapok a csakrákat hagyományos meditációs tárgyként mutatják be.",
    known:
      "A csakráknak nincs anatómiai vagy élettani megfelelőjük; a gyakran emlegetett megfeleltetés a belső elválasztású mirigyekkel vagy idegfonatokkal utólagos értelmezés. Az, hogy a figyelem egy testtájra irányítása megváltoztatja az ott érzett érzeteket, viszont jól ismert.",
    related: ["nadi", "kundalini", "tantra"],
    match: ["re:csakr(?!ászan|aszan|aszamvar)\\p{L}*"],
  },
  {
    slug: "bandha",
    term: "Bandha",
    original: "bandha",
    synonyms: ["zár", "múla bandha", "uddijána bandha", "dzsálandhara bandha"],
    category: "joga",
    short:
      "Szó szerint zár, kötés. A hatha-jógában izommunkával létrehozott „zárak”: a gát- és medencefenék-zár (múla), a hasi zár (uddijána) és az állzár (dzsálandhara).",
    body:
      "A bandhákat a hagyomány főleg légzésvisszatartással együtt alkalmazza. Élettanilag a mellkasi és a hasűri nyomást, a vérnyomást és a szívritmust is befolyásolják.\n\nA bandhák helyes végzését tanártól érdemes tanulni; magas vérnyomásban, szívbetegségben, zöldhályogban, várandósság alatt és hasi műtét után kerülendők vagy csak szakember útmutatásával végezhetők.",
    related: ["kumbhaka", "mudra", "valsalva-manover", "pranajama"],
    match: ["re:bandh(?!ászan|asan)\\p{L}*", "re:múlabandh(?!ászan)\\p{L}*", "uddiján*", "dzsálandhar*"],
  },
  {
    slug: "mudra",
    term: "Mudrá",
    original: "mudrā",
    synonyms: ["pecsét", "kéztartás"],
    category: "joga",
    short:
      "Szó szerint pecsét. Kéz-, test- vagy szemtartás, amelyet a hagyomány a figyelem és a légzés irányítására használ. A hatha-jóga a bandhákat is a mudrák közé sorolja.",
    body:
      "A legismertebb kéztartás a hüvelyk- és mutatóujj összeérintése (dzsnyána mudrá). A Hatha-jóga-pradípiká harmadik fejezete tíz mudrát ír le, köztük a három fő zárat.",
    known:
      "A mudrák betegségekre gyakorolt hatásáról szóló állítások (például hogy egy kéztartás csökkenti a vérnyomást) nem igazoltak. Mint a figyelem horgonya és a testtartás része, a kéztartás segítheti az összeszedettséget.",
    related: ["bandha", "hatha-joga", "drishti"],
    match: ["re:mudr(?!ászan|asan)\\p{L}*"],
  },
  {
    slug: "drishti",
    term: "Drishti",
    original: "dṛṣṭi",
    synonyms: ["tekintetpont", "dristi"],
    category: "joga",
    short: "Szó szerint látás, tekintet. Az a pont, amelyre a jógagyakorlás vagy a meditáció közben a tekintet nyugszik, például az orrhegy, a szemöldökök köze vagy a köldök.",
    body:
      "A rögzített tekintet segíti az egyensúlyt és az összpontosítást. Az Ászanák Gyűjteménye minden testhelyzethez megadja a hagyományos tekintetpontot.",
    related: ["aszana", "mudra"],
    match: ["drisht*", "drist*", "tekintetpont*"],
  },
  {
    slug: "kumbhaka",
    term: "Kumbhaka",
    original: "kumbhaka",
    synonyms: ["légzésvisszatartás", "antar kumbhaka", "báhja kumbhaka"],
    category: "joga",
    short:
      "Légzésvisszatartás a pránájámában. Belégzés utáni (teltségi, antar) és kilégzés utáni (ürességi, báhja) formája van; a hagyomány szerint a pránájáma lényege.",
    body:
      "Rövid, könnyed visszatartás a legtöbb ember számára biztonságos. A hosszú, préseléssel vagy zárakkal végzett visszatartás viszont emeli a mellkasi nyomást és a vérnyomást, a túllégzés utáni visszatartás pedig hirtelen tudatvesztéshez vezethet.\n\nAz adatlapok a 4 másodperces vagy hosszabb tartásokat külön kockázati jelöléssel látják el.",
    related: ["pranajama", "bandha", "hiperkapnia", "valsalva-manover"],
    match: ["re:kumbhak(?!ászan|asan)\\p{L}*"],
  },
  {
    slug: "vritti",
    term: "Csitta-vritti",
    original: "citta-vṛtti",
    synonyms: ["vritti", "az elme hullámzásai"],
    category: "joga",
    short: "Az elme (csitta) hullámzásai, mozgásai (vritti). A Jóga-szútra szerint a jóga ezek megfékezése.",
    body:
      "Patandzsali öt fajtáját sorolja fel: a helyes megismerést, a tévedést, a képzeletet, az alvást és az emlékezést. A modern pszichológiai nyelv a gondolatok, a képzetek és az emlékek folyamatos áramlásáról beszél, amelyet a meditáció megfigyelhetővé tesz.",
    related: ["joga-szutra", "dharana"],
    match: ["vritti*", "csitta*", "citta*"],
  },
  {
    slug: "mantra",
    term: "Mantra",
    original: "mantra",
    synonyms: ["szent szótag", "ismételt hang"],
    category: "joga",
    short:
      "Szó szerint „az elme eszköze”. Ismételt szótag, szó vagy mondat, amelyet hangosan, suttogva vagy gondolatban ismételnek, a figyelem összeszedésére vagy odaadó gyakorlatként.",
    body:
      "A mantra a hindu, a buddhista, a szikh és a dzsain hagyományban is központi szerepű, és rokon gyakorlatai a keresztény és a szúfi hagyományban is megtalálhatók. A Mantrák Gyűjteménye csak nyílt, beavatás nélkül is tanított mantrákat közöl.",
    known:
      "Kutatások szerint a mantraismétlés csökkentheti a gondolati elkalandozást és a stresszt, hasonlóan más figyelemösszpontosító gyakorlatokhoz. A mantrák „rezgésének” különleges egészségi hatásáról szóló állítások nem igazoltak.",
    related: ["dzsapa", "kirtan", "bhakti"],
    match: ["mantr*"],
  },
  {
    slug: "dzsapa",
    term: "Dzsapa",
    original: "japa",
    synonyms: ["japa", "mantraismétlés", "málá"],
    category: "joga",
    short: "A mantra ismétlése, gyakran 108 szemű füzér (málá) segítségével. Hangosan, suttogva vagy gondolatban végezhető.",
    body: "A füzér szemeinek pergetése a figyelem horgonya, és egyben a számolást is átveszi. A legtöbb hagyomány a gondolatban végzett ismétlést tartja a legfinomabbnak.",
    related: ["mantra", "kirtan"],
    match: ["re:dzsap[aá]\\p{L}*"],
  },
  {
    slug: "kirtan",
    term: "Kírtan",
    original: "kīrtana",
    synonyms: ["kirtan", "közös mantraéneklés"],
    category: "joga",
    short: "Közös, felelgetős mantra- és dicsőítő ének, a bhakti (odaadás) hagyomány jellegzetes gyakorlata.",
    body: "Az előénekes egy sort énekel, a csoport megismétli; a tempó gyakran fokozatosan gyorsul, majd elcsendesedik. A közös éneklés a csoporttagok közötti összhang érzését is erősíti.",
    related: ["mantra", "bhakti", "dzsapa"],
    match: ["kírtan*", "kirtan*"],
  },
  {
    slug: "bhakti",
    term: "Bhakti",
    original: "bhakti",
    synonyms: ["odaadás", "bhakti-jóga"],
    category: "joga",
    short: "Odaadás, szeretetteljes elköteleződés egy istenség vagy a szent iránt. A bhakti-jóga a Bhagavad-gítá egyik fő útja.",
    body: "Gyakorlatai az éneklés (kírtan), a mantraismétlés, az ima és a szertartás. A középkori Indiában széles népi mozgalommá vált.",
    related: ["kirtan", "mantra", "bhagavad-gita"],
    match: ["re:bhakti(?!ved|vin)\\p{L}*"],
  },
  {
    slug: "krija",
    term: "Krijá",
    original: "kriyā",
    synonyms: ["kriya", "cselekvés", "tisztító gyakorlat"],
    category: "joga",
    short:
      "Szó szerint cselekvés, gyakorlat. Több jelentése van: a hatha-jógában a tisztító gyakorlatok (satkarma), a kundaliní-jógában egy-egy gyakorlatsor, a krijá-jógában pedig egy meghatározott technikai rendszer.",
    body: "A szó pontos jelentését mindig az adott hagyomány adja meg; az adatlapok ezért a hagyomány nevével együtt használják.",
    related: ["hatha-joga", "kundalini"],
    match: ["krijá*", "kriya*"],
  },
  {
    slug: "szadhana",
    term: "Szádhana",
    original: "sādhana",
    synonyms: ["napi gyakorlás", "spirituális gyakorlat"],
    category: "joga",
    short: "A rendszeres, elkötelezett gyakorlás neve az indiai hagyományokban: az a mindennapi út, amelyet valaki a céljáért jár.",
    body: "A szádhana hangsúlya a rendszerességen van, nem a teljesítményen: a hagyomány szerint a napi rövid, de kitartó gyakorlás többet ér az alkalmankénti hosszúnál.",
    related: ["a-joga-nyolc-aga"],
    match: ["szádhan*"],
  },
  {
    slug: "guru",
    term: "Guru",
    original: "guru",
    synonyms: ["mester", "tanító"],
    category: "joga",
    short: "Tanító, szellemi vezető az indiai hagyományokban. A szó jelentése „súlyos, nehéz”, átvitt értelemben „tiszteletre méltó”.",
    body:
      "Sok hagyományban a tudás személyes átadása (beavatás) a gurutól a tanítványhoz történik; ezért egyes mantrák és technikák nem nyilvánosak. A guru és tanítvány viszonyában visszaélések is előfordultak; a modern jógaoktatás a tanár iránti tiszteletet a tanítvány önállóságával egyensúlyozza.",
    related: ["mantra", "szadhana"],
    match: ["re:guru(?:k|t|ja|já\\p{L}+|nak|val|hoz|tól|ról|ként|jóga|i)?(?![\\p{L}])", "guru-jóga"],
  },
];
