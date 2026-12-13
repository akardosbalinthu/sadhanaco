# Szakmai lektori audit, 2. kör: akardosbalint.hu Tudástár

**Dátum:** 2026. december 13.
**Bizottság:** mesteri jógaoktató (E-RYT 500+), funkcionális mozgás- és jógaanatómus, légzés- és meditációs mester, életmódorvos, klinikai idegtudós.
**Előzmény:** az első kör (2026. december 12.) jelentése: `docs/EXPERT_REVIEW_REPORT_2026-12-12.md`. Annak piros és narancs tételei javítva voltak. Ez a kör az azóta bővült tartalmat és a rendszerszintű biztonsági rétegeket vizsgálta újra.

> **Állapot (2026. december 13., javítás után):** az összes 🟠 tétel (2.1–2.6) javítva és élesítve. 🔴 tétel ebben a körben nem volt. A 🟡 tételek (3.1–3.6) nyitottak.

## Vizsgált tartalmi rétegek

| Réteg | Forrás | Terjedelem |
|---|---|---|
| Ászanák | `src/data/asanas/*`, `src/app/(site)/asanak/[slug]/page.tsx` | 164 adatlap |
| Légzéstechnikák | `src/data/breathwork/*`, `src/app/(site)/legzestechnikak/[slug]/page.tsx` | 95 adatlap, 40+ ütemező |
| Meditációk | `src/data/meditations/*` | 136 adatlap |
| Mantrák | `src/data/mantras/*` | 90 adatlap |
| Mudrák és bandhák | `src/data/mudras/*` | kéz-, test- és zármudrák |
| Kutatástár, Fogalomtár, Tévhitek, Életmódorvoslás, Idővonal | `src/data/research`, `glossary`, `myths`, `lifestyle`, `timeline.ts` | 227 kutatás, 104 fogalom |
| Interaktív eszközök | `src/components/breath-pacer.tsx`, `src/lib/asana-planner.ts`, `src/components/start-guide.tsx`, napi összeállítás | ütemező, tervező, ajánlók |
| Közzétett blogcikkek | Supabase `blog_posts` (3 cikk), forrás: `docs/blog-piszkozatok/` | 3 cikk |

**Módszer:** szkriptes keresztellenőrzés (kockázati kulcsszavak a leírt mechanikában és a jelölők összevetése; ütemező-paraméterek és adagolás; tévhit- és ígéret-szűrő a teljes szövegre; fordított és várandóssági jelölők), majd kézi olvasás a találatoknál.

---

## 1. Bizottsági összefoglaló és pontszámok

| Terület | Pontszám | Indoklás |
|---|---|---|
| Gyakorlásbiztonság és kockázatminimalizálás | **9/10** | Kockázatonként egységes figyelmeztetések, felügyeletet igénylő technikánál nincs ütemező. Hiányzott az adatlapokon az egységes megállási szabály (javítva). |
| Kontraindikációk, orvosi és jogi felelősségvállalás | **9/10** | Minden gyűjtemény-adatlapon van orvosi nyilatkozat, és a hagyományos gyógyító állítások jelölve vannak. Néhány tartásos és fordított helyzetnél hiányzott jelölő (javítva). |
| Idegrendszeri és neurobiológiai pontosság | **9/10** | A hiperventiláció élettana helyes (hipokapnia, agyi érszűkület, a „több oxigén” mítosz cáfolva), az EEG- és a vagus-állítások árnyaltak. |
| Jógaanatómiai és biomechanikai precizitás | **9/10** | A lótuszülésnél a csípő a mozgás forrása, és térdfájdalomnál azonnal megállunk. Az általános fájdalom-stopszabály hiányzott (javítva). |
| Légzés- és meditációs pedagógia, hagyományhűség | **8,5/10** | A kezdő és a klasszikus forma szét van választva, de a klasszikus kumbhakás változat kockázata két helyen nem látszott (javítva). |
| Interaktív eszközök és UX-biztonság | **9,5/10** | Az ütemező adagol, és indulás előtt nyilatkozatot kér (stop-szabály, környezet). Az ajánlók csak alap óvatosságú tételt kínálnak. |

**Összkép:** a december 12-i javítások után a rendszer biztonsági gerince erős. Ebben a körben kritikus (🔴) hibát nem találtunk. A narancs tételek mind abból adódtak, hogy egy biztonsági információ csak az ütemező nyilatkozatában vagy egy rokon adatlapon szerepelt, és nem minden érintett oldalon jelent meg.

## 2. Vörös zászlók

Ebben a körben nincs. Az előző kör vörös zászlói (az ütemező adagolása és az állapot-ajánló) javítva maradtak: a 4-7-8 ütemező legfeljebb 8 kört kínál, és a felügyeletet igénylő technikákat az ajánló nem ajánlja. Ezt szkripttel újra ellenőriztük.

---

## 3. Részletes lektori észrevételek

### 2.1 [Légzés · Gyakorlásbiztonság | 🟠 Fontos] Nincs egységes megállási szabály a légzés-adatlapokon

- **Hely:** `src/app/(site)/legzestechnikak/[slug]/page.tsx:111` (`SafetyBlock`)
- **Eredeti kód / szöveg:** a blokk az óvatossági szintet, a kockázati figyelmeztetéseket, a tételeket és a `c.safety` mondatot mutatta. A tetánia előjeleit (zsibbadás a száj és a kéz körül), a látászavart, a fülzúgást és a mellkasi szorítást csak az ütemező nyilatkozata (`src/components/breath-pacer.tsx:266`) és néhány adatlap saját szövege említette.
- **Elemzés:** ütemező nélküli adatlapon, vagy ha a gyakorló az ütemező nélkül, a leírás alapján gyakorol, a megállási jelek nem jelentek meg egységesen. Hiperventilációnál ezek a jelek percek alatt alakulnak ki, és a felhasználó nem tudja, hogy figyelmeztetésről van szó.
- **Javítás (kész):** minden légzés-adatlapon új rész: „Mikor hagyd abba azonnal?” Ez felsorolja a szédülést, a látászavart, a kéz vagy a száj körüli zsibbadást, az izomgörcsöt, a fülzúgást, a mellkasi szorítást, a szapora vagy rendetlen szívverést, a légszomjat, a pánikérzést és az érzelmi elárasztottságot. A teendő: állj meg, nyisd ki a szemed, és térj vissza a nyugodt orrlégzéshez; ha a panasz néhány perc alatt nem múlik el, vagy mellkasi fájdalom jelentkezik, kérj orvosi segítséget. Fokozott és magas szintnél, ha a vízre vonatkozó jelölés hiányzik, a környezeti szabály is megjelenik: ülve vagy fekve, soha ne vízben, járművezetés vagy gépkezelés közben.

### 2.2 [Anatómia · Gyakorlásbiztonság | 🟠 Fontos] Hiányzik az általános fájdalom-stopszabály az ászana-adatlapokon

- **Hely:** `src/app/(site)/asanak/[slug]/page.tsx:127` (`SafetyBlock`)
- **Eredeti kód / szöveg:** csak az adatlap saját tételei jelentek meg (például `src/data/asanas/*` „Térdfájdalom esetén azonnal hagyd abba…”), és ez sok adatlapon hiányzott. Az előző kör 3.14-es tételeként 🟡 volt; a vezérelv 3. pontja (a nyújtási érzet és a fájdalom elkülönítése) miatt most 🟠.
- **Elemzés:** az otthon gyakorló a nyúlás érzetét és az ízületi fájdalmat gyakran nem különbözteti meg, és „átnyomja” magát a fájdalmon. Ez a jóga leggyakoribb sérülési mintája (térd, deréktáj, váll).
- **Javítás (kész):** minden ászana-adatlapon új rész: „Mikor állj meg?” A tompa, egyenletes nyúlás rendben van. Éles, szúró, ízületi vagy kisugárzó fájdalomnál, zsibbadásnál, szédülésnél, vagy ha a légzés elakad, lazíts és lépj ki. A fájdalmon soha ne nyomd át magad; legközelebb válassz könnyebb változatot vagy kelléket.

### 2.3 [Légzés · Neuro | 🟠 Fontos] Hiperventiláció utáni tartás jelölő nélkül: tűzlégzés és ágyúlégzés

- **Hely:** `src/data/breathwork/kundalini.ts:45` és `:270` (mechanika), `:65` és `:290` (kockázatok)
- **Eredeti szöveg / kód:** `"A kör végén rövid antar kumbhaka, gyakran mula bandhával"`, illetve `"A kör végén rövid antar kumbhaka"`, mellette `risks: ["hiperventillacio", "nyomas", "viz"]`
- **Elemzés:** a gyors légzés utáni tartás a hipokapnia miatt késlelteti a légszomjjelzést, így a tartás a megszokottnál veszélyesebb (ez a sekélyvízi ájulás mechanizmusa). A víz-jelölő megvolt, de a légzésvisszatartás saját figyelmeztetése (vérnyomás, szívritmus, várandósság) hiányzott.
- **Javítás (kész):** `risks: ["hiperventillacio", "visszatartas", "nyomas", "viz"]` mindkét adatlapon. Az óvatossági szint (fokozott) és az ütemező adagolása változatlan.

### 2.4 [Pránájáma-pedagógia | 🟠 Fontos] A klasszikus, tartásos változat kockázata nem látszik: szítalí és szítkárí

- **Hely:** `src/data/breathwork/hatha.ts:598` és `:675` (mechanika), kontraindikációk: `:620` és `:696` környéke
- **Eredeti szöveg:** `"Klasszikus formában rövid antar kumbhaka"`, a haladó gyakorlásnál pedig „rövid belső tartással és dzsálandhara bandhával”. A kontraindikációk csak a hideg levegőt, az asztmát és a fogérzékenységet említették.
- **Elemzés:** a rokon adatlapok (uddzsájí, szúrja és csandra bhédana, visama vritti) kimondják, hogy a kumbhakás változat magas vérnyomásnál, szívbetegségnél, zöldhályognál és várandósan ellenjavallt. Itt ez hiányzott, pedig a haladó ajánlás ugyanazt a tartást írja le. Mindkét technika alap szintű, és pánik- és alvásállapotra is ajánlott, ezért a tartásos változatra vonatkozó figyelmeztetés fontos.
- **Javítás (kész):** új kontraindikációs tétel mindkét adatlapon: „A klasszikus, belső tartásos (kumbhakás) változat emeli a vérnyomást és a szem belső nyomását: magas vérnyomás, szívbetegség, zöldhályog és várandósság esetén csak a tartás nélküli forma gyakorolható.” (`hatha.ts:624`, `:700`)

### 2.5 [Anatómia · Orvosi | 🟠 Fontos] Várandóssági jelölés hiányzik fordított és mély hátrahajló helyzeteknél

- **Hely:** `src/data/asanas/astanga.ts:652` (pincha majúrászana), `:550` (kapótászana), `:140` (marícsjászana D); `src/data/asanas/modern.ts:61` (adho mukha vrikszászana), `:35` (ardha pincha majúrászana); `src/data/asanas/tamasz.ts:280` (usztrászana), `:332` (úrdhva dhanurászana)
- **Eredeti kód (példa):** `contraindications: { level: "magas", risks: ["vall", "vernyomas", "nyak"], items: ["Vállinstabilitás, magas vérnyomás, zöldhályog esetén tilos.", "Csak fal mellett, tanárral."] }`
- **Elemzés:** 38 ászana viseli a `varandossag` jelölőt, köztük a fejállás és a vállállás. Ugyanakkor hiányzott három kéz- és alkartámaszos fordított helyzetről, valamint a mély hátrahajlásokról és a mély csavarásról. Várandósan az elesés kockázata, a hasizmok szétválása (diastasis) és a hasűri nyomás miatt ezeket csak a várandós jógában jártas tanár mellett szabad végezni. A tervező várandósságnál nem készít tervet, de az adatlap önálló olvasójának is látnia kell.
- **Javítás (kész):** `"varandossag"` kockázat mind a hét adatlapon, és a szkriptes ellenőrzés nyomán a vállállás három változatán is (szupta kónászana, úrdhva padmászana, pindászana). Ez a meglévő, egységes szöveget jeleníti meg: „Várandósság alatt csak a várandós jógában jártas tanár útmutatásával végezd vagy módosítsd.”

### 2.6 [Blog · Gyakorlásbiztonság | 🟠 Fontos] A légzéses blogcikk megállási szabálya csak a szédülést említi

- **Hely:** Supabase `blog_posts`, slug: `legzogyakorlatok-stressz-szorongas-ellen` („Biztonság: mire figyelj?” szakasz); forrás: `docs/blog-piszkozatok/01-legzogyakorlatok-stressz-szorongas-ellen.md:136`
- **Eredeti szöveg:** „**Szédülés esetén állj meg.** A túl mély légzés hiperventillációhoz vezethet. Térj vissza a természetes légzéshez.”
- **Elemzés:** a cikk a legolvasottabb belépési pont a légzőgyakorlatokhoz. A tetánia előjeleit (zsibbadás, görcs), a látászavart és a mellkasi tüneteket nem említette, és azt sem, mikor kell orvoshoz fordulni.
- **Javítás (kész, élesen alkalmazva):** „**Állj meg, ha jelez a tested.** A túl mély vagy túl gyors légzés hiperventillációhoz vezethet. Szédülésnél, látászavarnál, a kéz vagy a száj körüli zsibbadásnál, izomgörcsnél, mellkasi szorításnál vagy légszomjnál azonnal hagyd abba, és térj vissza a nyugodt, természetes orrlégzéshez. Ha a panasz néhány perc alatt nem múlik el, vagy mellkasi fájdalom jelentkezik, kérj orvosi segítséget.” Közben javítva a technikák száma is (84 helyett 95). Migráció: `supabase/migrations/20261213150000_blog_breath_stop_rules.sql`.

### 3.1 [Hagyomány · Orvosi | 🟡 Finomhangolás] Trátaka: a szöveg gyógyító állítása kommentár nélkül

- **Hely:** `src/data/meditations/hindu-joga.ts:82`
- **Eredeti szöveg:** „A Hatha-jóga-pradípiká szerint a trátaka „a szem betegségeit gyógyítja”…”
- **Javaslat:** a mondat végére: „ez a kor hagyományos, nem igazolt állítása; szembetegséget nem kezel.” (Az ászanáknál ez a minta már következetes, például a majúrászanánál.)

### 3.2 [Pedagógia | 🟡] A fordított hasi légzés ütemezőjének nincs külön adagolása

- **Hely:** `src/data/breathwork/taoista.ts` (`forditott-hasi-legzes`, `pacer: true`, `dose` nélkül)
- **Elemzés:** fokozott, 3-as nehézségű technika, kezdőknek 5 perc ajánlott; az ütemező az általános 1, 3, 5 vagy 10 percet kínálja. A 10 perc a haladó ajánláson (15-20 perc) belül van, ezért nem kritikus.
- **Javaslat:** `dose: { unit: "perc", options: [3, 5], default: 3 }`.

### 3.3 [Neuro | 🟡] A polivagális modell fenntartása nem mindenhol egyforma

Az előző kör 3.12-es tétele. A meditációs állapotleírás már jelzi, hogy a modell vitatott; a Fogalomtár és a blog egységes, egymondatos fenntartást kaphatna.

### 3.4 [Terminológia | 🟡] Kettős írásmód: „hiperventiláció” és „hiperventilláció”

A blogcikk és több adatlap a „hiperventilláció” alakot használja, a Fogalomtár és a taxonómia a „hiperventiláció” alakot. A helyes magyar alak: **hiperventiláció**. A technikai azonosító (`hiperventillacio`) maradhat.

### 3.5 [UX | 🟡] Vezetés közbeni légzés

Az előző kör 3.15-ös tétele. Az alap szintű, hétköznapi technikák (például a taktikai légzés) a vezetés közbeni használatot nem tiltják, a nyilatkozat viszont általánosan tiltja. Javaslat: a nyilatkozat „hosszabb gyakorlást ne végezz járművezetés közben” alakban.

### 3.6 [Hagyomány | 🟡] A december 13-i bővítés történeti adatai

A forrás nélkül írt évszámok és szerzők lektori listája: `docs/lektori-lista-2026-12-13.md`.

---

## 4. Kontraindikációs és terminológiai mátrix

### 4.1 Technikánkénti biztonsági hiánylista (állapot a javítás után)

| Adatlap | Hiány | Pótolva |
|---|---|---|
| Minden légzés-adatlap (95) | Egységes stop-szabály, környezeti szabály a fokozott és a magas szintnél | ✔ 2.1 |
| Minden ászana-adatlap (164) | Nyúlás kontra fájdalom, stop-szabály | ✔ 2.2 |
| Tűzlégzés (24), ágyúlégzés (27) | `visszatartas` kockázat | ✔ 2.3 |
| Szítalí (8), szítkárí (9) | A kumbhakás változat ellenjavallatai | ✔ 2.4 |
| Pincha majúrászana, adho mukha vrikszászana, ardha pincha majúrászana, usztrászana, úrdhva dhanurászana, marícsjászana D, kapótászana, valamint a vállállás három változata (szupta kónászana, úrdhva padmászana, pindászana) | `varandossag` kockázat | ✔ 2.5 |
| Blog: légzőgyakorlatok stressz ellen | Tetánia-jelek, orvosi segítség | ✔ 2.6 |
| Fordított hasi légzés | Ütemező adagolása | 🟡 3.2 |
| Trátaka | Hagyományos gyógyító állítás kommentárja | 🟡 3.1 |

**Szkriptes lefedettség a javítás után:**
- Minden tartást leíró légzés-adatlap vagy `visszatartas` jelölést, vagy a tartásos változatra szóló kontraindikációt visel. Kivételek, ahol a szöveg kifejezetten tartás nélküli: anuloma viloma, fiziológiás sóhaj, kévala kumbhaka (spontán szünet).
- Minden fordított ászana viseli a `vernyomas` (zöldhályog) jelölőt, és a lábak a falon (viparíta karaní) kivételével a `varandossag` jelölőt is.
- Az intenzív és a magas szintű meditációk mindegyikén megjelenik a trauma-figyelmeztetés, akkor is, ha az adatlap tételei nem említik (`src/app/(site)/meditaciok/[slug]/page.tsx:66`).
- A gyűjtemény-adatlapok mindegyikén van orvosi nyilatkozat.

### 4.2 Egységes szakmai fogalomtár

| Jelenlegi alak | Javasolt egységes alak | Indoklás |
|---|---|---|
| hiperventilláció / hiperventiláció | hiperventiláció | Magyar helyesírás (latin *ventilatio*, egy l). |
| kumbhaka / kumbhakás / tartás | kumbhaka (szakszó), mellette „légzésvisszatartás” | Az első előfordulásnál a magyar magyarázattal, utána következetesen. |
| dzsálandhara bandha / állzár / torokzár | dzsálandhara bandha (állzár) | A „torokzár” félrevezető: a hangrés zárása külön mozzanat. |
| előrehajlás / előredőlés | előrehajlás | CLAUDE.md nyelvhelyességi döntés (2026. december 10.). |
| bolygóideg / vagus ideg | vagus ideg (bolygóideg) | Az első előfordulásnál mindkettő, utána a vagus ideg. |
| pránájáma / légzőgyakorlat | pránájáma a jógahagyomány technikáinál, légzőgyakorlat általánosan | A pránájáma a légzés szabályozása a nyolcágú jóga negyedik ágaként, nem minden légzőgyakorlat. |
| dháraná / dhjána | dháraná: összpontosítás; dhjána: elmélyedés, meditáció | A két ág külön lépcső, nem szinonima. |

## 5. Erősségek

- **Egységes kockázati figyelmeztetések** (`src/data/breathwork/taxonomy.ts:209`): a hiperventiláció élettana pontos (hipokapnia, agyi érszűkület, tetánia, epilepsziás roham hajlamosaknál), és a víz és a vezetés tilalma külön jelölőt kap.
- **Ütemező-nyilatkozat** (`src/components/breath-pacer.tsx:266`): a kontraindikációk elolvasása, a testhelyzet, a környezet és a stop-szabály egy mondatban, a 4–5. nehézségnél haladó kiegészítéssel.
- **Tévhitek és ígéretek:** a teljes szöveganyagban nincs „több oxigén”, „méregtelenít” vagy gyógyítási ígéret helyeslő formában. A hagyományos állítások forráshoz kötve, „nem igazolt” kerettel szerepelnek, a mantráknál a „gyógyító” elnevezés mellett orvosi nyilatkozattal.
- **Bandhák:** csak az élettani történés és a tiltó helyzetek szerepelnek, végrehajtási lépés nélkül, tanárhoz kötve.
- **Lótuszülés:** a forgás a csípőből jön, térdfájdalomnál azonnali megállás, félig lótuszülés és párna mint alternatíva.

## 6. Korlátok

- A bizottság a forrásfájlokat és a közzétett blogcikkeket vizsgálta. A Skool-tananyag, a tréning élő tartalma és a bevezető levelek az első körben átnézett szövegnél nem változtak, ezért most nem kerültek újra sorra.
- A történeti adatok ellenőrzése (évszámok, szerzők) külön lista alapján, emberi lektorálással végzendő: `docs/lektori-lista-2026-12-13.md`.
