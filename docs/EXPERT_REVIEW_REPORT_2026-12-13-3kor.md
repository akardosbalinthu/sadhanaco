# Szakmai lektori audit, 3. kör: akardosbalint.hu Tudástár

**Dátum:** 2026. december 13.
**Bizottság:** mesteri jógaoktató (E-RYT 500+), funkcionális mozgás- és jógaanatómus, légzés- és meditációs mester, életmódorvos, klinikai idegtudós.
**Mód:** csak olvasás. Forrásfájl nem módosult; ez a jelentés az egyetlen új fájl.
**Előzmények:** 1. kör: `docs/EXPERT_REVIEW_REPORT_2026-12-12.md`, 2. kör: `docs/EXPERT_REVIEW_REPORT_2026-12-13-2kor.md`. Az előző két kör piros és narancs tételei javítva vannak és élesek.

## Vizsgált tartalmi rétegek

Ez a kör azokra a rétegekre összpontosított, amelyeket az előző két kör csak érintett:

| Réteg | Forrás |
|---|---|
| Életmódorvoslás: pillérek, témalapok, receptek | `src/data/lifestyle/*`, `src/lib/lifestyle-compass.ts` |
| Mudrák és bandhák | `src/data/mudras/*` |
| Fogalomtár, Tévhitek | `src/data/glossary/*`, `src/data/myths/index.ts` |
| A Jelenlét Alapjai (14 lecke) | `src/lib/intro-letters.ts` |
| Ászanatervező | `src/lib/asana-planner.ts` |
| A december 13-i hét új meditáció | `src/data/meditations/szekularis.ts` (130-136) |
| Légzés-biokémia és neurokémiai állítások a teljes anyagban | `src/data/**`, `docs/blog-piszkozatok/*` |

**Módszer:** szkriptes kulcsszókeresés a teljes tartalomban (dopamin, endorfin, kortizol, melatonin, koffein, polivagális, vagusaktiválás, pH, alkalózis, kemoreceptor, „több oxigén”, méregtelenítés, agyfélteke, EEG-hullámok), terminológiai egységesség-számlálás, majd kézi olvasás minden találatnál.

---

## 1. Bizottsági összefoglaló és pontszámok

| Terület | Pontszám | Indoklás |
|---|---|---|
| Idegrendszeri és neurobiológiai pontosság | **9,5/10** | A hiperventiláció biokémiája (hipokapnia, légzési alkalózis, agyi érszűkület, szabad kalcium csökkenése, tetánia) pontos és egységes. A „több oxigén” tévhitet a Tévhitek és a Fogalomtár cáfolja; a Bohr-hatást árnyaltan tárgyalja. A polivagális modell mindenhol fenntartással szerepel. Az endorfinra és a kemoreceptorok „deszenzitizálására” tett állítások egy része erősebb a bizonyítéknál. |
| Életmódorvosi validitás és kontraindikációk | **9/10** | Az alvás, a fény, a koffein és a stressz állításai forráshoz kötöttek (Drake 2013, Chang 2015, allosztatikus terhelés). A várandóssági koffeinhatár a hazai (EFSA) ajánlásnál magasabb értéket ad meg. |
| Jógaanatómiai és biomechanikai precizitás | **9/10** | A tervező tiltó panaszai (sérv, friss műtét, várandósság) és a fordított helyzetek kizárása következetes. Egy fordított testmudrán a várandóssági figyelmeztetés hiányos. |
| Légzés- és meditációs pedagógia | **9,5/10** | A bevezető levelek légzési feladatai fokozatosak (4:6, illetve 3:4 kezdés; 5:5 helyett 4:4), megállási szabállyal. A meditációs adatlapokon a „Ha túl sok lesz” rész és a figyelem elkalandozásának kezelése egységes. |
| Jógaszakmai és terminológiai hitelesség | **8,5/10** | Néhány kettős alak maradt (hiperventiláció/hiperventilláció, Bohr-hatás/Bohr-effektus, légzési/respiratorikus alkalózis, torokzár/állzár, antar/antara kumbhaka), és a dhjána szinonimái között iskolanevek állnak. |

**Összkép:** az anyag biztonsági és tudományos gerince erős; ebben a körben sem találtunk kritikus (🔴) hibát. Két 🟠 tétel van: egy életmódorvosi számadat és egy hiányzó várandóssági figyelmeztetés. A többi tétel finomhangolás, főként terminológiai egységesítés.

## 2. Kritikus biztonsági és szakmai riasztások (vörös zászlók)

Ebben a körben nincs. Az előző körök piros tételeit (ütemező-adagolás, állapot-ajánló) szkripttel újra ellenőriztük, javítva maradtak.

---

## 3. Részletes lektori észrevételek

### 3.1 [Életmódorvos | 🟠 Fontos] Koffein várandósság alatt: a megadott határ magasabb az európai ajánlásnál

- **Hely:** `src/data/lifestyle/topics.ts:263` (koffein és alvás témalap)
- **Eredeti szöveg:** „Várandósság alatt a WHO napi legfeljebb 300 mg koffeint javasol; szívritmuszavarban beszélj orvosoddal a koffeinről.”
- **Szakmai kritika:** a WHO 2016-os ajánlása a napi 300 mg *feletti* bevitel csökkentését javasolja, nem 300 mg-os felső határt. Az Európai Élelmiszerbiztonsági Hatóság (EFSA, 2015) és az amerikai szülészeti társaság (ACOG) napi legfeljebb 200 mg-ot tart biztonságosnak várandósság alatt. Magyar olvasónak az EFSA-érték a mérvadó, és az alacsonyabb határ a biztonságos.
- **Javasolt megfogalmazás:** „Várandósság alatt az Európai Élelmiszerbiztonsági Hatóság (EFSA) napi legfeljebb 200 mg koffeint tart biztonságosnak, ez nagyjából két csésze kávé. Szívritmuszavarban beszélj orvosoddal a koffeinről.”

### 3.2 [Jógaanatómia · Orvosi | 🟠 Fontos] Viparíta karaní mudrá: a klasszikus, fordított forma várandóssági figyelmeztetése hiányzik

> **Lezárva (2026. december 13.):** a Mudrák és bandhák gyűjtemény Bálint döntése alapján megszűnt, az adatlap már nem elérhető.

- **Hely:** `src/data/mudras/test.ts:178`
- **Eredeti szöveg:** „Zöldhályog, ideghártya-betegség, magas vérnyomás: a klasszikus, emelt medencés formát kerüld.” … „Várandósság későbbi szakaszában hanyatt fekve ne maradj hosszan.”
- **Szakmai kritika:** a klasszikus forma a vállállás rokona (a medence a fej fölött, a kezek támasztják). A vállállás ászana-adatlapja a 2. kör óta `varandossag` jelölőt visel; a mudrán csak a hanyatt fekvésre vonatkozó, késői terhességi tanács áll. Az olvasó azt hiheti, hogy a klasszikus forma várandósan is végezhető.
- **Javasolt megfogalmazás (a meglévő tételek mellé):** „Várandósság alatt a klasszikus, emelt medencés formát csak a várandós jógában jártas tanár útmutatásával végezd; a falnak támasztott, fekvő változat a második harmadtól rövid ideig, oldalra fordulva kilépve végezhető.”

### 3.3 [Idegtudomány | 🟡 Finomhangolás] Endorfin-állítások az intenzív mozgásos meditációknál

- **Hely:** `src/data/meditations/osho.ts:252`, `:254`, `:705` (aerob mozgás), `:509` (nevetés)
- **Eredeti szöveg:** „A ritmikus, intenzív mozgás endorfin- és endokannabinoid-felszabadulással jár” és „Aerob mozgás: endorfin-felszabadulás, hangulatjavulás”
- **Szakmai kritika:** az emberi agyi endorfin-felszabadulást csak néhány PET-vizsgálat mérte (például Boecker 2008, futás; Manninen 2017, nevetés), kis mintán; a „futómámor” hangulati hatásáért a kutatások ma inkább az endokannabinoid-rendszert valószínűsítik. A kijelentő mód többet állít, mint a bizonyíték.
- **Javasolt megfogalmazás:** „A ritmikus, intenzív mozgás kis vizsgálatok szerint az endokannabinoid- és az endorfinrendszer aktiválódásával járhat” és „Aerob mozgás: hangulatjavulás (feltételezett endokannabinoid- és endorfinhatás)”.

### 3.4 [Idegtudomány | 🟡] A kemoreceptorok „deszenzitizálása” tényként

- **Hely:** `src/data/breathwork/hatha.ts:219`
- **Eredeti szöveg:** „… enyhe CO2-emelkedéssel (hiperkapnia) és a kemoreceptorok fokozatos deszenzitizálásával jár.”
- **Szakmai kritika:** a hiperkapnia ténykérdés; a CO2-érzékenység tartós csökkenését rendszeres légzésgyakorlásnál csak kis vizsgálatok írták le (például jógagyakorlóknál Spicuzza 2000). A többi adatlap (`klinikai.ts:939`, `taoista.ts:210`) helyesen feltételes módot használ.
- **Javasolt megfogalmazás:** „… enyhe CO2-emelkedéssel (hiperkapnia) jár, és rendszeres gyakorlással kis vizsgálatok szerint a kemoreceptorok CO2-érzékenysége csökkenhet.”

### 3.5 [Terminológia | 🟡] Kettős alakok

| Hely | Jelenlegi | Javasolt | Megjegyzés |
|---|---|---|---|
| 38 előfordulás, 9 fájl (például `src/data/breathwork/katarzis.ts`, `hatha.ts`, `src/lib/daily-pools.ts`, `docs/blog-piszkozatok/01-…md`) | hiperventilláció | hiperventiláció | A 2. kör 3.4-es tétele, nyitott. A technikai azonosító (`hiperventillacio`) maradhat. A blogcikk az adatbázisban is javítandó. |
| `src/data/breathwork/sport.ts:37`, `:50`, `:53` | Bohr-effektus | Bohr-hatás | A Fogalomtár (`glossary/elettan.ts:246`) a „Bohr-hatás” alakot használja. |
| `src/data/breathwork/hatha.ts:448`, `kundalini.ts:50`, `:52`, `:277`, `taxonomy.ts:129` | respiratorikus alkalózis | légzési alkalózis | 13 előfordulás már magyar; a Fogalomtár címszava is „Légzési alkalózis”. |
| `src/data/breathwork/hatha.ts:1718`, `:1721` | torokzár | állzár | A 2. kör fogalomtári döntése: a „torokzár” félrevezető, a hangrés zárása külön mozzanat. |
| `src/data/glossary/joga.ts:286` | antara kumbhaka | antar kumbhaka | A gyűjteményben 12-szer „antar kumbhaka” áll. |
| `src/data/glossary/joga.ts:86` | szinonimák: „meditáció, csan, zen” | szinonima: „meditáció”; a csan és a zen a kapcsolódó fogalmak közé | A csan és a zen a dhjána szóból eredő iskolanév, nem a fogalom szinonimája. |
| `src/data/meditations/hindu-joga.ts:847` | energetizáló gyakorlatok | energizáló gyakorlatok (Energization Exercises) | CLAUDE.md nyelvhelyességi döntés (2026. december 10.); a tulajdonnév eredetiben megadható. |

### 3.6 [Életmódorvos | 🟡] Koffein-időzítés: két egyszerűsítés

- **Hely:** `src/lib/lifestyle-compass.ts:247`, `:266` („Délután kettő után kerüld a koffeint.”) és `src/data/lifestyle/topics.ts:259` („legkésőbb 6 órával lefekvés előtt”)
- **Szakmai kritika:** a kettő nem mond ellent egymásnak, de a fix óra csak 20-22 óra körüli lefekvésnél felel meg a 6 órás szabálynak. Késő fekvőknél szigorúbb a szükségesnél, ami a betartást ronthatja.
- **Javasolt megfogalmazás:** „Az utolsó koffeines italt legalább 6 órával lefekvés előtt idd meg (este 10-es lefekvésnél délután 4-ig).”

### 3.7 Az előző kör nyitott 🟡 tételei (változatlanul nyitottak)

- Trátaka, hagyományos gyógyító állítás kommentár nélkül: `src/data/meditations/hindu-joga.ts:82`.
- A fordított hasi légzés ütemezőjének adagolása: `src/data/breathwork/taoista.ts` (`forditott-hasi-legzes`).
- Polivagális modell: egységes, egymondatos fenntartás. A Fogalomtár (`glossary/elme.ts:131`), a meditációs taxonómia (`meditations/taxonomy.ts:255`), a szomatikus adatlapok (`breathwork/szomatikus.ts:41`, `meditations/szekularis.ts:509`) már tartalmazzák. A blogcikkekben a kifejezés nem fordul elő, így ez a tétel gyakorlatilag lezárható.
- Vezetés közbeni rövid légzés a pacer-nyilatkozatban.
- A december 13-i bővítés történeti adatai: `docs/lektori-lista-2026-12-13.md`.

---

## 4. Terminológiai és kontraindikációs mátrix

### 4.1 Szanszkrit, páli és orvosi fogalomtár

| Jelenlegi használat | Javasolt egységes alak | Megjegyzés |
|---|---|---|
| hiperventilláció / hiperventiláció | hiperventiláció | 3.5 |
| Bohr-effektus / Bohr-hatás | Bohr-hatás | 3.5 |
| respiratorikus alkalózis / légzési alkalózis | légzési alkalózis | 3.5; az első előfordulásnál zárójelben „respiratorikus” állhat |
| torokzár / állzár | dzsálandhara bandha (állzár) | 3.5 |
| antar / antara kumbhaka | antar kumbhaka, báhja kumbhaka | 3.5 |
| dhjána = zen, csan | dhjána: elmélyedés, meditáció; a csan és a zen a belőle eredő iskolanév | 3.5 |
| energetizáló | élénkítő; tulajdonnévben energizáló | 3.5 |
| pránájáma / légzőgyakorlat | pránájáma a jógahagyomány technikáinál, légzőgyakorlat általánosan | Rendben, következetes (112 előfordulás). |
| dháraná / dhjána | dháraná: összpontosítás; dhjána: elmélyedés | Rendben: a Fogalomtár külön címszóval kezeli. |
| szankalpa | szankalpa (elhatározás) | 4 előfordulás; Fogalomtár-címszó javasolt, mert a jóga nidrá adatlapjai használják. |

### 4.2 Hiányzó ellenjavallatok összegzése

| Technika / tartalom | Hiány | Súlyosság |
|---|---|---|
| Koffein és alvás témalap | Várandóssági határ az EFSA szerint (200 mg) | 🟠 3.1 |
| Viparíta karaní mudrá | Várandósság: a klasszikus, emelt medencés forma | 🟠 3.2 |
| Trátaka | A hagyományos gyógyító állítás kommentárja | 🟡 3.7 |
| Fordított hasi légzés | Ütemező-adagolás | 🟡 3.7 |

**Szkriptes lefedettség (ebben a körben is ellenőrizve):**
- Minden tartást leíró légzés-adatlap `visszatartas` jelölőt vagy a tartásos változatra szóló kontraindikációt visel.
- Minden hiperventilációs technika `hiperventillacio` jelölőt visel, és a jelölő szövege a tetániát, az agyi érszűkületet és az epilepsziás roham kockázatát is megnevezi (`src/data/breathwork/taxonomy.ts:215`).
- A bandhák közös ellenjavallat-listát és tanári kikötést kapnak, végrehajtási lépés nélkül.
- Az ászanatervező várandósságnál, friss vagy kisugárzó fájdalmú sérvnél és 6 hónapon belüli műtétnél nem készít tervet (`src/lib/asana-planner.ts:83`); magas vérnyomásnál és zöldhályognál a fordított, fokozott és 3+ nehézségű helyzetek kimaradnak (`:263`).
- A bevezető levelek általános biztonsági mondata (`src/lib/intro-letters.ts:33`) és a légzéses leckék megállási szabálya (`:343`, `:370`) a 4:6, illetve 5:5 ritmushoz könnyebb kezdést ad.

## 5. Erősségek

- **Légzés-biokémia:** a hipokapnia, a légzési alkalózis, a szabad kalcium csökkenése és a tetánia összefüggése a Fogalomtárban (`glossary/elettan.ts:179`) és a technikák adatlapjain egységes és pontos; a „lúgosító étrend” félreértését külön tisztázza.
- **Tévhitek:** a „több oxigén” és az „agyfélteke-kapcsolgatás” állítást forráshoz kötve, árnyaltan cáfolja (`src/data/myths/index.ts:12`, `:27`, `:54`); a vagusideg „kapcsoló” mítoszát is (`lifestyle/pillars.ts:88`).
- **Kortizol:** a Fogalomtár kimondja, hogy egy-egy nyál- vagy vérminta keveset mond (`glossary/elettan.ts:352`).
- **Neurokémia:** a jóga nidrá dopamin-adatát a mintaszámmal (8 fő) és a becslés módjával közli (`meditations/hindu-joga.ts:324`).
- **Új meditációk (130-136):** mind kezdő szintű, alap óvatosságú; a bizonyítékszint „előzetes”, és a rövid gyakorlások kis hatását (Schumer 2018) őszintén közli.
- **Bevezető levelek:** a figyelem elkalandozásának, a zsibbadásnak és az erős érzelemnek a kezelése konkrét (`src/lib/intro-letters.ts:441`, `:443`).

## 6. Korlátok

- A Skool-tananyag és a tréning élő tartalma nincs a forrásfájlokban, ezért nem vizsgáltuk.
- A közzétett blogcikkeket a piszkozatok (`docs/blog-piszkozatok/`) alapján néztük; az adatbázis szövege a 2. kör és a december 13-i frissítés migrációi szerint ezekkel egyezik.
- A történeti adatok (évszámok, szerzők) ellenőrzése emberi lektorálást igényel: `docs/lektori-lista-2026-12-13.md`.
