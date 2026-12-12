# Weboldal-audit, 2. kör: akardosbalint.hu (Upāya Társaság)

Készült: 2026. december 12. · Vizsgált állapot: `claude/vibrant-franklin-yxh4jo` ág, `9423029` commit (az első audit javításaival; élesben még nincs fent)
Módszer: csak olvasás, forrásfájl nem változott. Az előző riport a Git-történetben megvan (`6e656b5`, `9423029`).

**Ebben a körben a kódvizsgálat mellett a lefordított oldalt is mértem:**
- **Linkbejárás:** a sitemap 465 URL-je és minden belső link (468 oldal).
- **Automatikus akadálymentességi teszt:** axe-core 4, WCAG 2.1 A/AA szabályok és ajánlott gyakorlat, 19 fő oldalon, 360 px-es mobilnézetben, 1280 px-es gépi nézetben és sötét témában.
- **Mobilnézet:** vízszintes túlcsúszás és érintési célpontok mérése.
- **Metaadatok:** címek és leírások hossza, ismétlődések.
- **Bundleméret:** a főoldal JavaScriptje.

> **Gondolatjel:** az audit-utasítás nagykötőjelet kér, a projekt szabálya (CLAUDE.md 7. pont) viszont a látható szövegben tiltja a gondolatjelet. A projekt szabályát követtem. A nyilvános szövegben továbbra sincs gondolatjel.

---

## 1. Vezetői összefoglaló

Az első kör hibái (hibás sitemap-URL-ek, ellentmondó ÁSZF-nyilatkozat, biztonsági fejlécek, elavult megosztókép, hiányzó bizalmi elemek) javítva vannak. Ebben a körben **nem találtam P0-s, működést vagy indexelést blokkoló hibát**.

**Mérési eredmények:**
- A 468 bejárt oldalon nincs törött belső link.
- Nincs vízszintes túlcsúszás 360 px-en.
- Minden oldalon pontosan egy `<h1>` és egy `<main>` van.
- Nincs ismétlődő cím és leírás.
- Minden biztonsági fejléc él.

A legnagyobb hátralévő tétel konverziós:
- **Tréningoldal:** a legdrágább termék oldalán az első képernyőn a jelentkezés csak egy szöveges link, az űrlap pedig 8 szakasszal lejjebb van.

Utána akadálymentességi és SEO-finomhangolás következik:
- **Akadálymentesség:** hibás definíciós listák, egy kontrasztban elbukó szám.
- **SEO:** túl hosszú leírások, és 145 ászanacím két egymás utáni zárójellel.

| Pillér | 1. kör | **2. kör** | Röviden |
|---|---|---|---|
| Technikai és tartalmi SEO | 7 | **8 / 10** | Hibátlan bejárhatóság. Túl hosszú leírások, zárójeles ászanacímek, pontatlan esemény-cím a JSON-LD-ben |
| Konverzió és szövegírás | 6 | **7 / 10** | Bizalmi sor és cselekvő gombok megvannak. A tréningoldalon gyenge a jelentkezési út |
| UI / UX | 7,5 | **8 / 10** | Egységes, túlcsúszás nincs. A telefonos kilépési ablak és néhány kis érintési célpont maradt |
| Magyar nyelvhelyesség | 8 | **8 / 10** | Gondos, tegező. Mértékegység-írás (`Ft / fő`, `USD / hó-tól`), egy anglicizmus, egy nagybetűs köznév |
| Teljesítmény, akadálymentesség, biztonság | 7 | **8 / 10** | Fejlécek rendben. Hibás `dl`-szerkezet, egy kontraszthiba, nem használt függőségek |

> **Állapot (2026. december 12., javítás után):** mind a 10 hiba javítva a `claude/vibrant-franklin-yxh4jo` ágon (élesben még nincs fent). Újramérés a lefordított oldalon: nincs `<dl>`-hiba, nincs kontraszthiba a pontszámon, a megmaradt kontraszttalálatok a beúszó animáció (`reveal-pending`) mérési melléktermékei. Nyitott adat: az Udgama ECO Központ pontos utcacíme (`src/lib/seo.ts`, `VENUES`), amíg nincs meg, a JSON-LD csak a helyszín nevét és a várost adja meg.

---

## 2. A top 10 hiba (prioritás szerint)

| # | Prio | Hiba | Hely | Hatás | Ráfordítás |
|---|---|---|---|---|---|
| 1 | 🟠 P1 | A tréningoldalon nincs jól látható jelentkezési gomb, az űrlap az oldal alján van | `elo-esemenyek/trening/[id]/page.tsx:108-111, 244` | Konverzió (fő termék) | kicsi |
| 2 | 🟠 P1 | Hibás definíciós lista (`<dl>`) a tréningkártyán és a tréningoldalon (axe: *serious*, 9 elem) | `elo-esemenyek/page.tsx:275-312`, `trening/[id]/page.tsx:72-103` | Képernyőolvasó | kicsi |
| 3 | 🟠 P1 | Az átlagpontszám zöldje kontrasztban elbukik (2,94 : 1, minimum 3 : 1) | `components/testimonials.tsx:10` | Akadálymentesség, bizalmi elem | 1 sor |
| 4 | 🟠 P1 | 145 ászana-adatlap címében két zárójel egymás után, angol névvel | `asanak/[slug]/page.tsx:33-39` | SEO-kattintás, nyelvhelyesség | kicsi |
| 5 | 🟠 P1 | Túl hosszú leírás 8 fő oldalon (168–206 karakter), túl hosszú cím az Élő események oldalon (92 karakter) | `mantrak/page.tsx:14`, `elo-esemenyek/page.tsx:35-37` stb. | SEO (levágott találat) | kicsi |
| 6 | 🟠 P1 | Az esemény JSON-LD-ben az „utcacím” a helyszín neve, és hiányozhat a befejezés időpontja | `lib/seo.ts:112, 117` | SEO (eseménytalálatok, térkép) | kicsi |
| 7 | 🟡 P2 | Mértékegység-írás: `Ft / fő` (12 helyen), `USD / hó-tól`, `3 470 Ft` | `ut/page.tsx:92, 102, 112`, `aszf/page.tsx:280` stb. | Nyelvhelyesség | kicsi |
| 8 | 🟡 P2 | Anglicizmus („extra online workshop”) és nagybetűs köznév („Társasági Találkozó”) | `lib/community.ts:87, 100, 142`, `aszf/page.tsx:260`, `lib/intro-letters.ts:551` | Nyelvhelyesség, hangnem | kicsi |
| 9 | 🟡 P2 | A kilépési felugró ablak telefonon felfelé görgetésre nyílik | `components/exit-intent.tsx:15-16` | UX, idegrendszer-barát elv | kicsi |
| 10 | 🟡 P2 | Kódhigiénia: 4 nem használt LiveKit-csomag, nem állandó idejű titok-összevetés, 36 px-es bezáró gomb | `package.json:21-27`, `api/cron/*/route.ts`, `site-search.tsx:126` | Karbantartás, biztonság, érintés | kicsi |

---

## 3. Részletes találatok

### [🟠 P1] 1. A tréningoldalon nincs jól látható jelentkezési gomb
- **Hely:** `src/app/(site)/elo-esemenyek/trening/[id]/page.tsx:108-111` (az első képernyő) és `:244-245` (az űrlap)
- **Jelenlegi állapot:**
  ```tsx
  <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
    <a href="#jelentkezes" className={link}>
      Jelentkezem
    </a>
    <a href={`${trainingPath(t.id)}/naptar.ics`} className={link}>
      <CalendarPlus className="h-4 w-4" aria-hidden /> Naptárba mentem
    </a>
    <a href={googleCalendarUrl(cal)} target="_blank" rel="noopener" className={link}>
      Google Naptár
    </a>
  ```
  Az űrlap (`<div id="jelentkezes">`) a 244. sorban kezdődik, 8 tartalmi szakasz után (`miert`, `mit-kapsz`, `mit-tanulunk`, `elonyok`, `ritmus`, `Tudnivalók`, `jo-tudni`, visszajelzések).
- **Probléma:**
  - Ez a legdrágább (21 270 Ft-os) termék saját oldala, és a főoldali „Jelentkezem a tréningre” gomb ide visz.
  - Az első képernyőn a jelentkezés egy kis, aláhúzott szöveges link. Ugyanúgy néz ki, mint a „Naptárba mentem” és a „Google Naptár”, amelyek ráadásul a jelentkezés előtt állnak. A látogató a naptárba mentést kapja egyenrangú ajánlatként, mielőtt bármit vásárolt volna.
  - Telefonon az űrlap több képernyőnyi görgetésre van, és közben nincs ismételt felhívás.
- **Javasolt javítás:**
  ```tsx
  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
    <a href="#jelentkezes" className={`${buttonPrimary} w-full min-[440px]:w-auto`} data-umami-event="trening-fent-jelentkezes">
      Jelentkezem a tréningre · {shortDate(t.starts_at)}
    </a>
    <a href={`${trainingPath(t.id)}/naptar.ics`} className={`${link} text-sm`}>…Naptárba mentem</a>
  </div>
  ```
  A „Google Naptár” és a térképlink a visszaigazoló részbe vagy a „Tudnivalók” szakaszba kerülhet. A tartalmi rész közepén, például a „Mit tanulunk” után, legyen egy második gomb ugyanide.

### [🟠 P1] 2. Hibás definíciós lista (`<dl>`) a tréningkártyán és a tréningoldalon
- **Hely:** `src/app/(site)/elo-esemenyek/page.tsx:275-312`; ugyanez a minta: `src/app/(site)/elo-esemenyek/trening/[id]/page.tsx:72-103`
- **Jelenlegi állapot:**
  ```tsx
  <dl className="space-y-4 …">
    <div className="flex gap-3">
      <CalendarDays … aria-hidden />
      <div>
        <dt className="sr-only">Időpont</dt>
        <dd className="font-medium text-forest">{formatEventDate(t.starts_at)}</dd>
  …
    {t.id ? (
      <Link href={trainingPath(t.id)} className={`${buttonPrimary} relative z-10`}>…</Link>
  ```
- **Mért eredmény:** axe-core, mindhárom nézetben: `definition-list` (×1, „dl element has direct children that are not allowed: a, div > div”) és `dlitem` (×8, „Description list item does not have a `<dl>` parent element”).
- **Probléma:** A `<dl>` közvetlen gyermeke csak `dt`, `dd` vagy egyetlen `div` csomagoló lehet. A kétszintű `div > div` és a listában álló gomb miatt a képernyőolvasók nem kapcsolják össze az „Időpont”, „Helyszín” és „Részvételi díj” címkéket az értékükkel (WCAG 1.3.1). Pont a vásárlási döntéshez szükséges adatok vesznek el.
- **Javasolt javítás:** az ikon a `dt` elé, a `<div>` közvetlenül a `<dl>`-ben, a gomb a `</dl>` után:
  ```tsx
  <div>
    <dl className="space-y-4 …">
      <div className="flex gap-3">
        <dt className="flex gap-3">
          <CalendarDays … aria-hidden /><span className="sr-only">Időpont</span>
        </dt>
        <dd>
          <span className="block font-medium text-forest">{formatEventDate(t.starts_at)}</span>
          <span className="block text-ink-soft">{TRAINING_SCHEDULE}</span>
        </dd>
      </div>
      …
    </dl>
    <Link href={trainingPath(t.id)} className={`${buttonPrimary} relative z-10 mt-4`}>…</Link>
  </div>
  ```
  A tréningoldalon (`trening/[id]/page.tsx:72-103`) ugyanez: a belső `<div>` megszüntetése, `dt` és `dd` közvetlenül a `div.flex`-ben.

### [🟠 P1] 3. Az átlagpontszám zöldje kontrasztban elbukik
- **Hely:** `src/components/testimonials.tsx:10`
- **Jelenlegi állapot:**
  ```tsx
  <span className="font-serif text-5xl text-[#22a052]">{fmtScore(FEEDBACK_SUMMARY.average)}</span>
  ```
- **Mért eredmény:** axe-core `color-contrast` (*serious*) a főoldalon: „insufficient color contrast of 2.94 (foreground color: #22a052, background color: #f2efe8, font size: 36.0pt)”. Nagy betűnél a WCAG 1.4.3 minimuma 3 : 1, a kártyák világos alapján (`#faf9f6`) 3,21 : 1, a sávos háttéren (`#f2efe8`) 2,94 : 1.
- **Probléma:** Ez a legerősebb bizalmi elem, a valódi átlagpontszám, és most a főoldalon és a tréningoldalon is szerepel. Gyengénlátónak, napfényben telefonról nehezen olvasható.
- **Javasolt javítás:** a CLAUDE.md szerinti zöld kiemelés megmarad, csak sötétebb árnyalattal:
  ```tsx
  <span className="font-serif text-5xl text-[#1a7f41] dark:text-[#4cc77a]">…</span>
  ```
  A `#1a7f41` 4,4 : 1 a `#f2efe8`-on és 4,8 : 1 a `#faf9f6`-on. A sötét témához saját, világosabb árnyalat kell; ezt mérés után kell véglegesíteni.

### [🟠 P1] 4. 145 ászana-adatlap címében két zárójel egymás után, angol névvel
- **Hely:** `src/app/(site)/asanak/[slug]/page.tsx:33-39`
- **Jelenlegi állapot:**
  ```ts
  title: fitTitle([
    `${a.name} (${a.international.split(" · ")[0]}): anatómia, hatások, ellenjavallatok`,
    `${a.name} (${a.international.split(" · ")[0]}): anatómia és hatások`,
  ```
  Az `a.name` már tartalmaz zárójelet („Hegy (Tádászana)”), ezért a kész cím például: **„Hegy (Tádászana) (Mountain Pose): anatómia és hatások”**. A mérés szerint 145 adatlapon ilyen.
- **Probléma:**
  - Nyelvhelyesség: két zárójeles rész egymás után nehezen olvasható. A magyar tipográfia ilyenkor egy zárójelben, vesszővel sorolja fel.
  - SEO: a találati listában az angol név elveszi a helyet a magyar kulcsszó elől („anatómia, hatások, ellenjavallatok”), így a rövidebb változat jelenik meg.
  - A `fitTitle` az utolsó jelöltet akkor is visszaadja, ha az hosszabb a korlátnál (`/asanak/ardha-baddha-padma-paschimottanasana`: 76 karakter).
- **Javasolt javítás:**
  ```ts
  const [hu, sanskrit] = [a.name.replace(/\s*\(.*\)$/, ""), a.name.match(/\(([^)]+)\)$/)?.[1]];
  title: fitTitle([
    `${hu} (${sanskrit}): anatómia, hatások, ellenjavallatok`,
    `${hu} (${sanskrit}): anatómia és hatások`,
    `${hu} (${sanskrit}, ${a.international.split(" · ")[0]})`,
    `${hu} (${sanskrit})`,
    hu,
  ]),
  ```
  Az angol név a leírásban és az adatlapon maradhat. A légzéstechnika- és meditációoldalak címeit (`/meditaciok/nadi-shodhana`: 70, `/legzestechnikak/anuloma-pratiloma`: 68 karakter) ugyanígy érdemes 65 karakter alá vinni.

### [🟠 P1] 5. Túl hosszú leírások és egy túl hosszú cím a fő oldalakon
- **Hely és mért hossz** (karakter):

  | Oldal | Leírás | Fájl |
  |---|---|---|
  | `/mantrak` | 206 | `src/app/(site)/mantrak/page.tsx:14-15` |
  | `/eletmod-terkep` | 193 | `src/app/(site)/eletmod-terkep/page.tsx` |
  | `/elo-esemenyek` | 188 (cím: **92**) | `src/app/(site)/elo-esemenyek/page.tsx:35-37` |
  | `/upaya-tarsasag` | 188 | `src/app/(site)/upaya-tarsasag/page.tsx` |
  | `/rolam` | 187 | `src/app/(site)/rolam/page.tsx:12-13` |
  | `/ingyenes` | 186 | `src/app/(site)/ingyenes/page.tsx` |
  | `/asanak/tervezo` | 176 | `src/app/(site)/asanak/tervezo/page.tsx` |
  | `/asanak/csoportok` | 168 | `src/app/(site)/asanak/csoportok/page.tsx` |
- **Jelenlegi állapot (példa):**
  ```ts
  title: "Élő események Budapesten: Bevezetés a Jelenlétbe tréning és Meditációs Estek · Kardos Bálint",
  description: "Személyesen, Budapesten: Bevezetés a Jelenlétbe, egynapos tréning a légzés, a figyelem és a testérzékelés alapjairól, és havonta Meditációs Est kis csoportban, előzetes tapasztalat nélkül.",
  ```
- **Probléma:** A Google nagyjából 155–160 karakternél vágja a leírást, a címet kb. 60 karakternél (580 px). A levágott részben éppen a döntő információ vész el (Meditációs Est, kis csoport). A `src/app/layout.tsx:15` megjegyzése maga is 155 karaktert ír elő.
- **Javasolt javítás (példa):**
  - cím: `Élő tréning és Meditációs Est Budapesten · Kardos Bálint` (57)
  - leírás: `Egynapos tréning a légzés és a figyelem alapjairól, és havonta Meditációs Est kis csoportban, Budapesten. Előzetes tapasztalat nélkül is.` (139)
  - A többi leírás 150–155 karakterre rövidítve. Hosszabb távon a `pageMeta` fejlesztői figyelmeztetést adhat 160 karakter fölött.

### [🟠 P1] 6. Pontatlan helyszín és hiányzó befejezési idő az esemény JSON-LD-ben
- **Hely:** `src/lib/seo.ts:112, 117`
- **Jelenlegi állapot:**
  ```ts
  ...(e.ends_at ? { endDate: e.ends_at } : {}),
  : { "@type": "Place", name: e.location ?? "Budapest", address: { "@type": "PostalAddress", streetAddress: e.location ?? "", addressLocality: "Budapest", addressCountry: "HU" } },
  ```
  A tartalék adatban a helyszín: `location: "Udgama ECO Központ, Budapest"` (`src/lib/trainings.ts:86`), ez kerül az utcacím mezőbe.
- **Probléma:**
  - A Google eseménytalálatai (és a térképes megjelenés) valódi utcacímet várnak. A „Udgama ECO Központ, Budapest” nem geokódolható pontosan, és a város kétszer szerepel.
  - Az `endDate` hiánya figyelmeztetést ad.
  - A tréning és az est a fő bevételi forrás, ezért a helyi keresésben való megjelenés értékes.
- **Javasolt javítás:**
  - Egy `VENUES` állandó (név → irányítószám, utca, házszám), vagy egy `events.address` oszlop.
  - A JSON-LD-ben `name: "Udgama ECO Központ"`, `streetAddress: "<utca, házszám>"`, `postalCode`.
  - `endDate` alapértéke: est + 2 óra, tréning + 8 óra.
  - Az `offers` mezőbe `validFrom` (a meghirdetés napja).

### [🟡 P2] 7. Mértékegységek írása
- **Hely:** `src/app/(site)/ut/page.tsx:92, 102, 112`, `src/app/(site)/nyilt-estek/[id]/page.tsx:103`, `src/app/(site)/elo-esemenyek/trening/[id]/page.tsx:99`, `src/app/(site)/aszf/page.tsx:280`, `src/app/(site)/upaya-tarsasag/page.tsx:135-138`, `src/app/(site)/page.tsx:346` (összesen 12 „`/ fő`” és több „`/ hó`”)
- **Jelenlegi állapot:**
  ```ts
  facts: [`${formatHuf(OPEN_EVENING_PRICE_HUF)} / fő`, …]
  facts: [`${fromUsd} USD / hó-tól (kb. ${formatHuf(approxHuf(fromUsd))})`, …]
  A részvételi díj 2027. januártól egyszeri 3 470 Ft / fő,
  ```
- **Probléma:**
  - AkH. 12 (OH. 288. és 292. pont): egyszerű egységnevek között a perjel két oldalán nincs szóköz („Ft/fő”, „USD/hó”).
  - A négyjegyű számot nem tagoljuk („3470 Ft”); a `formatHuf` máshol helyesen ezt adja, az ÁSZF-ben kézzel írt alak eltér tőle.
  - A „hó-tól” ragozott rövidítés szokatlan és nehezen olvasható.
- **Javasolt javítás:** `` `${formatHuf(…)}/fő` ``; `` `havi ${fromUsd} USD-tól (kb. …)` ``; az ÁSZF-ben `{formatHuf(OPEN_EVENING_PRICE_HUF)}/fő`.

### [🟡 P2] 8. Anglicizmus és nagybetűs köznév
- **Hely:** `src/lib/community.ts:100`, `src/app/(site)/aszf/page.tsx:260`; `src/lib/community.ts:87, 142`, `src/lib/intro-letters.ts:551`
- **Jelenlegi állapot:**
  ```ts
  "Élő részvétel a havi extra online workshopon",
  "Havi közös túra Magyarországon, negyedévente személyes Társasági Találkozó",
  ```
- **Probléma:** A „workshop” és az „extra” elkerülhető angol szó (CLAUDE.md 7.20: kerülendő a tükörfordítás). A „Társasági Találkozó” köznévi eseménynév, az AkH. 12 szerint kisbetűs, hacsak nem tudatos márkanév.
- **Javasolt javítás:** „Élő részvétel a havi online műhelyfoglalkozáson”; „negyedévente személyes társasági találkozó”. Ha a Skoolon a „Workshop” a hivatalos neve, a weboldalon akkor is lehet magyarul, mert a tagok a Skoolon úgyis látják az eredetit.

### [🟡 P2] 9. A kilépési felugró ablak telefonon görgetésre nyílik
- **Hely:** `src/components/exit-intent.tsx:15-16`
- **Jelenlegi állapot:**
  ```ts
  * - telefonon: amikor a látogató lejjebb görgetett, majd gyorsan visszagörget a lap teteje felé
  ```
- **Probléma:** Telefonon a gyors visszagörgetés gyakori olvasási mozdulat. Az ablak így olvasás közben bukkanhat fel, ami ütközik a CLAUDE.md 3. pontjának idegrendszer-barát elvével. Minden oldal alján ott van a bevezető feliratkozó blokkja is.
- **Javasolt javítás:** telefonon kikapcsolni, vagy csak a tartalom 70%-a után, egyszer, nem modális alsó sávként. A hatás az admin Statisztikában mérhető.

### [🟡 P2] 10. Kódhigiénia és apró érintési célpont
- **Hely és állapot:**
  - `package.json:21-27`: `@livekit/components-react`, `@livekit/components-styles`, `livekit-client`, `livekit-server-sdk`. A `grep -rln livekit src` eredménye 0 találat, mert a résztvevői felület 2026. december 8-án megszűnt.
  - `src/app/api/cron/bevezeto/route.ts:16-17`: `req.headers.get("authorization") !== \`Bearer ${secret}\`` (nem állandó idejű összevetés; a másik két cron-végpont ugyanígy).
  - `src/components/site-search.tsx:126`: `className="inline-flex h-9 w-9 …"` (36 px-es bezáró gomb; az oldal többi ikongombja 44 px).
- **Probléma:** Felesleges függőségek (frissítési és ellátásilánc-kockázat, hosszabb telepítés); elméleti időzítéses támadási felület; telefonon nehezebben eltalálható gomb.
- **Javasolt javítás:**
  - `npm uninstall @livekit/components-react @livekit/components-styles livekit-client livekit-server-sdk`
  - közös `checkBearer()` segédfüggvény `crypto.timingSafeEqual`-lal
  - `h-11 w-11` a bezáró gombon.

---

## 4. Nyelvi javítások táblázata

| Eredeti | Javított | Indoklás | Fájl |
|---|---|---|---|
| Hegy (Tádászana) (Mountain Pose): anatómia és hatások | Hegy (Tádászana): anatómia, hatások, ellenjavallatok | Két egymás utáni zárójel; az angol név a címben fölösleges (145 oldal) | `src/app/(site)/asanak/[slug]/page.tsx:34-35` |
| 3470 Ft / fő · 21 270 Ft / fő | 3470 Ft/fő · 21 270 Ft/fő | AkH. 12: perjel szóköz nélkül egyszerű egységnevek között | `src/app/(site)/ut/page.tsx:92, 102` és 10 további hely |
| 27 USD / hó-tól | havi 27 USD-tól | Ragozott rövidítés helyett természetes szerkezet | `src/app/(site)/ut/page.tsx:112` |
| egyszeri 3 470 Ft / fő | egyszeri 3470 Ft/fő | Négyjegyű szám tagolás nélkül (a `formatHuf` is így írja) | `src/app/(site)/aszf/page.tsx:280` |
| havi extra online workshopon | havi online műhelyfoglalkozáson | Anglicizmus | `src/lib/community.ts:100`, `src/app/(site)/aszf/page.tsx:260` |
| személyes Társasági Találkozó | személyes társasági találkozó | Köznévi eseménynév kisbetűvel | `src/lib/community.ts:87, 142`, `src/lib/intro-letters.ts:551` |
| Élő események Budapesten: Bevezetés a Jelenlétbe tréning és Meditációs Estek · Kardos Bálint | Élő tréning és Meditációs Est Budapesten · Kardos Bálint | 92 karakteres cím; „Bevezetés a Jelenlétbe tréning” birtokos szerkezet nélkül döcögős | `src/app/(site)/elo-esemenyek/page.tsx:35` |
| … a csoport megtart. | … a csoport is erőt ad. | A tárgy nélküli „megtart” tükörfordításként hat (az 1. körből nyitva maradt) | `src/app/(site)/page.tsx` („Élőben, velem” szakasz) |

---

## 5. Rendben talált elemek (mérés alapján)

- **Linkek:** 468 bejárt oldalon nincs törött belső link; az egyetlen 404 a szándékosan kért, nem létező cím, amely a saját 404-es oldalt adja.
- **Szerkezet:** mind a 19 mért oldalon pontosan egy `h1` és egy `main`; 360 px-en sehol nincs vízszintes túlcsúszás.
- **Metaadatok:** a sitemap 465 URL-jén nincs ismétlődő cím vagy leírás, és nincs 70 karakternél rövidebb leírás.
- **Biztonsági fejlécek:** `X-Frame-Options`, `frame-ancestors`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`; az `X-Powered-By` nincs.
- **Átirányítások:** a régi tréning-, konzultáció- és jelentkezésoldalak 308-cal visznek a helyes címre.
- **Adatkezelés:** a süti-sáv szövege és az adatkezelési tájékoztató egyezik (Umami süti nélkül; Google Analytics, Clarity és Meta Pixel csak hozzájárulás után, mind felsorolva a 126–127. és a 158–161. sorban).
- **Mérési megjegyzés:** az axe sok kontraszthibát jelzett a görgetésre beúszó szakaszokon (`reveal-pending`). Ez mérési műtermék: a `src/components/ambient.tsx:47-52` csak JavaScripttel és csak a képernyőn kívüli elemekre teszi fel az átlátszóságot, így szkript nélkül vagy a képernyőn minden látszik. Nem hiba.
- **JavaScript:** a főoldal kb. 190 KB (gzip), ennek háromnegyede a Next.js és a React kerete; a HTML 22 KB (gzip).

## 6. Korlátok

- A blogcikkek, a Meditációs Est és a tréning oldalai adatbázisból töltenek, ezért ezeket csak kódból vizsgáltam (a helyi gépen nincs adatbázis). A 2. tétel tréningoldali része kódvizsgálaton alapul.
- Valós Core Web Vitals (LCP, CLS, INP) adatok az admin Statisztika oldalán érhetők el; Lighthouse ebben a körben sem futott.
- Az admin felület (`src/app/tarsasag`) nem volt a vizsgálat része.
