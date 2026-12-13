import type { GlossaryEntry } from "@/types/glossary";

/** Fogalomtár: az életmódorvoslás fogalmai (2026. december 13.). Ismeretterjesztő meghatározások, nem orvosi tanács. */
export const ELETMOD: GlossaryEntry[] = [
  {
    slug: "eletmodorvoslas",
    term: "Életmódorvoslás",
    original: "lifestyle medicine",
    synonyms: ["életmód-orvostan"],
    category: "eletmod",
    short:
      "Tudományos megközelítés, amely a krónikus betegségek megelőzését és kezelésének támogatását az életmód hat területére építi: táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok és a káros szerek kerülése.",
    body:
      "Az életmódorvoslás nem alternatív gyógymód, hanem a hagyományos orvoslás része: a bizonyítékokon alapuló életmód-változtatást rendszerezi. Az orvosi kezelést kiegészíti, nem helyettesíti.\n\nA Tudástár „Az életmódorvoslás hat pillére” része ezt a hat területet mutatja be ajánlásokkal és kutatásokkal.",
    related: ["allosztatikus-terheles", "alvashigienia", "ulo-eletmod"],
    match: ["életmódorvosl*", "életmód-orvostan*", "lifestyle medicine"],
  },
  {
    slug: "allosztatikus-terheles",
    term: "Allosztatikus terhelés",
    original: "allostatic load",
    synonyms: ["allosztázis"],
    category: "eletmod",
    short:
      "A tartós vagy ismétlődő stresszválasz „kopása” a szervezeten: amit rövid távon védelem, az tartósan bekapcsolva többféle károsodáshoz vezethet.",
    body:
      "A fogalmat Bruce McEwen dolgozta ki (McEwen, 1998). A stresszválasz (például a kortizol és az adrenalin emelkedése) rövid távon alkalmazkodást segít, de ha nem kapcsol ki, vagy túl gyakran indul, a szív- és érrendszer, az anyagcsere és az immunrendszer is megsínyli.\n\nA krónikus stressz ezért életmódorvoslási kérdés is: az alvás, a mozgás, a kapcsolatok és a stresszkezelés együtt csökkentheti a terhelést.",
    related: ["kortizol", "adrenalin", "eletmodorvoslas"],
    match: ["allosztatikus*", "allosztázis*"],
  },
  {
    slug: "alvashigienia",
    term: "Alváshigiénia",
    original: "sleep hygiene",
    synonyms: ["alvási higiénia"],
    category: "eletmod",
    short:
      "Az alvást támogató szokások és környezet összessége: rendszeres időpontok, sötét, csendes, hűvös hálószoba, az esti koffein, alkohol és képernyő kerülése.",
    body:
      "Az alváshigiénia jó alap, de krónikus álmatlanságban önmagában ritkán elég. Ilyenkor a kognitív viselkedésterápia (CBT-I) a legjobban alátámasztott módszer.\n\nKutatások szerint a lefekvés előtti fénykibocsátó képernyő késlelteti az elalvást és a melatonin termelődését (Chang és mtsai, 2015), és a koffein még hat órával lefekvés előtt is rövidítheti az alvást (Drake és mtsai, 2013).",
    related: ["cbt-i", "kronotipus", "melatonin", "cirkadian-ritmus"],
    match: ["alváshigiéni*", "alvási higiéni*"],
  },
  {
    slug: "cbt-i",
    term: "CBT-I",
    original: "cognitive behavioral therapy for insomnia",
    synonyms: ["kognitív viselkedésterápia álmatlanságra"],
    category: "eletmod",
    short:
      "A krónikus álmatlanság kognitív viselkedésterápiája: alvásrestrikció, ingerkontroll, az alvással kapcsolatos gondolatok átdolgozása és alváshigiénia, általában négy-nyolc alkalomban.",
    body:
      "Metaanalízis szerint a CBT-I klinikailag érdemben rövidítette az elalvási időt és az éjszakai ébrenlétet, és a javulás tartósnak tűnt (Trauer és mtsai, 2015). Ezért a krónikus álmatlanság első választandó kezelésének tartják.\n\nSzakember vezeti, egyéni vagy csoportos formában, egyre gyakrabban digitális programként is.",
    related: ["alvashigienia", "kronotipus"],
    match: ["CBT-I", "re:kognitív\\s+viselkedésterápi\\p{L}*\\s+álmatlanság\\p{L}*"],
  },
  {
    slug: "kronotipus",
    term: "Kronotípus",
    original: "chronotype",
    synonyms: ["pacsirta és bagoly típus"],
    category: "eletmod",
    short: "Az egyéni napi ritmus jellemzője: ki aktívabb korán reggel („pacsirta”), és ki később este („bagoly”).",
    body:
      "A kronotípust részben a genetika, részben az életkor határozza meg; serdülő- és fiatal felnőttkorban későbbre tolódik. Ha a munkarend tartósan eltér a belső ritmustól, alváshiány és fáradtság alakulhat ki.\n\nA reggeli természetes fény és a rendszeres időpontok a belső órát korábbra hangolhatják.",
    related: ["cirkadian-ritmus", "melatonin", "alvashigienia"],
    match: ["kronotípus*"],
  },
  {
    slug: "ulo-eletmod",
    term: "Ülő életmód",
    original: "sedentary behaviour",
    synonyms: ["mozgásszegény életmód"],
    category: "eletmod",
    short: "Ébren töltött, alacsony energiafelhasználású ülés vagy fekvés, például a képernyő előtt; a mozgáshiánytól független kockázati tényező.",
    body:
      "Több mint egymillió ember adatai alapján a sok üléssel járó többletkockázat napi kb. 60-75 perc közepes intenzitású mozgás mellett eltűnt (Ekelund és mtsai, 2016). A WHO ajánlása ezért a mozgás mellett az ülés csökkentését is kéri.\n\nA hosszú ülést gyakori, rövid felállással és sétával is meg lehet szakítani.",
    related: ["kozepes-intenzitas", "eletmodorvoslas"],
    match: ["ülő életmód*", "mozgásszegény*"],
  },
  {
    slug: "kozepes-intenzitas",
    term: "Közepes intenzitású mozgás",
    original: "moderate-intensity physical activity",
    synonyms: ["közepes intenzitás", "MET"],
    category: "eletmod",
    short: "Olyan mozgás, amely közben gyorsabban lélegzel, és megemelkedik a pulzusod, de még tudsz beszélni (például tempós séta, kerékpározás).",
    body:
      "Az intenzitást gyakran MET-ben (metabolikus egyenértékben) adják meg: a nyugalmi energiafelhasználás hányszorosa a mozgás. A közepes intenzitás kb. 3-6 MET.\n\nA WHO 2020-as irányelve felnőtteknek heti 150-300 perc közepes vagy 75-150 perc erős intenzitású mozgást ajánl, heti legalább két nap izomerősítéssel (Bull és mtsai, 2020).",
    related: ["ulo-eletmod", "eletmodorvoslas"],
    match: ["közepes intenzitás*"],
  },
  {
    slug: "erosen-feldolgozott-elelmiszer",
    term: "Erősen feldolgozott élelmiszer",
    original: "ultra-processed food",
    synonyms: ["ultrafeldolgozott élelmiszer", "ultra-processed food"],
    category: "eletmod",
    short:
      "Ipari összetevőkből és adalékanyagokból készült termék, amelynek alig van köze az eredeti alapanyaghoz (például édességek, chipsek, cukros üdítők, sok készétel).",
    body:
      "A meghatározás a NOVA-osztályozásból ered. Megfigyeléses vizsgálatok összesítése szerint a nagyobb arányuk sok kedvezőtlen egészségi kimenettel járt együtt (Lane és mtsai, 2024). Egy kórházi kísérletben az erősen feldolgozott étrenden a résztvevők naponta kb. 500 kalóriával többet ettek (Hall és mtsai, 2019).\n\nA kutatások többsége megfigyeléses, ezért az ok-okozati kapcsolat még vizsgálat tárgya.",
    related: ["elelmi-rost", "eletmodorvoslas"],
    match: ["erősen feldolgozott*", "ultrafeldolgozott*", "ultra-processed*"],
  },
  {
    slug: "elelmi-rost",
    term: "Élelmi rost",
    original: "dietary fibre",
    synonyms: ["rost"],
    category: "eletmod",
    short: "A növényi élelmiszerek emészthetetlen szénhidrátjai: a teljes értékű gabonákban, hüvelyesekben, zöldségekben, gyümölcsökben és olajos magvakban fordulnak elő.",
    body:
      "Metaanalízisek szerint a több élelmi rost és teljes értékű gabona fogyasztása kisebb szív- és érrendszeri, cukorbetegség- és vastagbélrák-kockázattal járt, dózis-hatás összefüggéssel (Reynolds és mtsai, 2019).\n\nA bélflóra táplálékául is szolgál; a bevitel fokozatos növelése kíméletesebb az emésztésnek.",
    related: ["erosen-feldolgozott-elelmiszer", "mediterran-etrend"],
    match: ["élelmi rost*"],
  },
  {
    slug: "mediterran-etrend",
    term: "Mediterrán étrend",
    original: "Mediterranean diet",
    synonyms: ["mediterrán táplálkozás"],
    category: "eletmod",
    short: "Zöldségekre, gyümölcsökre, hüvelyesekre, teljes értékű gabonákra, olívaolajra, diófélékre és halra épülő étkezési minta, kevés vörös hússal és feldolgozott élelmiszerrel.",
    body:
      "Egy nagy randomizált vizsgálatban magas szív- és érrendszeri kockázatú felnőtteknél az olívaolajjal vagy diófélékkel kiegészített mediterrán étrend mellett kevesebb súlyos szív- és érrendszeri esemény fordult elő (Estruch és mtsai, 2018).\n\nNem diéta a szó szoros értelmében, hanem egy egész étkezési szokásrendszer, amely a közös étkezést és a mozgást is magában foglalja.",
    related: ["elelmi-rost", "erosen-feldolgozott-elelmiszer"],
    match: ["mediterrán étrend*", "mediterrán táplálkozás*"],
  },
  {
    slug: "tarsas-elszigeteltseg",
    term: "Társas elszigeteltség és magányosság",
    original: "social isolation, loneliness",
    synonyms: ["társas elszigeteltség", "magányosság"],
    category: "eletmod",
    short:
      "A társas elszigeteltség a kapcsolatok objektív hiánya, a magányosság a hiány szubjektív, fájdalmas megélése; a kettő nem mindig jár együtt.",
    body:
      "Metaanalízis szerint mindkettő nagyobb halálozási valószínűséggel járt (Holt-Lunstad és mtsai, 2015), és a gyenge társas kapcsolatok nagyobb szívbetegség- és stroke-kockázattal (Valtorta és mtsai, 2016).\n\nA kapcsolatok az életmódorvoslás egyik pillére. Ha a magány tartós levertséggel vagy reménytelenséggel jár, érdemes szakemberhez fordulni.",
    related: ["eletmodorvoslas"],
    match: ["társas elszigetelt*", "magányosság*"],
  },
  {
    slug: "alkoholegyseg",
    term: "Alkoholegység",
    original: "standard drink, unit of alcohol",
    synonyms: ["egység alkohol", "standard ital"],
    category: "eletmod",
    short:
      "Az elfogyasztott tiszta alkohol mennyiségének mértéke; az egység nagysága országonként eltér (például Nagy-Britanniában 8 gramm, a WHO standard itala 10 gramm tiszta alkohol).",
    body:
      "Az ajánlások és a kutatások egységben vagy grammban adják meg a fogyasztást, ezért a pohárszám félrevezető lehet: egy nagy pohár bor két-három egység is lehet.\n\nA globális betegségteher-vizsgálat szerint az egészségi veszteséget a nulla fogyasztás minimalizálja (Griswold és mtsai, 2018), és egy hosszú követéses vizsgálatban a mérsékelt ivás is nagyobb hippokampusz-sorvadással járt (Topiwala és mtsai, 2017).",
    related: ["eletmodorvoslas"],
    match: ["alkoholegység*", "standard ital*"],
  },
];
