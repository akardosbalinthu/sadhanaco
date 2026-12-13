import type { GlossaryEntry } from "@/types/glossary";

/** Élettani fogalmak: autonóm idegrendszer, légzésélettan, keringés, hormonok. */
export const ELETTAN: GlossaryEntry[] = [
  {
    slug: "autonom-idegrendszer",
    term: "Autonóm idegrendszer",
    original: "autonomic nervous system",
    synonyms: ["vegetatív idegrendszer", "ANS"],
    category: "elettan",
    short:
      "Az idegrendszer akaratunktól nagyrészt független része, amely a szívműködést, a légzést, az emésztést, a vérnyomást és a hőszabályozást irányítja. Két fő ága a szimpatikus és a paraszimpatikus idegrendszer.",
    body:
      "Az autonóm idegrendszer folyamatosan igazítja a test működését a helyzethez: terheléskor gyorsítja a szívet és emeli a vérnyomást, nyugalomban az emésztést és a regenerációt segíti. A két ág nem kapcsolóként, hanem egyszerre, finoman hangolva működik.\n\nA légzés különleges helyzetben van: magától is zajlik, de akaratlagosan is irányítható. Ezért a légzőgyakorlatok az autonóm idegrendszer egyik kevés közvetlenül elérhető bemenetét jelentik.",
    evidence: "eros",
    related: ["szimpatikus-idegrendszer", "paraszimpatikus-idegrendszer", "vagusideg", "hrv"],
    match: ["autonóm idegrendszer*", "vegetatív idegrendszer*"],
  },
  {
    slug: "szimpatikus-idegrendszer",
    term: "Szimpatikus idegrendszer",
    original: "sympathetic nervous system",
    synonyms: ["szimpatikus aktiváció", "üss vagy fuss válasz"],
    category: "elettan",
    short:
      "Az autonóm idegrendszer mozgósító ága: gyorsítja a szívet, emeli a vérnyomást, tágítja a hörgőket és a pupillát, energiát szabadít fel. Terheléskor és stresszben erősödik a működése.",
    body:
      "A szimpatikus aktiváció önmagában nem káros: e nélkül nem tudnánk felállni, sportolni vagy egy nehéz helyzetre gyorsan reagálni. Gond akkor van, ha tartósan magas marad, és a test nem tud visszatérni a nyugalmi állapotba.\n\nA gyors, mély légzés, a hiperventiláció és a légzésvisszatartás erősítheti a szimpatikus működést; a lassú, megnyújtott kilégzésű légzés inkább csillapítja.",
    evidence: "eros",
    related: ["autonom-idegrendszer", "paraszimpatikus-idegrendszer", "adrenalin", "kortizol"],
    match: ["szimpatikus*"],
  },
  {
    slug: "paraszimpatikus-idegrendszer",
    term: "Paraszimpatikus idegrendszer",
    original: "parasympathetic nervous system",
    synonyms: ["pihenj és eméssz", "paraszimpatikus aktiváció"],
    category: "elettan",
    short:
      "Az autonóm idegrendszer nyugalmi, helyreállító ága: lassítja a szívet, segíti az emésztést és a regenerációt. Fő idege a vagusideg.",
    body:
      "A paraszimpatikus működés hatása leggyorsabban a szívverésen látszik: kilégzéskor erősödik, ezért kilégzés alatt a szív kicsit lassul. Ez a jelenség, a légzési szinusz-aritmia, az alapja annak, hogy a lassú, megnyújtott kilégzésű légzés megnyugtató hatású lehet.\n\nA „paraszimpatikus állapot” köznapi kifejezés egyszerűsítés: a két ág egyszerre működik, a gyakorlatok az egyensúlyukat tolják el valamelyik irányba.",
    evidence: "eros",
    related: ["vagusideg", "legzesi-szinusz-aritmia", "hrv", "szimpatikus-idegrendszer"],
    match: ["paraszimpatikus*"],
  },
  {
    slug: "vagusideg",
    term: "Vagusideg",
    original: "nervus vagus",
    synonyms: ["bolygóideg", "X. agyideg", "vagális"],
    category: "elettan",
    short:
      "A tizedik agyideg, a paraszimpatikus idegrendszer legnagyobb idege. A szívhez, a tüdőhöz és a hasi szervekhez fut, és rostjainak nagy része nem parancsot visz, hanem információt hoz a szervekből az agyba.",
    body:
      "A vagusideg lassítja a szívet, részt vesz az emésztés szabályozásában, és a szervek állapotáról folyamatosan jelez az agynak. A légzéssel szoros kapcsolatban áll: kilégzéskor erősebb a szívre gyakorolt fékező hatása.\n\nA „vagustónus” kifejezést többnyire a szívritmus-variabilitás egy részével, a légzéssel összefüggő ingadozással becsülik.",
    known:
      "Jól ismert, hogy a lassú légzés és a hosszabb kilégzés a vagusidegen át lassítja a szívet. A népszerű állítások egy része viszont túloz: a vagusideget nem lehet egy gyakorlattal „bekapcsolni”, és a dúdolás, a hideg víz vagy a gargarizálás tartós hatásairól kevés a megbízható kutatás.",
    evidence: "mersekelt",
    related: ["paraszimpatikus-idegrendszer", "hrv", "legzesi-szinusz-aritmia", "polivagalis-modell"],
    match: ["vagusideg*", "vagus", "vagális*", "vagustónus*", "bolygóideg*"],
  },
  {
    slug: "hrv",
    term: "Szívritmus-variabilitás (HRV)",
    original: "heart rate variability",
    synonyms: ["HRV", "szívfrekvencia-variabilitás"],
    category: "elettan",
    short:
      "Az egymást követő szívverések közötti időtávolság ingadozása. Az egészséges szív nem metronóm: a rugalmasan változó ritmus a jól alkalmazkodó autonóm idegrendszer jele.",
    body:
      "A HRV-t ezredmásodpercben mérik, többféle mutatóval. Nagyobb nyugalmi HRV-t általában jobb terhelhetőséggel és jobb egészségi állapottal hoznak összefüggésbe, alacsonyabbat krónikus stresszel, betegséggel és idősebb korral.\n\nA lassú, nagyjából percenként 6 légvételes légzés közben a HRV jelentősen megnő, mert a légzés és a szívritmus ingadozása összehangolódik.",
    known:
      "A HRV hasznos mutató, de egyénenként nagyon eltér, és sok tényező befolyásolja (alvás, alkohol, edzés, napszak). Egy-egy mérés keveset mond; a saját, hosszabb távú változás többet. Az okos órák mérései pihenő helyzetben elfogadhatók, mozgás közben pontatlanok.",
    evidence: "eros",
    related: ["legzesi-szinusz-aritmia", "rezonanciafrekvencia", "baroreflex", "vagusideg"],
    match: ["HRV", "szívritmus-variabilitás*", "szívfrekvencia-variabilitás*"],
  },
  {
    slug: "legzesi-szinusz-aritmia",
    term: "Légzési szinusz-aritmia",
    original: "respiratory sinus arrhythmia",
    synonyms: ["RSA"],
    category: "elettan",
    short:
      "A szívritmus természetes ingadozása a légzéssel: belégzéskor a szív kissé gyorsul, kilégzéskor lassul. Nem betegség, hanem az egészséges szabályozás jele.",
    body:
      "A jelenség fő oka, hogy kilégzéskor a vagusideg fékező hatása erősebb. Lassú, mély légzésnél az ingadozás nagyobb, ezért mérhetően megnő a szívritmus-variabilitás.\n\nEz magyarázza a hosszabb kilégzésű légzések nyugtató hatásának egy részét.",
    evidence: "eros",
    related: ["hrv", "vagusideg", "rezonanciafrekvencia"],
    match: ["légzési szinusz-aritmi*", "szinusz-aritmi*"],
  },
  {
    slug: "baroreflex",
    term: "Baroreflex",
    original: "baroreflex",
    synonyms: ["nyomásérzékelő reflex", "baroreceptor-reflex"],
    category: "elettan",
    short:
      "A vérnyomást pillanatról pillanatra szabályozó reflex: a nagy erek falában lévő nyomásérzékelők jelzésére a szív lassul vagy gyorsul, az erek szűkülnek vagy tágulnak.",
    body:
      "Ha a vérnyomás emelkedik, a baroreflex lassítja a szívet; ha csökken, gyorsítja. A lassú, percenként 5-7 légvételes légzés ritmikusan ingerli ezt a rendszert, és a kutatások szerint rövid távon javíthatja az érzékenységét.\n\nEz az egyik javasolt magyarázata annak, miért a percenként 6 körüli légzés hozza a legnagyobb szívritmus-ingadozást.",
    evidence: "mersekelt",
    related: ["rezonanciafrekvencia", "hrv", "vagusideg"],
    match: ["baroreflex*", "baroreceptor*"],
  },
  {
    slug: "rezonanciafrekvencia",
    term: "Rezonanciafrekvencia és koherens légzés",
    original: "resonance frequency breathing",
    synonyms: ["koherens légzés", "rezonancialégzés", "HRV-biofeedback"],
    category: "elettan",
    short:
      "Az a légzésszám, amelynél a szívritmus ingadozása a legnagyobb; felnőtteknél többnyire percenként 4,5 és 7 légvétel között, átlagosan 6 körül. A „koherens légzés” ennek népszerű elnevezése.",
    body:
      "Ezen a ritmuson a légzés, a szívritmus és a vérnyomás ingadozása összehangolódik, és egymást erősíti. A rezonanciafrekvenciás légzést HRV-biofeedbackként klinikai vizsgálatokban szorongás, depresszió és magas vérnyomás kiegészítő kezelésére is használták.\n\nA pontos érték egyénenként kicsit eltér, és mérőeszközzel határozható meg; a percenként 6 légvétel jó közelítés.",
    known:
      "Összefoglaló elemzések szerint a HRV-biofeedback mérsékelten csökkenti a szorongás és a stressz tüneteit. A hosszú távú, egészséges embereken mért hatásokról kevesebb a megbízható adat.",
    evidence: "mersekelt",
    related: ["hrv", "baroreflex", "legzesi-szinusz-aritmia", "legzesszam"],
    match: ["rezonanciafrekvenci*", "koherens légzés*", "rezonancialégzés*"],
  },
  {
    slug: "kemoreflex",
    term: "Kemoreflex",
    original: "chemoreflex",
    synonyms: ["kemoreceptor", "légzési hajtóerő"],
    category: "elettan",
    short:
      "A légzést a vér szén-dioxid-, oxigén- és savszintje alapján szabályozó reflex. A légvételi késztetést elsősorban a szén-dioxid emelkedése váltja ki, nem az oxigén csökkenése.",
    body:
      "Az agytörzsben és a nagy erek mellett elhelyezkedő kemoreceptorok érzékelik a vér összetételét. Ha a szén-dioxid szintje nő, erősödik a légvételi késztetés; ezt éljük meg levegőéhségként visszatartáskor.\n\nA rendszeres, lassú légzés és a Butejko-típusú gyakorlatok a szén-dioxidra adott érzékenységet befolyásolhatják.",
    evidence: "eros",
    related: ["hiperkapnia", "co2-tolerancia", "levegoehseg", "hipokapnia"],
    match: ["kemoreflex*", "kemoreceptor*"],
  },
  {
    slug: "hiperventilacio",
    term: "Hiperventiláció",
    original: "hyperventilation",
    synonyms: ["túllégzés", "ciklikus hiperventiláció"],
    category: "elettan",
    short:
      "A test szükségleténél több levegő be- és kilélegzése. Ilyenkor a szén-dioxid a szükségesnél gyorsabban távozik, és a vér szén-dioxid-szintje csökken.",
    body:
      "Tünetei a szédülés, a bizsergés és zsibbadás az ajkak körül és az ujjakban, az izomgörcs, a szívdobogás és a szorongás. Szándékosan, rövid körökben egyes légzésmódszerek (például a Wim Hof-módszer) is alkalmazzák, krónikus formában pedig a pánikbetegség és a diszfunkcionális légzés kísérője lehet.\n\nA szándékos hiperventiláció után a légzésvisszatartás meglepően hosszú lehet, mert a légvételi késztetést a szén-dioxid hiánya késlelteti. Ezért vízben vagy víz közelében életveszélyes: a tudatvesztés előzetes figyelmeztetés nélkül jöhet.",
    evidence: "eros",
    related: ["hipokapnia", "legzesi-alkalozis", "tetania", "levegoehseg"],
    match: ["hiperventiláci*", "túllégzés*"],
  },
  {
    slug: "hipokapnia",
    term: "Hipokapnia",
    original: "hypocapnia",
    synonyms: ["alacsony szén-dioxid-szint"],
    category: "elettan",
    short: "A vér szén-dioxid-szintjének a normálisnál alacsonyabb értéke, többnyire túllégzés következménye.",
    body:
      "A szén-dioxid nem csupán „salakanyag”: szintje szabályozza a vér savasságát és az agyi erek tágasságát. Hipokapniában az agyi erek szűkülnek, az agy vérellátása átmenetileg csökken, ezért jelentkezik szédülés, homályos látás, ritkán ájulás.\n\nHajlamos személyeknél a hipokapnia epilepsziás rohamot is kiválthat; ezt az orvosi gyakorlat az EEG-vizsgálatnál ki is használja.",
    evidence: "eros",
    related: ["hiperventilacio", "legzesi-alkalozis", "hiperkapnia", "tetania"],
    match: ["hipokapni*"],
  },
  {
    slug: "hiperkapnia",
    term: "Hiperkapnia",
    original: "hypercapnia",
    synonyms: ["magas szén-dioxid-szint"],
    category: "elettan",
    short: "A vér szén-dioxid-szintjének a normálisnál magasabb értéke, például hosszabb légzésvisszatartáskor.",
    body:
      "Enyhe, rövid hiperkapnia a légzésvisszatartás természetes kísérője: ez okozza a levegőéhséget, és ez erősíti a légvételi késztetést. Kifejezett hiperkapnia fejfájással, zavartsággal, szívdobogással járhat.\n\nA légzésvisszatartásos gyakorlatok a szén-dioxidra adott érzékenységet (a CO2-toleranciát) befolyásolhatják.",
    evidence: "eros",
    related: ["kemoreflex", "co2-tolerancia", "levegoehseg", "hipokapnia"],
    match: ["hiperkapni*"],
  },
  {
    slug: "legzesi-alkalozis",
    term: "Légzési alkalózis",
    original: "respiratory alkalosis",
    synonyms: ["alkalózis", "lúgosodás"],
    category: "elettan",
    short: "A vér pH-jának emelkedése, amelyet a túllégzés miatti szén-dioxid-vesztés okoz. Átmeneti, a légzés normalizálódásával percek alatt rendeződik.",
    body:
      "A szén-dioxid a vérben savként viselkedik; ha túl sok távozik, a vér lúgosabbá válik. Ez csökkenti a szabad kalciumszintet, ezért jelentkezik bizsergés és izomgörcs.\n\nAz „alkalizáló légzés” elnevezés erre az élettani folyamatra utal. A „lúgosító” étrendekhez nincs köze: a vér pH-ját az egészséges szervezet szűk határok között tartja.",
    evidence: "eros",
    related: ["hiperventilacio", "hipokapnia", "tetania"],
    match: ["alkalózis*", "légzési alkalózis*"],
  },
  {
    slug: "tetania",
    term: "Tetánia",
    original: "tetany",
    synonyms: ["izomgörcs", "kézgörcs"],
    category: "elettan",
    short: "Akaratlan izomgörcs, jellemzően a kézben és az arcban, amelyet túllégzéskor a szabad kalciumszint átmeneti csökkenése okoz.",
    body:
      "Erős túllégzésnél az ujjak begörbülhetnek, az ajkak körül zsibbadás jelentkezik. Ijesztő, de a légzés lelassításával rendeződik. Ha mellkasi fájdalommal, tudatzavarral vagy ájulással jár, orvoshoz kell fordulni.",
    evidence: "eros",
    related: ["legzesi-alkalozis", "hiperventilacio", "hipokapnia"],
    match: ["tetáni*"],
  },
  {
    slug: "hipoxia",
    term: "Hipoxia",
    original: "hypoxia",
    synonyms: ["oxigénhiány", "intermittáló hipoxia"],
    category: "elettan",
    short: "A szövetek elégtelen oxigénellátása. Hosszú légzésvisszatartás, nagy magasság vagy betegség okozhatja.",
    body:
      "Rövid, enyhe oxigénszint-csökkenést az egészséges szervezet jól tolerál. A hosszú, főleg túllégzés utáni visszatartásnál az oxigénszint jelentősen leeshet, és a tudatvesztés figyelmeztető jel nélkül következhet be.\n\nAz „intermittáló hipoxia” klinikai kutatásai szabályozott, enyhén oxigénszegény levegő belélegzésére vonatkoznak; eredményeik nem vihetők át egyszerűen a légzésvisszatartásos gyakorlatokra.",
    evidence: "eros",
    related: ["hiperventilacio", "hiperkapnia", "levegoehseg"],
    match: ["hipoxi*", "oxigénhiány*"],
  },
  {
    slug: "co2-tolerancia",
    term: "CO2-tolerancia",
    original: "CO2 tolerance",
    synonyms: ["szén-dioxid-tolerancia"],
    category: "elettan",
    short: "Az, hogy mennyire jól viseljük a szén-dioxid emelkedését, vagyis mikor és milyen erősen jelentkezik a légvételi késztetés.",
    body:
      "Alacsonyabb CO2-toleranciánál a légvételi késztetés korábban és erősebben jelentkezik. Sport- és légzéstréningben egyszerű visszatartási tesztekkel becsülik, és összefüggésbe hozták a szorongással és a terhelés alatti nehézlégzés érzésével.",
    known:
      "A CO2-tolerancia tesztjei (például a kontrollszünet vagy a BOLT) egyszerűek, de nem orvosi vizsgálatok: az eredményt a motiváció, a napszak és a gyakorlottság is befolyásolja. Az, hogy a tolerancia javítása önmagában csökkenti a szorongást, még nem bizonyított.",
    evidence: "elozetes",
    related: ["kemoreflex", "hiperkapnia", "levegoehseg"],
    match: ["CO2-toleranci*", "szén-dioxid-toleranci*", "kontrollszünet*", "BOLT-teszt*", "BOLT-mérés*"],
  },
  {
    slug: "levegoehseg",
    term: "Levegőéhség",
    original: "air hunger",
    synonyms: ["légszomjérzés", "légvételi késztetés"],
    category: "elettan",
    short: "A belégzés iránti erős késztetés, amelyet elsősorban a szén-dioxid emelkedése vált ki. Kellemetlen, de enyhe formában ártalmatlan jelzés.",
    body:
      "A Butejko-módszer és egyes lassító légzések szándékosan enyhe levegőéhséggel dolgoznak. Az erős, pánikszerű levegőéhség viszont jelzés, hogy a gyakorlat túl sok: ilyenkor lélegezz természetesen.",
    evidence: "eros",
    related: ["kemoreflex", "co2-tolerancia", "hiperkapnia"],
    match: ["levegőéhség*"],
  },
  {
    slug: "bohr-hatas",
    term: "Bohr-hatás",
    original: "Bohr effect",
    synonyms: [],
    category: "elettan",
    short: "A jelenség, hogy a hemoglobin a szén-dioxidban gazdagabb, savasabb szövetekben könnyebben adja le az oxigént.",
    body:
      "A Bohr-hatás miatt a túllégzés paradox módon ronthatja a szövetek oxigénellátását: kevesebb szén-dioxid mellett a hemoglobin erősebben köti az oxigént. Erre az élettani tényre hivatkoznak a Butejko-módszer és a „kevesebb levegő” elvű légzések.",
    known:
      "Maga a Bohr-hatás jól ismert. Az, hogy a mindennapi, enyhe túllégzés ezen keresztül számottevően rontja az egészséges emberek oxigénellátását, vitatott, és erre a kutatások nem adnak egyértelmű választ.",
    evidence: "mersekelt",
    related: ["hipokapnia", "hiperventilacio", "co2-tolerancia"],
    match: ["Bohr-hatás*", "Bohr-effektus*"],
  },
  {
    slug: "legzesszam",
    term: "Légzésszám és légzési térfogat",
    original: "respiratory rate, tidal volume",
    synonyms: ["légzési frekvencia", "légzési térfogat", "holttér"],
    category: "elettan",
    short:
      "A légzésszám a percenkénti légvételek száma (felnőttnél nyugalomban kb. 12-20), a légzési térfogat az egy légvétellel mozgatott levegő mennyisége (kb. fél liter).",
    body:
      "A kettő szorzata adja a percenként mozgatott levegőt. Lassú légzésnél a légvételek mélyebbek lesznek, így a gázcsere hatékonyabb, mert arányosan kevesebb jut a holttérbe (az orrban, a gégében és a hörgőkben, ahol nincs gázcsere).\n\nAz adatlapokon a légzésszám percenkénti légvételt jelent; a lassú légzések többnyire percenként 4-7 légvétellel dolgoznak.",
    evidence: "eros",
    related: ["rezonanciafrekvencia", "rekeszizom", "hiperventilacio"],
    match: ["re:légzésszám(?!lál)\\p{L}*", "légzési térfogat*", "holttér*"],
  },
  {
    slug: "rekeszizom",
    term: "Rekeszizom",
    original: "diaphragma",
    synonyms: ["diafragma", "hasi légzés", "rekeszlégzés"],
    category: "elettan",
    short:
      "A mellüreget a hasüregtől elválasztó kupola alakú izom, a nyugodt légzés fő izma. Belégzéskor összehúzódik és lefelé mozdul, ezért a has előre domborodik.",
    body:
      "A köznyelvi „hasi légzés” valójában rekeszizom-légzés: a levegő nem a hasba megy, hanem a rekeszizom mozgása tolja előre a hasfalat. A nyugodt, rekeszizommal végzett légzés kevesebb segédizmot használ, mint a felső mellkasi légzés.\n\nA rekeszizom a testtartásban és a hasűri nyomás szabályozásában is részt vesz.",
    evidence: "eros",
    related: ["legzesszam", "orrlegzes", "bandha"],
    match: ["rekeszizom*", "rekeszizm*", "hasi légzés*", "diafragm*"],
  },
  {
    slug: "orrlegzes",
    term: "Orrlégzés",
    original: "nasal breathing",
    synonyms: ["orron át légzés"],
    category: "elettan",
    short: "Légzés az orron keresztül. Az orr szűri, melegíti és párásítja a levegőt, és a nagyobb ellenállás miatt magától lassítja a légzést.",
    body:
      "Az orrüregben és a melléküregekben nitrogén-monoxid keletkezik, amely orrlégzéskor a tüdőbe jut. A legtöbb lassú légzés és meditációs légzés orron át történik.\n\nTartósan eldugult orrnál a szájlégzés nem hiba; ilyenkor az orrlégzést igénylő gyakorlatot érdemes elhalasztani.",
    evidence: "mersekelt",
    related: ["nitrogen-monoxid", "rekeszizom", "legzesszam"],
    match: ["orrlégzés*"],
  },
  {
    slug: "nitrogen-monoxid",
    term: "Nitrogén-monoxid",
    original: "nitric oxide (NO)",
    synonyms: ["NO"],
    category: "elettan",
    short: "Jelzőmolekula, amely többek között az erek tágításában vesz részt. Jelentős mennyiségben a melléküregekben termelődik, és orrlégzéskor belélegezzük.",
    body:
      "Dúdoláskor az orrüregben mérhető nitrogén-monoxid mennyisége többszörösére nő, mert a rezgés segíti a melléküregek szellőzését. Ez a megfigyelés áll a dúdoló légzésekről szóló állítások hátterében.",
    known:
      "A dúdolás közbeni emelkedés mérésekkel igazolt. Az, hogy ennek tartós egészségi hatása lenne (például a vérnyomásra vagy a fertőzésekre), nem bizonyított.",
    evidence: "elozetes",
    related: ["orrlegzes"],
    match: ["nitrogén-monoxid*"],
  },
  {
    slug: "valsalva-manover",
    term: "Valsalva-manőver",
    original: "Valsalva maneuver",
    synonyms: ["préselés", "erőlködés zárt gégével"],
    category: "elettan",
    short: "Erőltetett kilégzési próbálkozás zárt gégével vagy orral és szájjal. Hirtelen megemeli a mellkasi és hasűri nyomást, és jelentősen ingadoztatja a vérnyomást.",
    body:
      "Préseléskor, nehéz tárgy emelésekor gyakran ösztönösen előfordul. A jógában a teltségi légzésvisszatartás és a zárak (bandhák) erős alkalmazása hasonló nyomásváltozást okozhat.\n\nMagas vérnyomásban, szívbetegségben, zöldhályogban, friss műtét és ideghártya-leválás után kerülendő.",
    evidence: "eros",
    related: ["bandha", "kumbhaka", "zoldhalyog"],
    match: ["Valsalva*"],
  },
  {
    slug: "adrenalin",
    term: "Adrenalin",
    original: "epinephrine",
    synonyms: ["epinefrin", "noradrenalin"],
    category: "elettan",
    short: "A mellékvesevelő által termelt stresszhormon, amely másodpercek alatt mozgósítja a testet: gyorsítja a szívet, emeli a vérnyomást és a vércukrot.",
    body:
      "A szimpatikus idegrendszer gyors válaszának hormonja. Kox és munkatársai 2014-es vizsgálatában a ciklikus hiperventilációval tréningezett résztvevőknél kifejezett adrenalinemelkedést mértek, és ez mérsékelte a kísérleti gyulladásos választ.",
    evidence: "eros",
    related: ["szimpatikus-idegrendszer", "kortizol"],
    match: ["adrenalin*", "noradrenalin*"],
  },
  {
    slug: "kortizol",
    term: "Kortizol",
    original: "cortisol",
    synonyms: ["stresszhormon"],
    category: "elettan",
    short:
      "A mellékvesekéreg hormonja, amely a stresszhez való alkalmazkodást, az anyagcserét és a napi ritmust szabályozza. Szintje reggel a legmagasabb, este a legalacsonyabb.",
    body:
      "A kortizol nem „rossz hormon”: nélküle nem tudnánk reggel felkelni és terhelést viselni. Tartósan emelkedett vagy szétszórt napi ritmusa viszont krónikus stresszre és alvászavarra utalhat.",
    known:
      "Sok vizsgálat mérte a meditáció és a légzőgyakorlatok kortizolra gyakorolt hatását, változó módszerekkel. Az eredmények kedvezők, de vegyesek; egy-egy nyál- vagy vérminta keveset mond, mert a kortizolszint napszak szerint erősen ingadozik.",
    evidence: "mersekelt",
    related: ["adrenalin", "cirkadian-ritmus", "szimpatikus-idegrendszer"],
    match: ["kortizol*", "stresszhormon*"],
  },
  {
    slug: "cirkadian-ritmus",
    term: "Cirkadián ritmus",
    original: "circadian rhythm",
    synonyms: ["belső óra", "napi ritmus"],
    category: "elettan",
    short: "A test kb. 24 órás belső ritmusa, amely az alvást, a testhőmérsékletet, a hormonokat és az éberséget szabályozza. Fő időjelzője a nappali fény.",
    body:
      "A belső órát a reggeli természetes fény állítja be leghatékonyabban, az esti erős, kékes fény pedig késlelteti. A rendszeres lefekvési és felkelési idő az egyik legegyszerűbb alvásjavító szokás.",
    evidence: "eros",
    related: ["melatonin", "kortizol"],
    match: ["cirkadián*"],
  },
  {
    slug: "melatonin",
    term: "Melatonin",
    original: "melatonin",
    synonyms: ["alváshormon"],
    category: "elettan",
    short: "A tobozmirigy hormonja, amely sötétedéskor kezd termelődni, és jelzi a testnek, hogy közeledik az alvás ideje.",
    body:
      "Az esti erős fény, különösen a képernyők kékes fénye, csökkenti és késlelteti a melatonintermelést. Néhány kis vizsgálat a meditáció után magasabb esti melatoninszintet mért; ezek előzetes eredmények.",
    evidence: "elozetes",
    related: ["cirkadian-ritmus"],
    match: ["melatonin*"],
  },
  {
    slug: "zoldhalyog",
    term: "Zöldhályog (glaukóma)",
    original: "glaucoma",
    synonyms: ["glaukóma", "szemnyomás"],
    category: "elettan",
    short: "Szembetegség, amelyben a látóideg károsodik, gyakran a szem belső nyomásának emelkedése miatt. A fordított testhelyzetek és az erős préselés átmenetileg emelik a szemnyomást.",
    body:
      "Fejjel lefelé, például fejállásban és vállállásban, a szemnyomás mérhetően nő. Zöldhályogban ezért az adatlapok a fordított helyzeteket, a hosszú, préseléssel járó légzésvisszatartást és az erős zárakat kerülendőnek jelölik.",
    evidence: "mersekelt",
    related: ["valsalva-manover", "kumbhaka"],
    match: ["zöldhályog*", "glaukóm*"],
  },
];
