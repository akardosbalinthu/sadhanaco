# A Tudástár bővítése: fejlesztési terv és ütemezés

Készült: 2026. december 13. · Állapot: jóváhagyva (Bálint, 2026. december 13.). Kész: 1. hét (közös kereső-bővítés, Ülés és kellékek: `/tudastar/ules`, `scripts/check-seating.ts`) és 2–3. hét (Fogalomtár: 104 szócikk, `/fogalomtar`, automatikus linkelés az adatlapokon, `scripts/check-glossary.ts 104`) és 4–5. hét (Kutatástár: 186 azonosított forrás DOI-val vagy PubMed-azonosítóval, `/kutatastar`, az adatlapok szöveges hivatkozásai ide linkelnek, `scripts/check-research.ts 186`; a visszavont Brooks 2016 és az azonosíthatatlan Shetkar 2017, Eyerman 2013 hivatkozás kikerült, a hibás évszámok, folyóiratnevek és címek javítva) és 6–8. hét (Az életmódorvoslás hat pillére: `/eletmodorvoslas`, 6 pillérlap, 29 témalap, 6 recept allergénjelöléssel; 25 új életmód-kutatás a Kutatástárban, így 211 forrás; az Életmód-térkép eredménye a pillérlapokra linkel; `scripts/check-lifestyle.ts 29`; a recept-ízelítő ideiglenes, Bálint a Skool-recepttár receptjeire cserélheti) és 9. hét (Tévhitek: 32 tétel négy ítélettel, `/tevhitek`, FAQPage, `scripts/check-myths.ts 32`) és 10–11. hét (Mudrák és bandhák: 25 mudrá és 5 bandha, `/mudrak`, a bandháknál végrehajtási lépések nélkül; a bandhás légzésvisszatartás magas szintű, ezért a Légzéstechnikák mahá bandha adatlapja is „magas” lett; `scripts/check-mudras.ts 30`) és 12. hét (Napi összeállítás: `/tudastar/napi-osszeallitas`, 6 állapot, reggel és este, csak alap óvatosságú, kezdő adatlapok, napon belül állandó választás, adatgyűjtés nélkül; `scripts/check-daily.ts`) és 15–16. hét (Klasszikus szövegek: 8 alapszöveg kalauza, `/klasszikus-szovegek`, saját összefoglalók, a ráépülő adatlapok linkjeivel; `scripts/check-texts.ts 8`) és 17. hét (Idővonal: 84 esemény öt hagyománycsoportban, `/tudastar/idovonal`, mindegyik adatlapra, szövegre vagy kutatásra mutat, az évszámokat és a neveket a szkript az adatlappal veti össze; `scripts/check-timeline.ts`). A 3.9 (Mozgásos meditációk) Bálint döntése szerint kimarad (2026. december 13.). 3.12 kész: a Tudástár főoldala négy csoportban, a láblécben az új gyűjtemények, záró riport: `docs/tudastar-zaro-riport.md`; élesítésre és Bálint lektorálására vár

> **Megjegyzés (2026. december 13.):** a 7. tétel (Mudrák és bandhák) Bálint döntése alapján megszűnt; az alábbi terv erről szóló részei csak történetiek.
Kiindulás: a Tudástár jelenleg négy gyűjtemény (164 ászana, 84 légzéstechnika, 118 meditáció, 77 mantra),
közös keresővel, kereszthivatkozásokkal (`src/data/crosslinks.ts`), módszertani oldallal (`/tudastar/modszertan`),
ászanatervezővel, Életmód-térképpel és bloggal.

A hanganyag és az angol nyelvű változat ebben a tervben nem szerepel (Bálint döntése, 2026. december 13.).

---

## 1. Mit építünk (10 fejlesztés)

| # | Fejlesztés | Típus | Terjedelem (cél) | Cím |
|---|---|---|---|---|
| 1 | Közös alapok | infrastruktúra | | |
| 2 | Ülés és kellékek | tartalom | 1 áttekintő + 10–12 ülésmód | `/tudastar/ules` |
| 3 | Fogalomtár | tartalom + automatikus linkelés | 104 szócikk (kész) | `/fogalomtar`, `/fogalomtar/[slug]` |
| 4 | Kutatástár | tartalom + adatkinyerés | kb. 150–200 forrás | `/kutatastar`, `/kutatastar/[slug]` |
| 5 | Az életmódorvoslás hat pillére | tartalom | 6 pillérlap + kb. 30 témalap | `/eletmodorvoslas`, `/eletmodorvoslas/[pillar]/[slug]` |
| 6 | Tévhitek: „Igaz-e, hogy…?” | tartalom | kb. 30 tétel | `/tevhitek`, `/tevhitek/[slug]` |
| 7 | Mudrák és bandhák enciklopédiája | enciklopédia | kb. 25 mudrá + 5 bandha | `/mudrak` |
| 8 | Állapot szerinti napi összeállítás | eszköz | | `/tudastar/napi-osszeallitas` |
| 9 | Mozgásos meditációk és csikung | enciklopédia | kb. 25 forma | `/mozgasos-meditaciok` |
| 10 | Klasszikus szövegek kalauza | tartalom | 6–8 szöveg | `/klasszikus-szovegek` |
| 11 | Idővonal | tartalom (meglévő adatból) | kb. 80 esemény | `/tudastar/idovonal` |

A címek véglegesek (2026. december 13.), és utána nem változtatjuk őket (a külső linkek miatt).

---

## 2. Minden új gyűjteményre érvényes minőségi keret

Ugyanaz a mérce, mint a meglévő négy enciklopédiánál:

1. **Típusos adatmodell** (`src/types/*.ts`) és adatfájlok (`src/data/...`), nem adatbázis: verziókövetett, lektorálható, gyors.
2. **Ellenőrző szkript** (`scripts/check-*.ts`): darabszám, kötelező mezők, egyedi slug, élő hivatkozások,
   gondolatjel- és „nemcsak… hanem” tilalom, biztonsági szabályok (lásd az egyes fejlesztéseknél).
3. **Bizonyítékszint és forrás** minden élettani vagy egészségi állításnál (a meglévő `EvidenceLevel` skálával).
4. **Biztonsági réteg:** óvatossági szint (`alap | fokozott | magas`), ahol gyakorlásról van szó; magas szintű tétel nem
   kerül ajánlóba, kezdő tétel mellé nem kerül haladó.
5. **Kereszthivatkozások** a meglévő adatlapokra (legfeljebb 3, indoklással), a `check-crosslinks.ts` kiterjesztésével.
6. **Keresés és SEO:** bekerül a Tudástár közös keresőjébe, az oldaltérképbe (`src/app/sitemap.ts`), saját
   strukturált adattal (JSON-LD), OG-képpel (`scripts/og-images.mjs`).
7. **Módszertan:** a `/tudastar/modszertan` oldal új szakaszt kap minden gyűjteményhez; a javítások a `revisions.ts`-be kerülnek.
8. **Hangnem:** `docs/hangnem.md`, `docs/ARCULAT.md`; ezoterikus ígéret, gyógyítási állítás nincs.
9. **Lektorálás:** élesítés előtt Bálint átnézi a tartalmat (tételesen vagy szúrópróbával, gyűjteményenként megállapodva).

**Szabályi feltétel:** a CLAUDE.md 7.17-es pontja szerint gyakorlatnevet csak a felsorolt kivételek (enciklopédiák, blog)
nevezhetnek meg. A 3., 6., 7., 8., 9., 10. és 11. fejlesztés megnevez technikákat, ezért ezekre a kivételt ki kell
terjeszteni (megtörtént, lásd 6. pont). A Társaság programjának tartalmáról egyik új oldal sem ír.

---

## 3. A fejlesztések részletesen

### 3.1 Közös alapok (1. hét)
- Közös típusok: `Source` (forrás), `GlossaryRef` (fogalomhivatkozás), `CautionLevel` és `EvidenceLevel` egy helyre emelve.
- **Automatikus fogalomlinkelés:** egy szövegkomponens, amely az adatlapok szövegében a Fogalomtár kifejezéseinek első
  előfordulását csendes, aláhúzott linkké alakítja (oldalanként egyszer, villogás és felugró ablak nélkül).
- A Tudástár keresőjének bővítése új gyűjteménytípusokkal; közös adatlap-elrendezés az új gyűjteményekhez.
- Közös ellenőrző segédfüggvények a szkriptekhez (gondolatjel, kötelező mezők, slugok).

### 3.2 Ülés és kellékek (1. hét, gyors eredmény)
- Áttekintő: hogyan válassz ülésmódot a csípőd, a térded és a hátad alapján; mikor szék, mikor fekvés.
- Ülésmódonként (szék, ülőpárna, meditációs pad, térdelő ülés, törökülés, fél lótusz, lótusz, falnak támaszkodva,
  fekve, állva): kinek való, gyakori hibák, kellékek, mikor ne.
- A meglévő „Hogyan ülj biztonságosan?” blokk (`src/data/seating.ts`) erre az oldalra mutat; a lótuszülés
  mesterkurzus és a G6 blogcikk ide linkel.
- Ellenőrzés: a lótusz és a fél lótusz térdvédelmi figyelmeztetése kötelező mező.

### 3.3 Fogalomtár (2–3. hét)
- Kb. 60 tudományos fogalom (HRV, vagusideg, baroreflex, légzési szinusz-aritmia, hipokapnia, kemoreflex, DMN,
  tolerancia-ablak, interocepció, polivagális modell a vitatottságával…) és kb. 60 jóga- és meditációs fogalom
  (pránájáma, kumbhaka, bandha, dristi, pratjáhára, dháraná, szati, szamatha, vipasszaná…).
- Szócikk: rövid meghatározás (1–2 mondat, ez a kiemelt válasz a keresőknek), bővebb magyarázat, „mit tudunk és mit nem”,
  rokon fogalmak, mely adatlapokon szerepel (automatikusan számolva).
- Strukturált adat: `DefinedTerm` / `DefinedTermSet`.
- Ellenőrzés: minden fogalomnál van meghatározás és legalább egy előfordulás a gyűjteményekben; a tudományos
  fogalmaknál bizonyítékszint.

### 3.4 Kutatástár (4–5. hét)
- A meglévő adatlapok szövegéből kb. 200 hivatkozás (szerző, év) kinyerése szkripttel, kézi egyesítéssel és pontosítással
  (cím, folyóirat, DOI vagy PubMed-azonosító).
- Forrásonként: vizsgálattípus (randomizált, összefoglaló elemzés, megfigyeléses, esetleírás), létszám, fő eredmény
  egy mondatban, korlátok, mely adatlapok idézik.
- Az adatlapokon a szöveges hivatkozás a Kutatástár bejegyzésére linkel.
- Ellenőrzés: minden szövegbeli hivatkozásnak van bejegyzése, és fordítva; DOI-formátum.
- **Kockázat:** a kinyerés után minden forrást ellenőrizni kell; amit nem tudunk azonosítani, az adatlapon pontosítjuk vagy kivesszük.

### 3.5 Az életmódorvoslás hat pillére (6–8. hét)
- Pillérlapok: táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok, káros szerek kerülése. Mindegyikben: mit mond az
  életmódorvoslás, a legfontosabb ajánlások (WHO és szakmai társaságok), a legerősebb kutatások (a Kutatástárból),
  gyakori tévhitek, és hogyan kapcsolódik a jógához (ászana, légzés, meditáció linkekkel).
- Kb. 30 témalap (pl. alvásritmus, esti képernyő, ülőmunka és mozgásszünetek, növényi alapú étrend, alkohol és alvás,
  magány mint egészségtényező).
- Recept-ízelítő a Skool-recepttárból (néhány recept, a teljes tár a közösségben).
- Az Életmód-térkép eredményoldala a megfelelő pillérlapra visz.
- Szabály: orvosnak nem nevezzük magunkat, gyógyítást nem ígérünk; minden pillérlapon orvosi felelősségkizárás.
- Ez a fő megkülönböztető érték („Két irányból nézem ugyanazt”) tartalmi otthona.

### 3.6 Tévhitek: „Igaz-e, hogy…?” (9. hét)
- Kb. 30 tétel; mindegyik: az állítás, rövid ítélet (igaz / részben igaz / nem igaz / nem tudjuk), magyarázat, források.
- Példák: a jobb orrlyuk a bal agyféltekét kapcsolja be; a Wim Hof-légzés oxigénnel tölt fel; a meditáció mindig csak
  nyugtat; a vagusideg „kapcsolható”; a jóga méregtelenít; a mantrák rezgése gyógyít.
- Strukturált adat: `ClaimReview` (ha a Google irányelvei engedik saját oldalra; különben `FAQPage`).
- Ellenőrzés: minden ítéletnél legalább egy forrás a Kutatástárból.

### 3.7 Mudrák és bandhák enciklopédiája (10–11. hét)
- Kb. 25 mudrá (kéz-, fej- és testtartás) és 5 bandha (múla, uddijána, dzsálandhara, mahá, dzsihvá).
- Adatlap: név és eredeti alak, szöveges forrás (Hatha Jóga Pradípiká, Gheranda Szamhitá…), leírás, élettani háttér
  (ahol van), bizonyítékszint, óvatossági szint, kapcsolódó légzéstechnikák.
- **Biztonsági szabályok:** a bandhák nyomásfokozó hatása miatt kötelező kontraindikáció (magas vérnyomás, szívbetegség,
  zöldhályog, várandósság, hasi műtét után); az uddijána és a mahá bandha legalább „fokozott”; a bandhás légzésvisszatartás „magas”.
- Mudráknál: csak történeti és szöveges háttér, gyógyító ígéret nélkül; ahol nincs kutatás, ott „nincs” bizonyítékszint.

### 3.8 Állapot szerinti napi összeállítás (12. hét)
- A meglévő állapotszűrők (túlpörögtél, rágódsz, fáradt vagy…) alapján reggeli és esti javaslat: egy ászanasor
  (az ászanatervezőből), egy légzéstechnika, egy meditáció, igény szerint egy mantra.
- Szabályok: csak `alap` óvatossági szintű, kezdő (1–2.) tételek; magas szintű tétel soha; a választás véletlenszerű,
  de napon belül állandó; nincs regisztráció, nincs adatgyűjtés.
- Ellenőrzés: szkript, amely minden állapotra és napszakra legenerálja az összes lehetséges összeállítást, és ellenőrzi a szabályokat.

### 3.9 Mozgásos meditációk és csikung (13–14. hét) · kimarad (Bálint döntése, 2026. december 13.)
- Kb. 25 forma: tai chi-stílusok röviden, csikung-formák (pa tuan csin, „Öt állat játéka”, álló oszlop), sétáló meditáció
  (théraváda, zen kinhin), lassú mozgásos gyakorlatok.
- Adatmodell a meditációkéhoz hasonló (hagyomány, nehézség, kutatás, óvatosság), plusz mozgásigény és ízületi terhelés.
- Átfedés a meditációs enciklopédiával: ahol a forma már ott van, kereszthivatkozás, nem duplikáció.

### 3.10 Klasszikus szövegek kalauza (15–16. hét)
- Szövegek: Pátandzsali Jóga-szútrái, Hatha Jóga Pradípiká, Gheranda Szamhitá, Bhagavad-gítá (a jóga szempontjából),
  Ánápánaszati-szutta, Szatipatthána-szutta, Visuddhimagga, Tao Te King (meditációs szempontból).
- Szövegenként: keletkezés, szerkezet, fejezetkalauz saját összefoglalóval, mely adatlapok épülnek rá, ajánlott
  magyar fordítások.
- Szerzői jog: csak saját összefoglaló; idézet rövid és forrásmegjelöléssel, vagy közkincs fordításból.

### 3.11 Idővonal (17. hét)
- Kb. 80 esemény a meglévő adatlapok történeti szövegeiből és a klasszikus szövegekből (i. e. védikus kortól a modern
  kutatásig: Benson 1975, Kabat-Zinn 1979, MBCT, HRV-biofeedback…), hagyományonként szűrhetően.
- Ellenőrzés: minden esemény adatlapra vagy forrásra mutat; az évszámok egyeznek az adatlapokéval.

### 3.12 Zárás (17. hét)
- A Tudástár főoldalának átrendezése (gyűjtemények, eszközök, hátterek csoportban), menü és lábléc.
- Záró lektori kör minden új gyűjteményen (a 2026. december 12–13-i audit módszerével), riport a `docs/`-ba.

---

## 4. Ütemezés

Hétfőtől vasárnapig számolt hetek, 2026. december 14-től. Az élesítés kéthetente, csomagban, Bálint jóváhagyásával
(a Vercel napi kerete miatt; CLAUDE.md 7.6).

| Hét | Időszak | Fejlesztés | Élesítés | Kapcsolódó blogcikk (SEO-terv) |
|---|---|---|---|---|
| 1. | dec. 14–20. | Közös alapok, Ülés és kellékek | | A1, B1, C1 |
| 2. | dec. 21–27. | Fogalomtár (ünnepi hét, csak piszkozat) | | D1, G2 |
| 3. | dec. 28. – jan. 3. | Fogalomtár befejezése, Bálint lektorál | | E1, E2 |
| 4. | jan. 4–10. | Kutatástár: kinyerés, egyesítés | **1. élesítés:** Ülés és kellékek, Fogalomtár | G1, A2, G3 |
| 5. | jan. 11–17. | Kutatástár: azonosítás, adatlapok linkelése | | F1, B2 |
| 6. | jan. 18–24. | Életmódorvoslás: pillérlapok | **2. élesítés:** Kutatástár | C2, A3, G4 |
| 7. | jan. 25–31. | Életmódorvoslás: témalapok | | C3 (vagus), A4 (HRV) |
| 8. | feb. 1–7. | Életmódorvoslás: recept-ízelítő, Életmód-térkép bekötése | | E3, B3, G6 |
| 9. | feb. 8–14. | Tévhitek | **3. élesítés:** Életmódorvoslás | C4, A5 (Wim Hof) |
| 10. | feb. 15–21. | Mudrák és bandhák: adatlapok | | F2, B4, G5 |
| 11. | feb. 22–28. | Mudrák és bandhák: biztonsági réteg, ellenőrzés | **4. élesítés:** Tévhitek | E4, F3 (nyolc ág) |
| 12. | márc. 1–7. | Napi összeállítás | | C5, B5, G8 |
| 13. | márc. 8–14. | Mozgásos meditációk és csikung | **5. élesítés:** Mudrák és bandhák, Napi összeállítás | |
| 14. | márc. 15–21. | Mozgásos meditációk és csikung | | |
| 15. | márc. 22–28. | Klasszikus szövegek | **6. élesítés:** Mozgásos meditációk | |
| 16. | márc. 29. – ápr. 4. | Klasszikus szövegek | | |
| 17. | ápr. 5–11. | Idővonal, Tudástár főoldal, záró lektori kör | **7. élesítés:** Klasszikus szövegek, Idővonal, főoldal | |

**Miért ez a sorrend:**
- Az Ülés és kellékek kicsi, és a meglévő biztonsági blokk már hivatkozna rá: gyors eredmény.
- A Fogalomtár és a Kutatástár a többi gyűjtemény alapja: az életmódorvoslási lapok, a tévhitek és a mudrák ezekre linkelnek.
- Az életmódorvoslás a fő megkülönböztető érték, ezért a nagy tartalmi blokkok közül ez az első; élesítése a januári
  szokásépítési és alvási blogcikkek után, a február eleji alvás- és stresszcikkekkel együtt erősít.
- A Tévhitek a vagus- (C3) és a Wim Hof-cikkel (A5) egy időben jelenik meg.
- A mudrák és bandhák a pránájáma-cikkek (F1–F3) idejére készül el.
- Az idővonal a meglévő adatokból és a klasszikus szövegekből épül, ezért a végére kerül.

**Tartalék:** minden élesítés egy héttel csúszhat Bálint lektorálása miatt; a 17 hét ezzel együtt legfeljebb 20 hét
(2027. május eleje).

---

## 5. Lektorálási teher Bálintnak (becslés)

| Fejlesztés | Lektorálás | Javaslat |
|---|---|---|
| Ülés és kellékek | kb. 1 óra | tételesen |
| Fogalomtár | kb. 3–4 óra | a jógafogalmak tételesen, a tudományosak szúrópróbával |
| Kutatástár | kb. 1–2 óra | szúrópróba (a forrásokat én ellenőrzöm) |
| Életmódorvoslás | kb. 4–6 óra | tételesen, ez a szakmai névjegyed |
| Tévhitek | kb. 2 óra | tételesen |
| Mudrák és bandhák | kb. 2–3 óra | a biztonsági réteg tételesen |
| Napi összeállítás | kb. 1 óra | a kipróbálás |
| Mozgásos meditációk | kb. 2 óra | szúrópróba |
| Klasszikus szövegek | kb. 3 óra | tételesen |
| Idővonal | kb. 1 óra | szúrópróba |

---

## 6. Döntések (Bálint jóváhagyása, 2026. december 13.)

1. **A 7.17-es kivétel kiterjesztése** (CLAUDE.md): az új gyűjtemények technikákat nevezhetnek meg, és leírhatják a
   hátterüket, a működésüket és a kockázataikat; lépésről lépésre vezetett gyakorlást egyik sem ad, és a Társaság
   programjáról egyik sem ír. Gyűjteményenként:
   - Fogalomtár, Kutatástár, Tévhitek, Klasszikus szövegek, Idővonal: teljes kivétel (tudásanyag).
   - Mudrák és bandhák: a bandháknál csak az élettani történés és a tiltó helyzetek, végrehajtási lépések nélkül
     („tanárral tanulandó”); az uddijána és a mahá bandha esetén ez kötelező.
   - Mozgásos meditációk: a meditációs enciklopédia mintájára.
   - Napi összeállítás: csak meglévő adatlapokat ajánl, saját leírást nem ad.
2. **A Napi összeállítás nem indítja közvetlenül az ütemezőt:** az adatlapra linkel, az ütemező horgonyára
   (a kontraindikációk az ütemező fölött maradnak; kezdőknél a pihenő nélküli halmozás is így kerülhető el).
3. **Recept-ízelítő:** legfeljebb 6 recept (két reggeli, két meleg étel, egy vacsora, egy nassolnivaló), egészségi
   ígéret nélkül (nincs „gyulladáscsökkentő”, „méregtelenítő”), allergénjelöléssel, csak saját közlési joggal.
4. **Fordítások:** tudományos igényű, filológiai fordítás; felekezeti kommentár nem elsődleges forrás; ahol nincs
   megbízható magyar fordítás, angol tudományos fordítás. Javasolt lista (közlés előtt ellenőrizendő kiadási adatokkal):
   Tao Te King: Tőkei Ferenc és Weöres Sándor; Bhagavad-gítá: Vekerdi József; Jóga-szútra: magyarul ellenőrizendő,
   angolul Edwin Bryant (2009); Hatha Jóga Pradípiká, Gheranda Szamhitá: James Mallinson fordításai, Mallinson és Singleton:
   *Roots of Yoga* (2017); Szatipatthána- és Ánápánaszati-szutta: magyar buddhista közösségi fordítások ellenőrzés után,
   angolul Anālayo: *Satipaṭṭhāna*; Visuddhimagga: Bhikkhu Ñāṇamoli: *The Path of Purification*.
5. **Címek:** `/fogalomtar`, `/kutatastar`, `/eletmodorvoslas`, `/tevhitek`, `/mudrak` (a gyűjtemény neve „Mudrák és
   bandhák”; a Hatha Jóga Pradípiká 3. fejezete a bandhákat a tíz mudrá között sorolja fel), `/mozgasos-meditaciok`,
   `/klasszikus-szovegek`; segédoldalak a `/tudastar/` alatt: `/tudastar/ules`, `/tudastar/napi-osszeallitas`,
   `/tudastar/idovonal`. A fő menüben egyetlen „Tudástár” pont marad; a Tudástár főoldala három csoportot kap
   (Gyakorlatok, Háttér, Életmód). Az Életmódorvoslás saját menüpontjáról az első 8 hét adatai után döntünk.
6. **Lektorálási mód:** az 5. pont táblázata szerint.

---

## 7. Mérés

Search Console és az admin oldalstatisztika (`/tarsasag/admin/statisztika`) alapján, havonta:
- új oldalak megjelenései és kattintásai, a Fogalomtár szócikkek kiemelt válaszai;
- belső kattintások a Fogalomtárból és a Kutatástárból az adatlapokra;
- az Életmódorvoslás lapjairól a Skool-tagságra és a Nyílt Estekre vezető kattintások;
- a Tudástár visszajelző gombjainak (`feedback-actions.ts`) eredménye.

Az első 8 hét adatai után a sorrendet felülvizsgáljuk: amelyik gyűjtemény jobban teljesít, az előbbre kerülhet a bővítésben.

---

## 8. Kockázatok

| Kockázat | Kezelés |
|---|---|
| Ezoterikus csúszás (mudrák, mantrák, csikung) | bizonyítékszint kötelező, gyógyító ígéret tilos, ellenőrző szkript kulcsszólistával |
| Pontatlan forrás a Kutatástárban | minden forrás azonosítva (DOI vagy PubMed); amit nem tudunk azonosítani, az kikerül |
| Biztonsági hiány a bandháknál és a napi összeállításnál | kötelező óvatossági mezők, szkriptes szabályok, magas szint ajánlóban soha |
| Szerzői jog (klasszikus szövegek) | saját összefoglaló, rövid idézet forrásmegjelöléssel |
| Lektorálási szűk keresztmetszet | kéthetes élesítési csomagok, szúrópróbás lektorálás ahol lehet |
| A Tudástár túl nagy és átláthatatlan lesz | a 17. heti főoldal-átrendezés, közös kereső, állapot szerinti belépési pontok |
