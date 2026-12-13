import type { Meditation } from "@/types/meditation";

/** K. Keresztény kontemplatív és hészükhaszta hagyomány (89–95.) */
export const kereszteny: Meditation[] = [
  {
    slug: "jezus-ima",
    number: 88,
    name: "Jézus-ima (hészükhazmus)",
    original: { text: "Προσευχὴ τοῦ Ἰησοῦ · ἡσυχασμός (hészükhaszmosz)", language: "görög" },
    international: "Jesus Prayer · Hesychasm",
    tradition: "kereszteny",
    lineage: "Ortodox kereszténység, athoszi szerzetesi hagyomány",
    categories: ["mantra", "sziv"],
    difficulty: 2,
    requiresInitiation: false,
    goals: ["stressz", "erzelmi", "egzisztencialis"],
    states: ["tulporgott", "keresgelo", "onkritikus"],
    summary:
      "Az „Uram, Jézus Krisztus, Isten Fia, könyörülj rajtam, bűnösön” ima szüntelen ismétlése, a hagyomány szerint a légzéssel összekapcsolva és a „szívbe süllyesztve”. A keleti keresztény szerzetesség központi gyakorlata, amelynek célja a belső csend (hészükhia) és a szüntelen ima.",
    history: {
      period: "Sivatagi atyák (4-5. század) · Athosz, 13-14. század (Palamasz Szent Gergely)",
      figures: ["Diadokhosz Phótikéi", "Hészükhaszta Nikephorosz", "Palamasz Szent Gergely (1296-1359)", "Szent Hegyi Nikodémosz", "Paisios hegyi atya"],
      texts: ["Philokalia (1782)", "Egy orosz zarándok elbeszélései (19. század)", "Palamasz Gergely: A szent hészükhaszták védelmében", "1Tesszalonika 5:17 („Szüntelenül imádkozzatok”)"],
      body: "A rövid, ismételt ima gyakorlata a 4-5. századi egyiptomi és palesztinai sivatagi atyáktól ered. A 13-14. században az Athosz-hegyi szerzetesek a „pszichoszomatikus módszerrel” egészítették ki: lehajtott fej, a tekintet a szív felé fordítva, lassú légzés. A gyakorlatot vita övezte, amelyben Palamasz Gergely védte meg, és az ortodox egyház elfogadta.\n\nA Philokalia (szövegantológia, 1782) és az Egy orosz zarándok elbeszélései (19. század) tette széles körben ismertté.",
    },
    method: {
      anchor: "Az ima szavai, a légzés és a szív helye.",
      body: "A gyakorló egy csotkival (gyapjúból csomózott imafüzér) a kezében ismétli az imát, kezdetben szóban, lassan, figyelmesen. Idővel az ima belsővé válik (a „szellem imája”), végül a hagyomány szerint a „szív imájává”, amely magától, szüntelenül zajlik.\n\nA pszichoszomatikus módszer szerint a gyakorló alacsony zsámolyon ül, állát a mellkasára hajtja, tekintetét a szív felé fordítja, lassítja a légzését, és belégzéskor az ima első felét („Uram, Jézus Krisztus, Isten Fia”), kilégzéskor a második felét („könyörülj rajtam, bűnösön”) mondja. A hagyomány hangsúlyozza a lelki vezető (sztarec) szükségességét.",
      handling:
        "A gondolatokat (logiszmoi) a gyakorló nem követi és nem vitatkozik velük, hanem az ima nevével „elűzi” őket; a hagyomány a gondolatok fokozatos kialakulásának részletes lélektanát írja le.",
    },
    science: {
      body: "Bernardi és munkatársai (2001, BMJ) a rózsafüzér és más ismétlődő imák recitálásakor a légzés kb. percenként 6-ra lassulását és a baroreflex-érzékenység növekedését mérték, ami a Jézus-ima légzéshez kötött formájára is érvényes lehet. Magára a Jézus-imára kevés empirikus vizsgálat van.\n\nA vallási gyakorlatok hatását a hit, a közösség és a jelentésadás is befolyásolja.",
      mechanisms: [
        "Légzéshez kötött ismétlés: lassú légzés, nagyobb HRV",
        "Verbális horgony: a gondolatok kiszorítása",
        "Vallási jelentésadás, bizalom",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Keresztény hívők imaéletének elmélyítése",
      "Szorongás, nyugtalanság a hit keretében",
      "Szüntelen ima, belső csend keresése",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Vallási kényszerbetegségben (szkrupulozitás) a „bűnös” szó ismétlése és az ismétlésszám kényszeres önvádat erősíthet.",
        "A pszichoszomatikus testtartás (lehajtott fej) nyaki problémáknál fájdalmat okozhat.",
        "A hagyomány szerint a légzéstechnika lelki vezető nélkül nem ajánlott.",
      ],
      safety: "A légzést ne erőltesd; az ima lényege a figyelmes, alázatos jelenlét, nem a technika.",
    },
    practice: {
      posture: "Ülés alacsony zsámolyon lehajtott fejjel, állás vagy bármely tevékenység.",
      duration: "Napi 15-60 perc csendes ima; a hagyományban szüntelenül.",
      equipment: "Csotki (imafüzér, 33, 50 vagy 100 csomóval).",
      prerequisites: "Keresztény hit; a hagyományban lelki vezető.",
    },
    related: ["kozpontosito-ima", "zikr", "nienfo-nembutsu"],
  },
  {
    slug: "kozpontosito-ima",
    number: 89,
    name: "Központosító ima (Centering Prayer)",
    original: { text: "Centering Prayer", language: "angol" },
    international: "Centering Prayer",
    tradition: "kereszteny",
    lineage: "Katolikus trappista hagyomány (Szent József Apátság, Spencer)",
    categories: ["nyitott", "kontemplativ"],
    difficulty: 1,
    requiresInitiation: false,
    goals: ["stressz", "egzisztencialis", "erzelmi"],
    states: ["ragodo", "tulporgott", "keresgelo"],
    summary:
      "Csendes, szótlan imamódszer, amelyben a gyakorló egy választott „szent szóval” jelzi Isten jelenléte iránti nyitottságát, és ha gondolatokba merül, a szóval szelíden visszatér. A cél nem a gondolatok kiürítése, hanem az elengedés és a csendes jelenlét.",
    history: {
      period: "1970-es évek, Egyesült Államok",
      figures: ["Thomas Keating (1923-2018)", "M. Basil Pennington", "William Meninger"],
      texts: ["Thomas Keating: Open Mind, Open Heart (1986)", "M. Basil Pennington: Centering Prayer (1980)", "A nemtudás felhője (14. század)"],
      body: "A II. vatikáni zsinat után Thomas Keating apát és társai a Massachusetts állambeli Szent József Apátságban arra kerestek választ, hogyan lehetne a keresztény kontemplatív hagyományt (különösen A nemtudás felhője szemléletét) a keleti meditáció iránt érdeklődő fiataloknak elérhetővé tenni.\n\nA módszert a Contemplative Outreach szervezet terjeszti világszerte, Magyarországon is működnek csoportjai.",
    },
    method: {
      anchor: "Egy rövid, szabadon választott „szent szó” (pl. Isten, Jézus, szeretet, béke), amely a szándékot jelképezi, nem a figyelem tárgya.",
      body: "Keating négy irányelve: válassz egy szent szót mint az Isten jelenléte és működése iránti nyitottság jelképét; ülj kényelmesen, csukott szemmel, és csendben idézd fel a szót; ha gondolatokba merülsz, nagyon szelíden térj vissza a szent szóhoz; az ima végén néhány percig maradj csendben, csukott szemmel.\n\nA „gondolat” itt minden észlelést jelent: érzést, képet, emléket, tervet. A szent szó nem mantra, amelyet folyamatosan ismételni kell, hanem csak akkor kerül elő, amikor a gyakorló észreveszi, hogy elsodródott.",
      handling:
        "A gondolatokra nem válaszol, sem elutasítással, sem követéssel; Keating hasonlata szerint úgy engedi el őket, mint a folyón úszó hajókat. A felszínre kerülő érzelmi tartalmakat az „isteni terápia” részének tekinti.",
    },
    science: {
      body: "A központosító imára kevés, főként kis mintás vizsgálat van, amelyek csökkent stresszt és jobb jóllétet írtak le; a módszer szerkezete a nyitott monitorozás és az elfogadás-alapú gyakorlatokhoz hasonló. A gondolatok elengedése a dezcentrálás mechanizmusával írható le.",
      mechanisms: [
        "Elengedés és elfogadás: a gondolatokra adott reakciók csökkenése",
        "Dezcentrálás",
        "Vallási jelentésadás, bizalom",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Keresztény hívők kontemplatív imája",
      "Rágódás, túlgondolás",
      "Egyszerű, napi gyakorlatot keresők",
    ],
    contraindications: {
      level: "alap",
      items: [
        "A csendes ülés során felszínre kerülő érzelmek traumatúlélőknél felkavaróak lehetnek.",
        "Súlyos depresszióban a hosszú, csendes ülés felerősítheti a negatív gondolatokat.",
        "Vallási keretben értelmes; nem hívőknek a szekuláris formák ajánlottak.",
      ],
      safety: "Ha nehéz érzések jelentkeznek, ne erőltesd a csendet; beszélj lelki vezetővel vagy szakemberrel.",
    },
    practice: {
      posture: "Kényelmes ülés, csukott szemmel.",
      duration: "20 perc, naponta kétszer.",
      equipment: "Időzítő.",
      prerequisites: "Nincs.",
    },
    related: ["nemtudas-felhoje", "jezus-ima", "lectio-divina"],
  },
  {
    slug: "nemtudas-felhoje",
    number: 90,
    name: "A nemtudás felhője kontempláció",
    original: { text: "The Cloud of Unknowing", language: "középangol" },
    international: "Cloud of Unknowing Contemplation",
    tradition: "kereszteny",
    lineage: "14. századi angol misztika, apofatikus teológia",
    categories: ["nondualis", "kontemplativ"],
    difficulty: 3,
    requiresInitiation: false,
    goals: ["onkutatas", "egzisztencialis"],
    states: ["keresgelo"],
    summary:
      "Egy ismeretlen 14. századi angol szerző kép- és fogalommentes (apofatikus) szemlélődése, amelyben a gyakorló minden gondolatot a „feledés felhője” alá helyez, és egy rövid szóval, „vágyakozó szeretettel” fordul Isten felé, aki a „nemtudás felhőjében” rejlik.",
    history: {
      period: "14. század második fele, Anglia",
      figures: ["Ismeretlen szerző (feltehetően karthauzi szerzetes)", "Pszeudo-Dionüsziosz Areopagitész", "Walter Hilton", "Julian of Norwich (kortárs)"],
      texts: ["A nemtudás felhője", "A személyes tanács könyve (ugyanattól a szerzőtől)", "Pszeudo-Dionüsziosz: A misztikus teológia"],
      body: "A mű egy fiatal szerzetesnek írt útmutató, amely Pszeudo-Dionüsziosz 6. századi apofatikus teológiáján alapul: Isten nem ismerhető meg fogalmakkal, csak szeretettel. A szerző szerint „Istent szeretettel elérhetjük és megtarthatjuk, gondolattal soha”.\n\nA 20. században a központosító ima módszerének egyik fő forrása lett.",
    },
    method: {
      anchor: "Egy rövid, egyszótagú szó (a szöveg szerint pl. „Isten” vagy „szeretet”), amely a vágyakozó szeretet „nyílvesszője” a felhő felé.",
      body: "A gyakorló minden gondolatot, képet, még a jámbor gondolatokat is a „feledés felhője” alá helyezi, maga és a teremtett dolgok közé. Maga és Isten között a „nemtudás felhője” van, amelyet nem a gondolkodás, hanem a „vágyakozó szeretet éles nyílvesszője” hatol át.\n\nA szerző egy rövid szó használatát tanácsolja, amelyet a gyakorló a szívében tart, és amellyel minden felmerülő gondolatot „lesújt”. A gyakorlás türelmet igényel; a szerző a sötétség és a szárazság időszakait is leírja.",
      handling:
        "Ha gondolat jelenik meg, a gyakorló a rövid szóval válaszol, és nem kezd vele vitába; a szerző szerint ha a gondolat megkérdezi, mit keres, egyetlen szóval feleljen: Istent.",
    },
    science: {
      body: "Erre a gyakorlatra nincs célzott kutatás. Az apofatikus, kép- és fogalommentes szemlélődés a non-duális tudatosság és a tárgy nélküli figyelem kutatásaival rokon. A rövid szó használata a mantra- és a központosító ima-gyakorlatokhoz hasonló horgonyfunkciót tölt be.",
      mechanisms: [
        "Fogalmi feldolgozás csökkenése",
        "Rövid verbális horgony",
        "Vallási motiváció, vágyakozó szándék",
      ],
      evidence: "nincs",
    },
    indications: [
      "Keresztény kontemplatív gyakorlók",
      "Fogalmi gondolkodáson túli imát keresők",
      "Az apofatikus teológia tapasztalati megismerése",
    ],
    contraindications: {
      level: "alap",
      items: [
        "A sötétség és a szárazság időszakai depresszióra hajlamos személyeknél kétségbeesést kelthetnek.",
        "Deperszonalizációra hajlamosaknál a fogalmak teljes elengedése destabilizálhat.",
        "Vallási keretben értelmes.",
      ],
      safety: "Lelki vezetővel, a mű saját figyelmeztetéseit is figyelembe véve (a szerző kifejezetten óv a túlzott testi erőlködéstől).",
    },
    practice: {
      posture: "Kényelmes ülés.",
      duration: "20-60 perc.",
      equipment: "Nem szükséges.",
      prerequisites: "Keresztény imaélet, lelki vezető ajánlott.",
    },
    related: ["kozpontosito-ima", "neti-neti", "sikantaza"],
  },
  {
    slug: "lectio-divina",
    number: 91,
    name: "Lectio divina (szent olvasás)",
    original: { text: "Lectio divina (lectio · meditatio · oratio · contemplatio)", language: "latin" },
    international: "Lectio Divina",
    tradition: "kereszteny",
    lineage: "Bencés és karthauzi szerzetesi hagyomány",
    categories: ["kontemplativ"],
    difficulty: 1,
    requiresInitiation: false,
    goals: ["egzisztencialis", "erzelmi", "onkutatas"],
    states: ["keresgelo", "ragodo"],
    summary:
      "Egy szentírási szakasz lassú, imádságos olvasása négy lépcsőben: olvasás (lectio), elmélkedés (meditatio), ima (oratio) és csendes szemlélődés (contemplatio). A szöveg nem információ, hanem megszólítás, amelyre a gyakorló személyesen válaszol.",
    history: {
      period: "Ókeresztény atyák (3-4. század) · Szent Benedek regulája (6. század) · II. Guigó (12. század)",
      figures: ["Órigenész", "Nursiai Szent Benedek", "II. Guigó karthauzi perjel", "XVI. Benedek pápa"],
      texts: ["Szent Benedek regulája (48. fejezet)", "II. Guigó: A szerzetesek létrája (Scala claustralium, kb. 1150)", "Dei Verbum (II. vatikáni zsinat)"],
      body: "Szent Benedek regulája a napirend részévé tette a szent olvasást. II. Guigó karthauzi perjel a 12. században a „szerzetesek létrájaként” írta le a négy fokozatot: „Az olvasás keresi, az elmélkedés megtalálja, az ima kéri, a szemlélődés megízleli az örök élet édességét.”\n\nA 20. században a II. vatikáni zsinat után a laikusok körében is elterjedt; ma szekuláris formában (pl. versekkel) is alkalmazzák.",
    },
    method: {
      anchor: "Egy rövid szentírási szakasz, majd egy szó vagy mondat, amely megszólította a gyakorlót.",
      body: "Lectio: a gyakorló lassan, többször, akár hangosan elolvassa a szakaszt, és figyeli, melyik szó vagy mondat „szólítja meg”. Meditatio: ezt a szót ismételgeti, ízlelgeti, és elmélkedik azon, mit jelent számára most, az életében. Oratio: személyes imában válaszol Istennek arra, amit a szöveg felébresztett benne (hála, kérés, bánat). Contemplatio: szavak nélkül, csendben pihen Isten jelenlétében.\n\nA lépcsők nem merev sorrendek; a gyakorló szabadon mozoghat köztük. Csoportos formában a résztvevők megoszthatják a megszólító szót.",
      handling:
        "Az elkalandozó gondolatokat a gyakorló a kiválasztott szóhoz való visszatéréssel kezeli; a felmerülő érzelmeket az ima anyagaként Isten elé viszi.",
    },
    science: {
      body: "A lectio divinára nincs célzott kontrollált kutatás. Az elmélyült, lassú olvasás és a személyes jelentésadás a reflektív írás és az értelemkeresés pszichológiai kutatásaival rokon. A vallási részvétel általános kutatásai szerint az imaélet a jóllét és a remény érzésével járhat.",
      mechanisms: [
        "Lassú, elmélyült olvasás: fenntartott figyelem",
        "Személyes jelentésadás, értelemkeresés",
        "Vallási kapcsolat és bizalom",
      ],
      evidence: "nincs",
    },
    indications: [
      "Keresztény hívők imaélete",
      "Élethelyzeti kérdések, döntések előtti elmélyülés",
      "Csoportos lelki beszélgetés",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Vallási kényszerbetegségben egyes szövegek önvádat erősíthetnek.",
        "Vallási sérelmekkel (pl. egyházi bántalmazás) küzdőknél a szövegek felkavaróak lehetnek.",
        "Kizárólag vallási keretben értelmes ebben a formában; szekuláris változat versekkel lehetséges.",
      ],
      safety: "Válassz rövid, számodra biztonságos szöveget; ha egy szakasz nehéz érzést kelt, beszéld meg lelki vezetővel.",
    },
    practice: {
      posture: "Kényelmes ülés.",
      duration: "20-45 perc.",
      equipment: "Szentírás.",
      prerequisites: "Nincs.",
    },
    related: ["ignaci-szemlelodes", "kozpontosito-ima", "hitbonenut"],
  },
  {
    slug: "ignaci-szemlelodes",
    number: 92,
    name: "Ignáci imaginatív szemlélődés és examen",
    original: { text: "Exercitia spiritualia · contemplatio · examen", language: "latin, spanyol" },
    international: "Ignatian Contemplation · Daily Examen",
    tradition: "kereszteny",
    lineage: "Jezsuita lelkiség (Loyolai Szent Ignác)",
    categories: ["vizualizacios", "kontemplativ"],
    difficulty: 2,
    requiresInitiation: false,
    goals: ["egzisztencialis", "erzelmi", "onkutatas"],
    states: ["keresgelo", "onkritikus"],
    summary:
      "Loyolai Szent Ignác Lelkigyakorlatainak két kulcsgyakorlata: az evangéliumi jelenetekbe való belehelyezkedés az érzékek belső alkalmazásával („a hely megjelenítése”), és a napi lelkiismeret-vizsgálat (examen), amely hálával és figyelemmel tekint végig a napon.",
    history: {
      period: "16. század (a Lelkigyakorlatok kiadása: 1548)",
      figures: ["Loyolai Szent Ignác (1491-1556)", "Faber Szent Péter", "Anthony de Mello", "Ferenc pápa"],
      texts: ["Loyolai Szent Ignác: Lelkigyakorlatok", "Loyolai Szent Ignác: Önéletrajz (A zarándok)", "Anthony de Mello: Szádhaná (keleti elemekkel)"],
      body: "Loyolai Ignác baszk nemes egy háborús sebesülés utáni lábadozás során tért meg, és saját belső tapasztalatai alapján írta meg a Lelkigyakorlatokat, egy négyhetes (harminc napos) elvonulási programot. Társaival megalapította a Jézus Társaságot (jezsuitákat).\n\nA Lelkigyakorlatok ma is a jezsuita lelkiség alapja; a hétköznapi életben végzett, több hónapos változat (19. annotáció szerinti lelkigyakorlat) is elterjedt.",
    },
    method: {
      anchor: "Egy evangéliumi jelenet, amelyet a gyakorló érzékeivel belülről megjelenít; az examenben a nap eseményei.",
      body: "Az imaginatív szemlélődésben a gyakorló elolvas egy jelenetet (pl. a vihar lecsendesítése), majd megjeleníti a helyet: mit lát, hall, szagol, érint. Belép a jelenetbe, mint résztvevő vagy szemlélő, és figyeli, mi történik benne, milyen vágyak, érzések ébrednek. A végén személyes beszélgetéssel (colloquium) zárja.\n\nAz examen napi 10-15 perces gyakorlat öt lépésben: Isten jelenlétének tudatosítása; hála a nap ajándékaiért; a nap végignézése, figyelve az érzelmekre (vigasztalás és vigasztalanság); a hibák és mulasztások őszinte felismerése; és remény a következő napra.",
      handling:
        "Ignác „szellemek megkülönböztetése” tanítása szerint a gyakorló figyeli, mely belső mozgások visznek közelebb Istenhez (vigasztalás), és melyek távolítanak (vigasztalanság), és döntéseit ezek alapján hozza.",
    },
    science: {
      body: "Az ignáci gyakorlatokra kevés empirikus vizsgálat van. Az examen hálaadó eleme rokon a hálanapló kutatásaival, amelyek a jóllét mérsékelt javulását mutatták (Emmons és McCullough, 2003, Journal of Personality and Social Psychology). Az imaginatív szemlélődés a vezetett képzelet és a mentális szimuláció pszichológiai kutatásaival rokon.",
      mechanisms: [
        "Hála és pozitív visszatekintés",
        "Vezetett képzelet, érzelmi bevonódás",
        "Önreflexió és döntéstámogatás",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Keresztény hívők lelki élete, döntés előtt álló élethelyzetek",
      "Napi önreflexió és hála gyakorlása (examen)",
      "Képi gondolkodású gyakorlók",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Vallási kényszerbetegségben az examen önvádló bűnkereséssé válhat; a hangsúly a hálán legyen.",
        "Traumatúlélőknél egyes jelenetek (pl. szenvedéstörténet) felkavaróak lehetnek.",
        "A harmincnapos zárt lelkigyakorlat intenzív élmény; tapasztalt kísérő szükséges.",
      ],
      safety: "A hosszabb lelkigyakorlatokat mindig lelki kísérővel végezd.",
    },
    practice: {
      posture: "Kényelmes ülés vagy térdelés.",
      duration: "Szemlélődés 30-60 perc; examen 10-15 perc este.",
      equipment: "Szentírás, napló.",
      prerequisites: "Nincs; a teljes lelkigyakorlathoz kísérő.",
    },
    related: ["lectio-divina", "jezus-ima", "rain"],
  },
  {
    slug: "kereszteny-meditacio-john-main",
    number: 93,
    name: "Keresztény meditáció John Main szerint (Maranatha)",
    original: { text: "Christian Meditation · Maranatha (arámi: מרנא תא)", language: "angol · arámi" },
    international: "Christian Meditation (John Main, WCCM)",
    tradition: "kereszteny",
    lineage: "John Main bencés szerzetes és a Keresztény Meditáció Világközössége (WCCM, Laurence Freeman)",
    categories: ["mantra", "kontemplativ"],
    difficulty: 2,
    requiresInitiation: false,
    goals: ["stressz", "fokusz", "egzisztencialis"],
    states: ["ragodo", "szetszort", "keresgelo"],
    summary:
      "Napi kétszer 20-30 perces csendes ülés, amelyben a gyakorló egyetlen imaszót, a „Maranatha” (arámi: Jöjj, Uram!) kifejezést ismétli négy egyenlő szótagban, figyelmesen és hűségesen, a gondolatok elengedésével. John Main bencés szerzetes a sivatagi atyák hagyományából elevenítette fel az 1970-es években.",
    history: {
      period: "1970-es évek, London és Montréal; a gyökerek a 4-5. századi sivatagi atyákig nyúlnak",
      figures: ["John Main OSB (1926-1982)", "Laurence Freeman OSB (1951)", "Johannes Cassianus (kb. 360-435)", "Szvámi Szatjánanda (Main első tanítója Malajziában)"],
      texts: [
        "Johannes Cassianus: Collationes (Beszélgetések), 10. fejezet",
        "J. Main: Word into Silence (1980)",
        "J. Main: Moment of Christ (1984)",
      ],
      body: "John Main ír származású brit diplomataként Malajziában ismerkedett meg a mantra-meditációval egy hindu szerzetes tanítványaként. Később bencés szerzetes lett, és Cassianus 5. századi írásaiban fedezte fel, hogy a sivatagi atyák egyetlen rövid ima szüntelen ismétlését tanították. Ebből a felismerésből alakította ki a keresztény meditáció egyszerű gyakorlatát, és az 1970-es években Londonban, majd Montréalban kezdett meditációs csoportokat.\n\nHalála után tanítványa, Laurence Freeman 1991-ben megalapította a Keresztény Meditáció Világközösségét (WCCM), amelynek több mint száz országban vannak heti csoportjai, Magyarországon is.",
    },
    method: {
      anchor: "Az imaszó: „Ma-ra-na-tha”, négy egyenlő hangsúlyú szótagban, belsőleg ismételve.",
      body: "A gyakorló egyenes gerinccel, nyugodtan ül, behunyja a szemét, és belsőleg, csendben elkezdi ismételni az imaszót. A szótagok egyenletesek, a ritmus lassú, sokan a légzéshez kapcsolják, de ez nem kötelező. Main útmutatása szerint az ismétlés egyszerű és hűséges: a gyakorló a szót hallgatja, nem gondolkodik a jelentésén, és nem vár semmilyen élményt.\n\nA gyakorlat ajánlott ideje reggel és este 20-30 perc. A heti csoportok rövid tanítással, közös csenddel és rövid beszélgetéssel telnek.",
      handling:
        "Main szerint a gondolatok, képek, sőt a jámbor gondolatok is elengedendők: a gyakorló minden elkalandozás után egyszerűen visszatér az imaszóhoz. A szegénység lelkületét hangsúlyozza: a csendben semmit nem kell elérni.",
    },
    science: {
      body: "A John Main-féle keresztény meditációról csak kis mintás vizsgálatok készültek (például iskolai programokban és idősotthonokban), ezért a bizonyíték előzetes. A mantra-alapú meditációk metaanalízisei (Lynch és mtsai, 2018) a stressz és a szorongás csökkenését mutatják, a vizsgálatok minősége vegyes.",
      mechanisms: [
        "Egyetlen szó ismétlése: a kalandozó gondolatok csökkenése",
        "Lassú, egyenletes ritmus: a légzés lassulása",
        "Rendszeres napi csend és közösségi keret",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Keresztény hitben élőknek, akik szótlan, csendes imát keresnek",
      "Napi rendszeres meditációs gyakorlat kialakítása",
      "Stressz, szétszórtság",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Vallási kényszerbetegségben az ismétlés kényszeres rituálévá válhat.",
        "Súlyos depresszióban a csendes ülés önmagában nem kezelés.",
        "Pszichotikus zavar vagy disszociáció esetén hosszabb csendes elvonulás csak orvosi egyeztetéssel.",
      ],
      safety: "A gyakorlat egyszerű; a heti csoport és a lelki kísérés segít a rendszerességben.",
    },
    practice: {
      posture: "Egyenes ülés széken, párnán vagy imazsámolyon.",
      duration: "Reggel és este 20-30 perc.",
      equipment: "Nem szükséges.",
      prerequisites: "Nincs.",
    },
    related: ["kozpontosito-ima", "jezus-ima", "nemtudas-felhoje"],
  },
  {
    slug: "taize-enek",
    number: 94,
    name: "Taizé-ének és csendes ima",
    original: { text: "Prière de Taizé · chants de Taizé", language: "francia" },
    international: "Taizé Prayer · Taizé Chant",
    tradition: "kereszteny",
    lineage: "A taizéi ökumenikus szerzetesközösség (Roger testvér, 1940)",
    categories: ["mantra", "kontemplativ"],
    difficulty: 1,
    requiresInitiation: false,
    goals: ["stressz", "erzelmi", "egzisztencialis"],
    states: ["ragodo", "tulporgott", "kimerult"],
    summary:
      "Rövid, sokszor ismételt, egyszerű dallamú énekek, amelyeket a közösség addig énekel, amíg a szöveg „magától” imádkozik, majd hosszabb közös csend követ. A franciaországi Taizé ökumenikus szerzetesközösségének imamódja; ma világszerte, Magyarországon is sok templomban gyakorolják.",
    history: {
      period: "1940-ben alapított közösség; az énekek az 1970-es évektől",
      figures: ["Roger testvér (Roger Schutz, 1915-2005)", "Jacques Berthier (zeneszerző, 1923-1994)", "Joseph Gelineau SJ (1920-2008)"],
      texts: [
        "Chants de Taizé (énekgyűjtemény, számos nyelven, magyarul is)",
        "Roger testvér: Taizéi regula (1952)",
      ],
      body: "Roger testvér a második világháború idején telepedett le a burgundiai Taizé faluban, ahol menekülteket bújtatott, majd ökumenikus szerzetesközösséget alapított protestáns és katolikus testvérekből. Az 1970-es évektől egyre több fiatal érkezett, és a sokféle nyelvű zarándokok közös imájához egyszerű, ismétlődő énekekre volt szükség.\n\nJacques Berthier zeneszerző Joseph Gelineau jezsuitával együtt alkotta meg a rövid, kánonszerű vagy ismétlődő énekek repertoárját, latin és sok más nyelvű szövegekkel. Az énekek a sivatagi atyák rövid imáinak és a régi egyházi litániáknak a hagyományát folytatják.",
    },
    method: {
      anchor: "Egy rövid bibliai vagy liturgikus mondat, egyszerű dallamon, sokszor ismételve; majd a közös csend.",
      body: "Egy taizéi imaóra énekekkel kezdődik, amelyek mindegyike egy-két mondatból áll (például „Ubi caritas”, „Bleibet hier”, „Confitemini Domino”), és több percig ismétlődik. Ezt zsoltár, rövid bibliai olvasmány követi, majd 5-10 perces közös csend, végül könyörgések és újabb énekek. A félhomályos, gyertyákkal, ikonokkal díszített tér és a földön ülés a nyugodt hangulat része.\n\nAz ismétlés célja, hogy a szöveg belsővé váljon: az ima után is „tovább szól” a gyakorlóban, a hétköznapokban.",
      handling:
        "Az elkalandozó gondolatokat az ének ritmusa és a közösség hangja szelíden visszahozza. A csendben a gyakorló belsőleg tovább ismételheti az utolsó énekszöveget.",
    },
    science: {
      body: "A taizéi imára nincs célzott kutatás. A közös éneklés vizsgálataiban (Vickhoff és mtsai, 2013) az énekesek légzése és szívritmusa összehangolódott, a lassú, ismétlődő dallamok a szívritmus-változékonyságot növelték. A közösségi éneklés a társas kötődést és a jóllétet is erősíti.",
      mechanisms: [
        "Hosszú, éneklő kilégzés: paraszimpatikus aktiváció",
        "A szívritmus összehangolódása közös éneklés során",
        "Ismétlődő szöveg: a figyelem megnyugvása",
        "Közösségi összetartozás",
      ],
      evidence: "nincs",
    },
    indications: [
      "Csendes, közösségi imát keresőknek, felekezettől függetlenül",
      "Akiknek a hosszú néma ülés nehéz, és az ének segít elcsendesedni",
      "Stressz, magány, a közösség iránti vágy",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Gégebetegség, hangszálpanasz esetén énekelj halkan, vagy csak hallgasd az éneket.",
        "Ha a vallási tartalom fájdalmas emlékeket idéz, a gyakorlás nem kötelező; elég a csendben jelen lenni.",
        "A hosszú földön ülésnél válassz széket, ha ízületi panaszod van.",
      ],
      safety: "Biztonságos közösségi gyakorlat; a csend részét a saját tempódban töltheted.",
    },
    practice: {
      posture: "Ülés a földön, imazsámolyon vagy széken.",
      duration: "Egy imaóra 45-60 perc, benne 5-10 perc csend.",
      equipment: "Énekfüzet.",
      prerequisites: "Nincs.",
    },
    related: ["lectio-divina", "kereszteny-meditacio-john-main", "jezus-ima"],
  },
  {
    slug: "rozsafuzer",
    number: 118,
    name: "Rózsafüzér-ima (szemlélődő recitáció)",
    original: { text: "Rosarium Virginis Mariae", language: "latin" },
    international: "The Rosary · Contemplative Recitation",
    tradition: "kereszteny",
    lineage: "Római katolikus egyház (domonkos hagyomány; mai formájában a 15-16. századtól)",
    categories: ["mantra", "kontemplativ"],
    difficulty: 1,
    requiresInitiation: false,
    goals: ["stressz", "fokusz", "egzisztencialis"],
    states: ["tulporgott", "ragodo", "szetszort"],
    summary:
      "A katolikus hagyomány ismétlő imája: a gyakorló egy szemekből álló füzéren számolja az Üdvözlégy és a Miatyánk ismétléseit, miközben Jézus és Mária életének egy-egy eseményét (titkát) szemléli. A ritmikus recitáció a légzést is lelassítja. Közösségben és egyedül is imádkozzák.",
    history: {
      period: "12-13. századtól; mai formájában a 15-16. századtól",
      figures: ["Alanus de Rupe (domonkos szerzetes, 15. század)", "V. Piusz pápa (1569)", "II. János Pál pápa (2002)"],
      texts: [
        "V. Piusz: Consueverunt Romani Pontifices (1569)",
        "II. János Pál: Rosarium Virginis Mariae apostoli levél (2002)",
        "Bernardi és mtsai: Effect of rosary prayer and yoga mantras on autonomic cardiovascular rhythms (BMJ, 2001)",
      ],
      body: "A középkorban az írástudatlan hívek a szerzetesek 150 zsoltárát 150 Üdvözléggyel helyettesítették, és ezeket csomókon vagy szemeken számolták. A domonkos rend a 15. században terjesztette el a mai formát, amelyet V. Piusz pápa 1569-ben rögzített.\n\n2002-ben II. János Pál a három hagyományos titoksor (örvendetes, fájdalmas, dicsőséges) mellé a világosság titkait is hozzáadta, és apostoli levelében a rózsafüzért kifejezetten szemlélődő imaként írta le.",
    },
    method: {
      anchor: "Az ima szavai és az ujjak alatt haladó szemek, a háttérben egy-egy titok szemlélése.",
      body: "A gyakorló a keresztnél és a nagy szemeknél a Hiszekegyet, a Miatyánkot és a Dicsőséget mondja, a kis szemeknél tízszer az Üdvözlégyet (ez egy tized). Minden tized előtt megnevezi a titkot, például Jézus születését, és a recitáció alatt csendben ezt az eseményt szemléli.\n\nA teljes rózsafüzér öt tizedből áll. A szavak ritmusa, a szemek tapintása és a belső kép együtt tartja a figyelmet.",
      phases: [
        { name: "Bevezetés", description: "Kereszt, Hiszekegy, egy Miatyánk, három Üdvözlégy, Dicsőség." },
        { name: "Öt tized", description: "Minden tized: a titok megnevezése, Miatyánk, tíz Üdvözlégy, Dicsőség." },
        { name: "Lezárás", description: "Záró ima és rövid csend." },
      ],
      handling:
        "Ha a figyelem elkalandozik, a gyakorló nem kezdi újra, hanem a következő szemnél visszatér a szavakhoz és a titokhoz.",
    },
    science: {
      body: "Bernardi és munkatársai (2001, BMJ) azt találták, hogy a latin nyelvű Üdvözlégy recitálásakor a légzés percenként kb. hat ciklusra lassul, és ez erősíti a szívritmus- és vérnyomás-ingadozás összehangolódását (baroreflex), hasonlóan a jógamantrákhoz. A vizsgálat kicsi és laboratóriumi; a hosszabb távú hatást nem mérte.",
      mechanisms: [
        "A recitáció ritmusa kb. 6/perces légzést ad, amely a baroreflex érzékenységét növeli",
        "Az ismétlés és a tapintás lehorgonyozza a figyelmet",
        "A szemlélt események értelmi és érzelmi keretet adnak",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Hívő keresztényeknek csendes, ismétlő ima",
      "Nyugtalanság, rágódás oldása ritmikus recitációval",
      "Közösségi ima családban, gyülekezetben",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Vallási gyakorlat: hívőknek szól, a hagyomány keretében.",
        "Kényszeres tünetek esetén a pontos számolás szorongást erősíthet; ilyenkor lelkivezetővel vagy szakemberrel érdemes beszélni.",
        "Súlyos depresszióban az ima nem helyettesíti az orvosi kezelést.",
      ],
      safety: "Nincs jó vagy rossz tempó; ha fáradt vagy, egy tized is elég.",
    },
    practice: {
      posture: "Ülve, térdelve vagy séta közben.",
      duration: "Egy tized kb. 3-5 perc, a teljes rózsafüzér 15-20 perc.",
      equipment: "Rózsafüzér (de az ujjakon is számolható).",
      prerequisites: "A hagyományos imák ismerete.",
    },
    related: ["jezus-ima", "lectio-divina", "japa"],
  },
  {
    slug: "kveker-csend",
    number: 119,
    name: "Kvéker csendes istentisztelet (várakozó csend)",
    original: { text: "Meeting for Worship · expectant waiting", language: "angol" },
    international: "Quaker Silent Worship",
    tradition: "kereszteny",
    lineage: "Barátok Vallásos Társasága (kvékerek; George Fox, 17. század, Anglia)",
    categories: ["nyitott", "kontemplativ"],
    difficulty: 2,
    requiresInitiation: false,
    goals: ["egzisztencialis", "onkutatas", "stressz"],
    states: ["tulporgott", "keresgelo"],
    summary:
      "A kvékerek istentisztelete előírt szöveg, pap és ének nélküli közös csend, amelyben a résztvevők a „belső világosságra” figyelnek. Ha valaki úgy érzi, megszólítást kapott, röviden szól, majd a csend folytatódik. A csend nem üresség, hanem figyelmes várakozás.",
    history: {
      period: "1650-es évektől, Anglia; ma világszerte",
      figures: ["George Fox (1624-1691)", "Margaret Fell (1614-1702)", "Robert Barclay (1648-1690)"],
      texts: [
        "Robert Barclay: Apology for the True Christian Divinity (1676)",
        "Quaker Faith & Practice (a brit kvékerek gyűjteménye, folyamatosan frissítve)",
      ],
      body: "George Fox a 17. századi angol polgárháború idején azt tanította, hogy minden emberben ott van Isten világossága, ezért nincs szükség papra és előírt szertartásra. Követői csendben gyűltek össze, és megvárták, amíg valakit a lélek szólásra indít.\n\nA hagyomány ma is él, és a kvékerek csendes összejövetelei a kontemplatív ima egyik legrégebbi közösségi formáját őrzik.",
    },
    method: {
      anchor: "A közös csend és a belső figyelem a „belső világosság” felé.",
      body: "A résztvevők körben vagy egymással szemben ülnek, és csendben maradnak. Mindenki a maga módján csendesíti el a gondolatait, és figyelmesen várakozik. Ha valaki úgy érzi, hogy mondanivalója a közösségnek szól, feláll, röviden beszél, majd újra csend következik; a felszólalásokra nem válaszolnak, nem vitatkoznak.\n\nAz összejövetel kézfogással zárul.",
      handling:
        "Ha a gondolatok elárasztanak, a résztvevő nem harcol velük; a csend közös, és nem kell teljesítenie benne semmit.",
    },
    science: {
      body: "Magáról a kvéker istentiszteletről nincs kontrollált vizsgálat. A közös csendben végzett, nyitott figyelmű gyakorlás a csendes, kontemplatív imák és a nyitott figyelmű meditációk elveit követi.",
      mechanisms: [
        "A közös csend csökkenti a külső ingereket, és teret ad a belső figyelemnek",
        "A közösségi keret és a rituális rend társas biztonságot ad",
      ],
      evidence: "nincs",
    },
    indications: [
      "Közösségi, kötetlen kontemplatív gyakorlás",
      "Belső tisztázás, döntés előtti csend",
      "Feszültség oldása a hétköznapi zajból kilépve",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Vallási közösség gyakorlata, nyitott a vendégek előtt, de a hagyomány keretében.",
        "Traumánál a hosszú, strukturálatlan csend nyugtalanságot kelthet; nyitott szemmel, a térre figyelve könnyebb.",
        "Súlyos szorongásban a csendes közösségi helyzet eleinte megterhelő lehet.",
      ],
      safety: "A csend közös, de bárki bármikor kinyithatja a szemét, vagy kiléphet.",
    },
    practice: {
      posture: "Kényelmes ülés körben.",
      duration: "Hagyományosan kb. 60 perc, hetente.",
      equipment: "Nem szükséges.",
      prerequisites: "Nincs; vendégként is részt lehet venni.",
    },
    related: ["kozpontosito-ima", "taize-enek", "valasztas-nelkuli-tudatossag"],
  },
  {
    slug: "visio-divina",
    number: 120,
    name: "Visio divina (szemlélődés képpel)",
    original: { text: "Visio divina", language: "latin" },
    international: "Visio Divina · Sacred Seeing",
    tradition: "kereszteny",
    lineage: "Keresztény képszemlélődés (az ortodox ikonhagyomány és a lectio divina mai, képi változata)",
    categories: ["kontemplativ", "vizualizacios"],
    difficulty: 1,
    requiresInitiation: false,
    goals: ["fokusz", "egzisztencialis", "erzelmi"],
    states: ["szetszort", "ragodo", "keresgelo"],
    summary:
      "A lectio divina mintájára épülő szemlélődés, amelyben szöveg helyett egy kép, ikon vagy szent ábrázolás áll a középpontban. A gyakorló lassan, többször ránéz, megfigyeli, mi ragadja meg, és ebből ima, majd csend lesz. Nyitott szemmel végezhető, ezért sokaknak könnyebb, mint a csukott szemű meditáció.",
    history: {
      period: "az ikontisztelet ókori-középkori gyökereitől; mai formájában a 20. század végétől",
      figures: ["Damaszkuszi Szent János (ikonteológia, 8. század)", "Henri Nouwen (Behold the Beauty of the Lord, 1987)"],
      texts: [
        "Damaszkuszi Szent János: Három beszéd a szent képek védelmében (8. század)",
        "Henri Nouwen: Behold the Beauty of the Lord: Praying with Icons (1987)",
      ],
      body: "A keleti egyház az ikonokat „ablaknak” tekinti, amelyen át a hívő szemlélődve imádkozik; Damaszkuszi Szent János a képrombolás idején ezt a felfogást védte meg. Nyugaton a 20. század végén a lectio divina négy lépését alkalmazták képekre, és a módszer visio divina néven terjedt el lelkigyakorlatokon.\n\nHenri Nouwen ikonokról írt elmélkedései sokakat vezettek ehhez a gyakorlathoz.",
    },
    method: {
      anchor: "Egy kép, ikon vagy szent ábrázolás, nyitott szemmel szemlélve.",
      body: "A gyakorló csendben leül a kép elé, és először csak hagyja, hogy a szeme bejárja. Másodszorra megfigyeli, melyik részlet ragadja meg, és annál időzik. Harmadszorra megkérdezi magától, mit kelt benne ez a részlet, és ezt imában kimondja. Végül a kép előtt csendben marad, szavak nélkül.\n\nA lépéseket nem kell mereven követni; a hangsúly a lassú, figyelmes nézésen van.",
      phases: [
        { name: "Nézés", description: "A kép lassú, teljes bejárása szemmel." },
        { name: "Időzés", description: "A megragadó részletnél maradás." },
        { name: "Ima", description: "A felkeltett gondolat vagy érzés kimondása." },
        { name: "Csend", description: "Szavak nélküli jelenlét a kép előtt." },
      ],
      handling:
        "Ha a gondolatok elkalandoznak, a tekintet visszatér a képhez, akár ugyanahhoz a részlethez.",
    },
    science: {
      body: "A visio divináról nincs önálló vizsgálat. A nyitott szemű, egy tárgyra irányuló szemlélődés az összpontosító meditációk elvét követi; a látvány tartós követése a figyelmet a jelenhez köti.",
      mechanisms: [
        "A látvány külső horgonyt ad, amely csökkenti a belső rágódást",
        "A lassú nézés és a csend mérsékli a stresszaktivációt",
        "A kép érzelmi tartalma személyes elmélkedést indít",
      ],
      evidence: "nincs",
    },
    indications: [
      "Kontemplatív ima hívőknek, egyedül vagy csoportban",
      "Akinek a csukott szemű meditáció nehéz, nyitott szemű lehetőség",
      "Elmélkedés, belső tisztázás egy kép segítségével",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Vallási gyakorlat: hívőknek szól, a hagyomány keretében.",
        "Ha egy kép nyugtalanító emlékeket idéz fel, válassz másikat, vagy hagyd abba.",
        "Súlyos depresszióban nem helyettesíti az orvosi kezelést.",
      ],
      safety: "Válassz olyan képet, amely biztonságot és nyugalmat ad.",
    },
    practice: {
      posture: "Kényelmes ülés a kép előtt.",
      duration: "10-20 perc.",
      equipment: "Kép, ikon vagy reprodukció.",
      prerequisites: "Nincs.",
    },
    related: ["lectio-divina", "ignaci-szemlelodes", "trataka"],
  },
];
