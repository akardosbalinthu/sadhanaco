import type { CategoryId, Difficulty, CautionLevel, EvidenceLevel, GoalId, LevelId, StateId, TraditionId } from "@/types/meditation";

/** A hagyományvonalak leírása (a szűrőhöz és a hagyomány-áttekintőhöz). */
export const TRADITIONS: Record<
  TraditionId,
  { letter: string; label: string; short: string; region: string; era: string; description: string }
> = {
  theravada: {
    letter: "A",
    label: "Théraváda buddhizmus",
    short: "Théraváda",
    region: "Srí Lanka, Mianmar, Thaiföld, Laosz, Kambodzsa",
    era: "Kr. e. 5. század (páli kánon) · mai formájában a 19-20. századi meditációs megújulás",
    description:
      "A „vének tanítása” a buddhizmus legrégebbi fennmaradt iskolája. Meditációs rendszere a páli kánonra és Buddhaghósza Viszuddhimaggájára épül: a nyugalom (szamatha) és a belátás (vipasszaná) két pillérén áll. A modern mindfulness-mozgalom nagy része innen ered.",
  },
  "mahajana-zen": {
    letter: "B",
    label: "Mahájána és zen (csan, szon, thien)",
    short: "Mahájána és zen",
    region: "Kína, Japán, Korea, Vietnám",
    era: "Kr. u. 5-13. század",
    description:
      "A kelet-ázsiai mahájána iskolák a gyakorlás egyszerűségét és a közvetlen felismerést hangsúlyozzák. Ide tartozik a csan (japánul zen) két fő ága, a Szótó és a Rinzai, a Tiszta Föld odaadó gyakorlata és a Tiantai rendszerezett meditációs tanítása.",
  },
  tibeti: {
    letter: "C",
    label: "Tibeti buddhizmus (vadzsrajána) és dzogcsen",
    short: "Tibeti buddhizmus",
    region: "Tibet, Himalája, Mongólia",
    era: "Kr. u. 8. századtól",
    description:
      "A tibeti hagyomány a nyugalmi és belátás-meditációt tantrikus módszerekkel egészíti ki: vizualizációval, mantrával, finom testi (csatorna- és szél-) gyakorlatokkal, valamint a mahámudrá és a dzogcsen közvetlen, non-duális megközelítésével. Sok gyakorlat tanári átadáshoz kötött.",
  },
  bon: {
    letter: "D",
    label: "Bön",
    short: "Bön",
    region: "Tibet, Zhang Zhung (Nyugat-Tibet), Nepál",
    era: "a buddhizmus tibeti megjelenése előtti gyökerek · rendszerezett formában a 11. századtól",
    description:
      "Tibet saját szellemi hagyománya, amely a buddhizmussal kölcsönhatásban alakult. Önálló dzogcsen-vonalakat őriz (A-khrid, Zhang Zhung Nyan Gyud), valamint kidolgozott légzés- és mozgásgyakorlatokat (Tsa Lung, Trul Khor).",
  },
  "hindu-joga": {
    letter: "E",
    label: "Hindu, jógikus, védántikus és tantrikus hagyományok",
    short: "Jóga, védánta, tantra",
    region: "Indiai szubkontinens",
    era: "a védikus kortól (Kr. e. 2. évezred) a 20. századig",
    description:
      "Rendkívül sokszínű csoport: Patandzsali klasszikus jógája, a hatha-jóga légző- és figyelemtechnikái, a mantra-gyakorlat, az advaita védánta önkutatása és a kasmíri saivizmus tantrikus meditációi. Közös bennük a figyelem befelé fordítása és a tudat természetének vizsgálata.",
  },
  dzsain: {
    letter: "F",
    label: "Dzsain szemlélődő hagyomány",
    short: "Dzsain hagyomány",
    region: "India (Gudzsarát, Rádzsasztán, Karnátaka)",
    era: "Mahávíra korától (Kr. e. 6-5. század) a 20. századi megújulásig",
    description:
      "A dzsain hagyomány középpontjában az erőszakmentesség (ahimszá), a kiegyensúlyozottság és a lélek megtisztítása áll. Meditációs gyakorlatai a napi számájikától, a kiegyensúlyozottság időszakától a 20. században rendszerezett prékszá dhjánáig terjednek. A gyakorlatok erkölcsi fogadalmakkal és szerzetesi fegyelemmel együtt értelmezendők.",
  },
  szikh: {
    letter: "G",
    label: "Szikh hagyomány",
    short: "Szikh hagyomány",
    region: "Pandzsáb (India, Pakisztán), ma világszerte",
    era: "Guru Nának (1469-1539) tanításától",
    description:
      "A szikh vallás Guru Nának és utódai tanítására épül, szent könyve a Guru Granth Száhib. A szemlélődő gyakorlat központja Isten nevének emlékezete (nám szimran), egyénileg és a gurdvárák közös énekében (kírtan), a becsületes munkával és a megosztással együtt.",
  },
  osho: {
    letter: "H",
    label: "Osho aktív és katarzis-alapú meditációi",
    short: "Osho aktív meditációk",
    region: "India (Púna), később világszerte",
    era: "1970-es évektől",
    description:
      "Rajneesh Chandra Mohan (Osho) módszerei azzal a feltevéssel indulnak, hogy a modern ember számára a csendes ülés gyakran túl nehéz, ezért előbb intenzív mozgással, légzéssel, hangadással vagy érzelmi kifejezéssel kell levezetni a felgyűlt feszültséget. A fázisok végén mindig csend és megfigyelés következik. Több technika fizikailag és érzelmileg megterhelő.",
  },
  taoista: {
    letter: "I",
    label: "Taoista és kínai kontemplatív hagyományok",
    short: "Taoista hagyomány",
    region: "Kína",
    era: "Kr. e. 4. századtól (Zsuang-ce) a Tang- és Szung-kori belső alkímiáig",
    description:
      "A taoista meditáció az erőfeszítés nélküliséget (wu wei), a természetes folyamatokhoz való igazodást és a test-tudat egységét hangsúlyozza. Gyakorlatai között a tárgy nélküli üléstől az álló csikungig és a belső alkímiáig sok minden megtalálható; a hagyományos kínai orvoslás fogalomrendszerét használják.",
  },
  szufi: {
    letter: "J",
    label: "Szúfizmus (iszlám misztika)",
    short: "Szúfizmus",
    region: "Közel-Kelet, Közép-Ázsia, Anatólia, Észak-Afrika, Dél-Ázsia",
    era: "Kr. u. 8-9. századtól",
    description:
      "Az iszlám belső, misztikus útja. A gyakorlás középpontjában Isten emlékezete (dzikr), a szív figyelme és a rendek (tarikák) által őrzött közösségi szertartások állnak. A technikák mindig vallási keretben, tanítómester (sejk) vezetésével értelmezendők.",
  },
  kereszteny: {
    letter: "K",
    label: "Keresztény kontempláció és hészükhazmus",
    short: "Keresztény kontempláció",
    region: "Bizánc, Athosz, Nyugat-Európa, Észak-Amerika",
    era: "a 4. századi sivatagi atyáktól a 20. századi megújulásig",
    description:
      "A keresztény misztika az imát a szóbeli kéréstől a csendes, szótlan jelenlétig vezeti. Keleten a hészükhazmus (szívima), nyugaton a szent olvasás, az ignáci lelkigyakorlatok és az apofatikus (kép nélküli) kontempláció hagyománya él. Mindegyik vallási, kapcsolati keretben értelmezi a csendet.",
  },
  kabbala: {
    letter: "L",
    label: "Zsidó misztika (kabbala, haszidizmus)",
    short: "Zsidó misztika",
    region: "Spanyolország, Itália, Kelet-Európa, Izrael",
    era: "a 13. századi prófétai kabbalától a 18-19. századi haszidizmusig",
    description:
      "A zsidó meditatív hagyomány a héber betűk, az isteni nevek és a személyes ima köré szerveződik. Az elvonult, őszinte belső párbeszédtől az intellektuális elmélyülésen át az extatikus betűkombinációkig terjed, mindig a vallási törvény és közösség keretében.",
  },
  szekularis: {
    letter: "M",
    label: "Modern szekuláris, pszichológiai és idegtudományi megközelítések",
    short: "Szekuláris és klinikai",
    region: "Észak-Amerika, Európa",
    era: "1950-es évektől",
    description:
      "A 20. század második felétől a kontemplatív technikákat vallási keretükből kiemelve, standardizált protokollokba rendezték és klinikailag vizsgálták. Ide tartoznak a mindfulness-alapú programok, a traumainformált testtudati módszerek és a légzés autonóm hatásait célzó gyakorlatok. Ez a terület a legjobban kutatott.",
  },
};

export const TRADITION_ORDER: TraditionId[] = [
  "theravada",
  "mahajana-zen",
  "tibeti",
  "bon",
  "hindu-joga",
  "dzsain",
  "szikh",
  "osho",
  "taoista",
  "szufi",
  "kereszteny",
  "kabbala",
  "szekularis",
];

export const CATEGORIES: Record<CategoryId, { label: string; description: string }> = {
  fokuszalt: {
    label: "Fókuszált figyelem (szamatha)",
    description: "A figyelem egyetlen tárgyon tartása (légzés, pont, kép, szó); az elkalandozás észrevétele és visszatérés.",
  },
  nyitott: {
    label: "Nyitott monitorozás (vipasszaná)",
    description: "A tapasztalat folyamatos, ítélkezésmentes megfigyelése, bármi jelenik is meg; a hangsúly a jelenségek változásán van.",
  },
  sziv: {
    label: "Szív- és együttérzés-alapú",
    description: "Jóindulat, együttérzés és öröm szándékos kiművelése önmagunk és mások iránt.",
  },
  mantra: {
    label: "Mantra és hangalapú",
    description: "Szó, szótag, név vagy hang ismétlése, kimondva vagy belül, illetve belső hangok hallgatása.",
  },
  szomatikus: {
    label: "Szomatikus, mozgásos, katarzis-alapú",
    description: "A test, a mozgás, a légzés vagy az érzelmi kifejezés mint a figyelem és a szabályozás eszköze.",
  },
  vizualizacios: {
    label: "Vizualizációs, energia-alapú",
    description: "Belső képek, fény, finom testi központok és áramlások felidézése a hagyomány saját fogalmaival.",
  },
  nondualis: {
    label: "Non-duális, önkutatás",
    description: "A megfigyelő és a megfigyelt szétválasztásának vizsgálata, a tudatosság természetének közvetlen felismerése.",
  },
  kontemplativ: {
    label: "Kontemplatív, reflektív",
    description: "Szöveg, téma vagy élethelyzet tudatos, elmélyült szemlélése (halál, múlandóság, szent szöveg, saját élet).",
  },
};

export const LEVELS: Record<LevelId, { label: string; description: string }> = {
  kezdo: { label: "Kezdő", description: "Előképzettség nélkül, önállóan is biztonsággal elkezdhető." },
  kozephalado: { label: "Középhaladó", description: "Rendszeres alapgyakorlás után ajánlott, tanári útmutatással a legjobb." },
  halado: { label: "Haladó", description: "Megalapozott gyakorlást, sokszor beavatást vagy képzett tanár folyamatos kíséretét igényli." },
};

/** Az 1–5-ös nehézségmérő fokozatai. */
export const DIFFICULTY: Record<Difficulty, { label: string; description: string }> = {
  1: { label: "Kezdő", description: "Előzmény nélkül, önállóan is biztonsággal elkezdhető, rövid gyakorlással is működik." },
  2: { label: "Könnyű", description: "Kezdőknek is való, de rendszeres gyakorlással mélyül; némi útmutatás hasznos." },
  3: { label: "Középhaladó", description: "Alapozó gyakorlás után ajánlott; hosszabb ülést, kitartást vagy erősebb élményeket hozhat." },
  4: { label: "Haladó", description: "Megalapozott gyakorlást és képzett tanár útmutatását igényli; intenzív lehet." },
  5: { label: "Leghaladóbb", description: "Évek gyakorlása, sokszor beavatás és folyamatos tanári kíséret mellett végzendő." },
};

export const GOALS: Record<GoalId, string> = {
  stressz: "Stresszcsökkentés",
  fokusz: "Fókusz, koncentráció",
  feszultsegoldas: "Feszültségoldás, katarzis",
  erzelmi: "Érzelmi egyensúly",
  egyutterzes: "Együttérzés, kapcsolódás",
  onkutatas: "Önkutatás, belátás",
  alvas: "Alvás, mély pihenés",
  testtudat: "Testtudat",
  egzisztencialis: "Elmúlás, értelem, egzisztenciális kérdések",
};

export const EVIDENCE: Record<EvidenceLevel, { label: string; description: string }> = {
  eros: {
    label: "Erős bizonyíték",
    description: "Több randomizált kontrollált vizsgálat és metaanalízis támasztja alá a fő hatásokat.",
  },
  mersekelt: {
    label: "Mérsékelt bizonyíték",
    description: "Van kontrollált kutatás, de kevés, kis mintás vagy vegyes eredményű; vagy a rokon technikák kutatásából következtethetünk.",
  },
  elozetes: {
    label: "Előzetes bizonyíték",
    description: "Esettanulmányok, kis pilotvizsgálatok, élettani mérések; a hatások valószínűek, de nem igazoltak.",
  },
  nincs: {
    label: "Nincs célzott kutatás",
    description: "Magára a technikára nincs érdemi vizsgálat; a leírt mechanizmusok a hasonló gyakorlatok kutatásából származó, óvatos következtetések.",
  },
};

export const CAUTION: Record<CautionLevel, { label: string; description: string }> = {
  alap: {
    label: "Általános óvatosság",
    description: "A legtöbb ember számára biztonságos; a felsorolt helyzetekben érdemes módosítani vagy szakemberrel egyeztetni.",
  },
  fokozott: {
    label: "Fokozott óvatosság",
    description: "Erős élményeket vagy élettani hatásokat válthat ki; képzett tanárral, fokozatosan ajánlott.",
  },
  magas: {
    label: "Magas kockázatú, felügyeletet igényel",
    description: "Intenzív légzési, fizikai vagy pszichés terhelés. Csak egészséges felnőtteknek, tapasztalt vezetővel, a kizáró okok gondos átgondolása után.",
  },
};

/** Az idegrendszeri állapot alapú ajánló állapotai. */
export const STATES: Record<
  StateId,
  { label: string; feeling: string; direction: string; why: string; caution?: string }
> = {
  tulporgott: {
    label: "Túlpörgött, feszült",
    feeling: "Gyors szívverés, felületes légzés, nyugtalanság, nehéz leállni.",
    direction: "Lassú, hosszú kilégzésű légzés, testközpontú, megnyugtató gyakorlatok.",
    why: "A lassú, kb. percenként 6 légvételes ritmus és a hosszabb kilégzés a paraszimpatikus (vagális) szabályozást erősíti, a szívritmus-variabilitás nő. A test felől érkező biztonságjelzés gyorsabban hat, mint a gondolatok átkeretezése.",
    caution: "Ilyenkor a hosszú, csendes ülés vagy az erőltetett koncentráció ronthat a helyzeten: kezdd rövid, mozgással vagy légzéssel.",
  },
  befagyott: {
    label: "Tompa, lefagyott, elfojtott",
    feeling: "Energiahiány, elszakadtság a testtől, „semmit sem érzek”, vagy bent rekedt düh, sírás.",
    direction: "Mozgás, ritmus, hangadás, fokozatos aktiválás: séta, csikung, lassú tánc, dúdolás. Ha a test érzékelése tompa vagy távoli, nyitott szemmel, a környezetedre is figyelve gyakorolj. Intenzív, katarzis-alapú módszert csak tapasztalt vezetővel, élő alkalmon próbálj ki.",
    why: "A népszerű, de élettani részleteiben vitatott polivagális modell szerint a dorzális vagális „lefagyásból” a szimpatikus mobilizáción át vezet az út a nyugodt jelenlét felé. A ritmikus mozgás és a hangadás aktivál, majd a csendes szakaszban a rendszer természetesen lecsillapodhat.",
    caution: "Ha a lefagyás traumához kötődik, vagy disszociációra hajlamos vagy, ne intenzív katarzissal kezdj: traumainformált szakember segítségével, apró lépésekben (titrálás, ingázás) haladj.",
  },
  ragodo: {
    label: "Rágódó, túlgondoló",
    feeling: "Körbejáró gondolatok, aggódás, belső monológ, amely nem áll le.",
    direction: "Nyitott monitorozás, címkézés, a gondolatok mint mentális események megfigyelése.",
    why: "A rágódás az alapértelmezett hálózat (DMN) fokozott, önreferenciális működéséhez köthető. A gondolatok megfigyelése és megnevezése (dezcentrálás) csökkenti azonosulásunkat velük; ezt a mechanizmust az MBCT-kutatások támogatják.",
    caution: "Súlyos depressziós epizódban a csendes, befelé forduló gyakorlás felerősítheti a rágódást: ilyenkor szakember kísérete javasolt.",
  },
  szetszort: {
    label: "Szétszórt, nehezen fókuszál",
    feeling: "Ugráló figyelem, gyakori elkalandozás, sok félbehagyott dolog.",
    direction: "Fókuszált figyelem egyetlen, egyszerű tárgyon: légzésszámlálás, vizuális pont, mantra.",
    why: "A fókuszált figyelem gyakorlása a figyelmi hálózatokat (dorzolaterális prefrontális kéreg, elülső cinguláris kéreg) edzi: az elkalandozás észrevétele és a visszatérés maga az ismétlés, amely erősít.",
  },
  kimerult: {
    label: "Kimerült, kiégés felé",
    feeling: "Fáradtság, amit az alvás sem old, ingerlékenység, üresség.",
    direction: "Mély, fekvő pihenés, vezetett relaxáció, erőfeszítés nélküli gyakorlatok.",
    why: "A fekvő, vezetett relaxáció (jóga nidra, NSDR, testpásztázás) csökkenti az izomtónust és a szimpatikus aktivációt; kis vizsgálatokban javította az alvásminőséget és a regenerációt. Itt a cél nem a teljesítmény, hanem a pihenés.",
  },
  onkritikus: {
    label: "Önkritikus, magányos, sebzett",
    feeling: "Belső kritikus hang, szégyen, elszigeteltség, nehéz kapcsolatok.",
    direction: "Szív- és együttérzés-alapú gyakorlatok, önegyüttérzés, érzelmek megtartása.",
    why: "Az együttérzés-alapú meditáció a gondoskodási (affiliatív) rendszert aktiválja; kutatások szerint csökkenti az önkritikát és növeli a pozitív érzelmeket. A RAIN és az MSC kifejezetten a nehéz érzelmek kíméletes megtartására épül.",
    caution: "Kezdetben a jóindulat felé fordulás nehéz érzéseket hozhat fel (ezt „visszaégésnek” nevezik): ez gyakori, kis lépésekben haladj.",
  },
  keresgelo: {
    label: "Értelmet kereső, egzisztenciális kérdésekkel",
    feeling: "„Ki vagyok én?”, „Mi értelme?”, elmúlás, változás, élethelyzeti fordulópont.",
    direction: "Önkutatás, non-duális és kontemplatív gyakorlatok, a halál és a múlandóság szemlélése.",
    why: "Ezek a technikák az énkép és az önreferenciális feldolgozás közvetlen vizsgálatára épülnek. Tapasztalt gyakorlóknál az én-hálózatok működésének változását írták le; a hatás inkább szemléleti, mint gyors állapotváltozás.",
    caution: "Instabil lelkiállapotban, derealizációra hajlamosan vagy akut krízisben a non-duális gyakorlatok elbizonytalaníthatnak: előbb a stabilitásra (test, légzés, kapcsolat) építs.",
  },
};

export const STATE_ORDER: StateId[] = ["tulporgott", "befagyott", "ragodo", "szetszort", "kimerult", "onkritikus", "keresgelo"];
