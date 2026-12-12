# Weboldal-audit: akardosbalint.hu (Upāya Társaság)

Készült: 2026. december 12. · Vizsgált állapot: `claude/vibrant-franklin-yxh4jo` ág, `d716866` commit (ez fut élesben is)
Módszer: csak olvasás. A forrásfájlok közül egy sem változott, csak ez a riport készült. Minden megállapításnál ott a fájl, a sor és a vonatkozó részlet.

> **Állapot (2026. december 12., második kör):** minden 🔴 P0 és 🟠 P1 tétel javítva (Bálint kérésére). A részleteket a CLAUDE.md „Audit és javítások” pontja sorolja fel. A 🟡 P2 tételek és a nyelvi táblázat P1-en kívüli sorai még nyitottak. Pontosítás a 7. tételhez: a főoldalon a Meditációs Est-sávban az átlagpontszám már korábban is látszott, az idézetek hiányoztak.

> **Megjegyzés a gondolatjelről.** Az audit-utasítás a nagykötőjel (–) használatát kéri. A projekt saját szabálya (CLAUDE.md 7. pont, `docs/hangnem.md`) viszont a felhasználónak látható szövegben tiltja a gondolatjelet. A projekt szabályát tekintettem irányadónak. A nyilvános szövegben egyetlen gondolatjelet sem találtam (`grep " [–—] "` a `src/app/(site)`, `src/components` és a levélsablonok alatt: 0 találat). Tartományjelként (`9:00–17:00`) a nagykötőjel helyes; a tiltás csak a gondolatjelre vonatkozik.

---

## 1. Vezetői összefoglaló

Az oldal technikailag rendezett. Oldalanként egységes metaadat (`pageMeta`), kanonikus URL, saját 404, JSON-LD (WebSite, Organization, Person, Event, FAQPage), süti nélküli mérés, aláírás-ellenőrzött webhookok és következetes, tegező, nyugodt hangnem. A legsúlyosabb gondok nem a kódminőségből adódnak. Három **elcsúszásból** fakadnak:

- **Hibás URL-ek a sitemapben:** a tréningek oldalai 404-re mutatnak.
- **Elavult pozicionálás:** a megosztókép, az alapleírás és a főoldal címe még a „havidíjas online közösséget” hirdeti, pedig az ajánlási sorrend már tréning → Meditációs Est → Skool.
- **Ellentmondó szöveg egy jogi nyilatkozatban:** a tréning jelentkezési űrlapján ugyanaz a jelölőnégyzet mondja, hogy a díj nem kérhető vissza, és hogy visszakérhető.

| Pillér | Pontszám | Röviden |
|---|---|---|
| 1. Technikai és tartalmi SEO | **7 / 10** | Erős alapok. Hibás sitemap-URL-ek, elavult `lastModified`, hiányzó helyi kulcsszavak |
| 2. Konverzió és szövegírás | **6 / 10** | Világos út (0–3). Kevés bizalmi elem a hajtás felett és a tréningoldalon, elavult megosztókép |
| 3. UI / UX | **7,5 / 10** | Egységes, nyugodt rendszer, jó érintési méretek. Az `/ut` oldal kilóg a rácsból |
| 4. Magyar nyelvhelyesség | **8 / 10** | Gondos, tegező, gondolatjelmentes. Néhány anglicizmus, következetlen számírás és tartalmi eltérés |
| 5. Teljesítmény, akadálymentesség, biztonság | **7 / 10** | Jó a webhook- és API-védelem. Nincsenek biztonsági HTTP-fejlécek, és vannak nem használt függőségek |

---

## 2. Priorizált teendőlista

### 🔴 P0: azonnal
1. **A sitemap tréning-URL-jei 404-et adnak:** `src/app/sitemap.ts:59` → `trainingPath(t.id)` használata. (5 perc)
2. **Ellentmondásos jogi nyilatkozat a tréning-jelentkezésnél:** `src/app/(site)/nyilt-estek/[id]/registration-form.tsx:125-129` → tréningnél a „nem lehet visszakérni” fél mondat helyett az elégedettségi garancia szerepeljen. (15 perc)

### 🟠 P1: egy héten belül
3. Biztonsági HTTP-fejlécek beállítása (`next.config.ts` → `headers()`, `poweredByHeader: false`).
4. Új megosztókép és alapleírás, amely az élő tréninget és a Meditációs Estet is említi (`layout.tsx:16-17`, `seo.ts:13`, `opengraph-image.png`). A tréning és az est oldalára saját kép kell.
5. A főoldal címe és leírása tartalmazza a helyi szándékot: Budapest, élő tréning, meditációs est (`src/app/(site)/page.tsx:24-30`).
6. Az `/ut` oldal: `<main>` tájékozódási pont és dupla vízszintes margó (`src/app/(site)/ut/page.tsx:119`).
7. Bizalmi elemek (valódi visszajelzések) a főoldalon és a tréningoldalon. Jelenleg csak az `elo-esemenyek` oldalon vannak.
8. Hajtás feletti CTA-feliratok: cselekvő ige és egy rövid bizalmi sor (RYT-500, 14 éves gyakorlás) (`page.tsx:121-135`, `path-cta.tsx`).
9. A sitemap `lastModified` dátumainak frissítése, vagy kiszámítása (`sitemap.ts:16-37`).
10. A `/konzultacio` és a `/jelentkezes` ideiglenes, külső (Skool) átirányítása helyett tartós belső átirányítás (`/ut`).
11. Tartalmi ellentmondás a Standard tagság tételeinél (`community.ts:83-84` ↔ `community.ts:117-129`).
12. Rövidített szakmai cím a fő leírásban és a Rólam oldal címében (`layout.tsx:17`, `rolam/page.tsx:11`).

### 🟡 P2: ha lesz idő
13. A cron-titok összevetése nem állandó idejű (`src/app/api/cron/*/route.ts`).
14. Nem használt LiveKit-függőségek (`package.json`).
15. Betűtípusok `next/font`-tal (előtöltés, `size-adjust`).
16. A kereső bezáró gombja 36 px (`site-search.tsx:126`).
17. Új lapon nyíló linkek jelzés nélkül (`registration-form.tsx:111, 123`).
18. Az Event JSON-LD pontosítása (`seo.ts:104`).
19. Számírás: „3 470 Ft / fő” → „3470 Ft/fő” (`aszf/page.tsx:280`).
20. „workshop”, „Társasági Találkozó” és más nyelvi apróságok (lásd a 4. fejezet táblázatát).
21. A kilépési felugró ablak telefonos indítója nem illik az idegrendszer-barát elvhez (`exit-intent.tsx:15-16`).

---

## 3. Részletes megállapítások

### 1. pillér: Technikai és tartalmi SEO

#### [🔴 P0] A sitemap a tréningeknél nem létező URL-eket ad meg
- **Hely:** `src/app/sitemap.ts:59`
- **Jelenlegi állapot:**
  ```ts
  events.push(...(trainings ?? []).map((t) => ({ url: `${base}/elo-esemenyek/kepzes/${t.id}`, changeFrequency: "weekly" as const, priority: 0.7 })));
  ```
- **Probléma:** A valódi útvonal `src/app/(site)/elo-esemenyek/trening/[id]` (`src/lib/training-path.ts:2`: `` `/elo-esemenyek/trening/${id}` ``). Az `elo-esemenyek` alatt nincs `kepzes` mappa, és sem a `next.config.ts`, sem a `src/middleware.ts` nem irányít át. A Google így minden meghirdetett tréningnél 404-es oldalt kap a sitemapből. Ez rontja a feltérképezés bizalmát, és pont a fő termék oldala marad ki az indexből.
- **Javasolt javítás:**
  ```ts
  import { trainingPath } from "@/lib/training-path";
  // …
  events.push(...(trainings ?? []).map((t) => ({ url: `${base}${trainingPath(t.id)}`, changeFrequency: "weekly" as const, priority: 0.8 })));
  ```
  Kiegészítés: a `next.config.ts`-be tartós átirányítás `/elo-esemenyek/kepzes/:id` → `/elo-esemenyek/trening/:id`, ha a hibás URL már bekerült a Search Console-ba.

#### [🟠 P1] Elavult `lastModified` dátumok a sitemapben
- **Hely:** `src/app/sitemap.ts:16, 17, 19, 21, 35`
- **Jelenlegi állapot:**
  ```ts
  { path: "/", priority: 1, changeFrequency: "weekly", lastModified: "2026-12-07" },
  { path: "/upaya-tarsasag", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-10" },
  { path: "/aszf", priority: 0.2, changeFrequency: "yearly", lastModified: "2026-12-04" },
  ```
- **Probléma:** A főoldal, az `/upaya-tarsasag`, a `/rolam`, az `/ingyenes` és az `/aszf` 2026. december 12-én érdemben változott. A Google a `lastModified` alapján dönt az újrafeltérképezésről, és ha az érték többször pontatlannak bizonyul, figyelmen kívül hagyja. A kézzel vezetett dátum rendszeresen el fog maradni.
- **Javasolt javítás:** frissítés `2026-12-12`-re, és hosszabb távon egy `PAGE_REVISIONS` állandó a `src/data/revisions.ts` mintájára, amelyet a tartalmi commitok frissítenek. Esetleg a buildidő Git-dátumából kiszámolva.

#### [🟠 P1] A főoldal címe és leírása nem tartalmazza a fő (helyi) ajánlatot
- **Hely:** `src/app/(site)/page.tsx:24-30`
- **Jelenlegi állapot:**
  ```ts
  title: "Légzőgyakorlatok és meditáció online közösségben · Upāya Társaság",
  description: "Ősi légző- és meditációs gyakorlatok modern tudományos alapon, a túlterhelt hétköznapokra. Ingyenes bevezető, önfelmérés, tudástár és online közösség.",
  ```
- **Probléma:** Az ajánlási sorrend (CLAUDE.md, 2026. december 12.) első helyén a budapesti egynapos tréning áll, a másodikon a Meditációs Est. A cím és a leírás mégis csak az online közösséget említi. A „meditáció Budapest”, „légzéstréning Budapest” és „meditációs est” típusú, nagy vásárlási szándékú keresésekre a főoldal így nem releváns.
- **Javasolt javítás (példa, 60 / 155 karakteren belül):**
  - cím: `Meditáció és légzőgyakorlatok Budapesten és online · Kardos Bálint`
  - leírás: `Egynapos élő tréning és havi Meditációs Est Budapesten, ingyenes bevezető és tudástár. Ősi jógikus gyakorlatok modern tudományos alapon.`

#### [🟠 P1] A megosztókép és az alapleírás elavult pozicionálást közvetít
- **Hely:** `src/app/layout.tsx:16-17`, `src/lib/seo.ts:13`, `src/app/opengraph-image.png`
- **Jelenlegi állapot:**
  ```ts
  "Légzőgyakorlatok és meditáció az életmódorvoslás szemléletével, online közösségben. Kardos Bálint jógaoktató (RYT-500) és életmód-tanácsadó."
  alt: "Ősi jógikus gyakorlatok modern tudományos alapon. Az Upāya Társaság havidíjas online közösség Kardos Bálinttal."
  ```
  A képen: *„Havidíjas online közösség Kardos Bálinttal.”*
- **Probléma:** Minden oldal ugyanezt a képet használja, a tréning (`elo-esemenyek/trening/[id]`) és a Meditációs Est oldala is. Ha valaki a tréning linkjét osztja meg Facebookon vagy Messengerben, az előnézet egy havidíjas online közösséget hirdet, nem egy budapesti egynapos tréninget. Ez közvetlenül rontja a kattintási arányt, és ellentmond az ajánlási sorrendnek.
- **Javasolt javítás:**
  1. Az általános kép alsó sora: „Élő tréning és Meditációs Est Budapesten · online közösség”.
  2. A tréning és az est oldalára saját kép (`opengraph-image.tsx` a `trening/[id]` és a `nyilt-estek/[id]` mappában, a címmel és a dátummal), vagy `pageMeta({ image })`.

#### [🟡 P2] Az Event JSON-LD címe és időtartama pontatlan
- **Hely:** `src/lib/seo.ts:99, 104`
- **Jelenlegi állapot:**
  ```ts
  ...(e.ends_at ? { endDate: e.ends_at } : {}),
  : { "@type": "Place", name: e.location ?? "Budapest", address: { "@type": "PostalAddress", streetAddress: e.location ?? "", addressLocality: "Budapest", addressCountry: "HU" } },
  ```
- **Probléma:** A `streetAddress` a helyszín neve („Udgama ECO Központ”), nem utcacím. A `endDate` hiányozhat, és az `offers` mezőből hiányzik a `validFrom`. A Google eseménytalálatainál (Rich Results) ezek figyelmeztetést adnak, és a pontos cím a helyi megjelenésnél is számít.
- **Javasolt javítás:** a helyszín teljes címe külön mezőben (`events.address`, vagy egy `VENUES` állandó); `endDate` alapértéke kezdés + 2 óra (est), illetve + 8 óra (tréning); `offers.validFrom` = a meghirdetés napja.

#### [🟡 P2] Tájékoztatás: a FAQPage-jelölés hatása korlátozott
- **Hely:** `src/app/(site)/ut/page.tsx:120`, `ingyenes/page.tsx:92`, `upaya-tarsasag/page.tsx:60`
- **Probléma:** A Google 2023 óta csak kiemelt egészségügyi és kormányzati oldalaknál mutat GYIK-találatot. A jelölés nem árt, és más keresők és MI-alapú összefoglalók olvassák, de ne várjunk tőle látható találati elemet.
- **Javasolt javítás:** nincs teendő; csak az elvárás pontosítása.

#### Rendben talált elemek (bizonyítékkal)
- Kanonikus URL, OG és Twitter-adatok minden indexelt oldalon (`src/lib/seo.ts`, `pageMeta`). A `pageMeta` nélküli oldalak mind `noindex` jelölésűek vagy átirányítanak.
- Egy H1 oldalanként: a `PageHeader` (`src/components/ornaments.tsx:109`) és a `BlogArticle` (`src/components/blog.tsx:42`) adja; a többszörös `PageHeader` feltételes ágakban van.
- Saját 404 `noindex` jelöléssel (`src/app/not-found.tsx:6`); a dinamikus oldalak `notFound()`-ot hívnak (`trening/[id]/page.tsx:52`, `nyilt-estek/[id]/page.tsx:44`, `blog/[slug]/page.tsx:58`).
- A `robots.ts` nem éles környezetben mindent tilt, élesben az API-t és a fizetési oldalakat.
- A JSON-LD escape-elt (`jsonLd()`), így a `dangerouslySetInnerHTML` itt biztonságos.

---

### 2. pillér: Konverzió és szövegírás

#### [🔴 P0] Ellentmondásos ÁSZF-nyilatkozat a tréning jelentkezési űrlapján
- **Hely:** `src/app/(site)/nyilt-estek/[id]/registration-form.tsx:125-129` (a tréningoldal ugyanezt az űrlapot használja: `elo-esemenyek/trening/[id]/page.tsx:7`)
- **Jelenlegi állapot:**
  ```tsx
  , és tudomásul veszem, hogy a jegy meghatározott időpontra szóló {training ? "" : "szabadidős "}szolgáltatás, ezért elállási jog nem
  illet meg, és a részvételi díjat nem lehet visszakérni. A jegyem átadhatom valaki másnak. …
  {training && " Ha a tréninggel nem vagyok elégedett, a tréning végén jelezve visszakérhetem a teljes díjat."}
  ```
- **Probléma:** Tréningnél a vásárló ugyanabban a jelölőnégyzetben fogadja el, hogy „a részvételi díjat nem lehet visszakérni”, és hogy „visszakérhetem a teljes díjat”. Ez jogi hozzájárulás, amelyet a `purchase_consents` tábla rögzít: az ellentmondás vitás esetben a vásárló javára értelmeződik, és bizalmatlanságot kelt a fizetés előtti utolsó lépésben.
- **Javasolt javítás:**
  ```tsx
  {training
    ? "… ezért elállási jog nem illet meg. Ha nem vagyok elégedett, a tréning végén jelezve a teljes díjat visszakérhetem; egyéb esetben a díj nem jár vissza, de a jegyem átadhatom valaki másnak."
    : "… ezért elállási jog nem illet meg, és a részvételi díjat nem lehet visszakérni. A jegyem átadhatom valaki másnak."}
  ```
  A szervezői lemondás mondata mindkét ágban maradjon.

#### [🟠 P1] Hajtás felett nincs bizalmi elem, és a CTA-k feliratában nincs ige
- **Hely:** `src/app/(site)/page.tsx:121-135`, `src/components/path-cta.tsx:35-48`
- **Jelenlegi állapot:**
  ```tsx
  <h1 …>Ősi jógikus gyakorlatok modern tudományos alapon.</h1>
  <p …>Azonnal használható légzéstechnikák és meditációs eszközök a túlterhelt hétköznapokra.</p>
  <PathCtaView … trainingLabel={nextTraining ? `Élő tréning, ${shortDate(nextTraining.starts_at)}` : "Élő tréning"} … />
  ```
- **Probléma:**
  - Az első képernyőn nem derül ki, ki tanít, milyen végzettséggel, és hol (Budapest).
  - A portré csak a 341. sornál, a vélemények sehol sem jelennek meg a főoldalon.
  - A gombok („Élő tréning, január 30.”) címkék, nem cselekvésre hívnak; az első látogató nem tudja, mi történik kattintáskor.
- **Javasolt javítás:**
  - Egysoros bizalmi sáv az alcím alá: „Kardos Bálint · RYT-500 jógaoktató, életmódorvoslás-alapú életmód-tanácsadó · 14 éves kora óta meditál · Budapest”, kis portréval.
  - Gombfeliratok: „Jelentkezem a tréningre (jan. 30.)” és „Ott leszek a Meditációs Esten”.

#### [🟠 P1] A főoldalról és a tréningoldalról hiányzik a társadalmi bizonyíték
- **Hely:** `src/app/(site)/elo-esemenyek/page.tsx:210` (az egyetlen `<Testimonials>` hívás); a CLAUDE.md 7.20 szerint a főoldalon is kellene lennie.
- **Jelenlegi állapot:**
  ```tsx
  <Testimonials eyebrow="Visszajelzések" title="Így élték meg a résztvevők" />
  ```
- **Probléma:** A főoldal (2026. december 10.) és az `/upaya-tarsasag` (2026. december 12.) átdolgozásakor a vélemények lekerültek. A legdrágább termék, a 21 270 Ft-os tréning oldalán sincs egy idézet sem, pedig ott a legnagyobb a döntési kockázat. A dokumentáció (CLAUDE.md 7.20) is elavult lett.
- **Javasolt javítás:** a meglévő `Testimonials` komponens (a valódi, Meditációs Est-es idézetekkel) a főoldalon az „Élőben, velem” szakasz végére, és a tréningoldalon a jelentkezési űrlap fölé, „Akik már gyakoroltak velem” címmel. Új idézetet nem kell kitalálni. Utána a CLAUDE.md 7.20 pontosítása.

#### [🟠 P1] A megszűnt oldalak külső, ideiglenes átirányítással viszik el a látogatót
- **Hely:** `src/app/(site)/konzultacio/page.tsx:5-7` (és ugyanígy `src/app/(site)/jelentkezes/page.tsx`)
- **Jelenlegi állapot:**
  ```ts
  export default function ConsultationRedirect() {
    redirect(COMMUNITY.skoolUrl ?? "/upaya-tarsasag#tagsag");
  }
  ```
- **Probléma:**
  - A `redirect()` 307-es (ideiglenes) válasz, így a régi URL-ek megmaradnak az indexben.
  - A látogató azonnal a Skoolra, vagyis a harmadik ajánlásra kerül, és elhagyja az oldalt; a tréning és az est kimarad.
- **Javasolt javítás:** `permanentRedirect("/ut")`, vagy a `next.config.ts` `redirects()` listájába `permanent: true`-val.

#### [🟠 P1] A Standard tagság tételei ellentmondanak a tartalomlistának
- **Hely:** `src/lib/community.ts:83-84` ↔ `src/lib/community.ts:117-129`
- **Jelenlegi állapot:**
  ```ts
  "Heti élő közös gyakorlások, havi kérdezz-felelek, egészséges recepttár",
  "Átmozgató ászana-gyakorlatok videótára: a saját rutinom és 10 és 30 perc közötti gyakorlások",
  // …
  title: "Heti közös meditáció", text: "Hetente egyszer élőben, online közösen meditálunk. …"
  text: "A saját reggeli és esti rutinom, valamint 10, 15 és 30 perces átmozgató gyakorlások a hétköznapokra."
  ```
- **Probléma:**
  - A tagsági kártya többes számú „heti élő közös gyakorlásokat” ígér, a tartalomlista és a CLAUDE.md heti egy meditációt.
  - Ugyanazon az oldalon (`/upaya-tarsasag`) a két lista egymás alatt látszik, így az eltérés szembeötlő.
  - A két lista nagyrészt ugyanazt ismétli.
- **Javasolt javítás:** a kártyán „Heti élő közös meditáció, havi kérdezz-felelek, egészséges recepttár” és „Ászana-videótár: a saját reggeli és esti rutinom, valamint 10, 15 és 30 perces gyakorlások”. Hosszabb távon a kártyán elég lehet: „Minden, ami fent felsoroltam, és: …”.

#### [🟡 P2] A kilépési felugró ablak telefonon görgetésre nyílik
- **Hely:** `src/components/exit-intent.tsx:15-16`
- **Jelenlegi állapot:**
  ```ts
  * - telefonon: amikor a látogató lejjebb görgetett, majd gyorsan visszagörget a lap teteje felé
  ```
- **Probléma:** Telefonon a gyors felfelé görgetés gyakori olvasási mozdulat, nem kilépési szándék. A váratlan ablak ütközik a CLAUDE.md 3. pontjának idegrendszer-barát elvével („TILOS… tolakodó” elemek). Minden oldal alján ott van az `IntroSignupSection` is, így a felhívások sűrűsége magas.
- **Javasolt javítás:** telefonon csak a tartalom 60%-a utáni időzített, nem felugró, hanem alsó sávos ajánlat, vagy telefonon kikapcsolás. A hatást a saját statisztikában (`site_events`) érdemes mérni.

---

### 3. pillér: UI / UX

#### [🟠 P1] Az `/ut` oldal kilóg a rácsból: dupla margó, hiányzó `<main>`
- **Hely:** `src/app/(site)/ut/page.tsx:119`
- **Jelenlegi állapot:**
  ```tsx
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
  ```
- **Probléma:**
  - A `(site)/layout.tsx:10` már ad `mx-auto max-w-5xl px-6` keretet, így itt a vízszintes belső margó kétszeres (2 × 24 px). Telefonon a szöveg keskenyebb, a tartalom balra beljebb kezdődik, mint a többi oldalon.
  - A többi oldal `<main className="py-16">`-mal kezdődik; itt `<main>` nincs, ezért a képernyőolvasó „ugrás a fő tartalomra” funkciója nem működik (WCAG 1.3.1, 2.4.1).
- **Javasolt javítás:**
  ```tsx
  return (
    <main className="py-16">
  ```
  (a záró `</div>` helyett `</main>`).

#### [🟡 P2] Kis érintési felületek
- **Hely:** `src/components/site-search.tsx:126`, `src/components/theme.tsx:75`
- **Jelenlegi állapot:**
  ```tsx
  <button type="button" onClick={close} aria-label="Bezárás" className="inline-flex h-9 w-9 …">
  className="inline-flex h-10 w-10 items-center justify-center rounded-md border …"
  ```
- **Probléma:** 36 px és 40 px. A WCAG 2.2 AA (24 px) teljesül, de az oldal többi gombja 44 px (`mobile-menu.tsx:34`: `h-11 w-11`), és a Google, illetve az Apple ajánlása is 44–48 px.
- **Javasolt javítás:** `h-11 w-11` mindkettőn.

#### Rendben talált elemek
- Egységes gombrendszer (`buttonPrimary`, `buttonSecondary`) és 44 px-es fő gombok (`path-cta.tsx:37`, `min-h-11`).
- A mobilmenü `aria-expanded`, `aria-controls` és dinamikus `aria-label` attribútumokat használ (`mobile-menu.tsx:31-33`).
- A 404-es oldal ugyanazt a két fő utat kínálja, mint a főoldal (`not-found.tsx:20-27`).

---

### 5. pillér: Teljesítmény, akadálymentesség, biztonság

#### [🟠 P1] Nincsenek biztonsági HTTP-fejlécek
- **Hely:** `next.config.ts:3-15` (nincs `headers()`), `vercel.json` (nincs `headers`), `src/middleware.ts` (nem állít be fejlécet)
- **Jelenlegi állapot:**
  ```ts
  const nextConfig: NextConfig = {
    experimental: { serverActions: { bodySizeLimit: "6mb" } },
    async redirects() { … },
  };
  ```
- **Probléma:**
  - Nincs `Content-Security-Policy` / `frame-ancestors`, így az oldal más oldalba keretezhető. Ez clickjacking-kockázat a Stripe-os jelentkezési űrlapnál és az admin aldomainen.
  - Nincs `Referrer-Policy`, `X-Content-Type-Options` és `Permissions-Policy`.
  - Az `X-Powered-By: Next.js` fejléc felesleges információt ad ki.
  - A HSTS-t a Vercel alapból adja.
- **Javasolt javítás:**
  ```ts
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
  ```
  A teljes CSP (script-src) a GTM, Clarity és Umami miatt külön, `Report-Only` módban vezethető be.

#### [🟡 P2] A cron-titok összevetése nem állandó idejű
- **Hely:** `src/app/api/cron/bevezeto/route.ts:16-17` (és a `megerosites`, `reggeli-levelek` végpont)
- **Jelenlegi állapot:**
  ```ts
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
  ```
- **Probléma:** A `!==` elméletben időzítéses támadásra ad lehetőséget. Hálózaton keresztül ez gyakorlatilag kihasználhatatlan, de a Resend-webhook már helyesen jár el.
- **Javasolt javítás:** `crypto.timingSafeEqual` egy közös `checkBearer()` segédfüggvényben.

#### [🟡 P2] Nem használt függőségek
- **Hely:** `package.json` → `@livekit/components-react`, `@livekit/components-styles`, `livekit-client`, `livekit-server-sdk`
- **Jelenlegi állapot:** `grep -rln "livekit" src` → 0 találat (a résztvevői felület 2026. december 8-án megszűnt).
- **Probléma:** Hosszabb telepítés és build, felesleges ellátásilánc-kockázat (biztonsági frissítések követése).
- **Javasolt javítás:** `npm uninstall @livekit/components-react @livekit/components-styles livekit-client livekit-server-sdk`.

#### [🟡 P2] Betűtípusok előtöltés nélkül
- **Hely:** `src/app/layout.tsx:2-4`
- **Jelenlegi állapot:**
  ```ts
  import "@fontsource-variable/inter";
  import "@fontsource/eb-garamond/500.css";
  import "@fontsource/eb-garamond/500-italic.css";
  ```
- **Probléma:** A `font-display: swap` rendben van, de előtöltés és méretkiegyenlítés (`size-adjust`) nélkül a H1 (EB Garamond) betűcseréje látható elugrást (CLS) okozhat, és késleltetheti az LCP-t, mert a főoldal LCP-eleme a szöveges H1.
- **Javasolt javítás:** `next/font/google`, vagy `next/font/local` a meglévő fájlokkal, `display: "swap"`, `adjustFontFallback` és `subsets: ["latin", "latin-ext"]` beállítással.

#### [🟡 P2] Új lapon nyíló linkek jelzés nélkül
- **Hely:** `src/app/(site)/nyilt-estek/[id]/registration-form.tsx:111, 123`
- **Jelenlegi állapot:**
  ```tsx
  <a href={training ? "/adatkezeles#kepzes" : "/adatkezeles#nyilt-est"} target="_blank" className="…">
  ```
- **Probléma:** A képernyőolvasót használó látogató nem tudja, hogy új lap nyílik (WCAG G201); a vissza gomb nem viszi vissza a félig kitöltött űrlaphoz.
- **Javasolt javítás:** `<span className="sr-only"> (új lapon nyílik)</span>` a link szövegében; kis ikon is lehet.

#### Rendben talált elemek
- A Stripe-webhook `constructEvent`-tel (`webhooks/stripe/route.ts:21`), a Resend-webhook Svix-aláírással (`webhooks/resend/route.ts:24-45`) ellenőrzött.
- Az egykattintásos leiratkozás POST-ra működik, GET-re csak oldalra visz, így a linkellenőrzők nem iratkoztatnak le (`api/bevezeto/leiratkozas/route.ts:7-19`). `List-Unsubscribe` fejléc minden marketinglevélben (`followup.ts:72`, `intro-send.ts:35`).
- A mérési végpont korlátozza a bemenet méretét (`api/m/route.ts:36`), napi HMAC-azonosítót használ, IP-címet nem tárol.
- A forráskódban nincs `console.log`; a `.env.local` a `.gitignore`-ban van; a kliensoldalra csak `NEXT_PUBLIC_*` változók jutnak, köztük egyetlen titok sincs (a Supabase anon kulcs nyilvános).
- Minden `dangerouslySetInnerHTML` JSON-LD vagy a téma-inicializáló szkript; a blog Markdown-értelmezője csak `https?://` linket és képet enged (`blog-body.tsx:107`).
- Jogi oldalak: ÁSZF, adatkezelési tájékoztató, impresszum, süti-hozzájárulás (a GTM és a Clarity csak hozzájárulás után tölt).
- Képek: a portré és a tanúsítványok `next/image`-dzsel, alt-szöveggel; a blogképek `loading="lazy"` és `alt` attribútummal.

---

### 4. pillér: Magyar nyelvhelyesség (részletek a táblázatban)

#### [🟠 P1] A szakmai cím rövidített alakja a legláthatóbb helyeken
- **Hely:** `src/app/layout.tsx:17`, `src/app/(site)/rolam/page.tsx:11`
- **Jelenlegi állapot:**
  ```ts
  "… Kardos Bálint jógaoktató (RYT-500) és életmód-tanácsadó."
  title: "Kardos Bálint jógaoktató és életmód-tanácsadó · Rólam",
  ```
- **Probléma:** A CLAUDE.md 1. pontja szerint a pontos megnevezés „életmódorvoslás-alapú életmód-tanácsadó”. Ez a megkülönböztető érték (USP) hordozója. A rövid alak éppen a keresőtalálatban és a megosztásban jelenik meg, vagyis ott, ahol a legtöbben látják.
- **Javasolt javítás:** leírás: „… Kardos Bálint jógaoktató (RYT-500) és életmódorvoslás-alapú életmód-tanácsadó.” Rólam-cím (a hossz miatt): „Rólam · Kardos Bálint, jógaoktató és életmódorvoslás-alapú életmód-tanácsadó”, vagy rövidebben: „Kardos Bálint jógaoktató · Rólam”, a teljes cím a leírásban.

---

## 4. Nyelvi javítások táblázata

| Eredeti | Javított | Indoklás | Fájl |
|---|---|---|---|
| … ezért elállási jog nem illet meg, és a részvételi díjat nem lehet visszakérni. … Ha a tréninggel nem vagyok elégedett, … visszakérhetem a teljes díjat. | (tréningnél) … ezért elállási jog nem illet meg. Ha nem vagyok elégedett, a tréning végén jelezve a teljes díjat visszakérhetem; egyéb esetben a díj nem jár vissza. | Logikai ellentmondás egy mondaton belül (jogi nyilatkozat) | `src/app/(site)/nyilt-estek/[id]/registration-form.tsx:126-129` |
| Heti élő közös gyakorlások, havi kérdezz-felelek, egészséges recepttár | Heti élő közös meditáció, havi kérdezz-felelek, egészséges recepttár | Tartalmi egyezés a tartalomlistával („Heti közös meditáció”) | `src/lib/community.ts:83` |
| … videótára: a saját rutinom és 10 és 30 perc közötti gyakorlások | … videótára: a saját reggeli és esti rutinom, valamint 10, 15 és 30 perces gyakorlások | Kettőzött „és”, nehézkes szerkezet; egyezés a `LIBRARY` szövegével | `src/lib/community.ts:84` |
| Élő részvétel a havi extra online workshopon | Élő részvétel a havi online műhelyfoglalkozáson | Anglicizmus („workshop”, „extra”); a magyar megfelelő természetes. Ha a Skoolon „Workshop” a neve, tudatos döntés kérdése | `src/lib/community.ts:100`, `src/app/(site)/aszf/page.tsx:260` |
| … negyedévente személyes Társasági Találkozó | … negyedévente személyes társasági találkozó | AkH. 12: a nem tulajdonnévi eseménynév kisbetűs. Ha márkanévként kezeljük, maradhat, de akkor mindenhol következetesen | `src/lib/community.ts:87, 142`, `src/lib/intro-letters.ts:551` |
| A részvételi díj … egyszeri 3 470 Ft / fő | A részvételi díj … egyszeri 3470 Ft/fő | AkH. 12 (288. pont): a négyjegyű számot nem tagoljuk; a perjel két oldalán egyszerű egységnevek között nincs szóköz. A felület többi része helyesen „3470 Ft” alakot ad (`formatHuf`). A sima szóköz sortörést is okozhat a szám közepén | `src/app/(site)/aszf/page.tsx:280` |
| (tréningé 21 270 Ft / fő) | (tréningé 21 270 Ft/fő) | Perjel szóköz nélkül; ötjegyű számnál a tagolás helyes, de nem törő szóközzel (`&nbsp;`) | `src/app/(site)/aszf/page.tsx:308` |
| Kardos Bálint jógaoktató (RYT-500) és életmód-tanácsadó. | Kardos Bálint jógaoktató (RYT-500) és életmódorvoslás-alapú életmód-tanácsadó. | A rögzített szakmai cím (CLAUDE.md 1. pont) | `src/app/layout.tsx:17` |
| Kardos Bálint jógaoktató és életmód-tanácsadó · Rólam | Kardos Bálint jógaoktató · Rólam | A rövidített cím helyett inkább semmi; a teljes cím a leírásba kerül | `src/app/(site)/rolam/page.tsx:11` |
| … ott helyben segítek, és a csoport megtart. | … ott helyben segítek, és a csoport is erőt ad. | A tárgy nélküli „megtart” az angol „holds (space)” tükörfordításaként hat; a hangnem-útmutató kerüli a tükörfordítást | `src/app/(site)/page.tsx:212` |
| Támogató közösség, amely hétről hétre megtart | Támogató közösség, amely hétről hétre a gyakorlásban tart | Mint fent: a „megtart” tárgy nélkül homályos | `src/app/(site)/page.tsx:82` |
| Havidíjas online közösség Kardos Bálinttal. (megosztókép) | Élő tréning és Meditációs Est Budapesten, online közösség Kardos Bálinttal. | Tartalmi: az ajánlási sorrendhez igazítás | `src/app/opengraph-image.png`, `src/lib/seo.ts:13` |

**Következetes, rendben talált elemek:** tegezés minden nyilvános oldalon és levélben; „e-mail” kötőjeles írásmód a látható szövegben (a kötőjel nélküli alak csak kódban fordul elő); magyar idézőjel („…”); egyes szám első személyű megszólalás; „Kardos Bálintnak hívnak” / „A nevem Kardos Bálint” forma; egyetlen gondolatjel sem a nyilvános szövegben; nincs „nemcsak…, hanem” szerkezet.

---

## 5. A vizsgálat hatóköre és korlátai

- **Vizsgált:** a `src/app/(site)` összes oldala, `src/app/(lap)`, `src/app/api`, `src/components`, `src/lib` (SEO, tagság, levelek), `next.config.ts`, `vercel.json`, `robots.ts`, `sitemap.ts`, `package.json`.
- **Nem vizsgált:** az admin felület (`src/app/tarsasag`), mert nem nyilvános; a négy enciklopédia adatfájljainak egyenkénti szövege (több száz adatlap; erre saját ellenőrző szkriptek vannak, `scripts/check-*.ts`); az adatbázis RLS-szabályai.
- **Nem mért:** Core Web Vitals éles adatokkal. A mérési adatok az admin Statisztika oldalán érhetők el (`site_events`, `web-vitals`); a valós LCP/CLS/INP értékek ott ellenőrizhetők. Lighthouse-futtatás ebben a vizsgálatban nem volt.
- **Dokumentációs eltérés:** a CLAUDE.md 7.20 szerint a vélemények a főoldalon is szerepelnek. Ez 2026. december 10. óta nem igaz.
