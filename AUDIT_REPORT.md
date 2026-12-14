# Weboldal-audit, 5. kör: akardosbalint.hu

**Dátum:** 2026. december 14. · **Mód:** a vizsgálat csak olvasással készült, a javítások utána, Bálint kérésére · **Ág:** `claude/relaxed-bell-lm2klu`

> Az előző, 4. kör riportja és a javítások listája a git-előzményben van: `git show a415b32:AUDIT_REPORT.md`. Ez a riport azokat nem ismétli; csak az új vagy a megmaradt problémákat rögzíti.

## Javítások állapota (2026. december 14., Bálint kérésére)

**Élesítve:** 2026. december 14., Bálint jóváhagyásával (Vercel production, `54db051`). Az éles oldalon ellenőrizve: Impresszum (nyilvántartó hatóság), „Ugrás a tartalomra” link, a Kutatástár témás böngészőcíme; futásidejű hiba nincs.

Az összes P1 és P2 tétel javítva, egy kivétellel (6.4, indoklással lent). Az alábbi pontszámok a javítás utáni, újramért állapotot mutatják. A lenti részletes lista az eredeti (javítás előtti) megállapításokat őrzi.

| Pillér | Előtte | Utána | Mi változott |
|---|---|---|---|
| Technikai SEO & GEO | 9 | **9,5** | A kutatási címek elején a téma áll. Mindegyik leírás 110 és 160 karakter közé esik. Új séma: `ProfilePage`, `ContactPage`, `contactPoint`. Új fájl: `/llms-full.txt`. |
| CRO & Copywriting | 8,5 | **9,2** | A gombok dátuma mobilon szándékosan új sorba kerül, pont nélkül. A pontszám mobilon is a nyitásban látszik. A cookie-sáv gombjai egy sorban maradnak. |
| UI / UX & Reszponzivitás | 9 | **9,4** | A gombfeliratok rendezettek, és a Tudástár keresője betöltési és hibaállapotot is mutat. |
| Magyar nyelvhelyesség & Lokalizáció | 9,5 | **9,7** | „Főoldal” egységesen (a morzsamenü JSON-LD-jében is). Javítva: „Brook és mtsai, AHA” és „nitrogén-monoxid-tartalma (NO)”. |
| Teljesítmény & Akadálymentesség | 8 | **9,3** | Az adatlapok előtöltése 1051 KB-ról 77 KB-ra csökkent. A Tudástár HTML-je 505 KB-ról 165 KB-ra csökkent. A gépes portré mobilon nem töltődik le, gépen magas prioritással jön. Új „Ugrás a tartalomra” link. A Rólam oldal CLS-e 0,053-ról 0,009-re csökkent. |
| Jogi megfelelés & Kódminőség | 8,5 | **9,3** | Kéréskorlát és kitöltésiidő-szűrő a kapcsolati űrlapon. Az Impresszumban szerepel a nyilvántartó hatóság. A build 60 mp-es túllépései megszűntek. |

| # | Tétel | Állapot | Hol |
|---|---|---|---|
| 1.1 | A kutatások címében a téma | ✅ 236 rövid magyar témamegjelölés; a cím alakja „Rövid légzőgyakorlatok és hangulat: Balban és mtsai (2023)” | `src/data/research/subjects.ts`, `kutatastar/[slug]/page.tsx`; ellenőrzés: `scripts/check-research.ts` (minden tételnek kell téma, legfeljebb 40 karakter) |
| 1.2 | Rövid leírások | ✅ Az új `metaDescription()` 110 karakter alatt rövid, tartalomjelző kiegészítést fűz a szöveghez, legfeljebb 160 karakterig. Újramérve: 0 rövid, 0 túl hosszú, 0 duplikált leírás. | `src/lib/seo.ts`, fogalomtár, kutatástár, életmódorvoslás, ászanák |
| 1.3 | Oldalspecifikus séma | ✅ `ProfilePage` (Rólam), `ContactPage` (Kapcsolatfelvétel), `WebPage` (Sajtó). Az `Organization` megkapta az `email` és a `contactPoint` mezőt. | `rolam`, `kapcsolat`, `sajto`, `src/app/layout.tsx` |
| 1.4 | `llms-full.txt` | ✅ Tartalma: bemutatkozás, élő események árakkal és helyszínnel, tagsági szintek, az út négy lépése, valamint a Tudástár minden adatlapja egy mondatban (kb. 300 KB). Az `/llms.txt` hivatkozik rá. | `src/app/llms-full.txt/route.ts`, `src/lib/bio.ts` (a Sajtó oldallal közös bemutatkozás) |
| 2.1 | A gomb dátuma mobilon | ✅ `CtaLabel`: 440 px alatt a dátum a második sorban, kisebb betűvel, pont nélkül; fölötte egy sorban, ponttal | `src/components/path-cta.tsx`, Tréning oldal |
| 2.2 | Társas bizonyíték mobilon | ✅ A gombok alatt: „Meditációs Estek: 9,89 / 10 a résztvevők értékelése szerint” (csak mobilon) | `src/app/(site)/page.tsx` |
| 3 | A cookie-sáv gombjai | ✅ Mobilon kisebb belső margó, így a „Csak a szükségesek” 360 px-en is egy sorban marad | `src/components/analytics.tsx` |
| 4.1–4.3 | Nyelvi javítások | ✅ A javítótábla minden sora. A „Kezdőlap” a blog morzsamenüjének JSON-LD-jében és az időpont-oldalon is „Főoldal” lett. | lásd a 4. pontot |
| 5.1 | Előtöltés | ✅ A nehéz listaoldalakra mutató 40 link és a fejléc menüpontjai (a Főoldal kivételével) `prefetch={false}` beállítást kaptak. A főoldal csak a nyitás gombjainak céloldalát tölti elő. | 30 fájl |
| 5.2 | Tudástár-index | ✅ Közös, egyszer letöltött index (`loadSearchIndex`). A Tudástár keresője az első fókuszáláskor tölti le; betöltés közben és hiba esetén jelez, újrapróbálással. | `src/lib/search-index-client.ts`, `tudastar/search.tsx`, `site-search.tsx` |
| 5.3 | „Ugrás a tartalomra” | ✅ Ez az első Tab-cél minden oldalon, és a `#tartalom` elemre visz. | `site-header.tsx`, `(site)/layout.tsx` |
| 5.4 | Gépes LCP-kép | ✅ `<picture>` 1024 px-es médiafeltétellel és `fetchPriority="high"`: mobilon nem töltődik le (a főoldal képei 74 KB-ról 13 KB-ra csökkentek), gépen elsőként jön | `src/app/(site)/page.tsx` (`HeroPhoto`) |
| 6.1 | Kéréskorlát | ✅ Óránként IP-címenként 5, példányonként 40 üzenet. A 3 másodpercen belül beküldött űrlapot a rendszer csendben eldobja. Kipróbálva: az 1. (túl gyors) beküldés kiszűrve, a 2–6. átment, a 7. elutasítva. | `kapcsolat/actions.ts`, `contact-form.tsx` |
| 6.2 | Nyilvántartó hatóság | ✅ „Nemzeti Adó- és Vámhivatal, egyéni vállalkozók nyilvántartása”. A NAV 2020. július 1. óta vezeti ezt a nyilvántartást (nav.gov.hu). Érdemes egyszer egyeztetni a vállalkozói igazolvánnyal. | `LEGAL.registry`, Impresszum |
| 6.3 | Build-idő | ✅ A `findResearchHits` gyors előszűrést kapott: évszám és szerzőnév nélkül a reguláris kifejezés le sem fut. Az eredmény azonos (761 hivatkozás). Egy 30 KB-os szövegen 1190 ms helyett 1 ms; a `check-research` 2 perc helyett 2 mp. Tiszta build: 0 túllépés. | `src/data/research/index.ts` |
| 6.4 | Script-CSP élesítése | ⏸ Szándékosan nem élesítettem. A szabály `'unsafe-inline'`-t tartalmaz, így élesítve kevés védelmet adna. Közben letilthatná a GTM-ben később felvett címkéket (például a Google Ads-et), amelyekről innen nincs jelentés. A clickjacking, a `base` és az `object` elleni rész már élesen fut. Javaslat: legalább két hét éles konzolmegfigyelés után élesíteni. | `next.config.ts` |

**Újramérés (tiszta production build, 999 oldal):**
- 0 hibás belső link;
- 0 duplikált cím vagy leírás;
- 0 cím 60 karakter fölött;
- 0 leírás 110 karakter alatt vagy 160 fölött;
- minden oldalon egy `h1` és egy `main`;
- 0 kép `alt` nélkül;
- JSON-LD mind a 20 kulcsoldalon értelmezhető;
- 0 gondolatjel az `llms-full.txt`-ben;
- ESLint és `tsc` hibátlan; `check-research` 0 hiba.

## Hogyan készült

| Lépés | Eredmény |
|---|---|
| `npx tsc --noEmit` | 0 hiba |
| `npm run lint` (ESLint) | 0 hiba, 0 figyelmeztetés |
| `next build` (helyi, próba-környezeti változókkal) | sikeres, 1031 oldal. 8 adatlap első generálása 60 mp fölött tartott, és újrapróbálással készült el (6.3) |
| `grep`: `console.log`, `TODO`/`FIXME`, `dangerouslySetInnerHTML`, angol UI-szövegek, `NEXT_PUBLIC_` | 0 `console.log`, 0 `TODO`. Minden `dangerouslySetInnerHTML` JSON-LD a `jsonLd()` segédfüggvénnyel (`<` escape, `src/lib/seo.ts:80`), kivéve a téma-indító szkriptet (statikus). Angol rendszerszöveg nincs. |
| Bejárás: a sitemap mind a 993 URL-je és 5 további oldal, helyi production szerveren | 997 × 200, 1 × 404 (szándékos próba). Mérve: cím, leírás, canonical, OG, Twitter, `h1`, címsorszintek, `<main>`, képek `alt` és méret, belső linkek, név nélküli gombok |
| Belső linkek ellenőrzése | 0 hibás link. A blogcikkek linkjeit az éles adatbázisból olvastam ki, egyetlen `SELECT`-tel: mind a 67 cél él. |
| Playwright, 29 kulcsoldal, 360 és 1280 px | vízszintes túlcsordulás, érintési célpontok, billentyűzetes sorrend |
| Playwright, 10 oldal | LCP, CLS, letöltött adatmennyiség típus szerint, előtöltések |
| Szövegellenőrzés mind a 997 oldal `<main>` részén | gondolatjel, kötőjel gondolatjelként, egyenes idézőjel, `%` előtti szóköz, angol szavak, Title Case címsorok |

**Korlát:** a helyi futtatás nem éri el az adatbázist. Ezért az élő eseménylisták és a blog nem jelentek meg (a blogot az adatbázisból külön ellenőriztem). Az élő domain a hálózati szabályok miatt innen nem elérhető.

---

## 1. Vezetői összefoglaló és érettségi pontszámok

| Pillér | Pontszám |
|---|---|
| Technikai SEO & GEO | **9/10** |
| CRO & Copywriting | **8,5/10** |
| UI / UX & Reszponzivitás | **9/10** |
| Magyar nyelvhelyesség & Lokalizáció | **9,5/10** |
| Teljesítmény (CWV) & Akadálymentesség (A11y) | **8/10** |
| Jogi megfelelés & Kódminőség | **8,5/10** |

**A 3 legnagyobb erősség:**
1. **Technikai alapok.** A 997 oldalon:
   - 0 hibás belső link, 0 duplikált cím, 0 cím 60 karakter fölött;
   - minden oldalon pontosan egy `h1` és egy `<main>`, címsorszint-ugrás nincs;
   - minden képnek van `alt` szövege és mérete;
   - mindenhol `hu_HU` OG, `summary_large_image`, érvényes JSON-LD (Article, BreadcrumbList, FAQPage, Course, DefinedTerm, ScholarlyArticle, MedicalWebPage, CollectionPage);
   - van `llms.txt`, és a `robots.txt` kifejezetten engedi az AI-robotokat.
2. **Nyelvi tisztaság.** A 997 oldal fő tartalmában 0 gondolatjel, 0 egyenes idézőjel, 0 hibás `%`, 0 angol rendszerszöveg. A Title Case gyanúsak mind tulajdonnevek.
3. **Elrendezés és mérés.**
   - 360 és 1280 px között 0 vízszintes túlcsordulás, és CLS ≤ 0,053.
   - Az űrlapok mobilbarátok: `type="email"`, `autocomplete`, robotcsapda, magyar hibaüzenetek.
   - A sütis mérők (GTM, Clarity, Meta Pixel) csak hozzájárulás után töltődnek be.

**A 3 legnagyobb szűk keresztmetszet:**
1. **Rejtett adatforgalom.**
   - A Next.js automatikusan előtölti a képernyőn látható linkek céloldalát. Telefonon egy adatlap megnyitásakor ez kb. 1 MB tömörítetlen (kb. 190 KB tömörített) adatot jelent, ami négyszerese magának az oldalnak.
   - A `/tudastar` a teljes keresőindexet is beágyazza (340 KB).
2. **Akadálymentesség és spamvédelem.**
   - Nincs „Ugrás a tartalomra” link: gépen 11 elemen kell végigtabolni a tartalomig.
   - A kapcsolatfelvételi űrlapnak nincs kéréskorlátja. Egy robot kimerítheti a Resend napi keretét, amelyen a bevezető kurzus levelei is mennek.
3. **Keresési láthatóság a Kutatástárban.** A 236 kutatási adatlap címe csak szerzőből, évből és vizsgálattípusból áll („Balban és mtsai (2023): randomizált kontrollált vizsgálat”). A téma, amire valaki keres, hiányzik belőle.

---

## 2. Priorizált akcióterv (hatás és ráfordítás)

### 🔴 P0: Kritikus

Nincs. Sem konverziót, sem indexelést, sem jogi megfelelést blokkoló hibát nem találtam.

### 🟠 P1: Magas prioritás

| # | Tétel | Hatás | Ráfordítás | Részletek |
|---|---|---|---|---|
| 1 | Előtöltés: kb. 1 MB nyers adat adatlaponként telefonon | Teljesítmény, mobiladat | kicsi | 5.1 |
| 2 | A `/tudastar` beágyazza a teljes keresőindexet | Teljesítmény | kicsi | 5.2 |
| 3 | Nincs „Ugrás a tartalomra” link | A11y (WCAG 2.4.1) | kicsi | 5.3 |
| 4 | A kapcsolatfelvételi űrlapnak nincs kéréskorlátja | Biztonság, a kurzus kézbesítése | kicsi | 6.1 |
| 5 | Impresszum: hiányzik a nyilvántartást vezető hatóság | Jog (Ekertv. 4. §) | kicsi | 6.2 |
| 6 | A Kutatástár adatlapcímeiből hiányzik a téma | SEO | közepes | 1.1 |

### 🟡 P2: Közepes, finomhangolás

| # | Tétel | Részletek |
|---|---|---|
| 7 | 29 oldal leírása 110 karakter alatti | 1.2 |
| 8 | `/rolam` és `/kapcsolat`: nincs oldalspecifikus séma (`ProfilePage`, `ContactPage`); az `Organization`-ből hiányzik a `contactPoint` | 1.3 |
| 9 | A főoldal gépes LCP-képe nem kap kiemelt prioritást | 5.4 |
| 10 | Mobilon a fő gomb dátuma új sorba törik, a pont a sor végén marad | 2.1 |
| 11 | Mobilon nem látszik a Meditációs Estek átlagpontszáma a nyitásban | 2.2 |
| 12 | „Brook és mtsai (AHA) (2013)”: dupla zárójel | 4.1 |
| 13 | „nitrogén-monoxid- (NO) tartalma” | 4.2 |
| 14 | „Kezdőlap” és „Főoldal” vegyesen | 4.3 |
| 15 | Build: az adatlapok első generálása 60 mp fölött is tarthat | 6.3 |
| 16 | A Script-CSP még csak jelentő módban fut | 6.4 |
| 17 | `llms-full.txt` nincs | 1.4 |

---

## 3. Részletes találati lista

### 1. pillér: Technikai SEO, strukturált adatok és GEO

#### 1.1 [🟠 P1] A Kutatástár adatlapcímeiből hiányzik a téma

**Hely:** `src/app/(site)/kutatastar/[slug]/page.tsx:21`

**Jelenlegi állapot:**
```ts
title: fitTitle([`${citationLabel(r)}: ${STUDY_TYPES[r.type].label.toLowerCase()}`, citationLabel(r)]),
```
A bejárás 236 ilyen címet talált. Példák:
- „Balban és mtsai (2023): randomizált kontrollált vizsgálat”
- „Andersen és Gustafsberg (2016)”
- „Emmons és McCullough (2003)”

**Probléma és hatás:**
- A keresők és az AI-keresők a címet használják a téma azonosítására. Szerzőnévre szinte senki nem keres; témára igen (például „ciklikus sóhajtás kutatás”, „Buteyko asztma vizsgálat”).
- 236 oldal kiaknázatlan címe ez, amelyek leírása egyébként jó.

**Javasolt javítás:**
- A kutatás `title` mezője (vagy egy új, rövid `topic` mező) kerüljön a cím elejére, a szerző és az év a végére:
  ```ts
  title: fitTitle([
    `${r.shortTopic}: ${citationLabel(r)}`,          // „Ciklikus sóhajtás és hangulat: Balban és mtsai (2023)”
    `${r.shortTopic} (${r.year})`,
    citationLabel(r),
  ]),
  ```
- A `shortTopic` legfeljebb kb. 35 karakteres magyar témamegjelölés, adatlaponként egyszer kell megírni.
- Gyorsabb, átmeneti megoldás: a `RESEARCH_TOPICS` első címkéje + a szerző és az év, például „Légzés és hangulat: Balban és mtsai (2023)”.

#### 1.2 [🟡 P2] 29 oldal leírása 110 karakter alatti

**Hely:** az adatok leírásmezői, például:
- `src/data/glossary` (`/fogalomtar/fascia`: 78 karakter; `/fogalomtar/mozgasterjedelem`: 76);
- `src/data/research` (`/kutatastar/johnson-2004`: 77);
- `src/data/lifestyle` (`/eletmodorvoslas/taplalkozas`: 88).

**Jelenlegi állapot (példa):** „Az izmokat, szerveket és csontokat beburkoló és összekötő kötőszöveti hálózat.” (78 karakter)

**Probléma és hatás:** hiba nincs. A rövid leírás viszont kevesebb kattintásra ösztönző információt ad, és a Google gyakrabban cseréli le saját kivágatra.

**Javasolt javítás:** a fogalomtárban a meghatározás után egy második, hasznot jelző mondat a `pageMeta` leírásához. Például: „Az izmokat, szerveket és csontokat beburkoló és összekötő kötőszöveti hálózat. Mit tud róla a kutatás, és mi a köze a nyújtáshoz és a jógához?” (kb. 140 karakter)

#### 1.3 [🟡 P2] Oldalspecifikus séma a Rólam és a Kapcsolatfelvétel oldalon

**Hely:**
- `src/app/(site)/rolam/page.tsx`
- `src/app/(site)/kapcsolat/page.tsx`
- `src/app/layout.tsx:59-67` (`Organization`)

**Jelenlegi állapot:** a két oldalon csak a közös `WebSite`, `Organization`, `Person` gráf van. Az `Organization`-ben nincs `contactPoint` és `email`.

**Probléma és hatás:** az AI-asszisztensek és a Google tudásgráfja a `ProfilePage` (`mainEntity: Person`) és a `ContactPage` típusból azonosítja a szerzői profilt és az elérhetőséget (E-E-A-T, GEO).

**Javasolt javítás:**
```ts
// rolam/page.tsx
{ "@context": "https://schema.org", "@type": "ProfilePage", url: absoluteUrl("/rolam"), inLanguage: "hu-HU",
  mainEntity: { "@id": `${SITE_URL}/#balint` } }
// kapcsolat/page.tsx
{ "@context": "https://schema.org", "@type": "ContactPage", url: absoluteUrl("/kapcsolat"), inLanguage: "hu-HU" }
// layout.tsx, Organization
contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: SITE.email, availableLanguage: ["hu"] },
```

#### 1.4 [🟡 P2] `llms-full.txt` nincs

**Hely:** `src/app/llms.txt/route.ts`

**Jelenlegi állapot:** az `/llms.txt` létezik, linklistával (gyűjtemények, eszközök, élő alkalmak).

**Probléma és hatás:** nem hiba. Az `llms-full.txt` (a fő oldalak és a módszertan tömör, teljes szövege) tovább javíthatja az AI-válaszokban való idézhetőséget.

**Javasolt javítás:** egy `src/app/llms-full.txt/route.ts` a Rólam, Az út, a Módszertan, a „Mikor kérj segítséget?” és az élő alkalmak szövegével, legfeljebb kb. 50 KB.

**Ellenőrzött, rendben lévő tételek:**
- cím, leírás, canonical, OG-kép és `og:locale` minden indexelhető oldalon;
- a két `noindex` oldal (`/bevezeto/megerosites`, `/leiratkozas`) leírása azonos, de ez nem számít;
- a `robots.txt` AI-szabályai;
- a sitemap 993 URL-je (élesben a blogcikkek és az események is, `src/app/sitemap.ts:94-108`);
- saját 404-es oldal hasznos linkekkel (`src/app/not-found.tsx`).

### 2. pillér: CRO, funnel és szövegírás

#### 2.1 [🟡 P2] Mobilon a fő gomb dátuma új sorba törik

**Hely:** `src/components/path-cta.tsx:18-19` (`trainingCtaLabel`), a főoldalon és az Élő események oldalon

**Jelenlegi állapot:** `Jelentkezem a Bevezető Tréningre · ${shortDate(startsAt)}`. 390 px-en két sorra törik: „Jelentkezem a Bevezető Tréningre ·” és „január 30.”.

**Probléma és hatás:**
- A sor végén lógó pont rendezetlen.
- A dátum, amely a sürgősséget adja, egy második, kevésbé olvasott sorba kerül.

**Javasolt javítás:** a pont és a dátum egy nem törő egységben, a dátum saját sorban, ha nem fér ki:
```tsx
<span>Jelentkezem a Bevezető Tréningre</span>
<span className="whitespace-nowrap"><span aria-hidden className="max-sm:hidden"> · </span><span className="sm:hidden"> </span>{shortDate(startsAt)}</span>
```
Egyszerűbb változat: mobilon „Jelentkezem a Tréningre · jan. 30.”.

#### 2.2 [🟡 P2] Mobilon nem látszik a társas bizonyíték a nyitásban

**Hely:** `src/app/(site)/page.tsx:186` (`<figure className="hidden lg:block">`) és `:199`

**Jelenlegi állapot:**
- A fotó és a „Meditációs Estek: 9,89 / 10 a résztvevők értékelése szerint” sor csak gépen (`lg`) jelenik meg.
- Telefonon a nyitásban csak a kis portré és a bemutatkozás látszik.

**Probléma és hatás:** a látogatók többsége telefonon érkezik. A legerősebb bizalmi jel, a valós résztvevői pontszám, mobilon csak lejjebb görgetve érhető el.

**Javasolt javítás:** mobilon a gombok alatt egy rövid sor:
```tsx
<p className="mt-3 flex items-center gap-2 text-sm text-ink-soft lg:hidden">
  <Star className="h-4 w-4 text-gold-ink" aria-hidden /> Meditációs Estek: <span className="score-green">9,89</span> / 10 a résztvevők szerint
</p>
```

**Ellenőrzött, rendben:**
- 5 másodperces teszt: a cím, az alcím, a bemutatkozás és két egyértelmű, cselekvő gomb a hajtás felett van (390 × 844 és 1366 × 768).
- Az ajánlási sorrend (Tréning, Meditációs Est, Skool) mindenhol következetes.
- Vannak garanciák, látható árak és GYIK.
- Az űrlapok sikeres beküldés után visszajeleznek.

### 3. pillér: UI / UX és reszponzivitás

Nincs új 🟠 tétel.

**Mért eredmények:**
- 29 kulcsoldalon, 360 és 1280 px-en, 0 vízszintes túlcsordulás. A széles elemek (a bizonyítéktérkép táblázata, a szűrőgombok sora) saját görgethető régióban vannak.
- Érintési célpontok: a jelölőnégyzetek 20 px-esek, de a teljes címke kattintható. A kis céloknak jelzett elemek folyó szövegben álló fogalomtár-linkek (például „csi”, 23 × 20 px), ezekre a WCAG 2.5.8 kivétele vonatkozik.

**🟡 megjegyzés:**
- A hozzájárulási sáv „Csak a szükségesek” gombja 360–390 px-en két sorra törik (`src/components/analytics.tsx`). Elfogadható, de a „Csak szükségesek” vagy az „Elutasítom” egy sorban marad.
- A két gomb egyenrangú mérete jó gyakorlat, ezt érdemes megtartani.

### 4. pillér: Magyar nyelvhelyesség, stilisztika, lokalizáció

A 997 oldal fő tartalmában:
- 0 gondolatjel (a ház szabálya szerint);
- 0 egyenes idézőjel;
- 0 kötőjel gondolatjelként (a talált 8 eset mind a „mindfulness- és” típusú, helyes kötőjeles szerkezet);
- 0 hibás `%`;
- 0 angol rendszerszöveg;
- 0 angol dátum.

#### 4.1 [🟡 P2] Dupla zárójel

**Hely:** `src/data/research/legzes.ts:87`

**Jelenlegi állapot:** `authors: "Brook és mtsai (AHA)"`. A címben így jelenik meg: „Brook és mtsai (AHA) (2013): áttekintés”.

**Probléma és hatás:** két zárójeles rész egymás után nehezen olvasható.

**Javasolt javítás:** `authors: "Brook és mtsai, AHA"`. Eredmény: „Brook és mtsai, AHA (2013)”.

#### 4.2 [🟡 P2] „nitrogén-monoxid- (NO) tartalma”

**Hely:** `src/data/breathwork/hatha.ts:528`

**Jelenlegi állapot:** „…zümmögéskor a kilégzett levegő nitrogén-monoxid- (NO) tartalma kb. 15-szörösére nő…”

**Probléma és hatás:** a zárójel szétszakítja az összetételt (AkH. 12. 140.).

**Javasolt javítás:** „…zümmögéskor a kilégzett levegő nitrogén-monoxid-tartalma (NO) kb. 15-szörösére nő…”

#### 4.3 [🟡 P2] „Kezdőlap” és „Főoldal” vegyesen

**Hely:**
- `src/app/not-found.tsx:37`: „Kezdőlap”
- `src/app/error.tsx:31`: „Vissza a kezdőlapra”
- `src/components/site-header.tsx:12`, `:14`: „Főoldal”

**Probléma és hatás:** a menü „Főoldal”-nak hívja, a hibaoldalak „kezdőlap”-nak. Ez kis, de érzékelhető következetlenség.

**Javasolt javítás:** a hibaoldalakon is „Főoldal” és „Vissza a főoldalra”.

### 5. pillér: Teljesítmény (Core Web Vitals) és akadálymentesség (WCAG 2.1 AA)

**Mért értékek** (helyi production szerver, hálózati lassítás nélkül, ezért ezek az elrendezés és a betöltési sorrend jelzői, nem terepi adatok):

| Oldal (390 px) | LCP-elem | CLS | JS (KB, nyers) | Előtöltés (KB, nyers) |
|---|---|---|---|---|
| `/` | szöveg | 0,000 | 467 | 274 |
| `/legzestechnikak/legzes-4-7-8` | `h1` | 0,000 | 549 | **1051** |
| `/asanak` | szöveg | 0,000 | 534 |  |
| `/rolam` | szöveg | 0,053 | 464 |  |
| `/` (1366 px) | **kép** | 0,007 | 514 | **910** |

#### 5.1 [🟠 P1] Az automatikus előtöltés négyszer annyi adatot tölt le, mint maga az oldal

**Hely:**
- `src/app/(site)/legzestechnikak/[slug]/page.tsx:209`, `:214`, `:221` (morzsamenü)
- ugyanez: `meditaciok/[slug]/page.tsx:194`, `asanak/[slug]/page.tsx:197`, `mantrak/[slug]/page.tsx:163`
- `src/components/analytics.tsx:171` (`/adatkezeles#sutik`)
- a fejléc menüje gépen (`src/components/site-header.tsx`)

**Jelenlegi állapot:**
```tsx
<Link href="/tudastar" className={linkClass}>Tudástár</Link>
<Link href="/legzestechnikak" className={linkClass}>A Légzéstechnikák Gyűjteménye</Link>
<Link href={`/legzestechnikak/iranyzatok#${b.school}`} className={linkClass}>
```
A Next.js productionben minden látható `<Link>` céloldalát előtölti. Mért adatok egy légzés-adatlap megnyitásakor, telefonon:

| Előtöltött oldal | Nyers méret | Tömörítve |
|---|---|---|
| `/tudastar` | 410 KB | 91 KB |
| `/legzestechnikak` | 242 KB | 63 KB |
| `/legzestechnikak/iranyzatok` | 219 KB | 18 KB |
| `/adatkezeles` | 85 KB | 15 KB |

Ez összesen kb. 190 KB tömörítve. Maga az adatlap kb. 26 KB tömörítve. Gépen a főoldalon a 9 menüpont előtöltése 910 KB nyers adat.

**Probléma és hatás:**
- A keresőből érkező, telefonos látogató (a legfontosabb belépési pont) mobiladatot és processzoridőt fizet olyan oldalakért, amelyeket többnyire nem nyit meg.
- Gyenge kapcsolaton az előtöltés versenyez az oldal saját erőforrásaival.

**Javasolt javítás:**
- A nagy listaoldalakra mutató morzsamenü-, lábléc- és hozzájárulássáv-linkeken legyen kikapcsolva az előtöltés. Ráviteli (hover) előtöltés így is marad, mert a Next a rámutatáskor betölti.
  ```tsx
  <Link href="/tudastar" prefetch={false} className={linkClass}>Tudástár</Link>
  ```
- A fejléc menüpontjainál ugyanez, a Főoldal kivételével.
- Mérés után a cél: adatlaponként 30 KB alatti előtöltés.

#### 5.2 [🟠 P1] A `/tudastar` beágyazza a teljes keresőindexet

**Hely:**
- `src/app/(site)/tudastar/page.tsx:246`: `<KnowledgeSearch items={items} />`
- `src/app/(site)/tudastar/search.tsx:13`

**Jelenlegi állapot:**
- Az oldal HTML-je 505 KB nyers (kb. 95 KB tömörítve). Ebből a legnagyobb RSC-csomag 344 KB: a `knowledgeItems()` teljes indexe.
- Ugyanez az index a fejléc keresőjéhez külön is letölthető az `/api/kereses` címről (326 KB), csak az első megnyitáskor (`src/components/site-search.tsx:48`).

**Probléma és hatás:**
- A Tudástár a weboldal egyik legfontosabb belépő oldala. A beágyazott index a HTML-t és a hidratálást is lassítja.
- Ugyanez az index az 5.1 szerinti előtöltéssel minden adatlapon is letöltődik.

**Javasolt javítás:** a `KnowledgeSearch` a fejléc keresőjéhez hasonlóan az első gépeléskor töltse le az `/api/kereses` indexet (egy közös `useSearchIndex()` horgonnyal), és a szerver ne adja át props-ként:
```tsx
// tudastar/page.tsx
<KnowledgeSearch />
// search.tsx
const items = useSearchIndex(q.length > 0); // fetch("/api/kereses") egyszer, modulszintű gyorsítótárral
```
Várható eredmény: a `/tudastar` HTML-je kb. 160 KB nyers, és az előtöltése is kb. 75%-kal kisebb.

#### 5.3 [🟠 P1] Nincs „Ugrás a tartalomra” link

**Hely:** `src/components/site-header.tsx:75-80` (a fejléc első eleme a logó)

**Jelenlegi állapot:**
- Billentyűzettel az első Tab a logóra, a második a keresőre, a harmadik a menüre visz (390 px).
- Gépen a tartalom előtt 11 fókuszálható elem áll: logó, 9 menüpont, kereső, témaváltó.

**Probléma és hatás:**
- WCAG 2.4.1 (Bypass Blocks, A szint): a `<main>` tájékozódási pont a képernyőolvasóknak segít, de a csak billentyűzetet használóknak nem.
- Minden oldalváltáskor újra végig kell lépkedni a menün.

**Javasolt javítás:**
```tsx
// site-header.tsx, a <header> első gyereke
<a href="#tartalom" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2 focus:text-paper">
  Ugrás a tartalomra
</a>
// (site)/layout.tsx
<div id="tartalom" tabIndex={-1} className="mx-auto max-w-5xl px-6 focus:outline-none">{children}</div>
```

#### 5.4 [🟡 P2] A főoldal gépes LCP-képe nem kap kiemelt prioritást

**Hely:** `src/app/(site)/page.tsx:187-195`

**Jelenlegi állapot:**
```tsx
<Image src="/images/rolam/portre-feher-ing.webp" … loading="eager" … />
```
1366 px-en az LCP-elem ez a kép (a `/rolam` oldalon is kép).

**Probléma és hatás:** a `loading="eager"` csak a lusta betöltést kapcsolja ki. Előtöltés (`<link rel="preload">`) és magas letöltési prioritás nélkül a kép a CSS és a JS után indul.

**Javasolt javítás:** `priority` (Next 15), amely előtöltést és `fetchPriority="high"`-t ad. A mobilon rejtett (`hidden lg:block`) kép miatt a `sizes` maradjon:
```tsx
<Image … priority sizes="(min-width: 1280px) 320px, 288px" />
```
Ha a mobilos előtöltés zavaró, akkor `fetchPriority="high"` csak `priority` nélkül.

**🟡 megjegyzés: betűtípusok.**
- Oldalanként 154–256 KB betűtípus töltődik le (Inter latin és latin-ext, EB Garamond 500 latin-ext, dőlt).
- A `@fontsource` alapból `font-display: swap`, ez rendben van.
- Tovább csökkenthető, ha az EB Garamond dőlt változata csak ott töltődik be, ahol használjuk, vagy ha a `next/font` automatikus előtöltésére váltunk.

**Ellenőrzött, rendben:**
- `:focus-visible` arany kerettel (`src/app/globals.css:101-103`);
- `prefers-reduced-motion` (`:154`);
- modális ablakok fókuszcsapdával (`useModalFocus`);
- minden gombnak van akadálymentes neve;
- `<label>` minden űrlapmezőn;
- a robotcsapda `aria-hidden` és `tabIndex={-1}`.

### 6. pillér: Magyar jogi, GDPR és kódbiztonsági megfelelés

#### 6.1 [🟠 P1] A kapcsolatfelvételi űrlapnak nincs kéréskorlátja

**Hely:** `src/app/(site)/kapcsolat/actions.ts:30-60`

**Jelenlegi állapot:**
- Csak robotcsapda van (`fd.get("website")`). Minden érvényes beküldés egy Resend-levél Bálintnak.
- A gyakorlástervezőben és az Életmód-térképen van IP-alapú korlát: óránként 5 kérés (`src/app/(site)/asanak/tervezo/actions.ts:33-42`, `src/app/(site)/eletmod-terkep/actions.ts:36-45`).

**Probléma és hatás:**
- Egy robotcsapdát kikerülő robot korlátlanul küldhet leveleket.
- A Resend napi és havi kerete közös a bevezető kurzus leveleivel. Ha kimerül, a reggeli leckék és a megerősítő levelek sem mennek ki.
- Bálint postafiókja is megtelhet szeméttel.

**Javasolt javítás:**
- A tervezőben használt korlát (óránként 3–5 üzenet IP-címenként, példányonként).
- Kiegészítésként egy minimális kitöltési idő: rejtett időbélyeg-mező, és 3 másodpercen belüli beküldést nem küldünk tovább, de sikert jelzünk.
  ```ts
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "?";
  if (!allow(ip)) return { status: "error", message: "Most túl sok üzenet érkezett. Kérlek, próbáld újra egy óra múlva, vagy írj közvetlenül ide: " + SITE.email };
  ```

#### 6.2 [🟠 P1] Impresszum: hiányzik a nyilvántartást vezető hatóság

**Hely:**
- `src/app/(site)/impresszum/page.tsx:13-21`
- `src/lib/site.ts:53-62` (`LEGAL`)

**Jelenlegi állapot:**
```ts
["Nyilvántartási szám", LEGAL.registrationNumber],   // 61623820
```

**Probléma és hatás:**
- Az Ekertv. 4. § d) pontja szerint, ha a szolgáltatót közhiteles nyilvántartásba vették, a nyilvántartási szám mellett **a nyilvántartást vezető hatóság megjelölése** is kötelező.
- Az egyéni vállalkozók nyilvántartása ilyen nyilvántartás. Az impresszum minden más kötelező adatot tartalmaz.

**Javasolt javítás:**
- Új mező: `LEGAL.registry`, és új sor: `["Nyilvántartó hatóság", LEGAL.registry]`.
- A hatóság pontos, hivatalos nevét a vállalkozói igazolványról vagy az egyéni vállalkozók nyilvántartásának (EVNY) igazolásáról kell átvenni. Ezt nem írom be, mert nem ellenőrzött adat.
- A sor így nézzen ki: „Nyilvántartó hatóság: [a hatóság neve az igazolás szerint], egyéni vállalkozók nyilvántartása”.

#### 6.3 [🟡 P2] Build: az adatlapok első generálása 60 mp fölött is tarthat

**Hely:**
- `src/lib/glossary-usage.ts:62-82` (`usage`, `researchUsage`)
- `src/app/(site)/kutatastar/[slug]/page.tsx:8`

**Jelenlegi állapot:** a `next build` naplója szerint 8 oldal első generálása 60 mp fölött tartott, és újrapróbálással készült el:
```
Failed to build /(site)/kutatastar/[slug]/page: /kutatastar/balban-2023 (attempt 1 of 3) because it took more than 60 seconds.
```
Érintett még: `/klasszikus-szovegek/viszuddhimagga`, `/klasszikus-szovegek/tao-te-king`.

**Probléma és hatás:**
- A `researchUsage()` és a `glossaryUsage()` az összes gyűjtemény szövegén végigfut minden fogalomra és kutatásra.
- A gyorsítótár munkafolyamatonként külön épül, ezért a párhuzamos build-munkások egyszerre számolják.
- Ha a gyűjtemény tovább nő, a harmadik próbálkozás is elbukhat, és a Vercel-build hibával áll le.

**Javasolt javítás:**
- Az előfordulási térképet a build elején egyszer, egy szkript számolja ki egy JSON-fájlba (például `scripts/build-usage.ts` → `src/data/generated/usage.json`, a `prebuild` lépésben), és a `researchUsage()` ezt olvassa.
- Másik lehetőség: a mintakeresés gyorsítása egyetlen, összevont reguláris kifejezéssel.

#### 6.4 [🟡 P2] A Script-CSP még jelentő módban fut

**Hely:** `next.config.ts` (`Content-Security-Policy-Report-Only`)

**Jelenlegi állapot:** a 4. kör óta jelentő módban fut, szándékosan.

**Javasolt javítás:** ha a böngészőkonzol két-három hétig nem jelez sértést, a fejléc legyen `Content-Security-Policy`. Naptári emlékeztető: 2027. január eleje.

**Ellenőrzött, rendben:**
- **Impresszum:** név, székhely, nyilvántartási szám, adószám, e-mail, tárhelyszolgáltató.
- **Sütikezelés:** a GTM, a Clarity és a Meta Pixel csak hozzájárulás után töltődik be (`src/components/analytics.tsx`, `loadConsentedTools`). A saját mérés és a Vercel Analytics süti nélküli. Két egyenrangú gomb van, és a lábléc „Süti-beállítások” gombjával a döntés visszavonható.
- **Leiratkozás:** a végpontok POST-ra iratkoztatnak le (RFC 8058), GET-re csak oldalt nyitnak (`src/app/api/leiratkozas/route.ts`, `src/app/api/bevezeto/leiratkozas/route.ts`).
- **Kliensoldali kód:** nincs szivárgó titok; csak a négy nyilvános `NEXT_PUBLIC_` változó és nyilvános mérőazonosítók.
- **Kódhigiénia:** 0 `console.log`, 0 `TODO`, ESLint 0.

---

## 4. Magyar nyelvészeti és lokalizációs javítótábla

| Fájl:sor | Eredeti szöveg | Javított változat | Indoklás |
|---|---|---|---|
| `src/data/research/legzes.ts:87` | Brook és mtsai (AHA) | Brook és mtsai, AHA | Két zárójeles rész egymás után a címben: „(AHA) (2013)” (stílus) |
| `src/data/breathwork/hatha.ts:528` | nitrogén-monoxid- (NO) tartalma | nitrogén-monoxid-tartalma (NO) | Az összetételt a zárójel nem szakíthatja szét (AkH. 12. 140.) |
| `src/app/not-found.tsx:37` | Kezdőlap | Főoldal | Egységes megnevezés a menüvel (lokalizációs következetesség) |
| `src/app/error.tsx:31` | Vissza a kezdőlapra | Vissza a főoldalra | Mint fent |
| `src/components/path-cta.tsx:19` | Jelentkezem a Bevezető Tréningre · január 30. (mobilon törve: „…Tréningre ·” / „január 30.”) | a dátum nem törő egységben, vagy mobilon „Jelentkezem a Tréningre · jan. 30.” | Tipográfia: a pont nem maradhat a sor végén (mikroszöveg) |
| `src/components/analytics.tsx` (hozzájárulási sáv) | Csak a szükségesek (360–390 px-en két sorban) | Csak szükségesek | Rövidebb, egy sorban marad; a jelentés nem változik |

---

## 5. Következő javasolt lépés

Az öt kis ráfordítású P1 tétel együtt kb. fél nap munka:
- 5.1 `prefetch={false}`;
- 5.2 lusta keresőindex;
- 5.3 „Ugrás a tartalomra” link;
- 6.1 kéréskorlát;
- 6.2 Impresszum, Bálint adatával.

Ezek után a mobilos belépés adatforgalma kb. 80%-kal csökken. Utána a Kutatástár címeinek témamezője (1.1): ez a legnagyobb SEO-tartalék, de adatlaponként egy rövid szöveget kell hozzá megírni.
