# Interdiszciplináris audit: A Jelenlét Alapjai (ingyenes, 14 napos e-mail kurzus)

**Dátum:** 2026. december 14. · **Mód:** csak olvasás (ezen a fájlon kívül semmi nem változott)

**Bizottság:**
1. klinikai idegtudós;
2. életmódorvos;
3. légzés- és meditációs mester, E-RYT 500 jógaoktató;
4. e-mail-marketing- és konverziós (CRO) stratéga;
5. magyar nyelvi lektor (AkH. 12.).

**Iránytű:** biztonságos, felügyelet nélküli otthoni gyakorlás, egyértelmű megállási szabályok, leckénként egy fókusz 5–10 percben, neuromítoszok nélkül.

**Vizsgált anyag:**

| Fájl | Tartalom |
|---|---|
| `src/lib/intro-letters.ts` (666 sor) | 16 levél, biztonsági lábléc (`SAFETY_NOTE`), utóiratok, megjelenítés |
| `src/lib/intro-subscribe.ts` | megerősítő levél |
| `src/lib/intro-confirm-reminders.ts` | két megerősítési emlékeztető |
| `src/lib/intro-send.ts` | küldés: `List-Unsubscribe`, idempotencia |
| `src/lib/email.ts` | `emailShell`, `emailButton`, `renderEmail` |
| `src/app/(site)/ingyenes/page.tsx` | feliratkozó oldal |
| `src/components/intro-signup.tsx` | feliratkozó űrlap |
| `src/app/(site)/bevezeto/megerosites/*` | megerősítő oldal |
| `src/app/(site)/bevezeto/leiratkozas/*` | leiratkozó oldal |
| `src/lib/training-path.ts` | `TRAINING_INCLUDES`, `TRAINING_GUARANTEE` |

**Előzmény:** a `RESEND_COURSE_AUDIT.md` (ugyanaznap) tételei javítva és élesítve. Ez a riport azokat nem ismétli: csak új vagy megmaradt problémát rögzít.

> **Számozás.** A `renderIntroLetter(step)` az `INTRO_LETTERS[step - 1]` elemet küldi. A táblában ezért a **levél** a lépés sorszáma (1–16), a **nap** a tárgysorban megjelenő „X. nap a 14-ből” (`introDayLabel`, `intro-letters.ts:50-51`). Az 1. levél az üdvözlő levél (0. nap), a 16. levél a továbblépő levél (15. nap).

---

## Javítások állapota (2026. december 14.)

Minden 🟠 és 🟡 tétel lezárva, a `tsc` és az `eslint` hibamentes. Élesítés nem történt: a javítások a fejlesztői ágon vannak, és Bálint jóváhagyására várnak.

| Tétel | Állapot | Megoldás |
|---|---|---|
| 4.1.1 Légzéses megállási szabály | ✅ | Közös `STOP_BREATH` szöveg a 10. és a 11. levélben: zsibbadás, bizsergés, levegőéhség, „lélegezz kisebbeket”, mellkasi panasznál orvosi segítség. A `SAFETY_NOTE` első mondatában a zsibbadás is szerepel. |
| 4.1.2 Felállás a székről | ✅ | Stabil, nem gurulós szék; kézzel támaszkodó változat; finom visszaülés; külön bekezdés a térd- és csípőfájdalomról és a felállási szédülésről. |
| 4.1.3 Hanyatt fekvés | ✅ | Refluxnál párnával megemelt felsőtest vagy ülés; a végén lassú felülés az oldalon át. |
| 4.1.4 Eldugult orr | ✅ már megvolt | Az auditban tévesen hiányként szerepelt: a 9. levél már tartalmazza („Ha az orrod eldugult, vagy nehezen kapsz levegőt, ne erőltesd…”). Nem változott. |
| 4.2.1 HRV-állítás | ✅ | „a legtöbb embernél … megnő”, és a rezonanciaritmus egyéni, percenként nagyjából négy és fél és hét légzés. |
| 4.2.2 Goyal-összefoglaló | ✅ | „kis, de kimutatható mértékben csökkentették” |
| 4.2.3 Vérnyomás | ✅ | „Ez kiegészítés, nem kezelés: ha vérnyomásgyógyszert szedsz, ne változtass rajta orvosi egyeztetés nélkül.” |
| 4.3.2 Két fókusz egy napon | ✅ | A feladatcím a fő feladatot nevezi meg, az átmozgatás előkészítésként áll: „3 × 2 perc ülés, előtte 2 perc átmozgatás”, „4 perc légzés, előtte…”, „5 perc légzés, előtte…”. |
| 4.3.3 Időigény | ✅ | „…az utolsó napokban 10, majd 15 percre nő” |
| 4.4.1 Skool-referencia a 14. napon | ✅ | Márkasemleges: „Az elmélyültebb meditációk gyakran 15 és 30 perc közöttiek…” |
| 4.4.2 Tárgysorok | ✅ | Tíz tárgysor rövidült, a napjelöléssel együtt mind legfeljebb 51 karakter (korábban 63). A jelölés formája változatlan. Lásd a lenti listát. |
| 4.4.3 Túra és találkozó | ✅ nem kell változtatni | Bálint megerősítette, hogy a havi túra és a negyedéves találkozó minden Skool-tagnak jár; a Premium a Standard minden tételét tartalmazza (`community.ts`). |
| 4.4.4 Leiratkozó oldal | ✅ | Cím: „Leiratkozás a levelekről”. Szöveg: a bevezető leveleiről és a későbbi értesítésekről is leiratkozol. Visszaigazolás: „Kész, több levelet nem küldök.” |
| 4.4.6 Feliratkozó oldal | ✅ | „Azokat az alapokat adja, amelyekre minden későbbi gyakorlás épülhet: a Tréningen, egy Meditációs Esten vagy otthon, egyedül is.” |
| 4.5 Válaszcím | ⏸ | Változatlanul az előző audit 5.8 tétele: előbb az MX-rekordot kell rendezni. |
| 5. Nyelvi tábla | ✅ | „Ui.” (HTML és szöveges változat); „néhány perces” mind a 13 helyen, ahol „egy pár perces” állt (levelek, emlékeztető, feliratkozó és megerősítő oldal, főoldal, Az út, kilépési ablak, tervező, Életmód-térkép); „a te helyi időd szerint”; az „Utána” a megerősítő oldal második ágából kikerült; a „Mi van már meg?” lista utolsó eleme „és” nélkül. |

**Új tárgysorok:**

| Levél | Régi | Új |
|---|---|---|
| 2 | Hol érzed a feszültséget a testedben? | Hol érzed a feszültséget? |
| 3 | Válassz helyet és időpontot a gyakorláshoz | Hely és időpont a gyakorláshoz |
| 6 | Erő és egyensúly két egyszerű gyakorlattal | Erő és egyensúly két gyakorlattal |
| 7 | Hogyan ülj kényelmesen gyakorlás közben? | Hogyan ülj kényelmesen? |
| 8 | Hogyan mozdul a tested légzés közben? | Hol mozdul a tested légzéskor? |
| 9 | Miért érdemes orron át lélegezni? | Miért lélegezz orron át? |
| 10 | Hogyan segít megnyugodni a hosszabb kilégzés? | Mire jó a hosszabb kilégzés? |
| 11 | Lassú légzés: percenként hat légvétel | Percenként hat légvétel |
| 12 | Figyelj egyszerre egyetlen dologra | Figyelj egyetlen dologra |
| 13 | Hová kalandozik el a figyelmed? | Hová kalandozik a figyelmed? |
| 15 | Állítsd össze a saját napi gyakorlásodat | A saját napi gyakorlásod |

A sorszámok a riport többi részében a javítás előtti állapotra vonatkoznak.

---

## 1. Vezetői összefoglaló

A kurzus az előző audit után **érett, biztonságos és jól felépített**:
- minden levél végén biztonsági lábléc van, krízisvonallal (116-123, 112);
- a mozgásos leckékben van megállási jel (nyak, gerinc, csontritkulás, sérv, várandósság);
- a légzés kíméletes: nincs visszatartás, nincs hiperventiláció, a 4:6 és az 5:5 ritmusnak van könnyített változata;
- a meditációs leckékben külső horgony és tolerancia-ablak szerepel.

A pedagógiai ív klasszikus jógasorrendet követ (test, légzés, figyelem), és a 15. napon a saját gyakorlás összeállításával zárul. Minden leckében van „Mai feladat (X perc)” blokk, válaszra hívás és előreutalás a következő napra.

**Piros (🔴) tétel nincs.** A fennmaradó hibák finomhangolások:
- a légzéses megállási szabályból hiányoznak a konkrét testi jelek (zsibbadás, mellkasi panasz, levegőéhség), amelyek a Tudástár adatlapjain már szerepelnek;
- az erősítő gyakorlatnál hiányzik a térd, a csípő és a felállási szédülés kezelése;
- a 14. napi lecke a kurzus közepén a Skoolt ajánlja a Tréning előtt;
- néhány tudományos állítás egy fokkal erősebb, mint amit az irodalom alátámaszt;
- kisebb nyelvi pontatlanságok („P.S.”, „egy pár perces”, „a te időd szerint”).

| Pillér | Pontszám (10-ből) | Indoklás |
|---|---|---|
| Gyakorlásbiztonság | **8,5** | Erős lábléc és a mozgásos leckék megállási jelei rendben. Hiányzik a légzéses tünetlista és az erősítő gyakorlat térd- és vérnyomás-figyelmeztetése. |
| Szakmai, idegrendszeri, életmódorvosi hitelesség | **8,5** | Pontos vagus-, NO- és DMN-megfogalmazás. Kissé túlzó a „HRV jellemzően a legnagyobb” és a Goyal-összefoglaló „mérsékelten” szava. |
| Pedagógiai ív | **9** | Egy fókusz leckénként, fokozatos terhelés, van bűntudat-mentesítés. A 7. napon két tevékenység keveredik; a 14. napon Skool-referencia jelenik meg. |
| E-mail-marketing és konverzió | **8** | Tiszta tölcsér, mértéktartó utóiratok, jó döntési levél. Mobilon csonkuló tárgysorok; a 14. napi Skool-említés a ház ajánlási sorrendje ellen dolgozik; a leiratkozás minden levelet leállít, ezt a felület nem mondja. |
| Magyar nyelvhelyesség, stílus, mobil | **8,5** | Gondolatjel nincs, „…” idézőjelek rendben, egységes tegezés. „P.S.” helyett „Ui.”; „egy pár perces”; egy felsorolás kis kezdőbetűs „és”-sel indul. |

---

## 2. Red Flags (azonnali kockázat)

**Nincs 🔴 tétel.** A következő kiküldési ciklus előtt ajánlott javítani (🟠):

| # | Pillér | Riasztás | Hely |
|---|---|---|---|
| 1 | Biztonság | A légzéses leckék megállási szabálya nem nevezi meg a konkrét testi jeleket (zsibbadás az ujjakban vagy a száj körül, mellkasi szorítás, levegőéhség). A Tudástár adatlapjain ez 2026. december 13. óta kötelező. | `src/lib/intro-letters.ts:34`, `:362`, `:390` |
| 2 | Biztonság | A székről felállás tízszer, kéz nélkül, keresztbe tett karral: nincs térd- és csípőfájdalom-szabály, nincs felállási szédülés, és nincs kéz-támasz alternatíva | `src/lib/intro-letters.ts:243` |
| 3 | CRO / pozicionálás | A 14. napi lecke az Upāya Társaságot hozza fel hivatkozási pontként, a Tréning előtt | `src/lib/intro-letters.ts:462` |
| 4 | Hitelesség | „a szívfrekvencia-variabilitás jellemzően a legnagyobb” percenként 6 légzésnél. A rezonanciafrekvencia egyéni, kb. 4,5–7 légzés percenként. | `src/lib/intro-letters.ts:375` |

---

## 3. Napról napra

| Levél (fájl:sor) | Tárgy / fókusz | Gyakorlat | Biztonsági státusz | Fő fejlesztési pont |
|---|---|---|---|---|
| 1 · `intro-letters.ts:76` | Kezdjük egy perccel · ráhangolódás | 1 perc megfigyelés ülve | ✅ „Mielőtt elkezded” (`:92`) + lábléc | – |
| 2 · `:111` | Hol érzed a feszültséget? · testtudat | 3 × 30 mp testpásztázás napközben | ✅ | – |
| 3 · `:139` | Hely és időpont · szokásépítés | 5 perc tervezés | ✅ | – |
| 4 · `:172` | Miért a mozgással kezdünk? | 3 perc vállkörzés, nyak, csavarás, nyújtózás | ✅ nyaki megállási jel (`:187`) | – |
| 5 · `:200` | A gerinc hat iránya | 5 perc széken | ✅ csontritkulás, sérv, várandósság (`:221-222`) | – |
| 6 · `:230` | Erő és egyensúly | 10 felállás, egy lábon állás 2 × 20 mp | 🟠 nincs térd- és szédülésszabály | Kéz-támasz változat, megállási jel (4.1.2) |
| 7 · `:256` | Kényelmes ülés | 2 perc mozgás + 3 × 2 perc ülés | ✅ | Két fókusz egy napon (4.3.2) |
| 8 · `:284` | Légzés mozgása | 5 perc hanyatt, kéz három helyen | ✅ várandósság, szék (`:308`) | 🟡 reflux, fekvés utáni lassú felülés (4.1.3) |
| 9 · `:317` | Orrlégzés | 3 perc + napközbeni megfigyelés | ✅ | 🟡 eldugult orr esete (4.1.4) |
| 10 · `:342` | Hosszabb kilégzés | 2 perc mozgás + 4 perc 4:6 | 🟠 tünetlista hiányzik (`:362`) | Megállási jelek (4.1.1) |
| 11 · `:370` | Percenként hat légvétel | 2 perc mozgás + 5 perc 5:5 | 🟠 tünetlista hiányzik (`:390`) | HRV-állítás (4.2.1), levegőéhség |
| 12 · `:398` | Egyetlen dologra figyelni | 2 perc hétköznapi tevékenység | ✅ | – |
| 13 · `:427` | Hová kalandozik a figyelmed? | 2 perc légzés + 5 perc ülés | ✅ külső horgony (`:447`) | 🟡 Goyal-megfogalmazás (4.2.2) |
| 14 · `:457` | Maradj ülve tovább | kb. 10 perc (2+2+5) | ✅ akadályok, 116-123 | 🟠 Skool-említés (4.4.1) |
| 15 · `:489` | Saját napi gyakorlás | 15 perc (3+1+3+7+1) | ✅ | 🟡 a „Mi van már meg?” lista (5. rész) |
| 16 · `:532` | Hogyan tovább? · döntés | nincs | ✅ (nem lecke) | 🟡 tárgy hossza; a túra és a találkozó szintje (4.4.3) |

---

## 4. Részletes találatok

### 4.1 Gyakorlásbiztonság

#### 4.1.1 [Biztonság | Súlyosság: 🟠] A légzéses megállási szabály nem nevezi meg a testi jeleket

**Hely:**
- `src/lib/intro-letters.ts:362` (10. levél)
- `src/lib/intro-letters.ts:390` (11. levél)
- `src/lib/intro-letters.ts:34` (`SAFETY_NOTE`)

**Eredeti szöveg:**
- `:362`: „Ha szédülsz, vagy úgy érzed, nem kapsz elég levegőt, állj meg, és lélegezz természetesen. Rövidebb számolással próbáld újra.”
- `:390`: „Ha szédülsz vagy feszültnek érzed magad tőle, rövidíts a számoláson, vagy térj vissza a természetes légzéshez.”

**Kritika:**
- A lassú légzés kezdőknél gyakran túl mély légvételekkel jár, és ez enyhe túllégzést okozhat. Ennek korai jele a zsibbadás vagy bizsergés az ujjakban és a száj körül.
- A 11. levél hosszú fázisai egyeseknél levegőéhséget váltanak ki. Szorongásra hajlamos olvasónál ez pánikot indíthat.
- Mellkasi fájdalomnál nem az „újrapróbálás” a helyes teendő, hanem az orvosi segítség.
- A Tudástár légzés-adatlapjain ez a szabály 2026. december 13. óta kötelező („Mikor hagyd abba azonnal?”). A kurzus most ennél gyengébb.

**Lektorált javaslat** (közös blokk a 10. és a 11. levélbe, a mostani mondatok helyett):

> Ha szédülsz, ha zsibbadást vagy bizsergést érzel az ujjaidban vagy a szád körül, vagy ha úgy érzed, nem kapsz elég levegőt, hagyd abba a számolást, és lélegezz természetesen. Ezek a túl mély légzés jelei: ilyenkor lélegezz kisebbeket, ne mélyebbeket. Ha jobban vagy, rövidebb számolással próbáld újra. Ha mellkasi fájdalmat vagy szorítást érzel, ne folytasd, és kérj orvosi segítséget.

A `SAFETY_NOTE` (`:34`) első mondatába: „…fájdalmat érzel, szédülsz, zsibbadást érzel, vagy kellemetlenül érzed magad…”.

#### 4.1.2 [Biztonság | Súlyosság: 🟠] Felállás a székről: nincs könnyített változat és megállási jel

**Hely:** `src/lib/intro-letters.ts:243`

**Eredeti szöveg:** „Felállás a székről: ülj a szék elejére, a karod keresztbe a mellkasodon. Állj fel kéz nélkül, lassan, majd ülj vissza, szinte csak megérintve a széket. Tízszer…”

**Kritika:**
- A szöveg kötelezően kéz nélküli felállást kér, tízszer. Ez nem minden olvasónak biztonságos: idősebbeknek, térd- vagy csípőpanasszal élőknek, alacsony vérnyomásúaknak.
- A „szinte csak megérintve” leülés excentrikus terhelés, és kontrollálatlan leeséshez vezethet.
- Hiányzik a felállási szédülés (ortosztatikus reakció) kezelése.
- A szék stabilitására nincs utalás (görgős irodai szék).

**Lektorált javaslat:**

> Felállás a székről: ülj egy stabil, nem gurulós szék elejére, a karod keresztbe a mellkasodon. Állj fel lassan, majd ülj vissza, és a széket csak finoman érintsd meg. Ha kéz nélkül nehéz, told el magad a combodról vagy a karfáról: így is pontosan ugyanazt gyakorlod. Tízszer, nyugodt légzéssel; felálláskor fújd ki a levegőt. Ha a térdedben vagy a csípődben fájdalmat érzel, kevesebb ismétlés vagy kisebb mozdulat is elég. Ha felálláskor elsötétül előtted a világ vagy szédülsz, ülj vissza, és pihenj.

#### 4.1.3 [Biztonság | Súlyosság: 🟡] Hanyatt fekvés: reflux és felállás

**Hely:** `src/lib/intro-letters.ts:308`

**Eredeti szöveg:** „…Ha a hanyatt fekvés kényelmetlen, ugyanezt széken ülve is me[gcsinálhatod]…”

**Kritika:**
- Refluxnál a lapos hanyatt fekvés (főleg étkezés után) panaszt okozhat.
- Öt perc fekvés után a hirtelen felállás enyhe szédülést okozhat.

**Lektorált javaslat:** a meglévő mondat után:

> Ha refluxod van, egy párnával emeld meg a felsőtested, vagy gyakorolj ülve. A végén az oldaladon át, lassan ülj fel.

#### 4.1.4 [Biztonság | Súlyosság: 🟡] Orrlégzés eldugult orral

**Hely:** `src/lib/intro-letters.ts:327` (a 9. levél feladata)

**Kritika:** a lecke az orrlégzést tanítja. Arra nincs szabály, ha az orr eldugult (nátha, allergia, orrsövényferdülés). Ilyenkor a kényszerített orrlégzés levegőéhséget okoz.

**Lektorált javaslat:** a feladat végére:

> Ha az orrod eldugult, ne erőltesd: lélegezz a szádon át, lassan, és próbáld újra, amikor szabad az orrod.

### 4.2 Idegrendszeri, életmódorvosi és jógaszakmai pontosság

#### 4.2.1 [Hitelesség | Súlyosság: 🟠] „a szívfrekvencia-variabilitás jellemzően a legnagyobb”

**Hely:** `src/lib/intro-letters.ts:375`

**Eredeti szöveg:** „…körülbelül percenként hat légzés, vagyis 5 másodperc belégzés és 5 másodperc kilégzés. Ennél a tempónál a szívritmus és a légzés ingadozása összehangolódik, és a szívfrekvencia-variabilitás jellemzően a legnagyobb.”

**Kritika:**
- A rezonanciafrekvencia egyéni: Lehrer és munkatársai mérései szerint kb. 4,5–7 légzés percenként. A 6/perc a népesség átlagos közelítése, nem mindenkinél a maximum.
- A „jellemzően” szó egyetlen, univerzális optimumot sugall.
- Az állítás az idegtudósi pillér szerint mértéktartóbb formában is megállja a helyét.

**Lektorált javaslat:**

> Ennél a tempónál a legtöbb embernél a szívritmus és a légzés ingadozása összehangolódik, és a szívfrekvencia-variabilitás megnő. A pontos, mindenkinek legjobb ritmus egyénenként kicsit eltér, percenként nagyjából négy és fél és hét légzés között.

#### 4.2.2 [Hitelesség | Súlyosság: 🟡] Goyal-összefoglaló: a „mérsékelten” kétértelmű

**Hely:** `src/lib/intro-letters.ts:435`

**Eredeti szöveg:** „…a figyelemre épülő meditációs programok mérsékelten csökkentették a szorongás, a lehangoltság és a fájdalom tüneteit.”

**Kritika:**
- Goyal és munkatársai (JAMA Intern Med, 2014) **mérsékelt erősségű bizonyítékot** találtak **kis–közepes hatásnagyságra** (kb. 0,22–0,38).
- A „mérsékelten csökkentették” a hatás nagyságára utal, és kissé többet ígér.

**Lektorált javaslat:**

> …a figyelemre épülő meditációs programok kis, de kimutatható mértékben csökkentették a szorongás, a lehangoltság és a fájdalom tüneteit.

#### 4.2.3 [Hitelesség | Súlyosság: 🟡] Vérnyomás és alvás

**Hely:** `src/lib/intro-letters.ts:378`

**Eredeti szöveg:** „Egyes vizsgálatokban a rendszeres, lassú légzés a vérnyomásra és az alvás minőségére is kedvezően hatott.”

**Kritika:**
- A megfogalmazás óvatos („egyes vizsgálatokban”), ez rendben van.
- Magas vérnyomással élő olvasó azonban ebből a gyógyszer elhagyására is következtethet.

**Lektorált javaslat:** a mondat után:

> Ez kiegészítés, nem kezelés: ha vérnyomásgyógyszert szedsz, ne változtass rajta orvosi egyeztetés nélkül.

#### 4.2.4 Megerősített, rendben lévő állítások (nem kell változtatni)

- `:322` nitrogén-monoxid az orrmelléküregekből, értágítás a jól szellőző részeken: pontos.
- `:347` légzési szinusaritmia, „főként” a vagus közvetíti: pontos és mértéktartó.
- `:432` Killingsworth és Gilbert (2010): kb. 2250 fő, az idő 46,9%-ában kalandozó figyelem, „közel felében”: pontos. DMN: „jellemzően … aktívabb”: rendben.
- `:261` az ászana szó eredeti jelentése (ülés): pontos.
- `:243` a felálláskor kifújt levegő: helyes, nincs préselés (Valsalva).
- `:358` „levegőt ne tarts vissza”, `:386` „ne mély és erőltetett”: helyes kezdő utasítás.

### 4.3 Pedagógiai ív

#### 4.3.1 [Pedagógia | Súlyosság: ✅ erősség] A szerkezet

- Fokozatosság: 1 perc, majd 3 × 30 mp, 3–5 perc, 7, 10 és végül 15 perc.
- A sorrend követi a jóga nyolc ágának gyakorlati részét (test, légzés, figyelem).
- Minden leckében van:
  - „Mai feladat (X perc)” blokk;
  - válaszra hívás;
  - előreutalás a következő napra („Holnap…”: `:133`, `:194`, `:224`, `:250`, `:311`, `:336`, `:364`, `:392`, `:421`, `:451`, `:482`).
- Bűntudat-mentesítés a 15. levélben (`:516`) és a 3. levélben (`:164`).

#### 4.3.2 [Pedagógia | Súlyosság: 🟡] A 7. napon két fókusz

**Hely:** `src/lib/intro-letters.ts:274`

**Eredeti szöveg:** „Mai feladat (2 perc mozgás és 3 × 2 perc ülés)”

**Kritika:**
- A lecke fókusza az ülés megtalálása.
- A 2 perc mozgás bemelegítésnek jó, de a címben egyenrangú feladatként áll, így a kognitív terhelés nő.
- A 10. és a 11. levélben ugyanez a minta (`:352`, `:380`).

**Lektorált javaslat:**
- A címben csak a fő feladat álljon: „Mai feladat (6 perc ülés, előtte 2 perc átmozgatás)”.
- Ugyanígy a 10. levélben: „Mai feladat (4 perc légzés, előtte 2 perc átmozgatás)”.

#### 4.3.3 [Pedagógia | Súlyosság: 🟡] Időigény a feliratkozó oldalon

**Hely:** `src/app/(site)/ingyenes/page.tsx:47`

**Eredeti szöveg:** „A legtöbb feladat 1 és 8 perc között van; a végére összeállítod a saját, nagyjából 15 perces napi gyakorlásodat.”

**Kritika:** pontos, de a 14. napi kb. 10 perces ülés kimarad. Aki 8 percre készült, ott meglepődhet.

**Lektorált javaslat:**

> A legtöbb feladat 1 és 8 perc között van, az utolsó napokban 10, majd 15 percre nő: a végére összeállítod a saját, nagyjából 15 perces napi gyakorlásodat.

### 4.4 E-mail-marketing és konverzió

#### 4.4.1 [CRO | Súlyosság: 🟠] Skool-referencia a 14. napon

**Hely:** `src/lib/intro-letters.ts:462`

**Eredeti szöveg:** „Az Upāya Társaságban a vezetett meditációk 15 és 30 percesek. Ez elsőre soknak tűnhet, ezért most fokozatosan meghosszabbítjuk az ülésedet. Ha néhány percig nyugodtan el tudsz ülni, a hosszabb alkalmak is menni fognak.”

**Kritika:**
- A ház ajánlási sorrendje (CLAUDE.md, 2026. december 12.): elsősorban a Tréning, másodsorban a Meditációs Est, harmadikként a Skool.
- Ez a mondat a kurzus második felében, ajánlat nélküli leckében a Skoolt teszi mércévé. Ezzel a döntési levél előtt előre pozicionál.
- A kezdő olvasónak a 15–30 perc ijesztő viszonyítási pont lehet.
- A „menni fognak” enyhe ígéret.

**Lektorált javaslat** (márkasemleges, a lecke célját szolgálja):

> Az elmélyültebb meditációk gyakran 15–30 percesek. Ez elsőre soknak tűnhet, ezért most fokozatosan, lépésenként hosszabbítjuk meg az ülésedet. Aki néhány percig nyugodtan el tud ülni, annak a hosszabb ülés is elérhető közelségbe kerül.

*(A javaslatban a „15–30” nagykötőjel számtartományt jelöl, ezért a ház gondolatjel-tilalma alá nem esik. Ha a házszabály a nagykötőjelet is kerüli, akkor: „15 és 30 perc közöttiek”.)*

#### 4.4.2 [CRO / UX | Súlyosság: 🟡] Mobilon csonkuló tárgysorok

**Hely:** `src/lib/intro-letters.ts:665` (a tárgy vége: ` (X. nap a 14-ből)`)

**Eredeti szöveg (példa):** „Hogyan segít megnyugodni a hosszabb kilégzés? (10. nap a 14-ből)”, 63 karakter.

**Kritika:**
- A mobilos levelezők kb. 35–45 karaktert mutatnak. A napjelölés, amely az előrehaladás érzését adja, épp levágódik.
- Érintett hosszú tárgyak:
  - `:342`
  - `:256` („Hogyan ülj kényelmesen gyakorlás közben?”)
  - `:139`
  - `:532`

**Lektorált javaslat:**
- A jelölést a tárgy elejére kell tenni rövidebb alakban: `${day}: ${subject}`, ahol a `day` értéke „10/14. nap”. Például: „10/14. nap: Hogyan nyugtat meg a hosszabb kilégzés?”.
- Alternatívaként a jelölés maradhat a végén, és a leghosszabb tárgyak rövidülnek:
  - „Megnyugtat a hosszabb kilégzés”
  - „Kényelmes ülés gyakorláshoz”
  - „Hely és időpont a gyakorláshoz”

#### 4.4.3 [CRO / pontosság | Súlyosság: 🟡] A túra és a találkozó minden tagnak szól?

**Hely:** a 16. levél Skool-bekezdése (`intro-letters.ts`, „A közösségben hetente élő közös meditáció…” bekezdés, `:573`)

**Eredeti szöveg:** „A közösségben hetente élő közös meditáció, havonta kérdezz-felelek, ászana-videótár és egészséges recepttár vár, valamint havi közös túra és negyedévente személyes társasági találkozó Budapesten.”

**Kritika:**
- A `src/lib/community.ts:94` a túrát és a találkozót a szintek tételei között sorolja.
- A CLAUDE.md szerint ezek a Standard tagság elemei, a kérdezz-felelek kérdezési joga pedig Premium (`community.ts:106`).
- A levél minden tagnak ígéri. Ha valamelyik csak egy szinthez tartozik, az elvárás-csalódást okoz.

**Lektorált javaslat:**
- Bálinttal tisztázni kell, mely tétel jár mindkét szinten.
- Ha a túra és a találkozó nem mindenkié: „…ászana-videótár és egészséges recepttár vár. A tagsági szinttől függően havi közös túra és negyedéves személyes találkozó is.”

#### 4.4.4 [CRO / UX | Súlyosság: 🟡] A leiratkozás minden levelet leállít, de csak a bevezetőről beszél

**Hely:**
- `src/app/(site)/bevezeto/leiratkozas/page.tsx:14`
- `src/app/(site)/bevezeto/leiratkozas/form.tsx:14`

**Eredeti szöveg:**
- „Ha nem szeretnél több levelet kapni a bevezetőből, egy kattintással leiratkozhatsz.”
- „Kész, a bevezetőből több levelet nem küldök.”

**Kritika:**
- Az `unsubscribed_at` a bevezető után küldött levelekre (Meditációs Estek, Tréningek) is vonatkozik (`_followup_eligible`).
- Az olvasó azt hiheti, hogy a későbbi hírekről nem iratkozott le.
- Átláthatósági (GDPR) szempontból is jobb, ha pontosan tudja, mi áll le.

**Lektorált javaslat:**
- Oldal: „Ha nem szeretnél több levelet kapni tőlem, egy kattintással leiratkozhatsz. Ezzel a bevezető leveleiről és a későbbi értesítésekről is leiratkozol.”
- Visszaigazolás: „Kész, több levelet nem küldök. Köszönöm, hogy velem tartottál.”

#### 4.4.5 [CRO | Súlyosság: ✅ erősség] Tölcsér és elvárás-egyezés

- A feliratkozó oldal pontosan azt ígéri, amit a levelek adnak (`ingyenes/page.tsx:39`): két rövid utóirat (`:588-599`, a 7. és a 11. levél), majd a teljes ajánlás a 16. levélben.
- A 16. levél önszelektáló döntést kínál három úttal, garanciával (`TRAINING_GUARANTEE`), és van nyugodt kilépési lehetőség: „Ha most egyiket sem érzed időszerűnek, az is rendben van”.
- Megerősítés: kétlépcsős feliratkozás (double opt-in), POST-gombbal. Az emlékeztetők határideje egyezik a működéssel (`intro-confirm-reminders.ts:23`: „négy napon belül”).

#### 4.4.6 [Pozicionálás | Súlyosság: 🟡] Feliratkozó oldal: „Ugyanazokra az alapokra épít…”

**Hely:** `src/app/(site)/ingyenes/page.tsx:185-186`

**Eredeti szöveg:** „Ugyanazokra az alapokra épít, amelyekkel az Upāya Társaságban is mindenki kezd.”

**Kritika:** a mondat ugyanabba az irányba visz, mint 4.4.1: a belépő ajánlat a Tréning, nem a Skool. A bevezető tartalma (mozgás, ülés, 4:6, figyelem) ráadásul nem a Jelenlét modul anyaga. Ez pontatlan állítás lehet.

**Lektorált javaslat:**

> Azokat az alapokat adja, amelyekre minden későbbi gyakorlás épülhet: egy Meditációs Esten, a Tréningen vagy otthon, egyedül is.

### 4.5 E-mail UX és kézbesíthetőség

**Rendben:**
- Táblázatos, legfeljebb 600 px széles keret, `lang="hu"`, `color-scheme: light`, rejtett előnézet kitöltővel (`email.ts:34-48`).
- Táblázatos gombok (`email.ts:19-26`).
- Szöveges változat minden levélhez (`intro-letters.ts:665`).
- `List-Unsubscribe` és `One-Click` fejléc (`intro-send.ts:43`).
- Leiratkozó link minden lábléc alján (`:662`).
- Nincs kép, így alt szöveg sem kell.
- Idempotenciakulcs (`intro-send.ts:46`).

Megjegyzések:
- 🟡 **Lábléc színe:** a `#4d544f` szöveg 12 px-en a `#faf9f6` háttéren kb. 7,4:1 kontrasztú, ez megfelel. A leiratkozó link csak aláhúzással különül el; ez elfogadható.
- 🟡 **Válaszcím:** az előző audit 5.8 tétele, a Gmail-cím továbbra is nyitott. A levelek többször hívnak válaszra („Minden levelet elolvasok”). A válaszok kézbesülését az MX-rekord rendezése után érdemes újra ellenőrizni.

---

## 5. Magyar nyelvi javítótábla

| Fájl:sor | Eredeti | Javított | Indoklás |
|---|---|---|---|
| `src/lib/intro-letters.ts:652`, `:654` | `P.S. ${…}` | `Ui. ${…}` | A magyar levélben az utóirat rövidítése „Ui.” (utóirat). A „P.S.” latin–angol átvétel. |
| `src/app/(site)/ingyenes/page.tsx:47` | „Naponta egy rövid levél és egy pár perces feladat.” | „Naponta egy rövid levél és egy néhány perces feladat.” | Az „egy pár” beszélt nyelvi, írásban a „néhány” a választékos. |
| `src/app/(site)/bevezeto/megerosites/page.tsx:72` | „Utána két héten át minden reggel 6 órakor (a te időd szerint) érkezik egy rövid levél, egy pár perces feladattal” | „Két héten át minden reggel 6 órakor (a te helyi időd szerint) érkezik egy rövid levél egy néhány perces feladattal” | Az „Utána” a „már korábban megerősítetted” ág után logikátlan. „A te időd” pontatlan („helyi idő”). „Egy pár” helyett „néhány”. |
| `src/app/(site)/bevezeto/megerosites/page.tsx:56` | „Utána két héten át minden reggel 6 órakor (a te időd szerint)” | „Utána két héten át minden reggel 6 órakor (a te helyi időd szerint)” | Mint fent. |
| `src/lib/intro-letters.ts:513` | „és el tudsz ülni néhány percig nyugodtan.” | „el tudsz ülni néhány percig nyugodtan.” | A felsorolás utolsó eleme nem kezdődhet „és”-sel, ha az elemek pontosvesszővel zárulnak: a felsorolásjel maga a kapcsolat. |
| `src/lib/intro-letters.ts:375` | „a szívfrekvencia-variabilitás jellemzően a legnagyobb” | „a szívfrekvencia-variabilitás megnő” | Szakmai pontosság (4.2.1). |
| `src/lib/intro-letters.ts:435` | „mérsékelten csökkentették” | „kis, de kimutatható mértékben csökkentették” | A bizonyíték erőssége és a hatás nagysága keveredik (4.2.2). |
| `src/lib/intro-letters.ts:462` | „a hosszabb alkalmak is menni fognak” | „a hosszabb ülés is elérhető közelségbe kerül” | Ígéret helyett lehetőség. Az „alkalom” itt pontatlan: ülésről van szó. |
| `src/app/(site)/bevezeto/leiratkozas/form.tsx:14` | „Kész, a bevezetőből több levelet nem küldök.” | „Kész, több levelet nem küldök.” | Pontosság (4.4.4). |

**Ellenőrizve, rendben:**
- gondolatjel (–, —) a felhasználónak látható szövegben nincs;
- az idézőjelek magyarok („gondolat”, `:442`; „nyugtalanság”, `:468`);
- „14 napos” (AkH. számjegy + képző, kötőjel nélkül), „3 × 30 másodperc”, „4 × 60 perc”;
- egységes tegezés és első személy;
- „Tréning” nagy T-vel;
- „műhelyfoglalkozás”, „kérdezz-felelek” (nem „Q&A”);
- „nitrogén-monoxid”, „szívfrekvencia-variabilitás”;
- „nemcsak X, hanem Y” szerkezet nincs.
