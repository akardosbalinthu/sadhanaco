# Weboldal-audit, 4. kör: akardosbalint.hu

Készült: 2026. december 14. · Vizsgált állapot: `claude/relaxed-bell-lm2klu` ág, `4b0a412` commit (élesen is ez fut)
Módszer: csak olvasás. Forrásfájl nem változott, csak ez a riport készült el. Az előző kör riportja a git-történetben van (`AUDIT_REPORT.md`, 2026. december 12., 3. kör).

**Hogyan mértem**

- **Diagnosztika:**
  - `npx tsc --noEmit`: 0 hiba.
  - `npx eslint .`: 0 hiba, 3 figyelmeztetés.
  - `next build`: sikeres, 1027 oldal, minden oldalon közös JS: 103 kB.
- **Bejárás:** helyi production szerveren (`next start`, az adatbázis helyett elérhetetlen végponttal) a sitemap mind a 991 URL-jét lekértem. Vizsgáltam:
  - a címet, a leírást, a canonicalt és az OG-adatokat;
  - a `h1`, a `main` és a címsorszintek rendjét;
  - a JSON-LD típusait és érvényességét;
  - a képek `alt` szövegét;
  - a belső linkeket, mind a 991 egyedi célt.
- **Böngésző (Chromium):**
  - 32 kulcsoldal axe-core vizsgálata (WCAG 2.1 A/AA);
  - vízszintes görgetés és érintési célpontok 360, 390, 768 és 1280 px-en, továbbá sötét módban;
  - LCP és CLS lassított mobilhálózaton (4× CPU-lassítás).
- **Szövegelemzés:** mind a 991 oldal látható szövege mintakereséssel:
  - gondolatjel, kötőjel, idézőjel, három pont;
  - angol rendszerszövegek, angol hónapnevek;
  - mértékegységek, magázás;
  - anglicizmusok, a ház tiltólistája;
  - Title Case a címsorokban (a 60 fő oldal `h1`-`h4` címsorai).
- **Adatbázis:** az éles adatbázison csak olvasó lekérdezés (`blog_posts`).
- **Kézi kódátnézés:** `layout.tsx`, `robots.ts`, `sitemap.ts`, `next.config.ts`, `middleware.ts`, a mérés és a hozzájárulás (`analytics.tsx`, `/api/m`), az űrlapok és a szerveroldali műveletek, a modális ablakok, a jogi oldalak.

**Fontos háttér.**
- **Gondolatjel.** A ház szabálya (`CLAUDE.md` 7. pont, `docs/hangnem.md`) szerint a felhasználónak látható szövegben nem szerepelhet gondolatjel (–, —). Az audit-sablon nagykötőjelre vonatkozó pontját ezért úgy értelmeztem, hogy a mínuszjel (-) sem állhat gondolatjelként. Ez teljesül: a 991 oldal szövegében 0 találat. Tartományra a ház a „9:00 és 17:00 között”, illetve a „2-5 perc” alakot használja; ez tudatos házi döntés, nem hiba.
- **Mi nem mérhető helyben.** Az élő eseményekhez és a blogcikkekhez tartozó, adatbázisból töltődő oldalakat helyben nem lehetett tartalommal bejárni. Ezeket az előző kör mérte, és azóta nem változtak.

---

## 1. Vezetői összefoglaló és érettségi pontszámok

| Terület | Pontszám |
|---|---|
| Technikai SEO & GEO | **8,5/10** |
| CRO & Copywriting | **8/10** |
| UI / UX & Reszponzivitás | **8,5/10** |
| Magyar nyelvhelyesség & Lokalizáció | **9/10** |
| Teljesítmény (CWV) & Akadálymentesség (A11y) | **8/10** |
| Jogi megfelelés & Kódminőség | **8,5/10** |

**A három legnagyobb erősség**

1. **Technikai alapok.** A 991 oldal közül:
   - mindegyik 200-as választ ad, és nincs törött vagy átirányított belső link;
   - mindegyiken pontosan egy `h1` és egy `main` van, a címsorszintek sehol nem ugranak;
   - ismétlődő cím vagy leírás nincs;
   - nincs `alt` nélküli kép;
   - a JSON-LD mindenhol érvényes, kb. 3 400 blokk, 14 típus, például `BreadcrumbList` 481 oldalon, `ScholarlyArticle` 236, `DefinedTerm` 130.
2. **Gyors és stabil betöltés.**
   - LCP 480-570 ms lassított mobilon, helyi szerverről;
   - CLS legfeljebb 0,053;
   - közös JS 103 kB, a legnagyobb oldal JS-e 136 kB;
   - a mérő- és hirdetési kódok csak hozzájárulás után töltődnek be.
3. **Nyelv és hangnem.**
   - Sehol nincs angol rendszerszöveg (Submit, Loading, Read more stb.), angol hónapnév vagy ISO-dátum.
   - Nincs ezres tagolás nélküli ár, a gondolatjel-tilalom teljesül.
   - A tegezés mindenhol következetes; az egyetlen „kérjük” a jogi szövegben áll, ahol a többes szám szándékos.

**A három legnagyobb szűk keresztmetszet**

1. **Néhány túlméretes listaoldal.** Az `/asanak` HTML-je 2,4 MB tömörítetlenül (gzip: 296 kB, 233 beágyazott SVG); a `/meditaciok`, a `/legzestechnikak` és a `/tudastar` 0,5-0,7 MB. Gyenge telefonon ez a feldolgozási időben és a memóriában jelentkezik.
2. **Jogi apróság, de kötelező:** az Impresszumban hiányzik a tárhelyszolgáltató e-mail-címe (Ekertv. 4. §).
3. **Konverziós fókusz a tartalmas oldalakon.**
   - A főoldal Tudástár-kártyája egy 90 szavas felsorolás.
   - Az Élő események oldal első képernyőjén nincs gomb.
   - A flagship program menüpontja („Rendszeres gyakorlás”) nem nevezi meg a programot.
   - A blog 3 cikkel áll, a negyedik piszkozat még nincs kint.

---

## 2. Priorizált akcióterv (hatás és ráfordítás)

### 🔴 P0: Kritikus

| # | Tétel | Hatás | Ráfordítás |
|---|---|---|---|
| 1 | Impresszum: a tárhelyszolgáltató e-mail-címe (6.1) | jogi megfelelés | 5 perc |

Más P0 nincs: nincs indexelést, fizetést vagy jelentkezést blokkoló hiba.

### 🟠 P1: Magas prioritás

| # | Tétel | Hatás | Ráfordítás |
|---|---|---|---|
| 2 | Bizonyítéktérkép: vízszintes görgetés telefonon (3.1) | mobil UX | 1 sor |
| 3 | `/ut`: a kártyák tényadatsora 4,25:1 kontrasztú (5.2) | WCAG AA | 1 sor |
| 4 | `/asanak` 2,4 MB HTML (5.1) | mobil teljesítmény | közepes |
| 5 | Modális ablakok: fókuszcsapda és fókusz-visszaadás (5.3) | billentyűzet, képernyőolvasó | kicsi |
| 6 | `llms.txt` és AI-crawler szabályok (1.4) | GEO, AI-idézhetőség | kicsi |
| 7 | Az Upāya Társaság oldalán nincs `Course`/`Offer` séma (1.5) | gazdag találat, GEO | kicsi |
| 8 | Élő események: gomb az első képernyőre (2.2) | konverzió | kicsi |
| 9 | Főoldal: a Tudástár-kártya szövegfala (2.1) | konverzió, olvashatóság | kicsi |
| 10 | `/api/m`: nincs kéréskorlát (6.2) | statisztika hamisítható, adatbázis-terhelés | közepes |
| 11 | Blog: tartalomütem (2.5) | organikus forgalom | folyamatos |

### 🟡 P2: Közepes, finomhangolás

| # | Tétel |
|---|---|
| 12 | 154 cím 60 karakternél hosszabb (adatlapok, 61-67 karakter) (1.1) |
| 13 | A Fogalomtár 130 címe 25-29 karakteres, kevés kontextussal (1.1) |
| 14 | `Article` JSON-LD dátum nélkül (1.3) |
| 15 | A sitemap kézi `lastModified` dátumai elmaradnak (1.6) |
| 16 | A nyitó kép gépen kicsi, a jobb fél üres (2.3) |
| 17 | A menüpont és a cím eltér: „Rendszeres gyakorlás” vs. „Út a Belső Szabadságig” (2.4) |
| 18 | Kis érintési célpontok: a Fogalomtár linkjei, a bizonyítéktérkép sorcímei, a lábléc jelölőnégyzete, a hozzájárulási gombok (3.2) |
| 19 | Görgethető táblázat billentyűzetről nem érhető el (`/eletmodorvoslas/ajanlasok`) (5.4) |
| 20 | A blogképek `alt` szövege és a képaláírás kétszer hangzik el (5.5) |
| 21 | Jogi oldalak: „1.Az adatkezelő” (szóköz nélkül a felolvasásban) (5.6) |
| 22 | Az ÁSZF meta leírása nem említi a Tréninget (1.2) |
| 23 | Örökölt kód: `/fizetes`, `/egy-kedves-uzenet/actions.ts` (6.3) |
| 24 | ESLint-figyelmeztetések (6.4) |
| 25 | A teljes script-CSP hiányzik (6.5) |
| 26 | Nyelvi tételek: Title Case (Osho-nevek és mások), „energetizál”, „fókuszál”, „...”, ismétlődő idegen név (4. fejezet és 7. táblázat) |

---

## 3. Részletes találati lista

### 1. pillér: Technikai SEO, strukturált adatok és GEO

**[🟡 P2] 1.1 Címhosszak: 154 túl hosszú, 130 túl rövid cím**
- **Hely:**
  - `src/app/(site)/asanak/[slug]/page.tsx:36-38`;
  - a légzés-, meditáció-, mantra-, tévhit- és kutatásadatlapok `generateMetadata` függvényei;
  - a Fogalomtár címe `src/app/(site)/fogalomtar/[slug]/page.tsx`.
- **Jelenlegi állapot:** a bejárás szerint 154 cím 60 karakter fölött van: ászana 42, mantra 28, meditáció 28, légzés 22, tévhit 22, kutatás 6, egyéb 6. Példák: „Tökéletes ülés (Sziddhászana): anatómia, hatások, ellenjavallatok” (65), „Magyarul olvasható könyvek a meditációról, a jógáról és a légzésről” (67). A Fogalomtárban 130 cím 25-29 karakteres, például „Tetánia: jelentése és háttere” (29).
- **Probléma és hatás:** a Google kb. 580 px-nél (kb. 60 karakter) vágja a címet. Itt a vágás a farokrészt érinti („…ellenjavallatok”), így a hatás kicsi. A rövid fogalomcímekből hiányzik a témakör, ezért a „tetánia” jellegű, orvosi szándékú keresésekben kevésbé relevánsak.
- **Javasolt javítás:**
  - A sablonban a hosszabb farokváltozat csak akkor jelenjen meg, ha a teljes cím legfeljebb 60 karakter. A `asanak/[slug]/page.tsx:36-38` már választ a változatok közül, csak a küszöböt kell 60-ra állítani.
  - A Fogalomtárban: `${g.term}: jelentése és háttere a légzésben, a jógában és a meditációban`, kategóriánként:
    - élettan: „a légzés élettanában”;
    - jóga: „a jóga hagyományában”;
    - elme: „a meditációkutatásban”.

  Így 45-60 karakter lesz.

**[🟡 P2] 1.2 Az ÁSZF meta leírása hiányos**
- **Hely:** `src/app/(site)/aszf/page.tsx:9`
- **Jelenlegi állapot:** „Az Upāya Társaság (havi vagy éves díjas online közösség) és a Meditációs Estek szerződési feltételei.” (101 karakter)
- **Probléma és hatás:** az ÁSZF az egynapos Tréningre is vonatkozik (`#kepzes`, elégedettségi garancia), a leírás ezt nem mondja. Rövid is.
- **Javasolt javítás:** „Szerződési feltételek: egynapos élő Tréning, Meditációs Estek és az Upāya Társaság. Részvételi díj, elégedettségi garancia, lemondás és panaszkezelés.” (151 karakter)

**[🟡 P2] 1.3 `Article` JSON-LD dátum nélkül**
- **Hely:** `src/app/(site)/asanak/[slug]/page.tsx:167`, `meditaciok/[slug]/page.tsx:164`, `legzestechnikak/[slug]/page.tsx:179`, `mantrak/[slug]/page.tsx:133`, `klasszikus-szovegek/[slug]/page.tsx:48`, `tudastar/{ules,jogastilusok,bizonyitekterkep,oktatovalasztas,hrv-meres}/page.tsx`
- **Jelenlegi állapot:** a 495 `Article` blokk mezői: `headline, description, url, inLanguage, about, author, publisher, isPartOf, image`. `datePublished` és `dateModified` nincs.
- **Probléma és hatás:** a Google az `Article` jelölésnél ajánlja a dátumokat. Az AI-keresők a frissességet is súlyozzák. Az oldalak alján már ott áll az „Utolsó tartalmi átdolgozás” dátuma (`src/data/revisions.ts`), csak a jelölésből hiányzik.
- **Javasolt javítás:** a meglévő `REVISIONS` adatból:
  ```ts
  datePublished: rev.first,   // pl. "2026-12-07"
  dateModified: rev.date,     // pl. "2026-12-14"
  ```

**[🟠 P1] 1.4 Nincs `llms.txt`, és nincsenek AI-crawler szabályok**
- **Hely:** `src/app/robots.ts:14-21`; `/llms.txt` válasza 404.
- **Jelenlegi állapot:** `rules: { userAgent: "*", allow: "/", disallow: [...] }`. Külön `GPTBot`, `ClaudeBot`, `PerplexityBot` vagy `Google-Extended` szabály nincs (ezek így a `*` alá esnek, tehát engedettek).
- **Probléma és hatás:** a Tudástár 481 adatlapja, a bizonyítéktérkép és a Kutatástár az AI-keresők szempontjából kiemelkedő, forrásolt tartalom. Az `llms.txt` röviden megmondja a nyelvi modelleknek, mi a weboldal, és mely oldalak a kanonikus források, így nő az esély, hogy a válaszok rájuk hivatkozzanak. Az engedély ma csak implicit; egy jövőbeli, szigorúbb `*` szabály a botokat is kizárná.
- **Javasolt javítás:**
  1. Új útvonal: `src/app/llms.txt/route.ts`, `text/plain`, buildkor generálva, az adatból számolt darabszámokkal:
     ```
     # Kardos Bálint · Upāya Társaság
     > Jógaoktató (RYT-500) és életmódorvoslás-alapú életmód-tanácsadó Budapesten. Ősi jógikus légző- és meditációs gyakorlatok modern tudományos alapon. Magyar nyelvű, forrásolt tudástár.

     ## Gyűjtemények
     - [Az Ászanák Gyűjteménye](https://akardosbalint.hu/asanak): 164 jógapóz anatómiával és ellenjavallatokkal
     - [A Légzéstechnikák Gyűjteménye](https://akardosbalint.hu/legzestechnikak): 92 technika élettannal és ellenjavallatokkal
     - [A Meditációk Gyűjteménye](https://akardosbalint.hu/meditaciok): 135 meditáció
     - [A Mantrák Gyűjteménye](https://akardosbalint.hu/mantrak): 90 nyílt mantra
     - [Kutatástár](https://akardosbalint.hu/kutatastar) és [Bizonyítéktérkép](https://akardosbalint.hu/tudastar/bizonyitekterkep)
     - [Módszertan](https://akardosbalint.hu/tudastar/modszertan): források, bizonyítékszintek, biztonsági elvek

     ## Élő alkalmak és program
     - [Élő események Budapesten](https://akardosbalint.hu/elo-esemenyek)
     - [Az Upāya Társaság](https://akardosbalint.hu/upaya-tarsasag)
     ```
  2. A `robots.ts`-ben a `rules` tömb legyen, és benne kifejezetten engedélyezve: `{ userAgent: ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"], allow: "/", disallow: ["/api/", "/tarsasag", "/fizetes"] }`.

**[🟠 P1] 1.5 A flagship programnak nincs termék- vagy kurzus-sémája**
- **Hely:** `src/app/(site)/upaya-tarsasag/page.tsx:109`
- **Jelenlegi állapot:** `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqLd(FAQ)) }} />`: az oldalon csak `FAQPage` van.
- **Probléma és hatás:** a legfontosabb fizetős ajánlatról a keresők és az AI-asszisztensek nem tudják gépileg kiolvasni, mi ez, kinek szól, mennyibe kerül és ki tanítja. A `Course` és az `Offer` jelölés erre való. (A `FAQPage` gazdag találatot 2023 óta csak hatósági és egészségügyi oldalak kapnak, ezért a GYIK-jelölés itt már kevés értéket ad.)
- **Javasolt javítás:** a `faqLd` mellé:
  ```ts
  {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Út a Belső Szabadságig",
    description: "Online légzés- és meditációs program három modulban (Jelenlét, Tudatosság, Szabadság), heti élő közös meditációval, az Upāya Társaságban.",
    inLanguage: "hu",
    provider: { "@id": `${SITE_URL}/#organization` },
    instructor: { "@id": `${SITE_URL}/#balint` },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: "PT15M" },
    offers: MEMBERSHIPS.map((m) => ({ "@type": "Offer", name: m.name, price: m.monthlyUsd, priceCurrency: "USD", category: "Subscription", url: COMMUNITY.skoolUrl })),
  }
  ```

**[🟡 P2] 1.6 A sitemap dátumait kézzel kell karbantartani, és elmaradtak**
- **Hely:** `src/app/sitemap.ts:22-63` (például `{ path: "/ut", …, lastModified: "2026-12-12" }`), az adatlapoknál `lastModified: "2026-12-13"`.
- **Probléma és hatás:** az `/ut` és a Tudástár 2026. december 14-én változott, a sitemap mégis korábbi dátumot mond. A Google csak a következetesen pontos `lastmod` jelzést veszi figyelembe.
- **Javasolt javítás:** a gyűjtemények és a Tudástár-oldalak dátuma a `REVISIONS` listából jöjjön (`revisionFor(name)`), így egy helyen kell frissíteni. Az egyedi oldalakhoz (`/`, `/ut`, `/upaya-tarsasag`) tartozó dátum a módosítással egy commitban változzon.

**Rendben van (nem kell tenni):**
- `lang="hu"`, `og:locale="hu_HU"`, `twitter:card=summary_large_image` minden oldalon.
- A canonical és az OG-kép a 989 statikus oldalon megvan. A két dinamikus oldal (`/asanak/tervezo`, `/eletmod-terkep`) a Next.js 15 metaadat-streamelése miatt sima kliensnek a `body`-ban adja a címet, robotnak a `head`-ben; Googlebot-azonosítóval ellenőrizve helyes.
- Saját, hasznos 404-oldal `noindex`-szel.
- A `robots.txt` kizárja az `/api/`, a `/tarsasag` és a fizetési oldalakat.

### 2. pillér: CRO, funnel és szövegírás

**[🟠 P1] 2.1 Főoldal: a Tudástár-kártya szövegfala**
- **Hely:** `src/app/(site)/page.tsx:68`
- **Jelenlegi állapot:** „164 ászana rajzzal, 92 légzéstechnika ütemezővel, 135 meditáció és 90 mantra. Háttértudás: 236 kutatás bizonyítéktérképpel, 130 fogalom, 61 tévhit, 8 klasszikus szöveg, 19 jógastílus, 65 tanító és kutató, 20 magyarul olvasható könyv, a hagyományok kalauza és története 84 állomásban. Az életmódorvoslás hat pillére 29 témával, 6 recepttel és a hivatalos ajánlásokkal. Gyakorlati segítség: napi összeállítás, ászana-gyakorlástervező, …” (kb. 90 szó egy kártyán)
- **Probléma és hatás:** a három szomszédos kártya 15-20 szavas. A felsorolás a kártyasort széthúzza, a mobilon kb. másfél képernyő. Az olvasó a számhalmazból nem tudja meg, mit nyer. A darabszám-kérés (Bálint, december 13.) teljesülhet rövidebben is.
- **Javasolt javítás:** a kártyán csak a négy gyűjtemény és a fő szám maradjon, a többit a Tudástár oldala mondja el:
  > „164 ászana rajzzal, 92 légzéstechnika ütemezővel, 135 meditáció és 90 mantra. Mellettük 236 kutatás, 130 fogalom és gyakorlati útmutatók, például az üléshez és a HRV-méréshez.”

  A teljes lista egy „Mi van még a Tudástárban?” lenyitható részbe (`<details>`) kerülhet a kártya alatt.

**[🟠 P1] 2.2 Élő események: az első képernyőn nincs gomb**
- **Hely:** `src/app/(site)/elo-esemenyek/page.tsx:63-70`
- **Jelenlegi állapot:** 390 px-en az első képernyőn a cím, az alcím, egy bekezdés két szöveges horgonylinkkel („egynapos Tréningen”, „Meditációs Esten”) és „Egyikhez sem kell előzetes tapasztalat.” A következő elem a Tréning szakasz címe. Gomb az első képernyőn nincs.
- **Probléma és hatás:** a menüből, a „Hol kezdjem?”-ből és a levelek alján ide érkező, döntés előtt álló látogató nem lát következő lépést. A főoldal és a Tréning oldala ugyanezt két gombbal oldja meg (`PathCtaView`).
- **Javasolt javítás:** a bevezető bekezdés alá a meglévő komponens, mint a főoldalon:
  ```tsx
  <PathCtaView className="mt-6" event="esemenyek-nyito" trainingHref={trainingHref} trainingLabel={trainingCtaLabel(next?.starts_at)}
    eveningHref={eveningHref} eveningLabel={eveningCtaLabel(nextEvening?.starts_at)} />
  ```
  Ha a Skool-mondat itt nem kell, csak a két gombot hozza.

**[🟡 P2] 2.3 Nyitás gépen: kicsi portré, üres jobb fél**
- **Hely:** `src/app/(site)/page.tsx:142-151` (`width={112} height={112}`, `className="h-14 w-14 …"`)
- **Jelenlegi állapot:** 1280 px-en a nyitás a bal kétharmadot tölti ki, a jobb oldal üres; Bálint arca 56 px-es.
- **Probléma és hatás:** élő, személyes szolgáltatásnál az arc és a helyszín a legerősebb bizalmi jel. A hajtás feletti üres terület gépen kihasználatlan.
- **Javasolt javítás:** `lg` mérettől kétoszlopos nyitás. A jobb oszlopban egy valódi fotó a Meditációs Estről vagy Bálintról (például `public/images/rolam/…`), alatta a meglévő visszajelzés-átlag kis sávként: „Meditációs Estek: 9,xx/10 a résztvevők szerint” (`FEEDBACK_SUMMARY`). Mobilon maradjon a mai elrendezés.

**[🟡 P2] 2.4 A menüpont és a cím eltér**
- **Hely:** `src/components/site-header.tsx` (menü: „Rendszeres gyakorlás”), `src/app/(site)/upaya-tarsasag/page.tsx` (`h1`: „Út a Belső Szabadságig”, szemöldökcím: „Az út 3. lépése · Rendszeres gyakorlás”)
- **Probléma és hatás:** a menüpont a formát nevezi meg, a cím a terméket. Aki a programról hallott, a menüben nem találja a nevét; aki a menüre kattint, egy harmadik névvel (Upāya Társaság) is találkozik.
- **Javasolt javítás:** ez Bálint márkadöntése (december 12.), ezért csak javaslat:
  - vagy a menüpont: „Út a Belső Szabadságig”;
  - vagy marad a menüpont, és az oldal első mondata köt össze: „Rendszeres gyakorlás az Upāya Társaságban: ez az Út a Belső Szabadságig program.”

**[🟠 P1] 2.5 Blog: tartalomütem**
- **Hely:** éles adatbázis, `blog_posts`: 3 közzétett cikk (december 10., 11., 12.), egyikhez sincs borítókép. Közzétételre kész piszkozat: `docs/blog-piszkozatok/04-nem-tudok-elaludni.md` (a lektori javításokkal).
- **Probléma és hatás:** a `docs/seo-strategia.md` heti 2-3 cikket tervez. A Tudástár sok belső linket tud adni a blognak, de a blog adja a friss, keresési szándékra írt belépőoldalakat. Borítókép nélkül a megosztás és a Discover is gyengébb.
- **Javasolt javítás:**
  1. A 4. piszkozat közzététele.
  2. Cikkenként egy saját fotó vagy illusztráció borítónak, leíró `alt` szöveggel.
  3. Ütemterv a stratégia szerint.

**Rendben van:**
- A nyitás 5 másodperc alatt érthető: ki (Bálint, végzettséggel), mit („Ősi jógikus gyakorlatok modern tudományos alapon”), kinek („túlterhelt hétköznapokra”), mi a következő lépés (két gomb dátummal).
- Cselekvő gombfeliratok, nincs „Küldés” vagy „Tovább” gomb.
- Valós vélemények, átlátható árak, elégedettségi garancia, GYIK a döntési pontoknál.
- Az űrlapokon `type="email"`, `type="tel"`, `autocomplete` (`given-name`, `family-name`, `email`, `tel`), magyar hibaüzenetek, elgépelés-javaslat, robotcsapda, és visszaigazoló állapot.

### 3. pillér: UI / UX és reszponzivitás

**[🟠 P1] 3.1 Bizonyítéktérkép: vízszintes görgetés telefonon**
- **Hely:** `src/app/(site)/tudastar/bizonyitekterkep/page.tsx:105-107`
- **Jelenlegi állapot:**
  ```tsx
  <div className="mt-6 overflow-x-auto rounded-lg border border-line">
    <table className="w-full min-w-[56rem] border-collapse text-sm">
      <caption className="sr-only">…</caption>
  ```
- **Probléma és hatás:** 360 és 390 px-en a teljes oldal 819 px széles (`scrollWidth 819 > 390`), tehát az egész oldal oldalra csúszik, nem csak a táblázat. Ok: a cellákban lévő `sr-only` (abszolút pozicionált) elemek tartalmazó blokkja nem a görgető `div`, mert az nincs pozicionálva, így kilógnak a görgető dobozból. Ez az egyetlen oldal a mért 32 közül, ahol ez előfordul.
- **Javasolt javítás:** a görgető doboz legyen pozicionált, és kapjon billentyűzetes elérést (lásd 5.4):
  ```tsx
  <div className="relative mt-6 overflow-x-auto rounded-lg border border-line" tabIndex={0} role="region" aria-label="Bizonyítéktérkép táblázat, oldalra görgethető">
  ```

**[🟡 P2] 3.2 Kis érintési célpontok**
- **Hely:**
  - `src/app/(site)/fogalomtar/page.tsx:99` (fogalomlinkek, 20 px magas, 127 db);
  - `src/app/(site)/tudastar/bizonyitekterkep/page.tsx:124` (sorcímek, 17 px);
  - `src/components/intro-signup.tsx:70`, `:80` (a lábléc jelölőnégyzetei, 16×16 px; a hozzájuk tartozó „adatkezelési tájékoztatót” link 17 px magas);
  - `src/components/analytics.tsx:12` (`min-h-10`, a hozzájárulási gombok 40 px);
  - `src/components/certificate-gallery.tsx:66` (bezárás gomb, `p-2` + 20 px ikon = 36 px).
- **Probléma és hatás:** a WCAG 2.5.8 (AA) legalább 24×24 px-t kér, ha nincs elég térköz; a ház saját szabálya 44 px (`min-h-11`). A jelölőnégyzetnél a címke kattintható, de a 16 px-es négyzet mellett a link külön, kis célpont.
- **Javasolt javítás:**
  - Fogalomtár: `[&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center` a fogalomlistára is, mint a kategóriasorban (`fogalomtar/page.tsx:67`).
  - Jelölőnégyzetek: `className="mt-1 h-5 w-5 shrink-0"`, a címke `min-h-11 items-start`.
  - Hozzájárulási gombok: `min-h-11`.
  - Oklevél-galéria: `p-3`.

**Rendben van:** a mért 32 oldal közül csak a 3.1-es oldalon van vízszintes görgetés (360, 390, 768, 1280 px, sötét mód). A mobilmenü `aria-expanded`/`aria-controls`, Esc. A kereső natív `<dialog>`. Az üres állapotok, a betöltés és a hibaoldal (`error.tsx`, `global-error.tsx`, `not-found.tsx`) megvannak. A design-rendszer egységes (`buttonPrimary`/`buttonSecondary`, `GildedCard`, `PageHeader`).

### 4. pillér: Magyar nyelvhelyesség, stilisztika, lokalizáció

**[🟡 P2] 4.1 Angol típusú Title Case technikanevekben**
- **Hely:**
  - `src/data/meditations/osho.ts:23, 92, 158, 221, 286, 350, 476, 541, 605, 671`;
  - `src/data/meditations/taoista.ts:299`;
  - `src/data/mantras/keletazsiai.ts:283, 411`.
- **Jelenlegi állapot:** „Osho Dinamikus Meditáció”, „Osho Kundalini Meditáció”, „Osho Csakra Légzés”, „Osho Misztikus Rózsa (Mystic Rose)”, „Hat Gyógyító Hang (Liu Zi Jue)”, „A Nagy Együttérzés Dháraníja (Nílakantha)”, „A Fény Mantrája (Kómjó singon)”.
- **Probléma és hatás:** az AkH. 12. szerint a magyar címekben és megnevezésekben csak az első szó és a tulajdonnév nagybetűs. Az angol nagybetűzés hivatalosnak, idegennek hat, és ellentmond a gyűjtemény többi adatlapjának (például „Kundalini jóga”, „Szerető kedvesség meditáció”). Az Osho-nevek a védjegy szerint angolul nagybetűsek (Osho Dynamic Meditation), de a magyar fordítás nem védjegy.
- **Javasolt javítás:** lásd a 7. táblázatot. A slugok nem változnak, így az URL-ek sem.

**[🟡 P2] 4.2 A ház tiltólistáján szereplő szavak**
- **Hely:**
  - `src/data/breathwork/katarzis.ts:28` („Energetizál”);
  - `src/data/meditations/taxonomy.ts:266` („Szétszórt, nehezen fókuszál”);
  - `src/lib/daily-mix.ts:54` („Szétszórt, nehezen fókuszálsz”);
  - `src/data/breathwork/sport.ts:382` („fókuszálása”);
  - `src/data/yoga-styles.ts:233` („fókuszálva”);
  - `src/data/meditations/theravada.ts:33` („A légzésre fókuszáló figyelem”).
- **Probléma és hatás:** a `CLAUDE.md` (2026. december 10.) szerint „energetizáló” helyett „élénkítő”, „fókuszálás” helyett „összpontosítás”. A „fókuszált figyelem” (focused attention) a meditációkutatás bevett magyar szakkifejezése, az maradhat.
- **Javasolt javítás:** lásd a 7. táblázatot.

**[🟡 P2] 4.3 Ismétlődő idegen név az adatlap fejlécében**
- **Hely:** `src/app/(site)/legzestechnikak/[slug]/page.tsx:233-239` (a `sameName` ellenőrzés), például `src/data/breathwork/klinikai.ts:822-823`.
- **Jelenlegi állapot:** „*Extended Exhale Breathing* (angol) · Extended Exhale Breathing · 1:2 Breathing”. 25 légzés- és meditáció-adatlapon az eredeti név a nemzetközi nevek között is szerepel (például egyperces légzés, ágyúlégzés, Papworth, háromszöglégzés, holotróp légzés, Osho dinamikus).
- **Probléma és hatás:** a `sameName` csak akkor rejti el a nemzetközi nevet, ha minden része egyezik. Részleges egyezésnél a név kétszer jelenik meg. Ez az LCP-elem is (a cím alatti sor).
- **Javasolt javítás:**
  ```tsx
  const intl = b.international.split(" · ").filter((p) => normalizeSearch(p) !== normalizeSearch(b.original.text)).join(" · ");
  {intl && (<><span aria-hidden> · </span><span>{intl}</span></>)}
  ```
  Ugyanez a `meditaciok/[slug]/page.tsx:218` sorban.

**[🟡 P2] 4.4 Három pont az ellipszis helyett**
- **Hely:** `src/data/mantras/hindu.ts:5`, `src/data/mantras/taxonomy.ts:33`, és a 3 hivatkozó adatlap.
- **Jelenlegi állapot:** „„Om srí ... namah” szerkezetű”
- **Javasolt javítás:** „„Om srí … namah” szerkezetű” (U+2026). Kihagyás jelölésére a magyar tipográfia az ellipszis jelet használja, szóközzel a két szó között.

**[🟡 P2] 4.5 Hivatali töltelékszavak**
- **Jelenlegi állapot:** a látható szövegben 204 „illetve” (189 oldalon, főként ismétlődő adatlap-blokkokból; forrásban 39), 69 „által”, 64 „valamint”.
- **Probléma és hatás:** a ház hangneme közvetlen és élő. Az „illetve” és az „által” szerkezet hivatalos, nehézkes (például „a gyártó által támogatott vizsgálatokban” helyett „a gyártó támogatta vizsgálatokban”).
- **Javasolt javítás:** a 39 forráshely átnézése, főként a `src/data/evidence-map.ts`, a `src/data/research` és a `src/data/breathwork` mondatai (például `evidence-map.ts:241`, `breathwork/klinikai.ts:1177`). Az „illetve” helyére „és”, „vagy”, „és ahol kell”, az „által” helyére cselekvő szerkezet. Szó szerinti idézet (vélemények) nem változik.

**Rendben van:**
- Gondolatjel 0.
- Angol rendszerszöveg 0.
- Angol hónapnév és ISO-dátum 0.
- Tagolatlan ár 0; „%” előtt szóköz 0.
- Magázás 0 (a jogi szöveg többes száma szándékos).

A kutatások angol címe idézőjelben (például „"Thinking about not-thinking"”, `/kutatastar/pagnoni-2008`) a forrás eredeti címe. Magyar szövegben a magyar idézőjel ajánlott („Thinking about not-thinking”), de ez 4 előfordulás, csak kozmetika.

### 5. pillér: Teljesítmény (Core Web Vitals) és akadálymentesség (WCAG 2.1 AA)

**[🟠 P1] 5.1 Túlméretes listaoldalak**
- **Hely:** `src/app/(site)/asanak/page.tsx:22, 90` és `src/app/(site)/asanak/browser.tsx:220`
- **Jelenlegi állapot:**
  ```tsx
  const cards = ASANAS.map(toAsanaCard);
  …
  <AsanaBrowser cards={cards} />      // "use client"
  …
  <AsanaFigure pose={c.pose} title={c.name} size="sm" … />
  ```
  Mért méretek (helyi build):

  | Oldal | HTML (nyers) | gzip |
  |---|---|---|
  | `/asanak` | 2,41 MB (ebből 2,02 MB HTML, 0,38 MB RSC-adat), 233 SVG | 296 kB |
  | `/meditaciok` | 0,66 MB | 126 kB |
  | `/legzestechnikak` | 0,58 MB | 104 kB |
  | `/tudastar` | 0,51 MB | 105 kB |
  | `/` | 0,14 MB | 23 kB |

- **Probléma és hatás:** a 164 kártya mindegyike teljes, beágyazott SVG-rajzot kap, és a kártyaadatok a kliensoldali böngészőnek RSC-adatként még egyszer megérkeznek. Helyi gépen az LCP 536 ms, mert az LCP a szöveg. Valódi, közepes telefonon a 2,4 MB HTML feldolgozása, a nagy DOM és a hidratálás az INP-t és a görgetést rontja, és 3G-n a 296 kB önmagában 1,5-2 másodperc.
- **Javasolt javítás:**
  1. A rajzok statikus fájlként, a böngésző gyorsítótárából: `src/app/asanak/[slug]/figura.svg/route.ts` (`export const dynamic = "force-static"`, `generateStaticParams` a slugokra). A kártyán `<img src={`/asanak/${slug}/figura.svg`} alt="" loading="lazy" width={144} height={144} />`. A rajz dekoratív, a név mellette áll, ezért az üres `alt` helyes.
  2. A kliensoldali szűrő csak a szűréshez kellő mezőket kapja (név, slug, kategória, szint, sorozat), a `pose` adatot ne.

  Várható eredmény: kb. 2,4 MB helyett 0,3 MB HTML.

**[🟠 P1] 5.2 `/ut`: kontraszthiba a kiemelt kártyán**
- **Hely:** `src/app/(site)/ut/page.tsx:181`
- **Jelenlegi állapot:** `<p className="mt-4 text-xs text-ink-soft/80">{s.facts.join(" · ")}</p>` a `bg-moss-tint/60` hátterű 3. kártyán.
- **Probléma és hatás:** axe: 4,25:1 (#6d736e a #edf1ec háttéren, 12 px), az AA határ 4,5:1. A sor az árat és a feltételeket mondja („havi 27 USD-tól (kb. 9 000 Ft) · éves előfizetéssel 2 hónap ingyen · bármikor lemondható”), tehát döntéshez szükséges adat.
- **Javasolt javítás:** `text-ink-soft` (átlátszóság nélkül): #4d544f a #edf1ec háttéren kb. 6,8:1.

**[🟠 P1] 5.3 Modális ablakok: fókuszkezelés**
- **Hely:** `src/components/certificate-gallery.tsx:52-66`, `src/components/breath-pacer.tsx:316-345`
- **Jelenlegi állapot:**
  - **Oklevél-galéria:** `role="dialog" aria-modal="true"`, a bezárás gombon `autoFocus`, Esc működik. Nincs fókuszcsapda (a Tab a háttérben folytatódik), és bezáráskor a fókusz nem tér vissza a megnyitó gombra.
  - **Légzésütemező, esti mód:** `role="dialog" aria-modal="true"`. Megnyitáskor a fókusz a háttérben marad (a jelölőnégyzeten), nincs csapda; Esc működik.
- **Probléma és hatás:** WCAG 2.4.3 (fókuszsorrend) és 2.1.2. Billentyűzettel és képernyőolvasóval a teljes képernyős nézet mögötti, láthatatlan elemekre lehet lépni.
- **Javasolt javítás:** a kilépési ablakban (`src/components/exit-intent.tsx:96, 141-153`) már működő mintát kell átvenni:
  - megnyitáskor mentsd a `document.activeElement`-et, és fókuszálj az ablak első gombjára;
  - Tab és Shift+Tab az első és az utolsó fókuszálható elem között körbe;
  - bezáráskor `lastFocus.focus()`.

  Egyszerűbb út: mindkét ablak natív `<dialog>` + `showModal()`, ahogy a kereső (`src/components/site-search.tsx:45`). Ez a csapdát és az Esc-et magától adja.

**[🟡 P2] 5.4 Görgethető táblázat billentyűzetről nem érhető el**
- **Hely:** `src/app/(site)/eletmodorvoslas/ajanlasok/page.tsx:65`
- **Jelenlegi állapot:** `<div className="mt-4 overflow-x-auto">`
- **Probléma és hatás:** axe `scrollable-region-focusable` (serious): a 360-390 px-en görgethető táblázatot billentyűzettel nem lehet oldalra görgetni.
- **Javasolt javítás:** `<div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Ajánlások táblázat, oldalra görgethető">`

**[🟡 P2] 5.5 Blogkép: az `alt` szöveg és a képaláírás kétszer hangzik el**
- **Hely:** `src/components/blog-body.tsx:107-113`
- **Jelenlegi állapot:** `<img src={m[2]} alt={m[1]} … />{m[1] && <figcaption>{m[1]}</figcaption>}`
- **Javasolt javítás:** ha van képaláírás, a kép `alt=""` legyen (a `figure` + `figcaption` adja a nevet), vagy a jelölés különítse el a kettőt: `![alt](url "képaláírás")`. Mellette: `width`/`height`, vagy `aspect-[16/9]` a CLS ellen, mert a cikkbeli képeknek ma nincs méretük.

**[🟡 P2] 5.6 Jogi oldalak: a fejezetszám és a cím összeolvad**
- **Hely:** `src/components/legal-doc.tsx:42`
- **Jelenlegi állapot:** `<span className="mr-2 text-gold-ink">{i + 1}.</span>{s.title}`; a felolvasott név: „1.Az adatkezelő”.
- **Javasolt javítás:** `<span className="mr-2 text-gold-ink">{i + 1}.</span>{" "}{s.title}`

**Rendben van:**
- **Mért értékek:** LCP 484-572 ms, CLS 0-0,053 (10 kulcsoldal, lassított mobilprofil). Közös JS 103 kB, a legnagyobb oldal 136 kB.
- **Betűtípusok:** `font-display: swap`, unicode-range szerint töltődnek.
- **Mozgás:** `prefers-reduced-motion` kezelve. A görgetésre megjelenő elemek csak a JS után rejtőznek el, így JS nélkül is látható a tartalom; az axe kontraszt-találatai ezeken a még nem megjelent elemeken álhibák.
- **Billentyűzet:** `:focus-visible` gyűrű, `aria-label` az ikongombokon, `<label>` az űrlapmezőkön.

### 6. pillér: Magyar jogi, GDPR és kódbiztonsági megfelelés

**[🔴 P0] 6.1 Impresszum: hiányzik a tárhelyszolgáltató e-mail-címe**
- **Hely:** `src/lib/site.ts:60`, `src/app/(site)/impresszum/page.tsx`
- **Jelenlegi állapot:** `host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA"`
- **Probléma és hatás:** az elektronikus kereskedelmi szolgáltatásokról szóló 2001. évi CVIII. törvény 4. § f) pontja szerint a szolgáltatónak közzé kell tennie a tárhelyszolgáltató nevét, címét **és elektronikus levelezési címét**. A többi kötelező adat megvan: név, székhely, e-mail, nyilvántartási szám, adószám.
- **Javasolt javítás:**
  ```ts
  host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA · privacy@vercel.com",
  ```
  A címet élesítés előtt a Vercel aktuális jogi oldaláról kell ellenőrizni.

**[🟠 P1] 6.2 A sütimentes mérés végpontján nincs kéréskorlát**
- **Hely:** `src/app/api/m/route.ts:28-44`
- **Jelenlegi állapot:** a végpont minden, robotnak nem tűnő kérést rögzít (`record_page_view`, `record_site_event`), 4000 bájtos méretkorláttal, de IP- vagy időalapú korlát nélkül.
- **Probléma és hatás:** egy egyszerű szkript tetszőleges számú oldalmegtekintést vagy eseményt írhat az adatbázisba. Ez hamisítja az admin statisztikát (tölcsér, kattintások), és terheli a Supabase-t. Az űrlapoknál a robotcsapda és az e-mail-címenkénti visszafogás (`throttled`) megvan, itt nincs semmi.
- **Javasolt javítás:** látogatónként és naponként felső határ az adatbázisban. A `p_visitor` már naponta változó kivonat, így nem kell új azonosító. A `record_page_view` és a `record_site_event` hagyja figyelmen kívül a kérést, ha `select count(*) from site_views where visitor = p_visitor and created_at > now() - interval '1 hour'` > 300. Kiegészítésként a Vercel tűzfalában egy egyszerű sebességkorlát a `/api/m` útvonalra (például 120 kérés/perc/IP).

**[🟡 P2] 6.3 Örökölt kód**
- **Hely:**
  - `src/app/(site)/fizetes/page.tsx` és `actions.ts` (a megszűnt egyéni program fizetési linkje; a sikeres oldal a `/program` útvonalra mutat, amely ma az adminra irányít);
  - `src/app/(site)/egy-kedves-uzenet/actions.ts` (az oldal 308-cal a főoldalra visz);
  - `src/app/(site)/jelentkezes/eredmeny`, `/idopont` (szándékosan megtartva a régi jelentkezőknek).
- **Probléma és hatás:** a holt kód a karbantartást és a biztonsági felületet növeli (a `/fizetes` a service role kulccsal kérdez le).
- **Javasolt javítás:**
  - Ha a `payment_offers` táblában nincs `kikuldve` állapotú, élő link, a `/fizetes` útvonal tartósan az `/ut`-ra irányíthat, ahogy a `/konzultacio`.
  - Az `egy-kedves-uzenet/actions.ts` törölhető.

**[🟡 P2] 6.4 ESLint-figyelmeztetések**
- **Hely:** `src/components/site-tracker.tsx:64`, `:105` (fölösleges `eslint-disable`), `src/lib/email.ts:79` (`'_c' is defined but never used`)
- **Javasolt javítás:** a két `// eslint-disable-next-line react-hooks/exhaustive-deps` sor törlése. Az `email.ts:79` sorban a paraméter elhagyása vagy `_`-ra cserélése, ha a szignatúra engedi.

**[🟡 P2] 6.5 Csak részleges CSP**
- **Hely:** `next.config.ts:10`
- **Jelenlegi állapot:** `"frame-ancestors 'self'; base-uri 'self'; object-src 'none'"` (a kommentben jelezve, hogy a teljes script-CSP külön lépés)
- **Javasolt javítás:** a `script-src` engedélyezőlista a hozzájárulás utáni mérőkre: `'self' 'unsafe-inline' https://www.googletagmanager.com https://www.clarity.ms https://connect.facebook.net https://va.vercel-scripts.com`. A témaváltó inline szkript miatt hosszabb távon nonce kell. Első lépésként `Content-Security-Policy-Report-Only` módban, hogy semmi ne törjön el.

**Rendben van:**
- **Hozzájárulás:** valódi, előzetes. A GTM, a Clarity és a Meta Pixel csak „Elfogadom” után töltődik be (`src/components/analytics.tsx:73-116`). A két gomb egyenrangú, a döntés a láblécből módosítható, visszavonáskor újratöltés állítja le a mérőket.
- **Adatkezelési tájékoztató:** minden adatfeldolgozót megnevez, országgal és jogalappal (Supabase, Vercel, Google, Microsoft, Meta, Stripe, Resend). NAIH-elérhetőség, megőrzési idők.
- **ÁSZF:** panaszkezelés 30 nap, Budapesti Békéltető Testület. Az EU online vitarendezési platformja 2025. július 20-án megszűnt, így a hiánya helyes.
- **Kódbiztonság:**
  - minden `dangerouslySetInnerHTML` vagy JSON-LD `<`-escape-pel (`src/lib/seo.ts:80-82`), vagy a saját témaszkript;
  - a blog markdownja csak `https://` és `/` kezdetű linket és képet enged (`src/components/blog-body.tsx:107, 176`);
  - `console.log` 0, `TODO` 0;
  - a `NEXT_PUBLIC_` változók közt csak nyilvános adat van (Supabase URL és anon kulcs, weboldal-címek, Skool, Stripe publishable key);
  - a biztonsági fejlécek megvannak.

---

## 4. Ellenőrzött, rendben lévő tételek (összesítés)

| Ellenőrzés | Eredmény |
|---|---|
| HTTP-állapot a sitemap 991 URL-jén | 991 × 200 |
| Törött vagy átirányított belső link (991 cél) | 0 |
| `h1` ≠ 1, `main` ≠ 1, címsorszint-ugrás | 0, 0, 0 |
| Ismétlődő cím és leírás | 0 (a két streamelt metaadatú oldal Googlebotként helyes) |
| `alt` nélküli vagy fájlnév `alt`-ú kép | 0 |
| Érvénytelen JSON-LD | 0 |
| 160 karakternél hosszabb leírás | 0 |
| Vízszintes görgetés (32 oldal × 5 nézet) | 1 oldal (3.1) |
| axe-core valódi hiba (32 oldal) | 2 (5.2, 5.4) |
| `tsc` / ESLint | 0 hiba / 3 figyelmeztetés |
| Gondolatjel, angol UI-szöveg, angol hónap, ISO-dátum, tagolatlan ár | 0 |

---

## 5. Magyar nyelvészeti és lokalizációs javítótábla

| Fájl:sor | Eredeti szöveg | Javított változat | Indoklás |
|---|---|---|---|
| `src/data/meditations/osho.ts:23` | Osho Dinamikus Meditáció | Osho dinamikus meditáció | AkH. 12. (nagybetű csak az első szóban és a tulajdonnévben); Title Case |
| `src/data/meditations/osho.ts:92` | Osho Kundalini Meditáció | Osho kundalini meditáció | AkH. 12.; Title Case |
| `src/data/meditations/osho.ts:158` | Osho Nadabrahma Meditáció | Osho nadabrahma meditáció | AkH. 12.; Title Case |
| `src/data/meditations/osho.ts:221` | Osho Nataraj Meditáció | Osho nataraj meditáció | AkH. 12.; Title Case |
| `src/data/meditations/osho.ts:286` | Osho Csakra Légzés | Osho csakralégzés | AkH. 12.; összetett szó egybeírása (csakra + légzés) |
| `src/data/meditations/osho.ts:350` | Osho Csakra Hangok | Osho csakrahangok | AkH. 12.; egybeírás |
| `src/data/meditations/osho.ts:476` | Osho Misztikus Rózsa (Mystic Rose) | Osho misztikus rózsa (Mystic Rose) | AkH. 12.; az angol eredeti zárójelben nagybetűs maradhat |
| `src/data/meditations/osho.ts:541` | Osho Devavani Meditáció | Osho devavani meditáció | AkH. 12.; Title Case |
| `src/data/meditations/osho.ts:605` | Osho Gourishankar Meditáció | Osho gourishankar meditáció | AkH. 12.; Title Case |
| `src/data/meditations/osho.ts:671` | Osho Mandala Meditáció | Osho mandalameditáció | AkH. 12.; egybeírás |
| `src/data/meditations/taoista.ts:299` | Hat Gyógyító Hang (Liu Zi Jue) | A hat gyógyító hang (Liu Zi Jue) | AkH. 12.; Title Case; a magyar névelős alak természetesebb |
| `src/data/mantras/keletazsiai.ts:283` | A Nagy Együttérzés Dháraníja (Nílakantha) | A nagy együttérzés dháraníja (Nílakantha) | AkH. 12.; Title Case |
| `src/data/mantras/keletazsiai.ts:411` | A Fény Mantrája (Kómjó singon) | A fény mantrája (Kómjó singon) | AkH. 12.; Title Case |
| `src/data/breathwork/katarzis.ts:28` | Energetizál és felgyűlt feszültséget old | Élénkít, és oldja a felgyűlt feszültséget | Stílus; a ház tiltólistája („energetizáló” → „élénkítő”); vessző két tagmondat között |
| `src/data/meditations/taxonomy.ts:266` | Szétszórt, nehezen fókuszál | Szétszórt, nehezen összpontosít | A ház tiltólistája („fókuszálás” → „összpontosítás”) |
| `src/lib/daily-mix.ts:54` | Szétszórt, nehezen fókuszálsz | Szétszórt vagy, nehezen összpontosítasz | A ház tiltólistája; a tegező alakban az ige is személyes |
| `src/data/breathwork/sport.ts:382` | Sportolók verseny előtti és közbeni fókuszálása | Sportolók összpontosítása verseny előtt és közben | A ház tiltólistája; a „verseny előtti és közbeni” csonka szerkezet helyett határozói alak |
| `src/data/yoga-styles.ts:233` | …az erőre és az állóképességre fókuszálva. | …az erő és az állóképesség fejlesztésére összpontosítva. | A ház tiltólistája |
| `src/data/meditations/theravada.ts:33` | A légzésre fókuszáló figyelem | A légzésre irányuló figyelem | A ház tiltólistája (a „fókuszált figyelem” szakkifejezés maradhat) |
| `src/data/mantras/hindu.ts:5` | „Om srí ... namah” | „Om srí … namah” | Tipográfia: ellipszis jel (U+2026) |
| `src/data/mantras/taxonomy.ts:33` | „Om ... namah” | „Om … namah” | Tipográfia: ellipszis jel |
| `src/app/(site)/legzestechnikak/[slug]/page.tsx:233-239` | Extended Exhale Breathing (angol) · Extended Exhale Breathing · 1:2 Breathing | Extended Exhale Breathing (angol) · 1:2 Breathing | Stílus: ismétlés (25 adatlapon, lásd 4.3) |
| `src/components/legal-doc.tsx:42` | 1.Az adatkezelő (felolvasva) | 1. Az adatkezelő | Tipográfia: szóköz a sorszám után |
| `src/app/(site)/aszf/page.tsx:9` | Az Upāya Társaság (havi vagy éves díjas online közösség) és a Meditációs Estek szerződési feltételei. | Szerződési feltételek: egynapos élő Tréning, Meditációs Estek és az Upāya Társaság. Részvételi díj, elégedettségi garancia, lemondás és panaszkezelés. | Tartalmi pontosság, keresési leírás |
| `src/app/(site)/page.tsx:68` | (90 szavas felsorolás) | 164 ászana rajzzal, 92 légzéstechnika ütemezővel, 135 meditáció és 90 mantra. Mellettük 236 kutatás, 130 fogalom és gyakorlati útmutatók, például az üléshez és a HRV-méréshez. | Stílus: rövidebb, olvasható kártyaszöveg |
| `src/data/evidence-map.ts:241` | a gyártó által támogatott vizsgálatokban | a gyártó támogatta vizsgálatokban | Stílus: szenvedő „által” szerkezet helyett cselekvő |
| `src/data/research/*` (4 kutatás angol címe) | "Thinking about not-thinking" | „Thinking about not-thinking” | AkH. 12.: magyar szövegben magyar idézőjel |

## Javítások állapota (2026. december 14.)

Bálint kérésére („Javítsd az összes piros, narancs és citromsárga tételt is”) mind a 26 tétel javítva a `claude/relaxed-bell-lm2klu` ágon. Élesítés és éles migráció csak Bálint jóváhagyásával.

| # | Tétel | Javítás |
|---|---|---|
| 1 | 6.1 Impresszum | `src/lib/site.ts`: a tárhelyszolgáltató neve, címe és e-mail-címe (Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA, privacy@vercel.com). A címet és az e-mailt másodlagos forrásból vettem (a vercel.com innen nem érhető el), a Vercel adatvédelmi tájékoztatójában érdemes megerősíteni. |
| 2 | 3.1 Bizonyítéktérkép görgetése | a táblázat saját görgethető régióban; 360-1280 px-en 0 vízszintes túlcsordulás |
| 3 | 5.2 `/ut` kontraszt | `text-ink-soft/80` helyett `text-ink-soft` (kb. 6,8:1); axe: 0 hiba |
| 4 | 5.1 Túlméretes listaoldalak | az ászanarajz csak a képernyő közelében készül el (`LazyAsanaFigure`, IntersectionObserver), azonos méretű helyőrzővel, a téma színeivel. `/asanak`: 2,41 MB → 832 kB; ugyanez az `/asanak/csoportok` oldalon: 8,48 MB → 898 kB. A statikus SVG-fájl helyett ezt választottam, mert a rajzok a téma CSS-változóiból kapják a színt (sötét mód), amit egy `<img>` nem örökölne. |
| 5 | 5.3 Modális ablakok | `src/lib/use-modal-focus.ts`: fókusz az első elemre, Tab-csapda, fókusz vissza a nyitó gombra; az oklevélgaléria és a légzésütemező esti módja használja |
| 6 | 1.4 `llms.txt` | `src/app/llms.txt/route.ts` (statikus, az adatból számolt darabszámokkal); `robots.ts`: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended kifejezetten engedélyezve |
| 7 | 1.5 `Course` séma | `upaya-tarsasag/page.tsx`: `Course` + 4 `Offer` (Standard/Premium, havi és éves díj, `UnitPriceSpecification`), a `MEMBERSHIPS`-ből |
| 8 | 2.2 Élő események gombjai | a bevezető alatt a két gomb a következő Tréninghez és Meditációs Esthez (`PathCtaView`) |
| 9 | 2.1 Tudástár-kártya | a szövegben a négy gyűjtemény, a többi darabszám tömör, átfutható listában a kártya alján; minden darabszám látható marad (Bálint december 13-i kérése) |
| 10 | 6.2 `/api/m` kéréskorlát | végpont: percenként 120 kérés látogatónként (példányonként); adatbázis: óránként 300 megtekintés és 600 esemény látogatónként (`20261214120000_site_stats_rate_limit.sql`, élesen alkalmazva 2026. december 14-én) |
| 11 | 2.5 Blog | a 4. cikk („Nem tudok elaludni: mit tehetsz ma este”) közzétételi migrációja, a helyőrzők nélkül (`20261214110000_blog_publish_sleep.sql`, élesen alkalmazva 2026. december 14-én). Borítókép még nincs: saját fotó kell hozzá. |
| 12-13 | 1.1 Címhosszak | `fitTitle` küszöbe 60; a 916 adatlapcím közül 0 hosszabb 60 karakternél; 4 statikus cím rövidítve; a Fogalomtár címe kategória szerinti kontextussal („Tetánia: jelentése és háttere az élettanban”) |
| 14 | 1.3 `Article` dátumok | `datePublished` és `dateModified` a `REVISIONS`-ből (`articleDates`), 11 oldaltípuson |
| 15 | 1.6 Sitemap-dátumok | a gyűjtemények és Tudástár-oldalak dátuma a `REVISIONS`-ből (`revisedOn`); a többi oldalé frissítve |
| 16 | 2.3 Nyitás gépen | `lg`-től kétoszlopos: jobbra Bálint fotója és a Meditációs Estek átlagpontszáma; mobilon változatlan |
| 17 | 2.4 Menüpont és cím | az oldal első mondata összeköt: „Rendszeres gyakorlás az Upāya Társaságban: ez a fő programom…” (a menüpont Bálint döntése szerint marad) |
| 18 | 3.2 Érintési célpontok | jelölőnégyzetek és rádiógombok 20 px, hozzájárulási gombok 44 px, galéria bezárógombja, Fogalomtár-linkek, bizonyítéktérkép sorcímei, az ajánlások forráslinkjei és a Rólam oldal „Mi az ECO?” lenyitója legalább 24 px |
| 19 | 5.4 Görgethető táblázat | `tabIndex={0}`, `role="region"`, leíró `aria-label` |
| 20 | 5.5 Blogképek | üres `alt`, ha van képaláírás (nem hangzik el kétszer), méret és lusta betöltés |
| 21 | 5.6 Jogi oldalak | szóköz a sorszám után |
| 22 | 1.2 ÁSZF leírás | a Tréninget és a garanciát is említi |
| 23 | 6.3 Örökölt kód | a használaton kívüli `fizetes` és `egy-kedves-uzenet` műveletek törölve; `/fizetes` → `/ut`, `/egy-kedves-uzenet/megerosites` → `/` (308). Előtte ellenőrizve: nincs nyitott fizetési ajánlat, nincs függő üzenet. |
| 24 | 6.4 ESLint | 0 hiba, 0 figyelmeztetés |
| 25 | 6.5 Script-CSP | `Content-Security-Policy-Report-Only`, a mérőkódok engedélyezőlistájával; élesítése, ha a konzol hetekig nem jelez |
| 26 | Nyelvi tételek | Osho-nevek és három további név kisbetűvel; „energetizál” és „fókuszál” helyett „élénkít”, „összpontosít”, „irányuló figyelem”; „…”; 80 adatlapon nincs ismétlődő nemzetközi név (`extraNames`, szóhatárra, az ékezet számít); 2 „által” és 11 „illetve” átírva; a kutatáscímek idézőjelei „…” |

**Ellenőrzés a javítás után:**
- `tsc`: 0 hiba; `eslint .`: 0 hiba, 0 figyelmeztetés.
- `next build`: sikeres, 1029 oldal.
- Mind a 18 ellenőrző szkript: 0 hiba.
- Helyi production szerver, 32 kulcsoldal, 360-1280 px és sötét mód: 0 vízszintes túlcsordulás. Az axe csak a beúszó szakaszok animáció közbeni állapotát jelzi (az előző körben is hamis riasztásnak minősítve).
- `/llms.txt` 200, `/fizetes` és `/egy-kedves-uzenet/megerosites` 308.
- A sitemap mind a 991 URL-je: 200-as válasz, 0 hibás belső link, 0 cím 60 karakter fölött, minden oldalon egy `h1`, címsorszint-ugrás nincs, a JSON-LD érvényes (az `/upaya-tarsasag` oldalon `Course`, az adatlapokon `Article` dátumokkal).

**Élesítés (2026. december 14., Bálint jóváhagyásával):** a két migráció élesen alkalmazva (a blogcikk szövege ellenőrzőösszeggel egyezik a migrációéval), a `claude/festive-cray-fvoh1p` ág a `9397b45`-re hozva, Vercel production: `dpl_2RutDyp7hxeXp3ficV2sAZcHnRt8` (READY).

**Pontszámok a javítások után (újraértékelés):**

| Terület | Előtte | Utána |
|---|---|---|
| Technikai SEO & GEO | 8,5 | **9,5** |
| CRO & Copywriting | 8 | **8,5** |
| UI / UX & Reszponzivitás | 8,5 | **9** |
| Magyar nyelvhelyesség & Lokalizáció | 9 | **9,5** |
| Teljesítmény (CWV) & Akadálymentesség (A11y) | 8 | **9** |
| Jogi megfelelés & Kódminőség | 8,5 | **9** |

---

## 6. Következő lépés

**Javasolt sorrend:** P0 (Impresszum) → a négy egysoros P1 javítás (3.1 görgetés, 5.2 kontraszt, 5.4 régió, és a 4. nyelvi táblázat Title Case sorai). Ezek egy rövid körben, egy élesítéssel elvégezhetők. Utána a nagyobb P1 tételek egyenként:
- 5.1 rajzok statikus fájlként;
- 5.3 natív `<dialog>`;
- 1.4 `llms.txt`;
- 1.5 `Course` séma;
- 6.2 kéréskorlát.

A blog ütemezése (2.5) folyamatos, a 4. cikk közzététele a legkönnyebb első lépés.
