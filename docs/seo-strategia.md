# SEO-stratégia · akardosbalint.hu

> 2026. december 8. Kiindulás: a blog élesben van (admin: Blog menüpont), a Tudástár három enciklopédiája
> (84 légzéstechnika, 118 meditáció, 77 mantra) már indexelhető, a technikai alap erős.
> A dokumentum a tartalmi és a technikai teendőket egy helyen tartja; a blog cikkeinek sorrendje és állapota a 6. pontban.

## 1. Cél és mérce

**Üzleti cél:** a keresőből érkező olvasóból feliratkozó legyen (ingyenes 14 napos bevezető, `/ingyenes`),
a feliratkozóból Skool-tag vagy Nyílt Est résztvevő.

**Mérőszámok** (Search Console + a meglévő analitika, havonta egyszer átnézve):

| Mérőszám | 3 hónap | 6 hónap | 12 hónap |
|---|---|---|---|
| Organikus kattintás / hó | 300 | 1 500 | 5 000 |
| Top 10-es kulcsszavak száma | 20 | 80 | 200 |
| Feliratkozás a blogról / hó | 10 | 50 | 150 |
| Közzétett pillércikk / klasztercikk | 6 / 20 | 6 / 50 | 6 / 110 |

A számok becslések: keresési mennyiséget innen nem tudok mérni. Az első 6–8 hét Search Console-adatai után a célokat
és a kulcsszavak sorrendjét pontosítjuk.

## 2. Helyzetkép

**Ami erős:**
- Gyors, szerveroldalon renderelt Next.js oldal, canonical, oldaltérkép, robots.txt, megosztási adatok minden oldalon.
- Strukturált adat: WebSite + Organization + Person (végzettségekkel), Event (Nyílt Estek), FAQ (főoldal),
  Article + BreadcrumbList (enciklopédia-adatlapok), BlogPosting + BreadcrumbList (blog), RSS (`/blog/rss.xml`).
- Egyedülálló, mély tartalom a Tudástárban (279 adatlap), ilyen magyarul nincs máshol.
- Hiteles szerző: RYT-500 jógaoktató és életmódorvoslás-alapú életmód-tanácsadó. Az egészségtémában ez a döntő
  (Google: „Your Money or Your Life” téma, a szakértelem és a hitelesség kiemelten számít).

**A piaci rés:** a magyar találati oldalakon a légzés, a meditáció és a stressz témájában kevés az alapos, magyar nyelvű,
tudományosan hivatkozott írás. A keresések egy részére angol cikkek (Healthline, Calm, Cleveland Clinic) vagy
kozmetikai és életmódmárkák rövid cikkei jönnek. Egy alapos, forrásokkal dolgozó magyar szerzőnek itt jó esélye van.

**Ami hiányzik:** blogtartalom a gyakori kérdésekre („hogyan kell meditálni”, „nem tudok elaludni”, „krónikus stressz
tünetei”), belső linkek az enciklopédia és a cikkek között, külső hivatkozások (backlinkek), Google Cégprofil.

## 3. A felépítés: témakörök pillércikkel és klasztercikkekkel

Minden témakörnek egy **pillércikke** van (1 500–3 000 szó, a téma teljes áttekintése, a széles kulcsszóra),
és 6–8 **klasztercikke** (800–1 500 szó, egy-egy konkrét kérdésre). Minden klasztercikk linkel a pillérre,
a pillér pedig minden klaszterre. Az enciklopédia-adatlapok a mélységet adják: a cikkek oda linkelnek a részletekért.

**Kannibalizáció elkerülése:** egy kulcsszóra egy oldal. A `/ingyenes` marad a „meditáció kezdőknek” oldal
(feliratkozás), a blog pillére a „hogyan kell meditálni” kérdésre felel, és a `/ingyenes`-re visz.
A `/legzestechnikak/...` adatlapok a technikanévre (pl. „dobozlégzés”) rangsorolnak; blogcikk ugyanarra a névre
csak akkor készül, ha más a keresési szándék (pl. „4-7-8 légzés elalvás” mint probléma, nem mint technikaleírás).

### A) Légzőgyakorlatok · pillér: `/blog/legzogyakorlatok-stressz-szorongas-ellen`
Fő kulcsszavak: légzőgyakorlatok, légzőgyakorlat stressz ellen, légzőgyakorlatok szorongásra, nyugtató légzés,
légzéstechnikák.

| Klasztercikk (munkacím) | Fő kulcsszó |
|---|---|
| Hasi légzés: hogyan lélegzel valójában, és miért számít | hasi légzés, rekeszlégzés |
| A 4-7-8 légzés és az elalvás: mit tudunk róla | 4-7-8 légzés |
| Mit kezdj a légzéseddel, amikor rád tör a pánik | pánikroham légzés |
| Orrlégzés vagy szájlégzés? | orrlégzés |
| Koherens légzés és HRV: percenként hat lélegzet | koherens légzés |
| Wim Hof légzés: amit érdemes tudni, mielőtt kipróbálod | wim hof légzés |
| A fiziológiai sóhaj: a leggyorsabb nyugtató lélegzet | fiziológiai sóhaj |

### B) Meditáció · pillér: `/blog/hogyan-kezdj-el-meditalni`
Fő kulcsszavak: hogyan kell meditálni, meditálás, meditáció otthon, meditáció lépései.

| Klasztercikk | Fő kulcsszó |
|---|---|
| Mennyi ideig meditálj, hogy érezd a hatását? | mennyi ideig meditáljak |
| Elkalandoznak a gondolataid meditáció közben? Ez a gyakorlás része | gondolatok meditáció közben |
| Mi a mindfulness, és miben más, mint a meditáció? | mindfulness |
| Hogyan ülj meditációhoz: párna, szék, testtartás | meditációs ülés |
| Testpásztázás: a figyelem végigvezetése a testen | testpásztázás meditáció |
| Mi az a mantra, és hogyan használják a meditációban? | mantra jelentése |
| Alkalmazás vagy közösség: mi segít kitartani? | meditációs alkalmazás |

### C) Stressz és idegrendszer · pillér: `/blog/kronikus-stressz-tunetei`
Fő kulcsszavak: krónikus stressz, krónikus stressz tünetei, stresszkezelés, túlterheltség.
Ez a fő fájdalompont („Mindenkiért helytállsz, de ki figyel rád?”), a legtöbb vásárló innen érkezik.

| Klasztercikk | Fő kulcsszó |
|---|---|
| A vagus ideg: mit tudunk róla, és mit nem | vagus ideg |
| HRV: mit mér a szívritmus-variabilitás, és miért érdemes figyelni | hrv jelentése |
| Hajnali 3-kor felébredsz, és nem tudsz visszaaludni? | hajnali ébredés |
| Paraszimpatikus idegrendszer: a test fékpedálja | paraszimpatikus idegrendszer |
| Kiégés vagy túlterheltség? A különbség, és mikor kérj segítséget | kiégés jelei |
| A polivagális elmélet: mit állít, és mennyire bizonyított | polivagális elmélet |
| Mindenkiért helytállsz: a láthatatlan teher | túlterheltség |

### D) Alvás · pillér: `/blog/nem-tudok-elaludni`
Fő kulcsszavak: nem tudok elaludni, hogyan aludjak el gyorsan, elalvási nehézség, esti rutin.
Klaszterek: esti rutin 20 percben · képernyő és alvás · légzés elalvás előtt · jóga nidra és mély pihenés ·
alvás és stresszhormonok · hétvégi „alvásbepótlás”.

### E) Életmódorvoslás · pillér: `/blog/eletmodorvoslas-hat-pillere`
Fő kulcsszavak: életmódorvoslás, életmód-orvoslás, életmódváltás, egészséges életmód alapjai.
Ez a megkülönböztető érték (USP): a jógaoktató és az életmódorvoslás-alapú tanácsadó szemlélete egy helyen.
Klaszterek: pillérenként egy cikk (táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok, káros szerek kerülése) ·
a jóga nyolc ága és a hat pillér · hogyan építs be egy új szokást.

### F) Jóga és pránájáma · pillér: `/blog/pranajama`
Fő kulcsszavak: pránájáma, jógalégzés, jóga nyolc ága.
Klaszterek: a jóga nyolc ága érthetően · váltott orrlyukas légzés · méhzümmögő légzés · kapálabháti: kinek nem való ·
ujjáji légzés · reggeli 10 perces rutin.

## 4. Minden cikkre érvényes sablon

**Keresési szándék előbb:** mielőtt megírod, keress rá a kulcsszóra inkognitó ablakban. Ami az első 5 helyen van,
az mutatja, mit vár az olvasó (útmutató, lista, magyarázat). Ennél jobbat és alaposabbat írunk, nem hosszabbat.

**Felépítés:**
1. **Cím (H1):** a fő kulcsszó elöl, legfeljebb kb. 60 karakter. Kérdés vagy ígéret, kattintásvadászat nélkül.
2. **Rövid bevezető** (a „Rövid bevezető” mező, legfeljebb 155 karakter): ez lesz a találati listában a leírás.
   Benne a kulcsszó és az, amit az olvasó kap.
3. **Az első bekezdésben a válasz.** Aki csak az első 3 mondatot olvassa, az is megkapja a lényeget
   (a Google kiemelt találata és a mesterséges intelligenciás keresők is innen idéznek).
4. **Alcímek (##) kérdésként,** ahogy az emberek keresnek: „Mi történik a testedben stressz alatt?”.
5. **Saját tapasztalat:** legalább egy konkrét helyzet Bálint gyakorlásából vagy tanításából (a hitelesség jele).
6. **Biztonsági rész** ott, ahol légzésvisszatartás, hiperventilláció vagy egészségi állapot szóba kerül.
7. **Gyakori kérdések** a végén (3–5 kérdés, rövid válasszal).
8. **Források:** 3–8 tudományos vagy szakmai hivatkozás, linkkel (PubMed, egyetemek, szakmai szervezetek).
9. **Belső linkek:** legalább 5 (pillér, 2–3 klaszter, enciklopédia-adatlap, `/ingyenes`).
10. **Felhívás:** az ingyenes 14 napos bevezető (fő), a Skool (másodlagos), Budapest esetén a Nyílt Est.

**Webcím:** rövid, ékezet nélkül, a kulcsszóval (`/blog/hasi-legzes`). Közzététel után nem változtatjuk.

**Borítókép:** saját fotó, fekvő, 1600 × 900, kitöltött képleírással. Stockfotó helyett a saját kép hitelesebb.

**Hangnem és tiltólista:** `docs/hangnem.md` (nincs gondolatjel, nincs „nemcsak X, hanem Y”), orvosnak nem nevezzük
Bálintot, gyógyulást nem ígérünk. Betegségnél: „egészítse ki, ne helyettesítse az orvosi kezelést”.

## 5. Ütem és frissítés

- **Hetente 2-3 cikk** (Bálint döntése, 2026. december 8.), például kedden és pénteken, jó héten csütörtökön is. Az első hónapban a hat pillér készül el, közben a klaszterek a pillérek sorrendjében.
- **Negyedévente frissítés:** a legtöbb megjelenést hozó cikkeket (Search Console) átnézzük, kiegészítjük,
  a frissítés dátuma látszik. A régi, gyenge cikket inkább bővítjük vagy összevonjuk, mint hogy újat írjunk mellé.
- **Újrahasznosítás:** minden cikkből 3–5 Instagram/Facebook-poszt és egy hírlevélrész; a posztban link a cikkre.

## 6. A cikkek állapota

| # | Cikk | Típus | Állapot |
|---|---|---|---|
| 1 | Légzőgyakorlatok stressz és szorongás ellen | A pillér | piszkozat az adminban, Bálint átnézésére vár |
| 2 | Hogyan kezdj el meditálni? | B pillér | piszkozat az adminban, Bálint átnézésére vár |
| 3 | Krónikus stressz: tünetek és út vissza a nyugalomhoz | C pillér | piszkozat az adminban, Bálint átnézésére vár |
| 4 | Hasi légzés | A klaszter | tervezett |
| 5 | Elkalandoznak a gondolataid meditáció közben? | B klaszter | tervezett |
| 6 | Hajnali 3-kor felébredsz? | C klaszter | tervezett |
| 7 | Nem tudok elaludni | D pillér | tervezett |
| 8 | Életmódorvoslás: a hat pillér | E pillér | tervezett |
| 9 | Pánikroham és légzés | A klaszter | tervezett |
| 10 | A vagus ideg | C klaszter | tervezett |

A cikkek forrásai a szövegek mellett: `docs/blog-piszkozatok/`. A piszkozatok átnézésekor Bálint saját tapasztalattal egészíti ki a `[SAJÁT TAPASZTALAT]` jelölésű helyeket,
és saját borítóképet tölt fel. Közzététel csak ezután.

## 7. Technikai SEO

**Kész:** canonical, oldaltérkép (a blogbejegyzésekkel), robots.txt, megosztási adatok, cikkenkénti megosztási kép
(borítókép), WebSite/Organization/Person gráf végzettségekkel, BlogPosting + BreadcrumbList, RSS, gyors betöltés,
mobilbarát felület, magyar nyelvi jelölés.

**Teendő:**
- [ ] **Google Search Console:** a webhely ellenőrzése (DNS-rekord a domainre), az oldaltérkép beküldése
  (`https://akardosbalint.hu/sitemap.xml`). Ez Bálint fiókjával végezhető el; utána havonta átnézzük.
- [ ] **Bing Webmaster Tools:** importálás a Search Console-ból (5 perc; a ChatGPT keresése a Bing indexét is használja).
- [x] **Belső linkhálózat blog ↔ Tudástár (2026. december 8.):**
  - a cikk szövegében a Tudástár technikáinak első említése automatikusan az adatlapra mutat (cikkenként legfeljebb 12, a kézzel linkelt technikát nem linkeli újra; alcímben, táblázatban és a „Források” után nincs automatikus link). Felismerés: `src/lib/blog-links.ts` (ékezet- és toldalékfüggetlen; köznapi megfogalmazások a `CURATED`, a kizárt túl általános nevek a `STOP` listában);
  - a cikk alján „A cikkben említett technikák a Tudástárban” kártyák;
  - az adatlapokon „Erről a blogon írtam” blokk az adott technikát említő cikkekkel (`src/lib/blog-index.ts`, közzétételkor frissül);
  - a „További írások” a közös technikák és a kölcsönös linkek alapján választ;
  - a `/tudastar` oldalon „Legfrissebb írásaim a blogon”;
  - az admin szerkesztő mutatja, mely technikákat ismerte fel a rendszer a szövegben.
- [ ] **A blogcikk végi felhívás** mérése: melyik visz több feliratkozót, az ingyenes bevezető vagy a Skool.
- [ ] Ha a forgalom megjön: a blog kategóriák (Légzés, Meditáció, Stressz, Alvás, Életmód) külön oldalai.

## 8. Helyi SEO (Budapest)

- **Google Cégprofil** „szolgáltatási terület” típusként (cím megjelenítése nélkül), kategória: meditációs központ
  vagy jógaoktató. Benne a Nyílt Estek mint események, fotók az alkalmakról, link a `/nyilt-estek` oldalra.
  A résztvevőket megkérhetjük valódi értékelésre (kitalált vélemény soha).
- **Esemény-adatok:** a Nyílt Est oldalak Event strukturált adata kész; a Facebook-eseményben mindig link a weboldalra.
- **Helyszín:** az Udgama ECO Központ (vagy a mindenkori helyszín) oldalán link a Nyílt Estekre.

## 9. Külső hivatkozások (linképítés) tisztán

Fizetett linket és linkcserét nem veszünk. Helyette:
- **Szakértői megszólalás:** magyar életmódportálok (pl. WMN, Dívány, Femina, Nők Lapja Café, Index Life)
  rendszeresen keresnek szakértőt stressz, alvás, légzés témában. Egy rövid bemutatkozó levél a szerkesztőknek
  a Tudástárral mint referenciával.
- **Vendégcikk és podcast:** jóga- és életmódpodcastok, jógastúdiók blogjai, HR- és vezetői hírlevelek (stressz).
- **A Tudástár mint hivatkozható forrás:** jógaoktatók, légzésoktatók, pszichológusok szívesen linkelnek egy alapos,
  magyar nyelvű technikaleírásra. Egy rövid levél a magyar jógaiskoláknak, hogy tudjanak róla.
- **Saját csatornák:** Skool-profil, Instagram-bio, Facebook-oldal, YouTube-leírások mind a weboldalra mutassanak.

## 10. Mesterséges intelligenciás keresők (Google AI-áttekintés, ChatGPT, Perplexity)

Ugyanaz segít, ami a hagyományos keresőnél: világos definíció az első bekezdésben, kérdés formájú alcímek,
gyakori kérdések, forrásmegjelölés, a szerző neve és végzettsége minden cikken. A márkanevet (Upāya Társaság,
Kardos Bálint) következetesen ugyanígy írjuk mindenhol, hogy a rendszerek egy entitásként ismerjék fel.

## 11. Döntések (2026. december 8.)

1. **Gyakorlatnevek a blogon: elfogadva.** A blog az enciklopédiákhoz hasonlóan megnevezhet általánosan ismert
   technikákat, leírhatja a ritmusukat, a hatásukat és a kockázataikat, és az adatlapra linkel; azt nem írja le,
   mi szerepel a Társaság programjában (CLAUDE.md 7.17).
2. **Ütem:** heti 2-3 cikk.
3. **Search Console és Google Cégprofil:** Bálint intézi a saját fiókjával.
4. **Felhívás a cikkek végén:** marad a jelenlegi (a cikkszövegben az ingyenes bevezető, a cikk alatti dobozban a Skool).
