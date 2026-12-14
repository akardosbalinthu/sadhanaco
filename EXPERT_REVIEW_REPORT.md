# Szakmai lektori audit, 4. kör: akardosbalint.hu Tudástár és ingyenes eszközök

**Dátum:** 2026. december 14.
**Bizottság:** mesteri jógaoktató (E-RYT 500+), funkcionális mozgás- és jógaanatómus, légzés- és meditációs mester, életmódorvos, klinikai idegtudós.
**Mód:** csak olvasás. Forrásfájl nem módosult. Az előző (3.) kör jelentése változatlanul átkerült ide: `docs/EXPERT_REVIEW_REPORT_2026-12-13-3kor.md`.
**Előzmények:** 1. kör: `docs/EXPERT_REVIEW_REPORT_2026-12-12.md`, 2. kör: `docs/EXPERT_REVIEW_REPORT_2026-12-13-2kor.md`, 3. kör: `docs/EXPERT_REVIEW_REPORT_2026-12-13-3kor.md`.

## Vizsgált tartalmi rétegek

Ez a kör elsősorban a 3. kör (2026. december 13., 14:22 UTC) után született tartalmat vizsgálta, amelyet még egyetlen kör sem lektorált. Emellett szkripttel újraellenőrizte a légzésütemező összes beállítását, és sorra vette a 3. kör nyitott tételeit.

| Réteg | Forrás | Terjedelem |
|---|---|---|
| Mikor kérj segítséget? (segélyvonalak, nemkívánatos hatások) | `src/data/help.ts`, `src/app/(site)/tudastar/segitseg/page.tsx` | 5 segélyvonal, jelek, teendők |
| Ülés és kellékek | `src/data/seating.ts`, `tudastar/ules/page.tsx` | 12 ülésmód, 7 kellék, 7 helyzet |
| HRV-mérés útmutató | `src/data/hrv-guide.ts` | 6 szakasz |
| Mérőeszközök kalauza | `src/data/instruments.ts` | 12 kérdőív |
| Bizonyítéktérkép | `src/data/evidence-map.ts` | 30 cella |
| Tévhitek, új tételek | `src/data/myths/index.ts` (391. sortól) | 29 új tétel (összesen 61) |
| Fogalomtár, új anatómiai és életmód-fogalmak | `src/data/glossary/anatomia.ts`, `eletmod.ts` | 26 új fogalom |
| Hivatalos életmód-ajánlások | `src/data/lifestyle/guidelines.ts` | 21 ajánlás |
| Jógastílusok, oktatóválasztás | `src/data/yoga-styles.ts`, `tudastar/oktatovalasztas/page.tsx` | 19 stílus |
| Blogpiszkozat: Nem tudok elaludni | `docs/blog-piszkozatok/04-nem-tudok-elaludni.md` | 1 cikk (még nem közzétett) |
| Légzésütemező, minden ütemezős adatlap | `src/components/breath-pacer.tsx`, `src/data/breathwork/*` | szkriptes ellenőrzés |
| Bevezető levelek és Tréning szövegének friss változásai | `src/lib/intro-letters.ts`, `src/lib/training-path.ts` | diff |

**Módszer:** a 3. kör óta változott fájlok diffje; kézi olvasás minden új tartalmi fájlnál; szkript az ütemezős adatlapokra (a `rhythm.steps` és a `practice.beginner` összevetése, a választható időtartamok összevetése a kezdő ajánlással); a segélyvonalak és a kulcshivatkozások (Farias 2020, Drake 2013, Trauer 2015, Topiwala 2017, EFSA 2015, WHO 2020, AASM) adatainak ellenőrzése.

---

## Javítások állapota (2026. december 14.)

A jelentés összes 🟠 és 🟡 tétele, és a 3. kör nyitott tételei javítva (a fejléc „csak olvasás” megjegyzése a vizsgálatra vonatkozik). Ellenőrzés a javítás után: `tsc`, és mind a 18 ellenőrző szkript hiba és figyelmeztetés nélkül.

| Tétel | Javítás |
|---|---|
| 3.1 Éjszakai pánikroham | A blogpiszkozatban a javasolt szöveg: testi ok kizárása, első alkalomnál vagy szokatlan panasznál 112, visszatérő esetben háziorvos |
| 3.2 Koffein várandósság alatt | `lifestyle/topics.ts`: EFSA, napi 200 mg (kb. két csésze kávé), várandósság és szoptatás alatt |
| 3.3 Forró jóga | `yoga-styles.ts`: várandósság alatt kerülendő; szívbetegség, vérnyomásprobléma, hőérzékenyítő gyógyszer esetén orvosi egyeztetés; a hőártalom megállási jelei |
| 3.4 Ütemező kezdő ritmusa | Megnyújtott kilégzés 4:6, doboz- és taktikai légzés 3-3-3-3, háromszöglégzés 3-3-3, anuloma viloma 4:4 (a haladó ritmus a leírásban marad); saját adagolás 16 adatlapon (1-2-3 vagy 1-3-5 perc), a 10 perc sehol nem lépi túl a kezdő ajánlást; fordított hasi légzés 3 vagy 5 perc |
| 3.5 PHQ-9 | A jegyzet a 116-123-as vonalra és a 112-re utal |
| 3.6 Drake-vizsgálat | Blog, tévhit, életmód-témalap: „nagy adag (400 mg, kb. 3-4 csésze kávényi)” |
| 3.7 Koffein-időzítés | Blog és Életmód-térkép: „legalább 6 órával lefekvés előtt (este 10-es lefekvésnél délután 4-ig)” |
| 3.8 Óra és 20 perc | „Ha úgy érzed, hogy már kb. 20 perce nem jön az álom … elég a saját becslésed” (két helyen) |
| 3.9 Lábak a falon | Várandóssági és reflux-szabály a cikkben |
| 3.10 Nyugtalan láb | Új sor a „Fordulj orvoshoz” listában |
| 3.11 Orvosi ügyelet | `help.ts`: Központi orvosi ügyelet, 1830 (OMSZ, országos, ingyenes; rendelési időn kívül) |
| 3.12 HRV | Béta-blokkoló, pacemaker, pitvarfibrilláció mondata |
| 3.13 Zsibbadó láb | Lábfejejtés (a peroneális ideg nyomása) megállási jelként |
| 3.14 PSQI | Hét összetevő, a szubjektív alvásminőséggel |
| 3.15 „Biztonságos légzés” | „Kíméletes légzés” a Tréning oldalán, a SEO-leírásban, a bevezető levelekben és a `training-path.ts`-ben |
| 3. kör, endorfin | `osho.ts`: feltételes mód, a nevetésnél a 2017-es PET-vizsgálat pontos eredménye |
| 3. kör, kemoreceptorok | `hatha.ts`, `kundalini.ts`: „kis vizsgálatok szerint … csökkenhet” |
| 3. kör, terminológia | légzési alkalózis, Bohr-hatás, állzár, antar kumbhaka, energizáló gyakorlatok, dhjána szinonimái, jóga nidrá (egységesen); hiperventiláció a blogpiszkozatban |
| 3. kör, trátaka | A gyógyító állítás mellé: „a kor hagyományos, nem igazolt állítása; a trátaka szembetegséget nem kezel” |
| 3. kör, vezetés | Az ütemező nyilatkozata: nem vízben és nem járművezetés közben |
| Közzétett blogcikkek | Migráció: `supabase/migrations/20261214100000_blog_terminology.sql` (hiperventiláció, jóga nidrá); élesen még nincs alkalmazva |
| Lektori lista (`docs/lektori-lista-2026-12-13.md`) | Emberi lektorálást igényel, kóddal nem zárható le |

---

## 1. Bizottsági összefoglaló és pontszámok

| Terület | Pontszám | Indoklás |
|---|---|---|
| Gyakorlásbiztonság és kockázatminimalizálás | **9/10** | A „Mikor kérj segítséget?” oldal és az ülésútmutató kiemelkedő. Az új blogpiszkozat egy pontja (éjszakai pánik) feltétel nélkül megnyugtat ott, ahol szívpanaszt is ki kell zárni. |
| Kontraindikációk és orvosi, jogi felelősségvállalás | **9/10** | A segélyvonalak helyesek, a kérdőívek pontozás nélkül, diagnózis-kizárással szerepelnek. A forró jóga várandóssági figyelmeztetése gyenge, a koffein várandóssági határa két helyen eltér. |
| Idegrendszeri és neurobiológiai pontosság | **9,5/10** | A HRV-útmutató és a HRV-tévhit árnyalt és pontos. A Drake-vizsgálat adagját két szöveg is „egy kávéra” egyszerűsíti. |
| Jógaanatómiai és biomechanikai precizitás | **9,5/10** | Az ülésútmutató mintaszerű: a csípő kifelé forgatása, a térd védelme, a medence emelése, a protézis és a csontritkulás szabályai mind szerepelnek. Az új anatómiai fogalmak (medencefenék, porckorong, fascia, ortosztatikus hipotenzió) pontosak. |
| Légzés-, meditációs pedagógia és hagyományhűség | **9/10** | A kezdői elakadások (zsibbadó láb, elalvás, túl sok élmény) mindenhol kezelve vannak. Az ütemező öt alap szintű technikánál nem a kezdő ritmust adja, amelyet az adatlap ajánl. |
| Interaktív eszközök és UX-biztonság | **8,5/10** | Az ütemező nyilatkozata, adagolása és esti módja jó; a kezdő ritmus és a választható időtartam viszont több alapadatlapon túllépi a saját kezdő ajánlást. |

**Összkép:** a december 13-i bővítés (17 új oldal és gyűjtemény) szakmailag erős, a biztonsági keret mindenhol megjelenik. Kritikus (🔴) hibát ebben a körben sem találtunk. Öt 🟠 tétel van: a pánikroham „nem veszélyes” mondata a blogpiszkozatban, a koffein várandóssági határának ellentmondása, a forró jóga várandóssági figyelmeztetése, az ütemező kezdő ritmusa és a PHQ-9 jegyzetének hiányzó krízis-utalása. A 3. kör hét 🟡 tételéből egy javult (a „hiperventilláció” alak a weboldal szövegében), a többi nyitott.

## 2. Kritikus biztonsági riasztások (vörös zászlók)

Ebben a körben nincs 🔴 tétel. Az előző körök piros tételeit (ütemező-adagolás, állapot-ajánló) a szkript újra ellenőrizte: felügyeletet igénylő technikánál nincs ütemező, és az alapértelmezett 3 perc minden ütemezős adatlapon belül marad a kezdő ajánláson.

**Közzététel előtt kötelező:** a 3.1-es tételt a 4. blogpiszkozat közzététele előtt javítani kell.

---

## 3. Részletes lektori észrevételek

### 3.1 [Életmódorvos · Idegtudós | 🟠 Fontos] Éjszakai pánikroham: a „nem veszélyes” megnyugtatás a szívpanasz kizárása nélkül

- **Hely:** `docs/blog-piszkozatok/04-nem-tudok-elaludni.md:79`
- **Eredeti szöveg:** „**Ha pánikkal ébredsz.** Az éjszakai pánikroham ijesztő, de nem veszélyes, és néhány perc alatt lecseng.”
- **Szakmai és biztonsági elemzés:** a mondat a már diagnosztizált pánikbetegségre igaz. Aki először ébred éjjel heves szívdobogással, mellkasi szorítással, légszomjjal és halálfélelemmel, annál a tünetek szívritmuszavar, szívizom-vérellátási zavar vagy alvási apnoé jelei is lehetnek. Az olvasó a mondat alapján otthon maradhat olyan panasszal, amely sürgős orvosi vizsgálatot igényel. Az „néhány perc alatt lecseng” is túl határozott: a roham csúcsa jellemzően 10 percen belül van, de a lecsengés tovább tarthat.
- **Javasolt megfogalmazás:** „**Ha pánikkal ébredsz.** Ha már tudod, hogy pánikrohamaid vannak, és az orvosod kizárta a testi okokat, a roham ijesztő, de nem veszélyes, és többnyire negyedórán belül enyhül. Ha először ébredsz így, vagy a panasz más, mint szokott (mellkasi fájdalom, a karba vagy az állkapocsba sugárzó szorítás, ájulásérzés), ne várj: hívd a 112-t. Ha egyébként visszatérően fordul elő, mondd el a háziorvosodnak, mert az éjszakai szívdobogás mögött szívritmuszavar vagy alvási apnoé is állhat.”

### 3.2 [Életmódorvos | 🟠 Fontos] Koffein várandósság alatt: a gyűjteményen belül két eltérő határ

- **Hely:** `src/data/lifestyle/topics.ts:263`, szemben a `src/data/lifestyle/guidelines.ts:32` sorral
- **Eredeti szöveg:** topics.ts: „Várandósság alatt a WHO napi legfeljebb 300 mg koffeint javasol; …” guidelines.ts: „Várandósok és szoptatók: Napi legfeljebb 200 mg koffein.” (EFSA, 2015)
- **Szakmai és biztonsági elemzés:** a 3. kör 3.1-es tétele nyitott maradt, és azóta az új „Hivatalos életmód-ajánlások” oldal már a helyes, EFSA szerinti 200 mg-ot közli. Az olvasó így két oldalon két határt lát, és a magasabbat követheti. A WHO 2016-os ajánlása ráadásul a napi 300 mg *fölötti* bevitel csökkentéséről szól, nem 300 mg-os felső határról.
- **Javasolt megfogalmazás (topics.ts:263):** „Várandósság alatt az Európai Élelmiszerbiztonsági Hatóság (EFSA) napi legfeljebb 200 mg koffeint tart biztonságosnak, ez nagyjából két csésze kávé. Szívritmuszavarban beszélj orvosoddal a koffeinről.”

### 3.3 [Életmódorvos · Jógaanatómia | 🟠 Fontos] Forró jóga: várandósság alatt kerülendő, nem csak „kérdezd meg az orvosod”

- **Hely:** `src/data/yoga-styles.ts:226`
- **Eredeti szöveg:** „A hőség megterheli a keringést: kiszáradás, szédülés, ájulás előfordulhat. Várandósság, szív- és érrendszeri betegség, alacsony vagy magas vérnyomás esetén előbb kérdezd meg az orvosodat; igyál előtte és utána.”
- **Szakmai és biztonsági elemzés:** a 35-40 fokos teremben végzett mozgás a test maghőmérsékletét emelheti; az anyai túlmelegedés az első harmadban a velőcső-záródási rendellenességek ismert kockázati tényezője. Az amerikai szülészeti társaság (ACOG) a várandósság alatti mozgásról szóló ajánlásában kifejezetten a forró jóga és a forró pilates kerülését kéri. A „kérdezd meg az orvosodat” megfogalmazás ennél engedékenyebb. A hőártalom jelei (fejfájás, hányinger, zavartság, a verejtékezés megszűnése) sem szerepelnek, pedig ezek a megállás jelei.
- **Javasolt megfogalmazás:** „A hőség megterheli a keringést: kiszáradás, szédülés, ájulás előfordulhat. Várandósság alatt ne gyakorolj fűtött teremben. Szív- és érrendszeri betegség, alacsony vagy magas vérnyomás, illetve hőérzékenységet okozó gyógyszer szedése esetén előbb kérdezd meg az orvosodat. Igyál előtte és utána, és ha fejfájást, hányingert, zavartságot érzel, vagy megszűnik a verejtékezésed, azonnal hagyd el a termet, és hűtsd le magad.”

### 3.4 [Légzésmester · UX | 🟠 Fontos] Ütemező: öt alap szintű technikánál nem a kezdő ritmust és időtartamot adja

- **Hely:** `src/types/breathwork.ts:74` (a szerződés: a `steps` „a kezdő szintű ajánlott ütem”) és `src/types/breathwork.ts:88` (az adagolás nem lépheti túl a `practice.beginner` értékét); `src/components/breath-pacer.tsx:11` (alapértelmezett időtartamok: 1, 3, 5, 10 perc)
- **Eredeti adatok (szkriptes összevetés):**

| Adatlap | Az ütemező ritmusa | Az adatlap kezdő ajánlása |
|---|---|---|
| Megnyújtott kilégzés (`src/data/breathwork/klinikai.ts:814`) | 4 be, 8 ki | „3:6 vagy 4:6 arány, 2-3 perc” |
| Dobozlégzés (`klinikai.ts:90`) | 4-4-4-4, tartással üres tüdővel is | „3 másodperces fázisok, 2-3 perc” |
| Háromszöglégzés (`klinikai.ts:739`) | 4-4-4 | „3 másodperces fázisok, 2-3 perc” |
| Taktikai légzés (`src/data/breathwork/sport.ts:321`) | 4-4-4-4 | „3-4 másodperces fázisokkal, napi 2-3 perc” |
| Anuloma viloma (`src/data/breathwork/hatha.ts:91`) | 4 be, 6 ki (1:1,5) | „5-10 kör (3-5 perc), 1:1 arányban” |

  A választható 10 perc 16 ütemezős adatlapon több a kezdő ajánlásnál (például dobozlégzés, háromszöglégzés, taktikai légzés: „2-3 perc”; heartmath: „1-3 perc”; megnyújtott kilégzés: „2-3 perc”). Az alapértelmezett 3 perc mindenhol rendben van.
- **Szakmai és biztonsági elemzés:** a szorongó kezdőnél a hosszú kilégzés (1:2 arány 5/perces légzésnél) és az üres tüdővel tartott szünet légszomjat, kapkodó következő belégzést, ritkán pánikérzést válthat ki. Ezért ajánlja maga az adatlap a rövidebb kezdést. Az ütemező viszont a haladóbb ritmust vezeti, és rövidebbet nem lehet választani. A 4. blogpiszkozat (`04-nem-tudok-elaludni.md:59`) „4 be, 6-8 ki; ha feszít, rövidítsd” tanácsa után éppen erre az ütemezőre küldi az olvasót, amely a 4:8-at kéri.
- **Javasolt megoldás:** a `steps` a kezdő ajánlást kövesse (megnyújtott kilégzés: 4 be, 6 ki; doboz- és háromszöglégzés: 3 másodperces fázisok; taktikai légzés: 3-3-3-3; anuloma viloma: 4 be, 4 ki), a haladó ritmus maradjon a `pattern` szövegében. Ahol a kezdő ajánlás „2-3 perc” vagy „1-3 perc”, kapjon az adatlap saját adagolást, például `dose: { unit: "perc", options: [1, 2, 3], default: 2 }`. Hosszabb távon a 2. kör javaslata szerint az ütemező kínálhatna „kezdő” és „gyakorlott” ritmust.

### 3.5 [Idegtudós · Életmódorvos | 🟠 Fontos] PHQ-9: a jegyzet nem szól az önsértő gondolatokról

- **Hely:** `src/data/instruments.ts:77`
- **Eredeti szöveg:** „Szűrőeszköz, diagnózist nem ad. Ha az utóbbi időben sokszor érzel reménytelenséget, a Mikor kérj segítséget? oldalon megtalálod, kihez fordulhatsz.”
- **Szakmai és biztonsági elemzés:** a PHQ-9 kilencedik kérdése az önsértés vagy a halál gondolatára kérdez rá, és ez a kérdőív a depressziós olvasót vonzza a leginkább. A jegyzet a reménytelenségnél csak egy linket ad. Aki önsértő gondolatokkal olvassa, annak a számot közvetlenül érdemes megadni, ahogy a 4. blogpiszkozat is teszi (`04-nem-tudok-elaludni.md:108`).
- **Javasolt megfogalmazás:** „Szűrőeszköz, diagnózist nem ad. Ha az utóbbi időben sokszor érzel reménytelenséget, a Mikor kérj segítséget? oldalon megtalálod, kihez fordulhatsz. Ha önsértő gondolataid vannak, most hívd a 116-123-as lelki elsősegély-vonalat (éjjel-nappal, ingyenes), veszély esetén a 112-t.”

### 3.6 [Életmódorvos | 🟡 Finomhangolás] A Drake-vizsgálat adagja: „egy délutáni kávé” helyett 400 mg

- **Hely:** `docs/blog-piszkozatok/04-nem-tudok-elaludni.md:25`, `src/data/myths/index.ts` („A délutáni koffein nem zavarja az éjszakai alvást”, 748. sortól)
- **Eredeti szöveg:** blog: „egy délutáni kávé még éjjel is ébren tarthat: egy vizsgálatban a lefekvés előtt 6 órával elfogyasztott koffein is több mint egy órával rövidítette az alvást”; tévhit: „a lefekvés előtt hat órával bevett közepes adag koffein”
- **Szakmai elemzés:** Drake és mtsai (2013) 400 mg koffeint adtak, ez kb. 3-4 csésze kávé. Az egy órás rövidülés erre az adagra igaz; egy csésze kávéra nem vihető át egy az egyben, és a „közepes adag” megnevezés is alábecsli.
- **Javasolt megfogalmazás:** blog: „egy vizsgálatban a lefekvés előtt 6 órával bevett nagy adag (400 mg, kb. 3-4 csésze kávényi) koffein is több mint egy órával rövidítette az alvást. Kisebb adag hatása kisebb, de érzékenyeknél egy délutáni kávé is számíthat.” Tévhit: „közepes adag” helyett „nagy adag (400 mg) koffein”.

### 3.7 [Életmódorvos | 🟡] Koffein-időzítés: a fix „délután 2” a cikkben is megjelent

- **Hely:** `docs/blog-piszkozatok/04-nem-tudok-elaludni.md:90`, továbbá a 3. kör 3.6-os tétele: `src/lib/lifestyle-compass.ts:247`, `:266`
- **Eredeti szöveg:** „Délután 2 után | nincs kávé, energiaital, erős tea”
- **Szakmai elemzés:** ugyanaz a probléma, mint a 3. körben: a fix óra csak 20-22 óra körüli lefekvésnél felel meg a cikk saját 6 órás érvelésének. A cikk ráadásul a késő fekvőt (0:40, 1:15) szólítja meg, akinek a szabály feleslegesen szigorú.
- **Javasolt megfogalmazás:** „Lefekvés előtt 6 órával | nincs kávé, energiaital, erős tea (este 10-es fekvésnél délután 4-ig)”.

### 3.8 [Légzésmester · CBT-I | 🟡] „Ne nézd az órát” és „20 perc után kelj fel” egymás mellett

- **Hely:** `docs/blog-piszkozatok/04-nem-tudok-elaludni.md:73-75`, `:132`
- **Szakmai elemzés:** a két szabály együtt ellentmondásosnak hat: a 20 percet csak órával lehet mérni. A CBT-I ingerkontroll-utasítása ezért kifejezetten becsült időt kér.
- **Javasolt megfogalmazás:** „**Ha úgy érzed, hogy már kb. 20 perce nem jön az álom, kelj fel.** Nem kell hozzá órát nézned: elég a saját becslésed.”

### 3.9 [Jógaanatómia | 🟡] Lábak a falon: a várandóssági és a reflux-szabály hiányzik a cikkből

- **Hely:** `docs/blog-piszkozatok/04-nem-tudok-elaludni.md:51`
- **Eredeti szöveg:** „Zöldhályognál vagy a recehártya betegségénél csak rövid ideig csináld, vagy hagyd ki; magas vérnyomásnál előbb kérdezd meg az orvosodat.”
- **Szakmai elemzés:** a cikk ágyba készülő, gyakran várandós vagy refluxos olvasónak ajánlja a hanyatt fekvő helyzetet. Az adatlap tartalmazza a szabályokat, de a cikk csak egy részüket idézi.
- **Javasolt megfogalmazás (a mondat végére):** „Várandósság második felében ne feküdj hosszan a hátadon, inkább oldalt fekve pihenj; refluxnál este, közvetlenül vacsora után hagyd ki.”

### 3.10 [Életmódorvos | 🟡] A cikk „Fordulj orvoshoz” listájából hiányzik a nyugtalan láb

- **Hely:** `docs/blog-piszkozatok/04-nem-tudok-elaludni.md:103`
- **Szakmai elemzés:** az elalvási nehézség gyakori, kezelhető oka a nyugtalan láb szindróma (esti, nyugalomban jelentkező, mozgásra enyhülő lábkellemetlenség), amely vashiánnyal is összefügghet. Az esti rutin erre nem hat.
- **Javasolt sor:** „esténként, nyugalomban kellemetlen, mozgáskényszert keltő érzés jelentkezik a lábadban, amely mozgásra enyhül”.

### 3.11 [Életmódorvos | 🟡] „Mikor kérj segítséget?”: az orvosi ügyelet száma hiányzik

- **Hely:** `src/data/help.ts:11` (`HELPLINES`)
- **Szakmai elemzés:** a lista a 112-t és lelki segélyvonalakat ad. A légzőgyakorlat utáni, nem életveszélyes, de el nem múló testi panasznál (tartós zsibbadás, szívdobogás) a központi orvosi ügyelet (1830) a megfelelő szint; e nélkül az olvasó a 112 és a „várok reggelig” között választ. A meglévő számokat ellenőriztük: a 116-123, a Kék Vonal (116-111, 24 év alattiaknak), az OKIT (06 80 20 55 20) és a dohányzásról leszokást segítő zöld szám (06 80 44 20 44) helyes.
- **Javasolt tétel:** `{ name: "Központi orvosi ügyelet", number: "1830", tel: "1830", when: "Éjjel-nappal, ingyenes", for: "Ha sürgős, de nem életveszélyes testi panaszod van rendelési időn kívül, például el nem múló szívdobogás vagy zsibbadás gyakorlás után." }` (a számot élesítés előtt az aktuális NNGYK- vagy OMSZ-forrásból ellenőrizni kell).

### 3.12 [Idegtudós | 🟡] HRV-útmutató: a gyógyszerek és a pacemaker hatása

- **Hely:** `src/data/hrv-guide.ts:31`
- **Eredeti szöveg:** „… A magasabb érték sem mindig jobb: bizonyos szívritmuszavarok is mérhető ingadozást okoznak.”
- **Szakmai elemzés:** a béta-blokkolók és más szívritmust befolyásoló gyógyszerek érdemben megváltoztatják a HRV-t, pacemakerrel vagy pitvarfibrillációval a szám nem értelmezhető. Ez a HRV-t figyelő szívbetegeknek lényeges.
- **Javasolt kiegészítés:** „Szívritmust befolyásoló gyógyszer (például béta-blokkoló), pacemaker vagy pitvarfibrilláció mellett a HRV-szám nem a szokásos módon értelmezhető; erről a kezelőorvosodat kérdezd.”

### 3.13 [Jógaanatómia | 🟡] Zsibbadó láb: a lábfejejtés mint megállási jel

- **Hely:** `src/data/seating.ts:353-355` („Hamar elzsibbad a lábad”)
- **Szakmai elemzés:** a hosszú sarkon ülés és guggolás ismert szövődménye a szárkapocsideg (nervus peroneus) nyomási bénulása, amely lábfejejtéssel jár („jógaláb”). A szöveg jól leírja a megelőzést, de nem mondja meg, mikor nem elég kivárni.
- **Javasolt kiegészítés:** „Ha felállás után néhány perccel is zsibbad a lábad, vagy nem tudod a lábfejed felemelni (a lábujjaid leérnek járás közben), ne ülj többet így, és fordulj orvoshoz.”

### 3.14 [Pszichiátria · Módszertan | 🟡] PSQI: hét összetevő, de csak hat van felsorolva

- **Hely:** `src/data/instruments.ts:111`
- **Eredeti szöveg:** „Az alvás minőségét hét összetevő mentén: elalvási idő, alvásidő, hatékonyság, zavaró tényezők, altatószer-használat és nappali működés.”
- **Javasolt megfogalmazás:** „… hét összetevő mentén: szubjektív alvásminőség, elalvási idő, alvásidő, alvási hatékonyság, zavaró tényezők, altatószer-használat és nappali működés.”

### 3.15 [Életmódorvos | 🟡] Bevezető levél: abszolút „biztonságos légzés”

- **Hely:** `src/lib/intro-letters.ts:518` (és a Tréning ajánlóiban)
- **Eredeti szöveg:** „… egy biztonságos légzést, amely bármikor kéznél van, a stresszes helyzetekben is …”
- **Szakmai elemzés:** a lassú légzés a legtöbb embernek valóban biztonságos, de az 1. kör „mindig segít” javításához hasonlóan itt is jobb a kevésbé abszolút forma. Pánikbetegségben a légzésre figyelés eleinte szorongást is fokozhat (ezt a 4. blogpiszkozat helyesen ki is mondja).
- **Javasolt megfogalmazás:** „egy kíméletes, a legtöbb ember számára biztonságos légzést, amely a stresszes helyzetekben is kéznél van”.

### 3.16 A 3. kör tételeinek állapota

| 3. kör tétel | Állapot | Megjegyzés |
|---|---|---|
| 3.1 Koffein várandósság (`topics.ts:263`) | ❌ nyitott | Most már belső ellentmondás is, lásd 3.2 |
| 3.2 Viparíta karaní mudrá | ✅ lezárva | A gyűjtemény megszűnt |
| 3.3 Endorfin-állítások (`meditations/osho.ts:252`, `:254`, `:509`, `:705`) | ❌ nyitott | |
| 3.4 Kemoreceptorok „deszenzitizálása” (`breathwork/hatha.ts:219`) | ❌ nyitott | Ugyanez a kijelentő mód a `breathwork/kundalini.ts:203` sorban is áll: „amelynek tűrése a kemoreceptorok fokozatos deszenzitizálását jelenti” |
| 3.5 hiperventilláció → hiperventiláció | ⚠️ részben | A weboldal szövegében javítva (csak a technikai azonosító `hiperventillacio` maradt); a blogpiszkozatban (`docs/blog-piszkozatok/01-…md:136`) és így valószínűleg a közzétett cikkben is még a régi alak áll |
| 3.5 Bohr-effektus, respiratorikus alkalózis, torokzár, antara kumbhaka, energetizáló | ❌ nyitott | `breathwork/sport.ts:37`, `:50`, `:53`; `hatha.ts:448`, `kundalini.ts:50`, `:52`, `:277`, `taxonomy.ts:129`; `hatha.ts:1573`, `:1576`; `glossary/joga.ts:286`; `meditations/hindu-joga.ts:789` |
| 3.5 dhjána szinonimái (csan, zen) | nem ellenőriztük újra | |
| 3.6 Koffein-időzítés | ❌ nyitott | Az új blogpiszkozatban is, lásd 3.7 |
| 3.7 Trátaka gyógyító állítás, fordított hasi légzés adagolása, vezetés közbeni rövid légzés | ❌ nyitott | A fordított hasi légzés 10 perces választása a 3.4-es szkriptlistában is szerepel |

---

## 4. Kontraindikációs és terminológiai mátrix

### 4.1 Technikánkénti és oldalankénti biztonsági hiánylista

| Technika / oldal | Hiány | Súlyosság |
|---|---|---|
| Blog: Nem tudok elaludni (piszkozat) | Pánikroham: szívpanasz kizárása, 112 | 🟠 3.1 |
| Blog: Nem tudok elaludni (piszkozat) | Lábak a falon: várandósság, reflux | 🟡 3.9 |
| Blog: Nem tudok elaludni (piszkozat) | Nyugtalan láb a „Fordulj orvoshoz” listában | 🟡 3.10 |
| Koffein és alvás témalap | EFSA szerinti 200 mg várandósság alatt | 🟠 3.2 |
| Forró jóga | Várandósság: kerülendő; hőártalom megállási jelei | 🟠 3.3 |
| Megnyújtott kilégzés, dobozlégzés, háromszöglégzés, taktikai légzés, anuloma viloma | Az ütemező kezdő ritmusa | 🟠 3.4 |
| 16 ütemezős alapadatlap | A 10 perces választás túllépi a kezdő ajánlást | 🟠 3.4 |
| PHQ-9 a Mérőeszközök kalauzában | Közvetlen krízisszám | 🟠 3.5 |
| Mikor kérj segítséget? | Orvosi ügyelet (1830) | 🟡 3.11 |
| HRV-útmutató | Gyógyszer, pacemaker, pitvarfibrilláció | 🟡 3.12 |
| Ülés: zsibbadó láb | Lábfejejtés mint orvosi jel | 🟡 3.13 |

**Szkriptes lefedettség (ebben a körben ellenőrizve):**
- Felügyeletet igénylő (magas kockázatú) technikánál nincs ütemező.
- Az ütemező alapértelmezett időtartama (3 perc) minden ütemezős adatlapon belül marad a kezdő ajánláson; csak a választható 5 és 10 perc lépi túl (3.4).
- Az ütemező nyilatkozata (`src/components/breath-pacer.tsx:266`) a vizet, a járművezetést, az ülő vagy fekvő helyzetet és a megállási jeleket is tartalmazza; a képernyőzár a futás végén felszabadul.
- Az ülésútmutató minden keresztezett lábú, lótusz- és térdelő ülésnél tartalmazza a térdvédelmi szabályt, a protézist és a meniszkuszsérülést (`src/data/seating.ts:12-16`, ülésmódonként `avoidIf`).

### 4.2 Egységes szakmai fogalomtár

| Jelenlegi alak | Javasolt egységes alak | Szakmai indoklás |
|---|---|---|
| hiperventilláció (blogpiszkozat 01 és a közzétett cikk) | hiperventiláció | A weboldal szövegében már javítva; a blog az adatbázisban is javítandó |
| Bohr-effektus | Bohr-hatás | A Fogalomtár címszava |
| respiratorikus alkalózis | légzési alkalózis | A Fogalomtár címszava; első előfordulásnál zárójelben maradhat |
| torokzár (dzsálandhara bandha) | állzár | A hangrés zárása külön mozzanat |
| antara kumbhaka | antar kumbhaka | A gyűjteményben ez az uralkodó alak |
| energetizáló gyakorlatok | energizáló gyakorlatok (Energization Exercises) | CLAUDE.md nyelvhelyességi döntés |
| „biztonságos légzés” (abszolút) | „kíméletes, a legtöbb ember számára biztonságos légzés” | 3.15 |
| „közepes adag koffein” (Drake 2013) | „nagy adag (400 mg) koffein” | 3.6 |
| jóga nidra (13 előfordulás) / jóga nidrá (7 előfordulás) a `src/data` alatt, és a 04-es blogpiszkozatban | egy alak, javasolt: jóga nidrá | A szanszkrit nidrā hosszú á; a két alak most vegyesen szerepel |

## 5. Erősségek

- **Mikor kérj segítséget?** A segélyvonalak helyesek és kattinthatók, a nemkívánatos hatások gyakoriságát a valós forrás (Farias és mtsai, 2020: 83 vizsgálat, összesen 8,3 százalék, kísérleti vizsgálatokban 3,7 százalék) alapján, ijesztgetés nélkül közli, és a teendők sorrendje (megállás, kifelé fordított figyelem, mozgás, rövidebb gyakorlás, szakember) a trauma-érzékeny gyakorlat szerinti.
- **Ülés és kellékek:** a lótusz a csípő kifelé forgatásából indul, a térd soha nem csavarható, a meniszkuszsérülés, a protézis, a csontritkulás, a várandósság és a zsibbadás mind külön helyzetként szerepel; a szék teljes értékű meditációs ülés.
- **HRV-útmutató és HRV-tévhit:** helyesen különíti el a gyakorlás közbeni (légzés vezérelte) és a nyugalmi (állapotot tükröző) HRV-t, és kimondja, hogy a szám miatti aggódás maga is ronthatja az alvást.
- **Mérőeszközök:** szándékosan nincs bennük kérdés, pontozás és határérték, minden szűrőkérdőívnél ott a „diagnózist nem ad” mondat.
- **Bizonyítéktérkép:** óvatos szintezés („erősebb” csak a depressziós visszaesés megelőzésénél és a mozgás vérnyomáscsökkentő hatásánál), a rövid mindfulness-gyakorlások publikációs torzítását is közli.
- **Tévhitek, új tételek:** a forrásadatok (Topiwala 2017, Vierra 2022, Coles 2022, Edwards 2023, Laborde 2022, Ekelund 2016) helyesek; a „légzőgyakorlat mindenkinek ártalmatlan” tétel a vízben végzett tartás halálos kockázatát forráshoz kötve mondja ki.
- **Oktatóválasztás:** a Yoga Alliance-fokozatok (RYT-200, RYT-500, E-RYT, 75 órás továbbképzés) adatai pontosak, és a kérdések között szerepel a kézzel igazítás előtti hozzájárulás.
- **Blogpiszkozat (alvás):** a CBT-I-t első választásként, helyes számokkal (Trauer 2015: kb. 19 perc elalvási idő, kb. 26 perc éjszakai ébrenlét) és a friss európai és amerikai irányelvekkel mutatja be; a 4-7-8 „egy perc” ígéretét cáfolja; pánikbetegségben külső horgonyt ajánl a légzés előtt.

## 6. Korlátok

- A Skool-tananyag és a Tréning élő tartalma nincs a forrásfájlokban, ezért nem vizsgáltuk.
- A közzétett blogcikkek szövegét a piszkozatok alapján néztük; az adatbázist nem kérdeztük le.
- A Ki kicsoda (`src/data/people.ts`, 65 személy), a hagyományok kalauza és az olvasólista életrajzi és bibliográfiai adatai emberi lektorálást igényelnek; szakmai-biztonsági tartalmuk nincs.
- A segélyvonalakat és a koffeinhatárokat nyilvános forrásokból ellenőriztük; a javasolt 1830-as ügyeleti számot élesítés előtt hivatalos forrásból újra kell ellenőrizni.
