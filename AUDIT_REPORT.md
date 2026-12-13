# Weboldal-audit, 3. kör: akardosbalint.hu

Készült: 2026. december 12. · Vizsgált állapot: `claude/vibrant-franklin-yxh4jo` ág, `6e62bf1` commit (a szakmai lektori audit javításai után)
Módszer: csak olvasás. Forrásfájl nem változott, egyedül ez a riport készült el; az előző két kör riportja a git-történetben van meg (`6e656b5`, `9045d96`).

> **Állapot (2026. december 12., javítás után):** javítva: 🟠 a tréning Event JSON-LD leírása (`src/lib/seo.ts`, tréningnél mindig a gondozott leírás); 🟠 a blogcikkek Article JSON-LD-je borítókép nélkül az általános megosztóképet kapja; 🟠 az egészségi kérdés választógombbal („Nincs ilyen” / „Van, leírom”), szövegmező csak „Van” esetén, a „Nincs ilyen” válasz „Nincs”-ként rögzül. Ezután, Bálint jóváhagyásával: 🔴 élesítve (`8851d3d`); 🟠 a két blogcikk közzétéve; 🟠 az Udgama ECO Központ címe (1094 Budapest, Bokréta utca 32-36., Bálint megadása) a `src/lib/venues.ts`-ben; mind a 12 🟡 tétel javítva (az Umami eltávolítva). Élesítésre vár.

**Hogyan mértem**

- Helyi production build (`next build`, 501 oldal), `next start`. Az adatbázisból jövő eseményekhez helyi mock szervert használtam, az éles adatbázist csak olvasó lekérdezésekkel néztem meg (`events`, `blog_posts`).
- A sitemap mind a 465 URL-jét lekértem: cím, leírás, ismétlődés.
- Belső linkbejárás: 468 oldal.
- A 465 oldal látható szövegét kimentettem, és mintakereséssel átnéztem: gondolatjel, kötőjel, idézőjel, angol szavak, dátumok, mértékegységek, magázás.
- axe-core és saját mérések 19 kulcsoldalon, három nézetben (mobil 360 px, gép 1280 px, sötét mód): `h1`, `main`, vízszintes görgetés, érintési célpontok.
- Billentyűzetes fókuszjelzés mérése böngészőben.
- Kézzel: `package.json`, layoutok, oldalak, komponensek, `next.config.ts`, `robots.txt`, `sitemap.ts`, JSON-LD.

**Fontos háttér.** A ház szabálya (`CLAUDE.md` 7. pont, `docs/hangnem.md`) szerint a felhasználónak látható szövegben **nem szerepelhet gondolatjel** (–, —). Az audit-sablon nagykötőjelre vonatkozó pontját ezért úgy értelmeztem, hogy a mínuszjelet (-) se használjuk gondolatjel helyett. Ez teljesül: a kimentett szövegben 0 találat. Tartományokra a ház a „9:00 és 17:00 között” formát használja.

---

## 1. Vezetői összefoglaló és pontszámok

Két javítási kör után a weboldal technikailag és nyelvileg jó állapotban van.

- Nincs törött belső link.
- Nincs ismétlődő cím vagy leírás.
- Minden oldalon egy `h1` és egy `main` van, vízszintes görgetés nincs.
- A JSON-LD escape-elve van, a biztonsági fejlécek megvannak, `console.log` nincs.

A megmaradt hibák nagyobb része nem a kódban van, hanem az adatban és a működésben:

- **minden javítás csak a fejlesztői ágon van, az éles oldal a `d716866` állapotot mutatja;**
- az éles adatbázisban a tréning eseményleírása a strukturált adatba a „Mit hozz magaddal?” szöveget teszi;
- egyetlen blogcikk van közzétéve.

| Pillér | Pont |
|---|---|
| Technikai és tartalmi SEO | **8/10** |
| CRO és szövegírás | **8/10** |
| UI / UX | **8/10** |
| Magyar nyelvhelyesség és lokalizáció | **9/10** |
| Teljesítmény, akadálymentesség és kódminőség | **8/10** |

### Top 5 kritikus hiba

1. **A javítások nincsenek élesítve (P0, működés).** Az éles oldalon a három audit egyetlen javítása sincs kint, a biztonsági (lektori) javítások sem. Kivétel a blogcikk, amelyet adatbázis-migráció javított.
2. **A tréning Event JSON-LD leírása a „Mit hozz magaddal?…” szöveg (P1, SEO).** Ez jelenik meg a Google eseménytalálatában a fő termék bemutatása helyett. `src/lib/seo.ts:137`
3. **A helyszín utcacíme hiányzik az esemény strukturált adatából (P1, SEO).** Bálinttól kell a megerősített cím. `src/lib/seo.ts:103-105`
4. **Vékony blogtartalom, és a cikk strukturált adataiból hiányzik a kép (P1, SEO).** 1 közzétett cikk mellett 2 kész piszkozat vár; borítókép nélkül az Article JSON-LD-ben nincs `image`. `src/app/(site)/blog/[slug]/page.tsx:84`
5. **Az egészségi kérdés kötelező szabad szöveg „írd be: Nincs” utasítással (P1, CRO).** A fizetés előtti utolsó lépésen ez súrlódást okoz. `src/app/(site)/nyilt-estek/[id]/registration-form.tsx:98-106`

---

## 2. Priorizált akcióterv (hatás és ráfordítás)

| # | Prioritás | Tétel | Hatás | Ráfordítás |
|---|---|---|---|---|
| 1 | 🔴 P0 | Élesítés Bálint jóváhagyásával | nagyon nagy | kicsi |
| 2 | 🟠 P1 | Tréning JSON-LD leírása | nagy | kicsi |
| 3 | 🟠 P1 | Udgama utcacím a `VENUES`-ban | közepes | kicsi (adat kell) |
| 4 | 🟠 P1 | Két kész blogcikk közzététele + Article kép tartalékkal | nagy | kicsi |
| 5 | 🟠 P1 | Egészségi kérdés: választógomb + feltételes szövegmező | közepes | közepes |
| 6 | 🟡 P2 | Kis érintési célpontok (szöveges linkek) | kicsi | kicsi |
| 7 | 🟡 P2 | Árformátum: „$27 /hó” → „27 USD/hó” | kicsi | kicsi |
| 8 | 🟡 P2 | „regisztrálni” → „jelentkezni” | kicsi | kicsi |
| 9 | 🟡 P2 | ISO dátum a jogi oldalakon | kicsi | kicsi |
| 10 | 🟡 P2 | „tizennégy” és „14” vegyesen a főoldalon | kicsi | kicsi |
| 11 | 🟡 P2 | Szabad helyszámot elárul a „már csak egy hely” üzenet | kicsi | kicsi |
| 12 | 🟡 P2 | Kettős „a nap végén / a tréning végén” | kicsi | kicsi |
| 13 | 🟡 P2 | Egészségi hozzájárulás külön jelölőnégyzetben | kicsi (jogi) | kicsi |
| 14 | 🟡 P2 | Két sütimentes mérő fut egyszerre (Umami + saját) | kicsi | kicsi |
| 15 | 🟡 P2 | A fejléc logója `loading="lazy"` a hajtás felett | nagyon kicsi | kicsi |
| 16 | 🟡 P2 | 3 cím 65 karakter fölött | kicsi | kicsi |
| 17 | 🟡 P2 | Fix `lastModified` a blog sitemap-sorában | nagyon kicsi | kicsi |

---

## 3. Részletes találati lista

### 3.1 Technikai és tartalmi SEO

**🟠 [P1] A tréning Event JSON-LD leírása a „Mit hozz magaddal?” szöveg**
- **Hely:** `src/lib/seo.ts:137-141`, felhasználja: `src/app/(site)/elo-esemenyek/trening/[id]/page.tsx:64`, `src/app/(site)/elo-esemenyek/page.tsx:56`
- **Jelenlegi állapot:**
  ```ts
  description:
    e.description?.slice(0, 500) ||
    (training ? "Egynapos élő tréning a légzés és a figyelem alapjairól, …" : …),
  ```
  Az éles adatbázisban a tréning (`events.kind = 'kepzes'`) leírása: `"Mit hozz magaddal?\nKényelmes ruhát, amelyben nyugodtan tudsz ülni …"`. Ez a generált JSON-LD-ben szó szerint így jelenik meg (helyi mérés, mock adattal).
- **Probléma:** a Google eseménytalálata és a megosztási előnézetek a gyakorlati tudnivalót mutatják a tréning értékajánlata helyett. Az oldal `<meta description>`-je (`page.tsx:37`) jó, csak a strukturált adat rossz.
- **Javasolt javítás:** tréningnél mindig a gondozott leírás legyen az elsődleges, és az adatbázis szövegét ne használjuk leírásnak:
  ```ts
  description: training
    ? "Egynapos élő tréning Budapesten: egy biztonságos légzés, egy kezdőbarát meditáció és egy vezetett mély pihenés, kis csoportban, előzetes tapasztalat nélkül."
    : e.description?.slice(0, 500) || "Vezetett légzés- és figyelemgyakorlás kis csoportban, …",
  ```

**🟠 [P1] A helyszín utcacíme hiányzik az esemény strukturált adatából**
- **Hely:** `src/lib/seo.ts:103-105`
- **Jelenlegi állapot:** `{ match: /udgama/i, name: "Udgama ECO Központ" }` (nincs `streetAddress`, `postalCode`)
- **Probléma:** a Google eseménytalálatai teljes címet ajánlanak; enélkül a gazdag találat kevésbé valószínű, és a térképes megjelenés pontatlan. (A 2. kör óta nyitott; adat kell hozzá.)
- **Javasolt javítás:** Bálint megerősített adatával: `{ match: /udgama/i, name: "Udgama ECO Központ", streetAddress: "…", postalCode: "…" }`. Kitalált cím nem kerülhet bele.

**🟠 [P1] Vékony blogtartalom, és a cikkek strukturált adataiból hiányzik a kép**
- **Hely:** éles adatbázis `blog_posts` (1 közzétett: `hogyan-kezdj-el-meditalni`; 2 piszkozat: `legzogyakorlatok-stressz-szorongas-ellen`, `kronikus-stressz-tunetei`); `src/app/(site)/blog/[slug]/page.tsx:84`
- **Jelenlegi állapot:** `...(post.cover_image_url ? { image: [post.cover_image_url] } : {}),`; egyik cikknek sincs borítóképe.
- **Probléma:** a `docs/seo-strategia.md` heti 2-3 cikket tervez, de csak egy cikk van kint. A két kész pillércikk (14 és 11 ezer karakter) keresési forgalmat hozhatna. Kép nélkül az Article gazdag találat nem jelenik meg.
- **Javasolt javítás:** a két piszkozat közzététele (előtte a lektori audit biztonsági szempontjai szerint egy átolvasás). Tartalék kép a kódban:
  ```ts
  image: [post.cover_image_url ?? absoluteUrl("/opengraph-image.png")],
  ```

**🟡 [P2] Három cím 65 karakter fölött**
- **Hely:** `/meditaciok/nadi-shodhana` (70), `/` (66), `/blog` (66)
- **Jelenlegi állapot:** „Nádí sódhana, szúrja és csandra bhédana alapú meditatív légzésfigyelés”; „Meditáció és légzőgyakorlatok Budapesten és online · Kardos Bálint”; „Blog: légzés, meditáció, nyugalom a hétköznapokban · Kardos Bálint”
- **Probléma:** a keresőtalálatban a cím vége levágódhat.
- **Javasolt javítás:** „Nádí sódhana alapú meditatív légzésfigyelés”; „Meditáció és légzés Budapesten és online · Kardos Bálint”; „Blog: légzés, meditáció, nyugalom · Kardos Bálint”.

**🟡 [P2] Fix `lastModified` a blog sitemap-sorában**
- **Hely:** `src/app/sitemap.ts:23`
- **Jelenlegi állapot:** `{ path: "/blog", …, lastModified: "2026-12-08" }`
- **Probléma:** új cikk megjelenésekor a bloglista dátuma nem frissül.
- **Javasolt javítás:** a legutóbbi `published_at` vagy `updated_at` értéke a bejegyzés-lekérdezésből (`sitemap.ts:67`).

**Rendben lévő pontok (bizonyítékkal):**
- `<html lang="hu">`.
- Minden vizsgált oldalon egyedi canonical, `og:image` és `twitter:card`.
- `robots.txt` tiltja az `/api/`, `/fizetes`, `/leiratkozas` útvonalakat, és megadja a sitemapet.
- 465 sitemap-URL; 0 ismétlődő cím vagy leírás; 0 leírás 160 karakter fölött.
- 468 bejárt oldalon nincs törött belső link; a 404-oldal valódi 404-es kódot ad.
- JSON-LD: `Organization`, `Person`, `WebSite`, `FAQPage` (`/ut`, `/upaya-tarsasag`), `Event` + `Offer`, `Article` + `BreadcrumbList`.
- Escape-elés: `src/lib/seo.ts:79-81`.

### 3.2 CRO és szövegírás

**🟠 [P1] Kötelező szabad szöveges egészségi kérdés a fizetés előtt**
- **Hely:** `src/app/(site)/nyilt-estek/[id]/registration-form.tsx:98-106`
- **Jelenlegi állapot:** „A fizikai, mentális és érzelmi biztonságod a legfontosabb számomra. Van olyan meglévő egészségügyi állapotod, krónikus betegséged vagy friss sérülésed, amelyről fontos tudnom a gyakorlatok megkezdése előtt? (Ha nincs, kérlek, írd be: Nincs.)” `<textarea name="health" required minLength={2} …>`
- **Probléma:** a többség válasza „nincs”, mégis gépelnie kell. Mobilon ez a legtöbb súrlódást okozó mező a fizetés előtt, és a hosszú kérdés a címke helyén van. A biztonsági cél fontos, de egy kattintással is elérhető.
- **Javasolt javítás:** választógomb, és szövegmező csak „Van” esetén:
  - Kérdés: „Van olyan egészségi állapotod vagy friss sérülésed, amelyről tudnom kell?”
  - Választás: ◯ „Nincs ilyen” ◯ „Van, leírom”
  - A szövegmező csak „Van” esetén jelenik meg, és csak akkor kötelező. Segédszöveg: „Például asztma, szívpanaszok, pánikbetegség, friss műtét.”
  - A szerveroldalon a „Nincs ilyen” választás a `health = "Nincs"` értéket rögzíti, így az admin felület és a levelek változatlanok maradnak.

**🟡 [P2] Kettős időpont a garanciamondatban**
- **Hely:** `src/lib/training-path.ts:16`, `src/lib/open-evening-booking.ts:144`, `src/app/(site)/elo-esemenyek/trening/[id]/page.tsx:255`
- **Jelenlegi állapot:** „ha a nap végén úgy érzed, nem érte meg, szólj nekem a tréning végén, és kérdés nélkül visszautalom a teljes részvételi díjat.”
- **Probléma:** „a nap végén” és „a tréning végén” ugyanazt jelenti egy mondaton belül, ez nehézkes. A „visszautalom” banki átutalást sugall, pedig a visszatérítés a kártyára megy (ÁSZF).
- **Javasolt javítás:** „Elégedettségi garancia: ha úgy érzed, nem érte meg, szólj nekem a tréning végén, és kérdés nélkül visszaadom a teljes részvételi díjat.”

**Rendben lévő pontok:**
- A főoldal nyitása 5 másodperc alatt érthető: cím, egy rövid alcím, bizalmi sor (RYT-500, életmódorvoslás-alapú életmód-tanácsadó, 14 éves kora óta meditál, Budapesten tanít).
- A gombok a ház ajánlási sorrendjét követik: tréning (dátummal), Meditációs Est, Skool.
- Ár és garancia látszik; valódi, szó szerinti visszajelzések szerepelnek 9,89-es átlaggal.
- A tréningoldal elején, közepén és végén is van jelentkezési gomb.
- A gombfeliratok cselekvők („Jelentkezem a tréningre · január 30.”, „Kérem a bevezetőt”, „Tovább a fizetéshez”).

### 3.3 UI / UX

**🟡 [P2] Kis érintési célpontok (szöveges linkek, kb. 20 px magasak)**
- **Hely:**
  - `src/app/(site)/ut/page.tsx:165-171` („Innen is átléphetsz az Upāya Társaságba”, 3×)
  - `src/app/(site)/upaya-tarsasag/page.tsx:70-73` („Tagsági szintek és árak”) és `:200-203` („Vissza az úthoz”)
  - `src/app/(site)/page.tsx:353-355` („Modulok, tagsági szintek, gyakori kérdések”)
- **Jelenlegi állapot:** `className="text-sm text-forest underline …"`, magasság kb. 20 px (mérés: 360 és 1280 px széles nézetben).
- **Probléma:** a WCAG 2.5.8 (AA) a térköz miatt teljesül, de a mobilon ajánlott 44 px-es célméret nem; telefonon könnyű mellényúlni.
- **Javasolt javítás:** `inline-flex min-h-11 items-center` a linkekre (a megjelenés nem változik, csak a kattintható terület nő).

A jelölőnégyzetek (`INPUT:privacy`, `INPUT:marketing`) 16 px-esek, de a teljes `<label>` kattintható, így ez nem hiba.

**Rendben lévő pontok:**
- 19 kulcsoldalon, 3 nézetben (mobil, gép, sötét mód) nincs vízszintes görgetés.
- Billentyűzetes fókusz: a globális `:focus-visible` (`src/app/globals.css:101-105`) a beviteli mezőkön is 2 px-es, jól látható keretet ad. Böngészőben mérve: `outline: solid 2px rgb(31,36,33)`.
- `prefers-reduced-motion` kezelve (`globals.css:154`).
- Egységes gomb- és mezőstílusok (`src/components/ornaments.tsx:125-133`).

### 3.4 Magyar nyelvhelyesség és lokalizáció

**🟡 [P2] Dollárár angol formában, eltérő írásmóddal**
- **Hely:** `src/app/(site)/upaya-tarsasag/page.tsx:53` és `:135`; `src/app/(site)/page.tsx:345-350`
- **Jelenlegi állapot:** `return "$" + String(n)…` → „$27 /hó”, „$270/év”; a főoldalon „kb. 9 000 Ft-tól /hó” és „(\$27)”. Az `/ut` oldalon ugyanez „havi 27 USD-tól”.
- **Probléma:** a magyar írásmód szerint a pénznem a szám után áll („27 USD” vagy „27 dollár”). Hol van szóköz a „/hó” előtt, hol nincs, és az oldalak között is eltér a forma.
- **Javasolt javítás:** `usd = (n) => \`${n.toLocaleString("hu-HU")} USD\``; megjelenítés: „27 USD/hó”, „270 USD/év”; főoldal: „havonta kb. 9 000 Ft-tól”, „(27 USD)”.

**🟡 [P2] „regisztrálni” a „jelentkezni” helyett**
- **Hely:** `src/app/(site)/nyilt-estek/[id]/registration-form.tsx:70`; `registration-actions.ts:34-35`
- **Jelenlegi állapot:** „Hány főre szeretnél regisztrálni?”, „Ha 2 főre regisztrálsz…”
- **Probléma:** az oldal minden más pontján „jelentkezés” szerepel; a „regisztrál” hivatalosabb, és fiók létrehozására utal.
- **Javasolt javítás:** „Hány főre jelentkezel?”, „Ha 2 főre jelentkezel, kérlek, add meg a kísérőd nevét.”

**🟡 [P2] ISO dátum a jogi oldalakon**
- **Hely:** `src/app/(site)/aszf/page.tsx:424`, `src/app/(site)/adatkezeles/page.tsx:249`
- **Jelenlegi állapot:** „Verzió: 2026-12-12 · Hatályos: 2026. december 12.”
- **Probléma:** ugyanabban a sorban két dátumforma szerepel; a magyar forma: „2026. december 12.”
- **Javasolt javítás:** „Hatályos: 2026. december 12.” (a verziószám ugyanez a dátum, elhagyható), vagy „Verzió: 2026/12-es”.

**🟡 [P2] Számmal és betűvel írt életkor ugyanazon az oldalon**
- **Hely:** `src/app/(site)/page.tsx:145` és `:372`
- **Jelenlegi állapot:** „tizennégy éves korom óta meditálok” (nyitás) és „14 éves korom óta meditálok” (bemutatkozás)
- **Javasolt javítás:** egységesen „14 éves korom óta” (a bizalmi sorban a szám gyorsabban olvasható).

**Rendben lévő pontok (a 465 oldal szövegén mérve):**
- 0 gondolatjel, 0 kötőjel gondolatjel helyett.
- 0 egyenes vagy angol idézőjel a felületen; a magyar „…” mindenhol helyes, a blogcikkben is.
- 0 angol felületi szöveg (Loading, Submit, Read more stb.).
- 0 ezres tagolás nélküli forintösszeg; „Ft/fő” egységesen.
- Tegezés következetesen; magázás csak a jogi „kérjük” formában.
- Az angol forráscímek (Cochrane, McKeown) szakirodalmi hivatkozások, ezek rendben vannak.

### 3.5 Teljesítmény, akadálymentesség, kódminőség, biztonság

**🔴 [P0] A javítások nincsenek élesítve**
- **Hely:** működés. Az utolsó élesítés a `d716866` commit; azóta `9423029`, `9045d96`, `3ea078c`, `62096ef`, `6e62bf1` készült.
- **Probléma:** az éles oldalon az előző két audit hibái és a szakmai lektori audit biztonsági hibái is megvannak. Például a légzésütemező 10 percet enged a 4-7-8 légzésből, és az állapot szerinti ajánló felügyeletet igénylő technikát ajánl.
- **Javasolt javítás:** egy összevont élesítés Bálint jóváhagyásával (`CLAUDE.md` 7.6).

**🟡 [P2] Két sütimentes látogatottságmérő fut egyszerre**
- **Hely:** `src/components/analytics.tsx:158-163`
- **Jelenlegi állapot:** `<SiteTracker />` és `<Script src="https://cloud.umami.is/script.js" … strategy="afterInteractive" />`
- **Probléma:** a saját mérés (`/admin/statisztika`, 2026. december 11.) lefedi az Umami adatait. Az Umami egy felesleges harmadik féltől származó szkriptet és adattovábbítást jelent.
- **Javasolt javítás:** ha az Umami-adatot már senki nem nézi, el kell távolítani a szkriptet és a `data-umami-event` attribútumokat, és frissíteni kell az adatkezelési tájékoztatót. Ez Bálint döntése.

**🟡 [P2] A szabad helyek számát elárulja egy hibaüzenet**
- **Hely:** `src/app/(site)/nyilt-estek/[id]/registration-actions.ts:43`; `supabase/migrations/20261208100000_paid_open_evenings.sql:121`
- **Jelenlegi állapot:** „Erre az alkalomra már csak egy hely maradt. Ha egyedül jönnél, válaszd az 1 főt.”
- **Probléma:** a ház szabálya szerint a szabad helyek számát nem írjuk ki, csak a betelt állapotot.
- **Javasolt javítás:** „Erre az alkalomra két hely már nem foglalható. Ha egyedül jönnél, válaszd az 1 főt.”

**🟡 [P2] Az egészségi hozzájárulás egy jelölőnégyzetben van az adatkezelési tájékoztató elolvasásával**
- **Hely:** `src/app/(site)/nyilt-estek/[id]/registration-form.tsx:108-118`
- **Jelenlegi állapot:** „Elolvastam az adatkezelési tájékoztatót, és kifejezetten hozzájárulok, hogy az egészségi állapotomra vonatkozó válaszomat … kezeld.”
- **Probléma:** a GDPR 9. cikke szerinti kifejezett hozzájárulás akkor a legtisztább, ha külön, önálló nyilatkozat.
- **Javasolt javítás:** két jelölőnégyzet: „Elolvastam az adatkezelési tájékoztatót.” és „Hozzájárulok, hogy az egészségi állapotomra vonatkozó válaszomat a gyakorlás biztonságos vezetése érdekében kezeld.” (A 3.2-es választógombos változatnál a második csak „Van” esetén kötelező.)

**🟡 [P2] A fejléc logója lustán töltődik, pedig a hajtás felett van**
- **Hely:** `src/components/site-header.tsx:35-36`
- **Jelenlegi állapot:** `<Image src="/images/brand/upaya-jel-vilagos.webp" … loading="lazy" sizes="48px" …>`
- **Javasolt javítás:** a `loading="lazy"` elhagyása (kis kép, mindig látszik); a sötét változat maradhat lusta.

**Rendben lévő pontok:**
- Az első betöltéskor átvitt JS a legnagyobb oldalon (`/asanak/tervezo`) 137 kB, a közös rész 103 kB.
- Betűk saját tárhelyről (`@fontsource`), `font-display: swap`.
- Képek: `next/image`, WebP; a díszítő képek `alt=""`, a tartalmi képek leíró magyar szöveget kapnak (`portrait.tsx:21`, `certificate-gallery.tsx:42`).
- Biztonsági fejlécek (`next.config.ts:10`): `frame-ancestors 'self'; base-uri 'self'; object-src 'none'`.
- Minden `dangerouslySetInnerHTML` JSON-LD vagy a téma-indító szkript, `<` escape-eléssel.
- Nincs `console.log` és nincs beégetett titok; a mérőazonosítók nyilvánosak (`src/lib/analytics-config.ts`).
- A spamcsapda-mezők helyesen rejtettek (`aria-hidden`, `tabIndex={-1}`, `autoComplete="off"`).
- Jogi oldalak (ÁSZF, Adatkezelési tájékoztató, Impresszum) és süti-beállítás megvannak.
- Az axe „color-contrast” találatai a görgetéskor beúszó elemek átmeneti állapotából erednek (`reveal-pending`, átlátszóság közben mérve), ezért nem valódi hibák.

---

## 4. Magyar nyelvészeti táblázat

| Eredeti szöveg | Javított változat | Indoklás | Fájl |
|---|---|---|---|
| $27 /hó | 27 USD/hó | magyarul a pénznem a szám után áll; a „/hó” előtt nincs szóköz | `src/app/(site)/upaya-tarsasag/page.tsx:53, 135` |
| kb. 9 000 Ft-tól /hó | havonta kb. 9 000 Ft-tól | a „-tól” és a „/hó” egymás után nehézkes | `src/app/(site)/page.tsx:345-346` |
| A Skool dollárban terhel ($27) | A Skool dollárban terhel (27 USD) | magyar pénznemírás | `src/app/(site)/page.tsx:350` |
| Hány főre szeretnél regisztrálni? | Hány főre jelentkezel? | egységes szóhasználat, rövidebb | `src/app/(site)/nyilt-estek/[id]/registration-form.tsx:70` |
| Ha 2 főre regisztrálsz | Ha 2 főre jelentkezel | egységes szóhasználat | `src/app/(site)/nyilt-estek/[id]/registration-actions.ts:35` |
| Verzió: 2026-12-12 | (elhagyható) / Hatályos: 2026. december 12. | magyar dátumforma | `src/app/(site)/aszf/page.tsx:424`, `adatkezeles/page.tsx:249` |
| tizennégy éves korom óta (és máshol: 14 éves) | 14 éves korom óta | egységes írásmód egy oldalon belül | `src/app/(site)/page.tsx:145` |
| ha a nap végén úgy érzed, nem érte meg, szólj nekem a tréning végén | ha úgy érzed, nem érte meg, szólj nekem a tréning végén | felesleges ismétlés | `src/lib/training-path.ts:16` |
| kérdés nélkül visszautalom | kérdés nélkül visszaadom | a visszatérítés kártyára megy, nem átutalással | `src/lib/training-path.ts:16`, `src/lib/open-evening-booking.ts:144` |
| Erre az alkalomra már csak egy hely maradt. | Erre az alkalomra két hely már nem foglalható. | a ház szabálya: szabad helyszámot nem írunk ki | `src/app/(site)/nyilt-estek/[id]/registration-actions.ts:43` |
| Nádí sódhana, szúrja és csandra bhédana alapú meditatív légzésfigyelés | Nádí sódhana alapú meditatív légzésfigyelés | címhossz (70 → 44 karakter) | `src/data/meditations` (adatlap címe) |
