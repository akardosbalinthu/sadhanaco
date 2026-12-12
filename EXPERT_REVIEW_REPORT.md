# Szakmai lektori audit: akardosbalint.hu (Upāya Társaság)

Készült: 2026. december 12. · Vizsgált állapot: `claude/vibrant-franklin-yxh4jo` ág, `3ea078c` commit, valamint az éles adatbázis `blog_posts` táblája (csak olvasó lekérdezéssel)
Módszer: csak olvasás. Forrásfájl nem változott, ez a riport az egyetlen új fájl.

> **Állapot (2026. december 12., javítás után):** a 🔴 és 🟠 tételek javítva: 3.1 (adagolt ütemező, `dose`), 3.2 (az állapot szerinti ajánló nem ajánl felügyeletet igénylő technikát), 3.3 (biztonsági blokk az ütemező előtt), 3.4 (haladó nyilatkozat a 4–5. nehézségnél), 3.5 (blogcikk, élesen alkalmazott migráció), 3.6 (tréningszöveg), 3.7 (lótuszülés mesterkurzus), 3.8 (tervező: sérv, szívbetegség, csontritkulás, friss műtét), 3.9 (tolerancia-ablak), valamint a mátrix narancs tételei (oroszlánlégzés és IMT körszám, egyperces légzés nyilatkozata, trauma-tétel az intenzív meditációknál). A 🟡 tételek (3.10–3.17) nyitottak. Az alábbi szöveg a javítás előtti állapotot írja le.

**A lektori bizottság nézőpontjai:** E-RYT 500 jógamester, funkcionális jógaanatómus, légzés- és meditációs mester, életmódorvos, idegtudós.

**Vezérelv:** egy kezdő, egyedül, otthon, oktató nélkül biztonságosan gyakorolhasson-e abból, amit az oldalon olvas és használ?

## Vizsgált tartalmi rétegek

| Réteg | Forrás | Mit néztem |
|---|---|---|
| Légzéstechnikák (84) | `src/data/breathwork/*.ts`, `taxonomy.ts` | Szkripttel mind a 84 adatlap: ritmus, tartások, légzésszám, kockázati jelölők, stopszabály, víz és vezetés, várandósság, epilepszia, zöldhályog |
| Meditációk (118) | `src/data/meditations/*.ts`, `taxonomy.ts` | Szkripttel mind a 118: trauma, tolerancia-ablak, földelő alternatíva, pszichiátriai kizárás, kezdő akadályok |
| Ászanák (164) | `src/data/asanas/*.ts` | Szkripttel mind a 164: fordított helyzetek és zöldhályog, porckorong, éles fájdalom, kellékek; kézzel a lótusz és a vállállás |
| Mantrák (77) | `src/data/mantras` | Egészségi ígéretek (nincs) |
| Légzésütemező | `src/components/breath-pacer.tsx`, `legzestechnikak/[slug]/page.tsx` | Alapértékek, időtartamok, tartások, figyelmeztetések sorrendje |
| Ajánlók és eszközök | `legzestechnikak/browser.tsx`, `meditaciok/browser.tsx`, `lib/asana-planner.ts`, `components/plan-view.tsx`, `lib/lifestyle-compass.ts`, `components/start-guide.tsx` | Állapot szerinti ajánlás, panaszszűrés, biztonsági keret |
| Levelek és tréning | `lib/intro-letters.ts` (16 levél), `lib/training-path.ts`, `lib/trainings.ts`, `elo-esemenyek/trening/[id]/page.tsx` | Stopszabályok, ígéretek, légzési utasítások |
| Közösség | `lib/community.ts` | Mesterkurzus-ígéretek |
| Blog | DB `blog_posts` (1 közzétett, 2 piszkozat), `docs/blog-piszkozatok/` | Biztonsági keret, állítások |
| Jogi és módszertani | `aszf/page.tsx`, `tudastar/modszertan/page.tsx`, `data/encyclopedia-basics.ts` | Orvosi felelősségkizárás |
| Egyéb | `kviz/jelenlet/page.tsx` (noindex) | Idegrendszeri állítások |

---

## 1. Bizottsági pontszámok

| Kategória | Pont (1-10) | Indoklás egy mondatban |
|---|---|---|
| Gyakorlásbiztonság | **7** | Az adatlapok kockázati rendszere kiemelkedő, de az ütemező és az állapot-ajánló kikerülheti a saját adatlapok adagolási korlátait. |
| Kontraindikációk és orvosi/jogi keret | **8** | 84/84 légzés-, 118/118 meditáció- és 164/164 ászana-adatlapon van szintezett ellenjavallat; az ÁSZF és a módszertani oldal korrekt; a tervező panaszlistája szűk. |
| Idegrendszeri pontosság | **8** | A CO₂, a hipokapnia, az agyi érszűkület és a polivagális elmélet vitatottsága szakszerűen szerepel; néhány marketing-mondat („mindig segít”, „lélegezz mélyen”) ellentmond ennek. |
| Jógaanatómia | **8** | A lótusz a csípő kifelé forgatásából indul, minden fordított helyzetnél szerepel a zöldhályog, a vállállás takarós; az általános „éles fájdalom = stop” szabály nem minden felületen látszik. |
| Légzés- és meditációs pedagógia, hagyomány | **7** | A hagyományhűség és a forrásolás magas szintű; a tolerancia-ablak és a földelő alternatíva rendszerszinten hiányzik. |
| Interaktív eszközök és UX-biztonság | **6** | Az ütemező nyilatkozata jó, de az időtartama nem függ a technikától, és az alap szintű adatlapokon a kontraindikáció az ütemező alatt van. |

---

## 2. Vörös zászlók (azonnali javítást igényel)

1. **🔴 A légzésütemező túllépi a saját adatlap adagolási korlátját.** A 4-7-8 légzésnél az adatlap szerint „Ne végezz 8 körnél többet egyszerre”, és kezdőknek 4 kört ajánl. Az ütemező alapból 3 percig fut (kb. 9,5 kör), 10 perces módban kb. 32 kört vezet, minden körben 7 másodperces tartással. Ugyanez a minta enyhébben 12 további technikánál is előfordul (oroszlánlégzés: 3 ismétlés helyett 26-86).
2. **🔴 A „Hogy vagy most?” állapot-ajánló magas kockázatú hiperventillációs és katarzis-technikákat listáz érzelmileg sérülékeny állapotokra.** A „Elfojtott feszültség” állapotban szerepel a Wim Hof-módszer és az alkaline breathing (mindkettő „magas”). A „Tompa, lefagyott” meditációs állapotban, amelynek a saját figyelmeztetése disszociációt említ, szerepel az Osho dinamikus, az Osho csakralégzés és az Osho misztikus rózsa (mindhárom „magas”).

---

## 3. Részletes találatok

### 3.1 [Interaktív eszközök · Légzés | 🔴] Az ütemező időtartama nem függ a technika adagolásától

- **Hely:** `src/components/breath-pacer.tsx:10` és `:27`, `src/data/breathwork/klinikai.ts:323`, `:329`
- **Eredeti kód/szöveg:**
  ```ts
  const MINUTES = [1, 3, 5, 10] as const;
  const [minutes, setMinutes] = useState<(typeof MINUTES)[number]>(3);
  ```
  > „Ne végezz 8 körnél többet egyszerre.” · „4 kör gyorsabb számolással, ülve.” (4-7-8 légzés)
- **Szakmai és biztonsági elemzés:** Az ütemező mindegyik technikánál ugyanazt a négy időtartamot kínálja, 3 perces alapértékkel. A 4-7-8 légzés egy köre 19 másodperc, ezért a felhasználó az alapbeállítással is túllépi az adatlapon írt legfeljebb 8 kört; 10 percnél négyszeresen. A klasszikus forrás (Weil) is 4 körrel kezd, és a tartás hipoxiás és vagális hatása miatt kezdőknél ájulásérzést okozhat, főleg fekve, elalvás előtt, ahol senki nem figyel. A légzés- és meditációs mester és az idegtudós egybehangzó véleménye: egy önálló otthoni eszközben az adagolás a legfontosabb biztonsági paraméter, és ennek technikánként kell érvényesülnie. Lásd a 4.1 mátrixot a további 12 eltérésért.
- **Lektorált, javasolt megoldás:** Legyen a `BreathRhythm` típusban technikánkénti `maxCycles` vagy `maxMinutes` és `defaultMinutes` mező. Az ütemező csak az ennél nem hosszabb időket kínálja, vagy körszámban fusson. A 4-7-8-nál: alapból 4 kör, legfeljebb 8, utána automatikus leállás ezzel a szöveggel: „Elérted az ajánlott 4 kört. Lélegezz most néhány percig természetesen.” Az ellenőrző szkript (`check-breathwork.ts`) vizsgálja, hogy a `maxCycles × ciklusidő` ne lépje túl a `practice.beginner` értékét.

### 3.2 [Pedagógia · Trauma · UX | 🔴] Az állapot-ajánló magas kockázatú technikát kínál érzelmi állapotokra

- **Hely:**
  - `src/app/(site)/legzestechnikak/browser.tsx:62-74`;
  - `src/data/breathwork/taxonomy.ts:290-296`;
  - `src/data/breathwork/katarzis.ts:17`, `:97` (alkaline breathing, Wim Hof: `states: ["elfojtott"]`);
  - `src/data/meditations/taxonomy.ts:251-257`;
  - `src/data/meditations/osho.ts` (`osho-dinamikus`, `osho-csakra-legzes`, `osho-misztikus-rozsa`: `states` tartalmazza a `befagyott` állapotot).
- **Eredeti kód/szöveg:**
  ```ts
  (!f.allapot || c.states.includes(f.allapot)) &&
  // Állapot szerinti ajánlásnál a kíméletesebb, egyszerűbb technikák kerülnek előre.
  ```
  > „erőteljesebb formában aktív, alkalizáló vagy összekapcsolt légzés, kizárólag biztonságos keretben.”
  > „enyhébb esetben aktív, katarzis-alapú gyakorlatok.” (Tompa, lefagyott, elfojtott)
- **Szakmai és biztonsági elemzés:** Az ajánló azt kérdezi: „Hogy vagy most?”. Aki erre a kérdésre válaszol, éppen benne van az állapotban: elfojtott dühvel, sírással, lefagyással, testtől való elszakadással. A traumaérzékeny gyakorlat alapelve, hogy ilyenkor a tolerancia-ablakba visszahozó, szabályozó (lassú, földelő, nyitott szemű, mozgásos) eszköz jön először. Az intenzív, hipokapniát vagy katarzist kiváltó módszer ezt az ablakot tovább szűkítheti: disszociációt, pánikot, tetániát okozhat. A rendezés a kíméletesebbet előre teszi, és a kártyán ott a „magas” jelölés, de a találatok között a magas kockázatú tétel így is ott van, egy kattintásra. Az idegtudós és az életmódorvos szerint ez a felület önkezelési ajánlásként hat, ezért itt nem elég a jelölés.
- **Lektorált, javasolt megoldás:** Állapot szerinti szűrésnél a `cautionLevel === "magas"` tételek ne jelenjenek meg. A „fokozott” tételek külön, összecsukott blokkba kerüljenek ezzel a felirattal: „Ezek erősebb hatásúak: csak akkor, ha már jól ismered őket, és nem vagy most túlterhelt állapotban.” A `STATES.elfojtott.direction` második felét („erőteljesebb formában…”) tegyük át a `caution` mezőbe. A `befagyott` állapotból vegyük ki a három Osho-technikát; ott a földelő, mozgásos (sétáló meditáció, zhan zhuang, baduanjin) gyakorlatok maradjanak.

### 3.3 [UX-biztonság | 🟠] Alap szintű adatlapon az ütemező a kontraindikáció előtt áll

- **Hely:** `src/app/(site)/legzestechnikak/[slug]/page.tsx:149`, `:275-278`, `:332`; `src/components/breath-pacer.tsx:254-260`
- **Eredeti kód/szöveg:**
  ```tsx
  const safetyFirst = b.contraindications.level !== "alap";
  {safetyFirst && <SafetyBlock b={b} />}
  <BreathPacer steps={r.steps} />
  ...
  {!safetyFirst && <SafetyBlock b={b} />}
  ```
  > „Elolvastam az adatlap kontraindikációit, egyik kizáró ok sem vonatkozik rám…”
- **Szakmai és biztonsági elemzés:** A 45 alap szintű technika között ott a 4-7-8 is, amelynek 7 másodperces tartása és saját ellenjavallatai vannak (magas vérnyomás, szívbetegség, várandósság, pánik). Ezeken az oldalakon az ellenjavallatok az ütemező alatt, a lap alján vannak. A nyilatkozat így olyasmit igazoltat, amit a felhasználó az oldal sorrendje miatt jellemzően nem olvasott el.
- **Lektorált, javasolt megoldás:** Minden adatlapon, ahol ütemező van, egy rövid, legfeljebb 3 tételes kivonat álljon közvetlenül az ütemező fölött (a `contraindications.items` első tételei), és egy belső link a teljes biztonsági blokkra. Tartást tartalmazó ritmusnál (`steps` között `bent` vagy `kint`) mindig a `safetyFirst` elrendezés legyen.

### 3.4 [Légzés · Interaktív eszközök | 🟠] Haladó (4-es nehézségű) technikához ütemező, 10 perces móddal

- **Hely:** `src/data/breathwork/kundalini.ts:157` (`egyperces-legzes`, `difficulty: 4`, `pacer: true`)
- **Eredeti szöveg:** a nehézségi skála leírása: „Haladó: Intenzív hatású: tapasztalt oktató, fokozatos felépítés és a kizáró okok átgondolása szükséges.”; az ütemező 5-5-5 ritmusa 10 percen át 40 tartást jelent.
- **Elemzés:** Az adatlap saját szintleírása oktatót kér, a felület mégis önálló, időzített gyakorlást kínál, az adatlap kezdő ajánlásánál (3 perc) hosszabb opciókkal.
- **Javaslat:** 4-es nehézségtől ne legyen ütemező, vagy csak a kezdő ajánlás hosszáig (itt 3 perc), a „Haladó” jelölés megismétlésével a nyilatkozatban.

### 3.5 [Pedagógia · Neuro | 🟠] A közzétett blogcikk biztonsági kerete hiányos, egy ajánlása ellentmond az adatlapnak

- **Hely:** DB `blog_posts`, `slug = 'hogyan-kezdj-el-meditalni'` (az egyetlen közzétett cikk)
- **Eredeti szöveg:**
  > „Ez egy jól alátámasztott, biztonságos eszköz a figyelem és a stressz kezeléséhez.”
  > „Ilyenkor az ego első hadurával állsz szemben… Ekkor nem venni túl komolyan a gondolataidat és az érzéseidet, és egyszerűen tovább ülni.”
  > „Testpásztázás: … Jó, ha a gondolataid nagyon pörögnek…” · „Szorongás esetén … rövidebb, nyitott szemű gyakorlás vagy a testpásztázás jobb kezdés.”
- **Elemzés:**
  - A cikkből hiányzik minden kizáró ok és stopszabály, pedig a két piszkozat tartalmaz ilyet.
  - Az „egyszerűen tovább ülni” utasítás jó a hétköznapi késztetésekre. Kivételt viszont nem tesz a felszínre törő erős érzelemre, a pánikra és a traumaemlékre. Ezeknél a helyes lépés a szemnyitás, a földelés és szükség esetén a gyakorlás abbahagyása (Britton és mtsai, 2017, PLoS One: nemkívánatos meditációs élmények).
  - Az oldal saját testpásztázás-adatlapja (`src/data/meditations/szekularis.ts`, `body-scan`) szerint traumában és egészségszorongásban a testérzetek figyelése felkavaró lehet, a cikk mégis szorongásra ajánlja kezdésnek.
  - A „hadúr” metafora a hangnem-útmutató földelt, nem misztifikáló elvével is ütközik.
- **Javaslat:**
  - Új szakasz: „Mikor állj meg?”. Szövege: „Ha meditáció közben erős félelem, pánik, régi emlékek vagy a testedtől való elszakadás érzése jön, nyisd ki a szemed, érezd a talpadat a földön, nézz körül, és nevezz meg magadban öt tárgyat. Ha nem múlik, hagyd abba, és sétálj egyet. Ha ez rendszeresen előfordul, kérj segítséget szakembertől.”
  - A szorongásnál ajánlott kezdés legyen „rövid, nyitott szemű gyakorlás, külső horgonnyal (hangok, a talp érzése)”, a testpásztázás kerüljön ki.
  - A „biztonságos eszköz” helyett: „a legtöbb ember számára biztonságos eszköz”.
  - A „hadúr” mondat helyett: „Ez az első nagy próba: a sürgetőnek tűnő gondolat.”

### 3.6 [Neuro · Életmódorvoslás | 🟠] Abszolút ígéretek és túllégzést kiváltó utasítás a tréning szövegében

- **Hely:** `src/lib/training-path.ts:26`, `:62`; `src/app/(site)/elo-esemenyek/trening/[id]/page.tsx:148`; `src/lib/intro-letters.ts:631`
- **Eredeti szöveg:**
  > „Biztonságos, egyszerű légzés, amely bármikor és bárhol segít, a stresszes helyzetekben is. Megtanulod, hogyan lélegezz **mélyen** és nyugodtan…”
  > „egy biztonságos légzést, amely a stresszes helyzetekben is **mindig** segít”
- **Elemzés:**
  - A „mindig” és a „bármikor és bárhol” nem igazolható. Az életmódorvos szerint ez gyógyulási ígérethez közelít, és szorongó résztvevőben kudarcélményt kelthet, ha egyszer nem hat.
  - A „lélegezz mélyen” utasítás stresszben a nagy légvételt erősíti. Ez épp a hipokapnia és a szédülés felé visz, a lassú, kis térfogatú, hosszabb kilégzésű légzéssel szemben. Az oldal saját enciklopédiája is így írja: „A légzés legyen puha és csendes, ne mély és erőltetett.” (`intro-letters.ts:364`).
- **Javaslat:**
  - „Egy egyszerű, biztonságos légzés, amelyet a legtöbb stresszes helyzetben használhatsz. Megtanulod, hogyan lélegezz lassan, könnyedén, hosszabb kilégzéssel, a nyak és a váll megfeszítése nélkül.”
  - A „mindig segít” helyett: „a stresszes helyzetekben is jól használható”.

### 3.7 [Anatómia | 🟠] „Biztonságos lótuszülés mesterkurzus”: a cél nem mindenkinek elérhető

- **Hely:** `src/lib/community.ts:84`, `:118-119`; `src/lib/intro-letters.ts:548`
- **Eredeti szöveg:**
  > „Biztonságos lótuszülés mesterkurzus” · „Lépésről lépésre, a térd és a csípő védelmével haladunk a lótuszülés felé.”
- **Elemzés:**
  - A funkcionális anatómus szerint a teljes lótusz feltétele a csípő nagy kifelé forgatása. Ennek határát gyakran a csontos szerkezet szabja meg (a vápa állása, a combnyak elfordulása), nem a nyújtás, így egyeseknél gyakorlással sem érhető el térdcsavarás nélkül. Az oldal saját adatlapja (`ulo.ts`, `padmasana`) helyesen írja: „ha ez hiányzik, a térd fizeti meg az árát”.
  - A „biztonságos” jelző a célt ígéri, nem a folyamatot, és teljesítménykényszert kelthet.
- **Javaslat:**
  - Átnevezés: „Lótuszülés mesterkurzus, a térd és a csípő védelmével”.
  - A leírás kiegészítése: „Van, akinek a csípője felépítése nem engedi a teljes lótuszt. Neki a fél lótusz vagy a kényelmes ülés a biztonságos végpont, és ez ugyanolyan jó meditációs ülés.”
  - A kurzusban legyen kötelező stopszabály: térdfájdalom esetén azonnal abbahagyni.

### 3.8 [Anatómia · Orvosi | 🟠] Az ászanatervező panaszlistája szűk, a porckorongsérv egy szinten van a derékfájással

- **Hely:** `src/lib/asana-planner.ts:63-72`, `:199-203`
- **Eredeti kód:**
  ```ts
  { id: "derek", label: "Derékfájás, porckorongsérv" },
  ...
  if (hit.includes("vernyomas") || a.caution === "fokozott" || a.difficulty >= 3) return { ok: false, notes: [] };
  ```
- **Elemzés:**
  - A heveny, kisugárzó fájdalommal, zsibbadással vagy izomgyengeséggel járó porckorongsérv orvosi kivizsgálást igényel. Ilyenkor a terhelt előrehajlás (például álló előrehajlás) alap szinten is ronthat, a tervező pedig az alap szintű „derék” kockázatú helyzeteket csak módosítási tanáccsal hagyja benne.
  - Nincs jelölőnégyzet szívbetegségre, csontritkulásra, friss műtétre és epilepsziára, pedig az adatlapok ezeket kizáró okként használják (például a vállállásnál a csontritkulást).
- **Javaslat:**
  - A „Derékfájás” és a „Friss vagy kisugárzó fájdalmú porckorongsérv” legyen két külön tétel. A második válasznál, a várandóssághoz hasonlóan, ne készüljön terv, hanem ez az üzenet jelenjen meg: „Kisugárzó fájdalom, zsibbadás vagy gyengeség esetén előbb orvosi kivizsgálás kell.”
  - Új tételek: „Szív- és érrendszeri betegség”, „Csontritkulás”, „Friss (6 hónapon belüli) műtét”. A szűrés vegye ki az előrehajló csavarást, a nagy erőkifejtést és a fej szív alá kerülését.

### 3.9 [Pedagógia · Neuro | 🟠] A tolerancia-ablak és a földelő alternatíva rendszerszinten hiányzik

- **Hely:**
  - a „toleranciaablak” fogalom 0 találat a teljes forrásban;
  - 87/118 meditációs adatlapon nincs földelő alternatíva (nyitott szem, külső horgony, talp);
  - `src/lib/intro-letters.ts:436-444` (a 14. levél akadálylistája);
  - `src/data/encyclopedia-basics.ts:75`.
- **Eredeti szöveg:**
  > „Viszketés, zsibbadás… Nyugtalanság, unalom… Álmosság… Egyik sem jelenti azt, hogy rosszul csinálod. Ezek a gyakorlás részei.”
- **Elemzés:** A 14 napos bevezető a legtöbb ember első önálló meditációs tapasztalata. A kezdő akadályok közül a gyakori testi és figyelmi jelenségek szerepelnek benne, az erős érzelmi elárasztás nem. A trauma pedig a gyakorlók egy kisebb, de nem elhanyagolható részét érinti. Az „Ezek a gyakorlás részei” zárómondat erős érzelemnél a kitartásra biztathat, holott ott a szabályozás a helyes lépés. A kockázatos meditációs adatlapok kiválóan kezelik ezt (például a testpásztázás, az MBSR, a vipasszaná), az általános bevezető szövegek viszont nem.
- **Javaslat:**
  - A 14. levél listája egy új tétellel bővüljön: „Erős érzelem, félelem, régi emlékek: nyisd ki a szemed, érezd a talpad és az ülésed, nézz körül. Ha nem csillapodik, hagyd abba a mai gyakorlást, és mozogj egy kicsit. Ez nem kudarc, hanem jó önszabályozás.”
  - Az `encyclopedia-basics.ts` meditációs „Mit érdemes tudni kezdés előtt?” blokkjába kerüljön egy mondat a tolerancia-ablakról. Szövege: „A gyakorlás akkor jó, ha közben elég nyugodt maradsz ahhoz, hogy figyelni tudj; ha elsodor a feszültség vagy kiürülsz, válts nyitott szemű, mozgásos vagy külső horgonyú gyakorlásra.”
  - Ugyanez a blokk kerüljön a meditációs adatlapok sablonjába is (`meditaciok/[slug]/page.tsx`), az összes adatlap egyedi bővítése nélkül.

### 3.10 [UX-biztonság | 🟡] Az ütemező nyilatkozata nem említi a testhelyzetet

- **Hely:** `src/components/breath-pacer.tsx:256-260`
- **Eredeti szöveg:** „…nem vízben, nem járművezetés közben gyakorlok.”
- **Elemzés:** A tartásos ritmusoknál (4-7-8, dobozlégzés, váltott orrlyukas légzés tartással) kezdőknél szédülés jelentkezhet. Állva ez eleséshez vezethet. A 4-7-8 adatlap ezt jelzi („első alkalommal ülve”), a nyilatkozat nem.
- **Javaslat:** „…nem vízben, nem járművezetés közben, hanem ülve vagy fekve gyakorlok.”

### 3.11 [Interaktív eszközök | 🟡] Az ütemező rögzített tempója eltér az adatlapok kezdő ajánlásától

- **Hely:** `src/data/breathwork/klinikai.ts:276` (4-7-8: „a számolás tempója egyénileg gyorsítható”), `:164` (dobozlégzés: „3 másodperces fázisok”; az ütemező lépései 4 másodpercesek)
- **Elemzés:** A kezdő ajánlás rövidebb fázisokat kér, az ütemező a hosszabbat vezeti, és tempóváltásra nincs lehetőség.
- **Javaslat:** Tempóválasztó (például „lassabb / alap / gyorsabb”, az arány megtartásával) vagy az ütemező lépései igazodjanak a `practice.beginner` értékhez.

### 3.12 [Neuro | 🟡] A polivagális modell egy helyen fenntartás nélkül szerepel

- **Hely:** `src/data/meditations/taxonomy.ts:255`
- **Eredeti szöveg:** „A polivagális modell szerint a dorzális vagális »lefagyásból« a szimpatikus mobilizáción át vezet az út a nyugodt jelenlét felé.”
- **Elemzés:** A légzési (`szomatikus.ts:40`) és a meditációs (`szekularis.ts:509`) adatlapok helyesen jelzik, hogy az elmélet egyes élettani állításai vitatottak (Grossman 2023). Itt ez a fenntartás hiányzik, és a mondat az ajánló indoklásaként, tényként jelenik meg.
- **Javaslat:** „A polivagális modell, egy népszerű, de élettani részleteiben vitatott klinikai keret szerint…”

### 3.13 [Anatómia · Hagyomány | 🟡] Vállállás és menstruáció

- **Hely:** `src/data/asanas/fekvo.ts:74`
- **Eredeti szöveg:** „Zöldhályog, magas vérnyomás, szívbetegség, menstruáció alatt (egyes hagyományok szerint) kerüld.”
- **Elemzés:** Az orvosi ellenjavallatok közé keveredik egy bizonyíték nélküli hagyományos ajánlás. Az életmódorvos szerint ez külön kezelendő.
- **Javaslat:** Két külön tétel: „Zöldhályog, magas vérnyomás, szívbetegség esetén kerüld.” és „Menstruáció alatt egyes hagyományok kerülik; orvosi ellenjavallat nincs, döntsd el a közérzeted szerint.”

### 3.14 [Anatómia · UX | 🟡] Az ászana-adatlapokon nem látszik az általános fájdalom-stopszabály

- **Hely:** `src/app/(site)/asanak/[slug]/page.tsx:431` (csak felelősségkizárás); a szabály szövege: `src/data/encyclopedia-basics.ts:150`; a 164 adatlapból 33 említi az éles vagy szúró fájdalmat
- **Elemzés:** A tervező lapja (`plan-view.tsx:91`) tartalmazza a stopszabályt („Ami fáj, szédít vagy elakasztja a légzésed, azt hagyd ki”), az egyes adatlapok nem. Önálló gyakorlásnál a nyúlás és az éles fájdalom megkülönböztetése az egyik legfontosabb tudnivaló.
- **Javaslat:** Az adatlap biztonsági blokkjába egy állandó sor: „A nyúlás tompa, egyenletes húzásérzet. Éles, szúró, nyilalló vagy ízületi fájdalomnál, zsibbadásnál azonnal lépj ki a helyzetből.”

### 3.15 [Pedagógia | 🟡] Vegyes üzenet a vezetés közbeni légzésről

- **Hely:** `src/lib/intro-letters.ts:342`; `src/components/breath-pacer.tsx:256-257`
- **Eredeti szöveg:** „Ezt bármikor használhatod a hétköznapokban is: egy nehéz beszélgetés előtt, dugóban, vagy lefekvés előtt.”
- **Elemzés:** A 4:6 arányú, tartás nélküli légzés vezetés közben is ártalmatlan, a nyilatkozat viszont általánosan tiltja a járművezetés közbeni gyakorlást. A kettő együtt bizonytalanságot kelt, mi szabad.
- **Javaslat:** A levélben: „dugóban, nyitott szemmel, a számolás nélküli könnyed változatban”. A Tudástár alapszövegében pedig egy mondat: „Vezetés közben csak a tartás nélküli, lassú légzés használható, figyelemelterelés nélkül.”

### 3.16 [Neuro · Terminológia | 🟡] A Jelenlét-kvíz túlzó állítása és gyakorlatnevei

- **Hely:** `src/app/(site)/kviz/jelenlet/page.tsx:18`, `:39`, `:52-60` (noindex, de elérhető)
- **Eredeti szöveg:** „Mert a légzés az egyetlen olyan autonóm folyamat, amelyet tudatosan is befolyásolni tudsz.”
- **Elemzés:** A pislogás, a nyelés és részben a záróizmok is akaratlagosan befolyásolhatók. Az oldal „fiziológiai sóhaj” alakot használ, az enciklopédia „fiziológiás sóhajt”. A kvíz gyakorlatneveket is közöl (Ánápánaszati, Bhramari), ami a tananyag nyilvános gyakorlatnév-tilalmával ütközik, ha az oldal a megszűnt tagi felület maradványa.
- **Javaslat:** „…a légzés az a létfontosságú autonóm folyamat, amelyet a legkönnyebben, bármikor tudatosan is alakíthatsz.” Ha a kvíz már nem használt, irányítsuk át a Tudástárra.

### 3.17 [Neuro | 🟡] Kihasználatlan lehetőség: az „több oxigén” mítosz cáfolata

- **Hely:** `src/data/encyclopedia-basics.ts:16` (a hiperventilláció és az agyi érszűkület jól le van írva); a Bohr-hatás 0 találat
- **Elemzés:** A tartalom helyes, de nem mondja ki: a gyors, mély légzés nem juttat több oxigént az agyba; a vér oxigéntelítettsége nyugalomban amúgy is közel 100%, az alacsony CO₂ (a Bohr-hatás miatt) a hemoglobin oxigénleadását is rontja. Ez a legelterjedtebb tévhit az élénkítő légzésekről.
- **Javaslat:** Egy mondat az alapszövegbe: „A gyors légzés nem juttat több oxigént az agyba: a vér nyugalomban is szinte teljesen telített, a kifújt szén-dioxid hiányában pedig a hemoglobin nehezebben adja le az oxigént (Bohr-hatás), az agyi erek szűkülnek.”

---

## 4. Kontraindikációs és terminológiai mátrix

### 4.1 Ütemező kontra adatlap: adagolási eltérések (mind a 40 ütemezős technika ellenőrizve)

Számítás: ciklusidő a `rhythm.steps` összegéből; körszám = idő / ciklusidő. A „korlát” a `practice.beginner` mező vagy egy kifejezett kontraindikáció.

| # | Technika | Szint | Ciklus | 3 perc (alap) | 10 perc | Adatlap korlátja | Súlyosság |
|---|---|---|---|---|---|---|---|
| 47 | 4-7-8 légzés | alap, d2, 7 s tartás | 19 s | 9,5 kör | 31,6 kör | „4 kör”, „ne végezz 8 körnél többet” | 🔴 |
| 25 | Oroszlánlégzés | alap, d1, erőteljes kilégzés | 7 s | 26 | 86 | „3 ismétlés” | 🟠 |
| 26 | Egyperces légzés | fokozott, **d4**, tartás | 15 s | 12 | 40 | „3 perc”, haladó szint | 🟠 |
| 3 | Nádí sódhana tartással | fokozott, d3 | 32 s | 5,6 | 18,8 | „5-10 kör” | 🟡 (10 percnél túllépi) |
| 84 | Belégzőizom-edzés (IMT) | alap, d2 | 5 s | 36 | 120 | „30 légvétel”, eszközzel | 🟠 (eszköz nélkül értelmetlen, túledzés) |
| 44 | Fiziológiás sóhaj | alap, d1 | 9 s | 20 | 67 | „1-3 sóhaj, vagy 2-3 perc” | 🟡 |
| 7 | Bhrámarí | alap, d1 | 12 s | 15 | 50 | „5-7 kör” | 🟡 |
| 8-10 | Szítalí, szítkárí, kákí mudrá | alap, d1 | 10 s | 18 | 60 | „8-10 kör” | 🟡 |
| 11 | Szúrja bhédana (élénkítő) | alap, d2 | 10 s | 18 | 60 | „10 kör (2-3 perc)” | 🟡 (vérnyomás) |
| 21 | Udgíth pránájáma | alap, d1 | 16 s | 11 | 37,5 | „5 kör” | 🟡 |
| 40 | Nogare | alap, d1 | 9 s | 20 | 67 | „3-5 légzés” | 🟡 |
| 59 | VOO-hanglégzés | alap, d1 | 11 s | 16 | 55 | „3-5 ismétlés” | 🟡 |
| 65 | Alexander suttogott „á” | alap, d1 | 10 s | 18 | 60 | „5 ismétlés” | 🟡 |
| 45 | Dobozlégzés | alap, d2 | 16 s | 11 | 37,5 | „3 mp-es fázisok, 2-3 perc” | 🟡 (tempó) |

A többi 26 ütemezős technika adagolása (például koherens légzés, megnyújtott kilégzés, rekeszlégzés) összhangban van a 3 perces alapértékkel.

### 4.2 Kockázati jelölők lefedettsége (szkriptes ellenőrzés)

| Ellenőrzés | Eredmény | Megjegyzés |
|---|---|---|
| Hiperventillációs hatású technika `hiperventillacio` kockázat nélkül | 0 | ✅ |
| `hiperventillacio` kockázat epilepszia nélkül | 0 | ✅ A közös figyelmeztetés tartalmazza |
| Fordított ászana zöldhályog nélkül | 0 / 15 | ✅ |
| Magas kockázatú légzés ütemezővel | 0 / 14 | ✅ |
| Gyors (≥ 15/perc) ütemezett ritmus | 0 | ✅ |
| Tartásos ritmus `visszatartas` kockázat nélkül | 6 (viloma, Tohei, dobozlégzés, **4-7-8**, háromszög, taktikai) | 🟡 rövid tartások, kivéve a 4-7-8 (7 s): ott javasolt a jelölő |
| Tartásos vagy hiperventillációs technika `viz` jelölő nélkül | 13 (például nádí sódhana, bahja pránájáma, Buteyko, lépcsőzetes visszatartás) | 🟡 A lépcsőzetes visszatartás szövegében szerepel a víz, a többinél a `viz` jelölő javasolt, ha a tartás ≥ 8 s, vagy hipoxiát cél |
| Fokozott vagy magas szint várandóssági említés nélkül | 4 (plávini, kévala kumbhaka, ACBT, bioenergetikai légzés) | 🟡 Plávini és bioenergetikai légzés: kiegészítendő |
| Meditáció trauma-említéssel | 29 / 118 | A kockázatosaknál megvan; a tolerancia-ablak 0 (lásd 3.9) |
| Intenzív vagy magas meditáció trauma-említés nélkül | 12 (például tummo, tögal, krija-jóga, Osho Nataradzs, Gourishankar, Mandala) | 🟠 Az intenzív jelölésű tételeknél kötelező lenne |
| Ászana: éles fájdalom említése | 33 / 164 | 🟡 lásd 3.14 |

### 4.3 Állapot-ajánló: tiltandó párosítások

| Állapot | Jelenleg listázott magas kockázatú tétel | Javaslat |
|---|---|---|
| Elfojtott feszültség (légzés) | Wim Hof-módszer, alkaline breathing | Állapotszűrésnél ne jelenjen meg |
| Tompa, lefagyott (meditáció) | Osho dinamikus, Osho csakralégzés, Osho misztikus rózsa | Ki az állapotból; földelő, mozgásos gyakorlatok maradnak |
| Fáradtság (légzés) | kapálabhátí, bhasztriká, tűzlégzés, ágyúlégzés (fokozott) | Maradhat, de fokozott blokkban, „magas vérnyomás, szívbetegség, várandósság, epilepszia esetén nem” sorral |
| Pánikközeli állapot | csak alap szintű tételek | ✅ Mintaszerű |

### 4.4 Szószedet

| Jelenlegi alak | Javasolt egységes alak | Szakmai indoklás |
|---|---|---|
| fiziológiai sóhaj (kvíz, `blog-links.ts`, blogpiszkozat) / fiziológiás sóhaj (enciklopédia) | **fiziológiás sóhaj** | Az enciklopédia, az adatlap és a slug ezt használja; a magyar szakirodalom „fiziológiás” melléknévvel él (fiziológiás sóoldat). |
| vipasszana (`szekularis.ts:83`, `:192`, `:201`) / vipasszaná | **vipasszaná** | Páli vipassanā, hosszú záró á; a Théraváda adatlapok így írják. |
| drishti (adatlap felirata: „Tekintet (drishti)”) | **dristi** | A dr̥ṣṭi a magyar tudományos átírásban dristi (a ṣ → s); a „sh” angol átírás, a projekt máshol következetesen magyar átírást használ (savászana, nádí). |
| Kájánupassaná (`CLAUDE.md`) / kájánupasszaná (adat) | **kájánupasszaná** | Páli kāyānupassanā; magyar átírásban a kettőzött ss → ssz. |
| Kundalini (Osho-tételek) / kundaliní | **kundaliní**; az Osho-módszer tulajdonneve maradhat „Osho Kundalini” | A szanszkrit kuṇḍalinī hosszú záró í; tulajdonnév (márkanév) eredeti alakban marad. |
| pránájáma / „Pranayama” (forráscímekben) | **pránájáma**; a forráscím eredeti angol alakban maradhat | Következetes, helyes; csak a könyvcím angol. |
| kumbhaka / kumbhakával | **kumbhaka** (toldalékkal kumbhakával) | Helyes; a magyar toldalékolás nyújtja a véghangzót. |
| dháraná, dhjána, szamádhi | **változatlan** | Helyes és egységes (`hindu-joga.ts:8`, `:19`). |
| mudrá / mudra | **mudrá** (a „Mahamudra”, „Shambhavi Mudra” nemzetközi névként maradhat) | Szanszkrit mudrā, hosszú záró á. |
| szankalpa | **változatlan** | Helyes (saṅkalpa, rövid záró a). |
| előrehajlás (felületen) / `eloredoles` (technikai azonosító) | **előrehajlás**; az azonosító maradhat | A felületen már egységes; a régi azonosító nem látható. |

---

## 5. Erősségek (a bizottság szerint mintaszerű)

- A légzéstechnikák háromszintű óvatossági rendszere (`alap`, `fokozott`, `magas`) és hat egységes kockázati figyelmeztetése (`RISKS`) szakmailag pontos: a sekélyvízi ájulás, a hipokapnia, az agyi érszűkület és az epilepszia kiváltása helyesen szerepel.
- Magas kockázatú technikához nincs ütemező; gyors ütemű ütemező nincs.
- Az ütemező csak nyilatkozat után indul, magától leáll, és a stopszabály benne van („azonnal abbahagyom”).
- Pánikközeli állapotban kizárólag alap szintű, tartás nélküli technikák jelennek meg.
- A polivagális elmélet vitatottsága, a SOMA Breath és az intermittáló hipoxia megkülönböztetése, a Wim Hof-módszer oxigéntelítettségi adatai őszinték, bizonyítékszinttel.
- A lótuszülés adatlapja anatómiailag pontos (a forgás a csípőből jön, a térd nem forgatható), minden fordított helyzetnél szerepel a zöldhályog.
- A bevezető levelek első levele általános stopszabályt és orvosi egyeztetést ír elő, a légzésnapoknál a szédülés esetére visszalépést ad.
- Az Életmód-térkép forrásai valósak, gyógyulást nem ígér, függőségnél orvosi segítséget javasol.
- Az ÁSZF „nem egészségügyi szolgáltatás” szakasza és a Tudástár módszertani oldala jogilag és szakmailag korrekt.

## 6. Korlátok

- A vizsgálat statikus forráselemzés és szkriptes adatellenőrzés volt. Az élő tréning és a Skool-közösség tartalmát (videók, vezetett hanganyagok) nem láttam.
- A 118 meditáció, 84 légzéstechnika és 164 ászana minden mezőjét szkript vizsgálta; kézzel a kockázatos és a kezdőknek ajánlott tételeket olvastam végig.
- A hagyományhűséget forrásszinten (megnevezett szövegek, tanítók) ellenőriztem, eredeti szanszkrit vagy páli szöveggel nem vetettem össze.
