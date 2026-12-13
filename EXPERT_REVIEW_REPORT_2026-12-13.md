# Szakmai lektori jelentés: gyakorlásbiztonság, idegtudomány, jógaanatómia, pedagógia

> **Összefésülés (2026. december 13.):** ez a második, független lektori kör. Az élesített `claude/vibrant-franklin-yxh4jo` ágon párhuzamosan készült egy első kör (`EXPERT_REVIEW_REPORT.md`) saját javításokkal. Az összefésülésnél az ütemező az éles ág adagolási modelljét (`rhythm.dose`, haladó nyilatkozat a 4–5. nehézségnél) használja; az itt leírt `pacerCycles` / `pacerFastCount` mezők és a tartás nélküli mód ezért nem kerültek élesbe. A többi javítás (ülésbiztonsági blokk, levelek biztonsági lábléce, visszatartás-címkék, kockázati szintek, ellenőrző szabályok, terminológia, tananyag) megmaradt.

**Vizsgált ág:** `claude/festive-cray-fvoh1p` · **Dátum:** 2026. december 13. · **Mód:** csak olvasás (egyetlen forrásfájl sem módosult)

**Bizottság (egy személyben):** mesteri jógaoktató (E-RYT 500+) · jógaanatómiai specialista · légzés- és meditációs mester · életmódorvos · klinikai idegtudós

## Javítási állapot (2026. december 13., második kör)

Az összes 🔴 kritikus és 🟡 finomhangolási észrevétel javítva, a 🟠 fontos észrevételek közül mindaz, ami a repóban elvégezhető. A lenti 1–7. fejezet az **eredeti audit** állapotát rögzíti; a javítások tételes listája a **8. fejezetben** van.

| Terület | Audit | Javítás után |
| --- | --- | --- |
| Gyakorlásbiztonság és kockázatminimalizálás | 7/10 | **9/10** |
| Kontraindikációk és orvosi/jogi felelősségvállalás | 8/10 | **9/10** |
| Idegrendszeri és neurobiológiai pontosság | 6/10 | **8,5/10** |
| Jógaanatómiai és biomechanikai precizitás | 5/10 | **8/10** |
| Légzés-, meditációs pedagógia és tradicionális hitelesség | 7/10 | **8,5/10** |
| Interaktív eszközök és UX biztonsági kialakítás | 6/10 | **8,5/10** |
| **Átlag** | 6,5 | **8,6** |

Ellenőrzés: `check-breathwork` 84/0 hiba (6 új biztonsági szabállyal), `check-meditations` 118/0, `check-mantras` 77/0, `check-crosslinks` OK, `tsc --noEmit` és `eslint` hibátlan; az ütemezőt böngészőben is kipróbáltuk (4-7-8: a kontraindikációk az ütemező fölött, 4 kör után automatikus leállás, tartás nélküli és gyorsított változat helyes ritmussal; az egyperces légzésnél nincs ütemező; ülésbiztonsági blokk a zazen adatlapon).

A 10/10-hez hiányzó rész a repón kívül van: a Skool-videók, hanganyagok, a lótuszkurzus és az ászana-videótár a 7. fejezet listája szerint, valamint a belépési önértékelés tényleges beépítése a Skoolba.

---

## 0. A vizsgálat terjedelme és módszere

| Réteg | Fájlok | Mennyiség |
| --- | --- | --- |
| Légzéstechnikai Enciklopédia | `src/data/breathwork/*.ts`, `src/app/(site)/legzestechnikak/**` | 84 adatlap |
| Meditációs Enciklopédia | `src/data/meditations/*.ts`, `src/app/(site)/meditaciok/**` | 118 adatlap |
| Mantraenciklopédia | `src/data/mantras/*.ts`, `src/app/(site)/mantrak/**` | 77 adatlap (alacsony fizikai kockázat, csak terminológiai átnézés) |
| Interaktív eszközök | `src/components/breath-pacer.tsx`, `src/components/breath-rhythm.tsx`, `src/app/(site)/legzestechnikak/browser.tsx`, `src/components/quiz.tsx` | ütemező, ritmusjelző, állapot-ajánló, kvíz |
| Belső tananyag | `docs/tananyag.md` (a Skool-tananyag szakmai törzse) | 3 szakasz, 6 tréning/IP |
| Tananyag-kvíz | `src/app/(site)/kviz/jelenlet/page.tsx` | 6 kérdés |
| 14 napos e-mail bevezető | `src/lib/intro-letters.ts` | 15 levél |
| Blog-piszkozatok | `docs/blog-piszkozatok/01–03` | 3 cikk |
| Alapozó szövegek, jogi oldalak | `src/data/encyclopedia-basics.ts`, `src/app/(site)/aszf/page.tsx`, `rolam`, főoldal | |
| Ellenőrző szkriptek | `scripts/check-breathwork.ts` stb. | |

A 84 légzéstechnika ritmus-, nehézség-, kockázati és ütemező-adatait programmal kigyűjtöttük (tsx-szel, a `BREATHWORKS` tömbből), így az alábbi ütemező-elemzés minden technikára kiterjed.

**Nem vizsgálható (nincs a repóban):** a Skoolon lévő videók és hanganyagok, a *Biztonságos lótuszülés mesterkurzus* tartalma, az ászana-videótár, a recepttár, az élő alkalmak. Ezekre a 7. fejezet ad ellenőrzőlistát.

---

## 1. Szakmai bizottsági összefoglaló és értékelés

| Terület | Pontszám | Indoklás röviden |
| --- | --- | --- |
| Gyakorlásbiztonság és kockázatminimalizálás | **7/10** | Az enciklopédiák biztonsági rétege kiemelkedően alapos (egységes kockázati címkék, víz/vezetés tilalom, stop-szabályok). A **belső tananyag** viszont felügyelet nélküli online közegben olyan technikákat tanít, amelyeket a saját enciklopédia „magas kockázatú, felügyeletet igényel” kategóriába sorol. |
| Kontraindikációk és orvosi/jogi felelősségvállalás | **8/10** | Minden adatlapon van kontraindikáció és orvosi kizáró nyilatkozat; az ÁSZF „nem egészségügyi szolgáltatás” pontja jó. Hiányzik a belépéskori egészségügyi önértékelés (szűrés) a Skool-tananyag előtt, és az e-mail bevezetőben csak az első levél hordoz biztonsági láblécet. |
| Idegrendszeri és neurobiológiai pontosság | **6/10** | Az enciklopédia élettana (hipokapnia, agyi vazokonstrikció, Bohr-effektus árnyalt kezelése, polivagális elmélet vitatottságának jelzése) példás, **8–9/10** szintű. A belső tananyag és a kvíz azonban több neuro-mítoszt tartalmaz (agyfélteke-szinkronizáció, nádí = szimpatikus/paraszimpatikus, csakra = plexus/mirigy, prána = ATP, „a DMN teljes lecsendesítése”), ez húzza le az összpontszámot. |
| Jógaanatómiai és biomechanikai precizitás | **5/10** | Az ülőpózok (padmászana, szidhászana, vadzsrászana) 58 helyen szerepelnek, egységes ízületvédelmi útmutató nélkül; a lótuszülés-kurzus „biztonságos” ígérete nem támasztható alá a repóban. Az e-mail bevezető mozgásanyaga biztonságos, de hiányzik a csontritkulás/porckorongsérv módosítás. |
| Légzés-, meditációs pedagógia és tradicionális hitelesség | **7/10** | A fokozatosság, a kezdő/haladó bontás és az elakadások kezelése jó. A tananyagban jelöletlen hibrid protokollok (pl. „teljes fiziológiai sóhaj dupla antar és bahja kumbhakával”), a Sama Vritti és a dobozlégzés összemosása, valamint ezoterikus zárórituálék („szívcsakra-nyitás”, „harmadik szem csakra tisztítása”) gyengítik. |
| Interaktív eszközök és UX biztonsági kialakítás | **6/10** | Az ütemező kapuja (kötelező nyilatkozat, magas kockázatnál tiltás, automatikus leállás, csökkentett mozgás) jó alap. Súlyos hiba: az időtartam-választó nem technikára szabott (a 4-7-8 alapértelmezésben túllépi a saját adatlap 8 körös felső határát), a hosszabb tartások nem rövidíthetők, és „alap” szintnél a kontraindikációk az ütemező **alatt** jelennek meg, miközben a jelölőnégyzet azt állítja, hogy a felhasználó már elolvasta őket. |

**Összkép:** az enciklopédiák szakmailag a magyar nyelvű online tér legjobbjai közé tartoznak; a kockázat fő forrása **a belső tananyag és az enciklopédia közti ellentmondás**, valamint az ütemező néhány paramétere. A javítások többsége adat- és szövegszintű, gyorsan elvégezhető.

---

## 2. Kritikus biztonsági riasztások (Red Flags, azonnal javítandó)

| # | Riasztás | Hely | Kockázat |
| --- | --- | --- | --- |
| **RF-1** | Az IP 1 zárásaként **Alkaline breathing** szerepel, amelyet a saját enciklopédia „magas kockázatú, felügyeletet igényel” szintre sorol, és ütemezőt sem ad hozzá. | `docs/tananyag.md:49` vs. `src/data/breathwork/katarzis.ts:6` (level: `magas`, difficulty 4) | Felügyelet nélküli, otthoni hiperventiláció + kilégzés utáni tartás kezdőknél (9 hét gyakorlás után): ájulás, tetánia, epilepsziás roham, pánik; kádban/zuhany alatt végezve halálos. |
| **RF-2** | Az IP 3-ban **Osho csakra-meditáció** (a leírás alapján a Csakra Légzés: álló helyzetű, gyors, szájon át végzett légzés), amelyet az enciklopédia `magas` szintűnek jelöl. | `docs/tananyag.md:125`, `:144` vs. `src/data/meditations/osho.ts:284` (level `magas`), `:340` (testtartás: „Állás laza térdekkel”) | Állva végzett hiperventiláció: ájulás és elesés; disszociáció; kizáró okok szűrése nélkül. |
| **RF-3** | A 4-7-8 légzés ütemezője alapértelmezésben **3 percre** áll (kb. 10 kör), 5 perc is választható (kb. 16 kör), miközben az adatlap szerint kezdőknek legfeljebb 4 kör, és „Ne végezz 8 körnél többet egyszerre”. | `src/components/breath-pacer.tsx:10`, `:20` vs. `src/data/breathwork/klinikai.ts:323`, `:329` | Saját biztonsági szabály megsértése az eszköz által; szédülés, pánikra hajlamosaknál légszomj-élmény. |
| **RF-4** | „Alap” óvatossági szintű technikáknál a kontraindikációs blokk az ütemező, a tudományos rész és a javallatok **után** jelenik meg, de az ütemező jelölőnégyzete azt nyilatkoztatja: „Elolvastam az adatlap kontraindikációit”. | `src/app/(site)/legzestechnikak/[slug]/page.tsx:141`, `:267–277`, `:324`; `src/components/breath-pacer.tsx:152` | A felhasználó olyan szövegre tesz nyilatkozatot, amelyet nem látott; jogi és gyakorlati kockázat (pl. 4-7-8, dobozlégzés, taktikai légzés tartásai szívbetegségben). |
| **RF-5** | A **Sétáló légzésvisszatartás** adatlapja vízben „edző felügyeletével” megengedi a gyakorlást, haladó szinten pedig kerékpározás közben ajánl tartásokat; ez ellentmond a saját `viz` figyelmeztetésnek („Soha ne gyakorold vízben…”). | `src/data/breathwork/sport.ts:148`, `:159` | Hipoxiás eszméletvesztés vízben (sekélyvízi ájulás) és kerékpáron (bukás). |
| **RF-6** | Az „Elfojtott feszültség” állapot-ajánló a **Wim Hof** és az **Alkaline breathing** (mindkettő `magas`) adatlapjára is irányít; a meditációs „Tompa, lefagyott” állapot (amelynek leírása disszociatív tüneteket tartalmaz: „elszakadtság a testtől, semmit sem érzek”) Osho dinamikus, Csakra Légzés és Misztikus Rózsa (`magas`) gyakorlatokat ajánl. | `src/data/breathwork/katarzis.ts:17`, `:97`; `src/data/meditations/osho.ts:33`, `:296`, `:486`; `src/data/meditations/taxonomy.ts:253–258` | Érzelmileg terhelt, esetleg disszociatív felhasználó önkiválasztással intenzív katarzis- és hiperventilációs technikákhoz jut. |
| **RF-7** | A Skool-tananyag (heti 3–7 × 45–90 perces ülések, kumbhaka, Kapalabhati, Trataka, Osho-gyakorlat) elé **nincs belépési egészségügyi önértékelés**, és nincs dokumentált „mit tegyek, ha rosszul vagyok” protokoll vagy elérhetőség. | `docs/tananyag.md` egésze; `src/lib/community.ts` | A meditációs nemkívánatos események (pl. Britton és mtsai 2021: a gyakorlók kb. 6–14%-ánál tartós negatív hatás) kezelése nincs megtervezve. |

---

## 3. Részletes lektori észrevételek

### 3.1 Interaktív eszközök (ütemező, ajánló, kvíz)

**[UI-biztonság | 🔴 Kritikus] Az ütemező időtartama nem technikára szabott**
- **Hely:** `src/components/breath-pacer.tsx:10`, `:20`
- **Eredeti kód:**
  ```ts
  const MINUTES = [1, 3, 5] as const;
  const [minutes, setMinutes] = useState<(typeof MINUTES)[number]>(3);
  ```
- **Elemzés:** Minden technika ugyanazt az 1/3/5 perces választót kapja. Ütközések a saját adatlapokkal:
  - 4-7-8 (`klinikai.ts:329`): kezdőknek 4 kör, max. 8 kör → az alapértelmezett 3 perc kb. 10 kör.
  - Oroszlánlégzés (`kundalini.ts:150`): kezdőknek 3 ismétlés → 3 perc kb. 26 erőteljes „há” kilégzés (garat- és hangszalag-terhelés, enyhe hipokapnia).
  - Egyperces légzés (`kundalini.ts:157`): kezdőknek 3 perc → az 5 perces opció túllépi.
- **Javasolt megoldás:** a `BreathRhythm` típusba kerüljön technikánkénti korlát, és az ütemező ebből dolgozzon:
  ```ts
  // src/types/breathwork.ts
  export type BreathRhythm = {
    // ...
    /** Kezdő felső határ: legfeljebb ennyi kör egy alkalommal (pl. 4-7-8: 4, oroszlánlégzés: 3). */
    pacerMaxCycles?: number;
    /** Választható percek; ha hiányzik: [1, 3, 5]. */
    pacerMinutes?: number[];
  };
  ```
  ```ts
  // breath-pacer.tsx: kör alapú leállás, ha van pacerMaxCycles
  if (nextIndex === 0 && (t >= run.sessionEnd || (maxCycles && run.cycle + 1 >= maxCycles))) { stop(true); return; }
  ```
  Az alapértelmezett időtartam legyen **1 perc** minden tartásos technikánál.

**[UI-biztonság | 🔴 Kritikus] A kontraindikációk az ütemező alatt jelennek meg „alap” szintnél**
- **Hely:** `src/app/(site)/legzestechnikak/[slug]/page.tsx:141`, `:267`, `:324`
- **Eredeti kód:**
  ```tsx
  const safetyFirst = b.contraindications.level !== "alap";
  {safetyFirst && <SafetyBlock b={b} />}
  {showPacer && r.steps ? (<BreathPacer steps={r.steps} />) : (...)}
  ...
  {!safetyFirst && <SafetyBlock b={b} />}
  ```
- **Elemzés:** A jelölőnégyzet (`breath-pacer.tsx:152`) olvasott kontraindikációkra hivatkozik, de azok 4 szakasszal lejjebb vannak. A tartásos „alap” technikák (4-7-8: 7 mp, dobozlégzés és taktikai légzés: 4 mp üres tüdős tartás, háromszög-légzés) érintettek.
- **Javasolt megoldás:** ha az ütemező megjelenik, a `SafetyBlock` mindig előtte legyen:
  ```tsx
  const safetyFirst = b.contraindications.level !== "alap" || Boolean(showPacer);
  ```
  Alternatíva: az ütemezőn belül, a jelölőnégyzet fölött a `contraindications.items` tömör listája.

**[UI-biztonság | 🟠 Fontos] A tartás nem rövidíthető, pedig az adatlapok ezt írják elő**
- **Hely:** `src/components/breath-pacer.tsx:18–41`; vö. `klinikai.ts:156` („a tartásokat rövidítsd 2 másodpercre”), 4-7-8: „gyorsítsd a számolást”, blog 01: „Kezdd rövidebb ütemekkel (például 2-3-4)” (`docs/blog-piszkozatok/01-…md:93`)
- **Elemzés:** A szív- és érrendszeri betegeknek szóló módosítás az eszközben nem valósítható meg; a felhasználó vagy kihagyja az ütemezőt, vagy a teljes tartással gyakorol.
- **Javasolt megoldás:** két kapcsoló az ütemezőn: **„Rövidebb tartás (2 mp)”** és **„Tartás nélkül”**, valamint 4-7-8-nál **„Gyorsabb számolás (×0,6)”** (az arány megmarad: kb. 2,4 – 4,2 – 4,8 mp). Felirat: „Ha magas a vérnyomásod, szívbetegséggel élsz vagy várandós vagy, válaszd a rövidebb tartást vagy a tartás nélküli változatot.”

**[UI-biztonság | 🟠 Fontos] Nehézség és ütemező ellentmondása: Egyperces légzés**
- **Hely:** `src/data/breathwork/kundalini.ts:166` (difficulty: 4), `:180` (pacer: true)
- **Elemzés:** A 4-es fokozat leírása: „tapasztalt oktató … szükséges” (`taxonomy.ts:163`), mégis önálló ütemezőt kap. A kardiológiai kizáró ok („csak tartás nélkül, rövid fázisokkal”) az ütemezőben nem teljesíthető.
- **Javasolt megoldás:** `pacer: false`, vagy a nehézség 3-ra csökkentése a 5-5-5 kezdő formára, és a rövidített tartás kapcsoló bevezetése. Szabály a `scripts/check-breathwork.ts`-be: `if (r.pacer && b.difficulty >= 4) e("4-es vagy nehezebb technikához ütemező");`

**[UI-biztonság | 🟠 Fontos] Az állapot-ajánló magas kockázatú technikákat is listáz**
- **Hely:** `src/app/(site)/legzestechnikak/browser.tsx:62–74`; adat: `katarzis.ts:17`, `:97`; meditációk: `osho.ts:33`, `:296`, `:486`
- **Elemzés:** A rendezés a kíméletesebbeket előre teszi, és a „Felügyeletet igényel” címke megjelenik, de egy ajánlói listán szereplés implicit javaslat. A „befagyott” állapot leírása (`meditations/taxonomy.ts:253`) disszociatív tüneteket sorol fel, amelyeknél a katarzis-alapú módszer kifejezetten kockázatos.
- **Javasolt megoldás:** a `states` mezőt `magas` szintű technikáknál üresen kell hagyni (a `check-breathwork.ts`-be és a `check-meditations.ts`-be: `if (c.level === "magas" && b.states.length) e("magas kockázatú technika az állapot-ajánlóban");`). A „befagyott” állapot `direction` szövege:
  > „Mozgás, ritmus, hangadás, fokozatos aktiválás: séta, csikung, lassú tánc, dúdolás. Ha a test érzékelése tompa vagy távoli, nyitott szemmel, a környezetedre is figyelve gyakorolj. Intenzív, katarzis-alapú módszert csak tapasztalt vezetővel, élő alkalmon próbálj ki.”

**[UI | 🟡 Finomhangolás] Képernyőolvasó: `aria-live="assertive"` minden fázisváltáskor**
- **Hely:** `src/components/breath-pacer.tsx:117`
- **Elemzés:** 3–4 másodpercenként megszakító bejelentés nyugtalanító lehet.
- **Javaslat:** `aria-live="polite"`.

**[UI | 🟡 Finomhangolás] Hiányzik az „első percek” figyelmeztetés az ütemezőben**
- **Hely:** `src/components/breath-pacer.tsx:93–96`
- **Javasolt szöveg:** „Az első egy-két percben a tested még hozzászokik a ritmushoz. Ha bármelyik fázis erőltetett, állítsd le, és lélegezz a saját tempódban. Ülve vagy fekve gyakorolj, soha ne állva, vízben vagy járművezetés közben.”

**[Idegtudomány | 🟠 Fontos] Kvíz: „a légzés az egyetlen autonóm folyamat, amelyet tudatosan befolyásolni tudsz”**
- **Hely:** `src/app/(site)/kviz/jelenlet/page.tsx:18`, ugyanez `src/data/encyclopedia-basics.ts:8`
- **Eredeti:** „Mert a légzés az egyetlen olyan autonóm folyamat, amelyet tudatosan is befolyásolni tudsz.”
- **Elemzés:** A légzés kettős (agytörzsi automatikus és kérgi akaratlagos) szabályozású, nem tisztán autonóm folyamat; és nem az egyetlen ilyen (pislogás, nyelés, vizeletürítés is kettős szabályozású). A „helyes válasz” így tényszerűen pontatlan.
- **Javasolt helyes válasz:** „Mert a légzés magától is működik, de akaratlagosan is irányíthatod, és rajta keresztül közvetlenül hatsz a szívritmusra és az idegrendszer állapotára.”
- **Javasolt alapozó szöveg (`encyclopedia-basics.ts:8`):** „A légzés kettős irányítású életfolyamat: magától is működik, és akaratlagosan is alakíthatjuk.”

**[Pedagógia | 🟡 Finomhangolás] Kvíz és tananyag ellentmondás az előkészítő protokollban**
- **Hely:** `kviz/jelenlet/page.tsx:78` („5 fiziológiai sóhaj, utána 9 kör Bhramari”) vs. `docs/tananyag.md:40` („10 kör fiziológiai sóhaj + Bhramari”)
- **Elemzés:** 10 egymás utáni mély, dupla belégzés hipokapniát és szédülést okozhat; a saját adatlap is figyelmeztet erre (`klinikai.ts`, fiziológiás sóhaj: „Sok egymás utáni sóhaj gyors tempóban szédülést okozhat”).
- **Javaslat:** egységesen **3–5 sóhaj**, közöttük 1–2 természetes légvétel.

### 3.2 Belső tananyag (`docs/tananyag.md`)

> A dokumentum belső, de ez a Skool-tagok által ténylegesen gyakorolt anyag forrása, ezért itt a legnagyobb a valós kockázat.

**[Biztonság | 🔴 Kritikus] Alkaline breathing az IP 1 zárásában**
- **Hely:** `docs/tananyag.md:49`
- **Eredeti:** „Zárás (+1. hét, legalább 80%-os teljesítés): Alkaline breathing, személyes áldás.”
- **Elemzés:** Lásd RF-1. A saját adatlap (`katarzis.ts:6–80`) kezdőknek „Oktatóval” engedi, és kizáró okai (epilepszia, szívbetegség, pánikbetegség, migrén, várandósság) szűrés nélkül nem ellenőrizhetők.
- **Javasolt megoldás:** a zárótechnika legyen **megnyújtott kilégzés vagy koherens légzés hosszabb ülésben**, illetve szelíd hangadás (bhrámarí). Ha az Alkaline breathing megmarad, csak **élő, vezetett online alkalmon**, előzetes írásos egészségügyi önértékeléssel, ülve/fekve, kilégzés utáni tartás nélkül, legfeljebb 2 kör × 20 légvétel.

**[Biztonság | 🔴 Kritikus] Osho csakra-meditáció az IP 3-ban**
- **Hely:** `docs/tananyag.md:125`, `:144`
- **Elemzés:** RF-2. Ha a szándék a szelídebb **Osho Csakra Hangok** (`osho.ts`, 70. adatlap, `alap`), azt kell megnevezni; ha a Csakra Légzés, akkor élő vezetés, ülő változat, szűrés.
- **Javasolt megoldás:** csere az Osho Csakra Hangokra (hangadás, lassú légzés), vagy Nádabrahmára.

**[Biztonság | 🟠 Fontos] Kapalabhati és Trataka felügyelet nélkül, szűrés nélkül**
- **Hely:** `docs/tananyag.md:90`, `:145`
- **Elemzés:** A Kapálabháti `fokozott` (spontán légmell esetismertetéssel, `hatha.ts`), a Trátaka `fokozott` (glaukóma, epilepszia, pszichózisra hajlam). Mindkettő bevezethető online, de csak a kizáró okok kötelező elolvasása és egy rövid önértékelés után.
- **Javasolt modulszöveg (Skool-lecke elejére):** „Ezt a gyakorlatot ne végezd, ha magas a vérnyomásod, szívbetegséggel, epilepsziával, zöldhályoggal, sérvvel élsz, friss hasi műtéten estél át, várandós vagy, vagy pánikrohamaid vannak. Üres gyomorral, ülve gyakorolj. Szédülés, zsibbadás, mellkasi szorítás esetén azonnal hagyd abba, és lélegezz nyugodtan.”

**[Idegtudomány | 🟠 Fontos] Agyfélteke-szinkronizáció**
- **Hely:** `docs/tananyag.md:56`, `:61`, `:120`
- **Eredeti:** „az agyféltekék szinkronizálása”; „Anuloma-Viloma és alapszintű Nadi Shodhana (agyfélteke-szinkronizáció): váltott orrlyukú légzés a két agyfélteke harmonizálására”; „Kiegyenlíti a két agyféltekét”.
- **Elemzés:** Klasszikus neuro-mítosz. A váltott orrlyukas légzés féltekei hatásaira csak kis, nem replikált EEG-vizsgálatok vannak; az orrciklus–féltekei aktivitás összefüggés (Werntz 1983) gyenge. A saját enciklopédia sem állít ilyet.
- **Javasolt szöveg:** „Váltott orrlyukú légzés: lassú, egyenletes ritmus és erős figyelmi fókusz. Rövid távon csökkentheti a pulzust és a vérnyomást, és a figyelmet is élesíti; a hatás nagy része a lassú légzésnek köszönhető.”

**[Idegtudomány / Hagyomány | 🟠 Fontos] Finomtest–anatómia megfeleltetések**
- **Hely:** `docs/tananyag.md:103–107`
- **Eredeti:** „prána: … a sejtszintű energia (ATP)”; „nádik: az Ida a paraszimpatikus, a Pingala a szimpatikus idegrendszer, a Szusumna a központi idegrendszer”; „csakrák: a főbb idegfonatok (plexusok) és a belső elválasztású mirigyek”; „Kundalini: … az autonóm idegrendszer mély újraprogramozása”.
- **Elemzés:** Pontosan az a „két világot összemosó” pontatlanság, amelyet a vezérelv tilt. A nádí/csakra rendszer fenomenológiai és szemléltető modell; anatómiai egyezést nem lehet kimutatni. A megfeleltetés egyszerre torzítja a hagyományt és a tudományt, és ütközik a CLAUDE.md „ezoterikus sallang és misztifikálás tilos” elvével.
- **Javasolt szöveg:** „A jóga finomtest-tanítása (prána, nádík, csakrák) a belső tapasztalat leírására szolgáló hagyományos térkép. Nem anatómiai leírás: a csakrák nem azonosak az idegfonatokkal, a nádík nem azonosak a vegetatív idegrendszer ágaival. Hasznos lehet a figyelem irányításához; a mai élettani magyarázatot (légzés, vegetatív szabályozás, figyelem) mindig külön mondjuk el.”

**[Idegtudomány | 🟠 Fontos] DMN, nervus phrenicus, „azonnal aktiválja”**
- **Hely:** `docs/tananyag.md:35`, `:36`, `:39`, `:60`, `:62`
- **Eredeti:** „aktiválja a rekeszideget (n. phrenicus)”; „azonnal aktiválja a paraszimpatikus idegrendszert”; „Lecsendesíti a túlgondolásért felelős hálózatot (DMN)”; „leállítja az »üss vagy fuss« reakciót”; „a DMN teljes lecsendesítésére”.
- **Elemzés:** A n. phrenicus minden belégzésnél működik (motoros ideg), az „aktiválása” nem értelmes hatás. A DMN nem „túlgondolásért felelős” hálózat (tervezés, emlékezés, önreferencia, társas gondolkodás is), és sem nem lehet, sem nem cél „teljesen lecsendesíteni”; a meditáció a DMN aktivitásának és kapcsolatainak **módosulásával** jár. Az „azonnal” és „leállítja” túlzás.
- **Javasolt szövegek:**
  - Teljes jógikus légzés: „Háromszakaszos légzés, amelyben a rekeszizom, az alsó bordák és a mellkas összehangoltan dolgozik. Tudatosítja és kiszélesíti a megszokott légzési mintát.”
  - Fiziológiás sóhaj: „Kettős belégzés, hosszú kilégzés. Egy-három ismétlés után sokaknál gyorsan csökken a szívfrekvencia és a feszültségérzet.”
  - Ánápánaszati: „Csökkentheti a kalandozó, önmagunkon rágódó gondolkodást, amely az alapértelmezett hálózat (DMN) működéséhez köthető.”
  - Sama Vritti: „Egyenletes, számolt ritmus; lassítja a légzést, és a vegetatív izgalmi szintet a nyugalom felé tolja.”

**[Hagyomány | 🟠 Fontos] Sama Vritti ≠ dobozlégzés; jelöletlen hibrid protokoll**
- **Hely:** `docs/tananyag.md:59–60`
- **Eredeti:** „Teljes fiziológiai sóhaj: az alapszintű változat + dupla antar és szimpla bahya kumbaka.” „Sama Vritti: egyenlő arányú hasi dobozlégzés.”
- **Elemzés:** A szama vritti az egyenlő be- és kilégzés (tartás nélkül vagy tartással); a dobozlégzés négy egyenlő fázis két tartással. A saját enciklopédia külön adatlapon kezeli őket (16. és 45.), kezdő szinten tartás nélkül. A „teljes fiziológiai sóhaj” kumbhakákkal saját fejlesztés, nincs mögötte sem hagyomány, sem kutatás (Balban 2023 kifejezetten tartás nélküli sóhajt vizsgált).
- **Javaslat:** a Skoolban jelölni: „saját összeállítás, a fiziológiás sóhaj és a kumbhaka kombinációja”, kezdőknek tartás nélküli formával, a tartások legfeljebb 2–4 mp, levegőéhség nélkül. Írásmód: *kumbhaka* (nem „kumbaka”).

**[Stílus / Hitelesség | 🟡 Finomhangolás] Ezoterikus zárórituálék**
- **Hely:** `docs/tananyag.md:49`, `:81`, `:145`
- **Eredeti:** „személyes áldás + szívcsakra-nyitás”; „a harmadik szem csakra tisztítása”.
- **Elemzés:** Ütközik a CLAUDE.md 1. pontjával (ezoterikus sallang tilos), és a „Tapasztalat, nem tanácsadás” kultúrával; gyógyító-szerep látszatát is keltheti.
- **Javasolt szöveg:** „Személyes lezáró beszélgetés: visszatekintés a kilenc hétre, és a következő szakasz szándékának megfogalmazása.”

**[Idegtudomány | 🟡 Finomhangolás] „Trauma rögzül a szövetekben”, agyhullám-megfeleltetés**
- **Hely:** `docs/tananyag.md:99`, `:109–111`
- **Elemzés:** A „szövetekben rögzülő trauma” népszerű, de nem igazolt metafora. A *Swapna* (álom) EEG-képe REM-alvásban vegyes frekvenciájú, alacsony amplitúdójú, théta-túlsúlyú; az alfa nem jellemző rá.
- **Javaslat:** „hogyan jelenik meg a tartós stressz a testben: izomtónus, légzési minta, alvás, emésztés”; Swapna: „REM-alvás: vegyes frekvenciájú, théta-túlsúlyú agyi aktivitás”.

**[Pedagógia / Traumaérzékenység | 🟡 Finomhangolás] Metta „haragosok” hete, Tonglen**
- **Hely:** `docs/tananyag.md:79`, `:81`
- **Elemzés:** Bántalmazás-túlélőnél a „nehéz személy” megidézése retraumatizálhat; a Tonglen „sötét füst belégzése” képe a saját adatlap szerint is `fokozott` kockázatú (`tibeti.ts`, 28. adatlap).
- **Javasolt szöveg (Skool):** „A nehéz személyhez ne válassz olyan embert, aki bántott vagy veszélyes volt rád. Kezdd valakivel, akivel csak apró súrlódásod volt. Ha a gyakorlat elárasztó érzéseket hoz, nyisd ki a szemed, és térj vissza egy szeretett személyhez vagy önmagadhoz.”

### 3.3 Légzéstechnikai Enciklopédia: adatkonzisztencia

**[Biztonság | 🔴 Kritikus] Sétáló légzésvisszatartás: víz és kerékpár**
- **Hely:** `src/data/breathwork/sport.ts:148`, `:159`
- **Eredeti:** „Vízben (úszás közben) csak edző felügyeletével, mert a hipoxia ájulást okozhat; egyedül soha.” / „futás vagy kerékpár közbeni rövid szakaszok edzővel.”
- **Javasolt szöveg:** „Vízben (úszás, merülés) soha ne gyakorold: a hipoxiás ájulás figyelmeztetés nélkül jön, és vízben halálos lehet. Kerékpáron, forgalomban, lépcsőn, egyenetlen terepen se.” / Haladó: „60-100 lépés, 8-10 ismétlés, sík, biztonságos terepen; futás közben csak edzővel, kerékpáron soha.” A szintet érdemes `magas`-ra emelni (terhelés alatti hipoxémia, SpO2 < 90%).

**[Biztonság | 🟠 Fontos] Nehézség és óvatossági szint eltérései**

| Technika | Hely | Jelenleg | Probléma | Javaslat |
| --- | --- | --- | --- | --- |
| Transformational Breath | `katarzis.ts:379` | `fokozott`, d3 | 45–60 perc összekapcsolt hiperventiláció; a rokon rebirthing, holotróp `magas` | `magas`, d4 |
| Bhasztriká | `hatha.ts:460` | `fokozott`, d4 | d4 = „tapasztalt oktató szükséges”, gyors forma + kumbhaka + bandhák | a gyors formát külön jelölni `magas`-ként, vagy a szintet emelni |
| Kévala kumbhaka | `hatha.ts:1087`, `:1129` | d5, `fokozott` | d5 leírása „komoly kockázatú”; a technika valójában „nem gyakorolható” | új jelölés (pl. `nemGyakorlat: true`) a d5 helyett |
| Embrionális légzés | `taoista.ts:242`, `:300` | d5, `fokozott` | ugyanez | ugyanez |
| Fordított hasi légzés | `taoista.ts:148–149` | `alap`, de `nyomas` kockázat | a nyomás-kockázat `fokozott` szintet indokol; ütemező is jár hozzá | `fokozott` |
| Feldenkrais-légzés | `szomatikus.ts:606` | `alap`, `visszatartas` kockázat | kis szünet; elfogadható, de a címke és a szint ne mondjon ellent | kockázati címke elhagyása vagy `fokozott` |
| 4-7-8 | `klinikai.ts:263`, `:317` | `alap`, kockázati címke nélkül | 7 mp-es teli tüdős tartás | `visszatartas` címke, és az ütemező kör-korlátja |
| Dobozlégzés, taktikai légzés | `klinikai.ts:89`; `sport.ts` (80.) | `alap`, címke nélkül | 4 mp üres tüdős tartás | `visszatartas` címke (az `alap` szint maradhat) |

Javasolt új szabályok a `scripts/check-breathwork.ts`-be (a meglévő 40–50. sor mellé):
```ts
if (c.risks.length && c.level === "alap" && !c.risks.every((x) => x === "visszatartas")) e("kiemelt kockázat alap szinten");
if ((r.steps ?? []).some((s) => (s.kind === "bent" || s.kind === "kint") && s.seconds >= 4) && !c.risks.includes("visszatartas")) e("4 mp-es vagy hosszabb tartás visszatartás-címke nélkül");
if (b.difficulty >= 4 && r.pacer) e("4-es vagy nehezebb technikához ütemező");
if (c.level === "magas" && b.states.length) e("magas kockázatú technika az állapot-ajánlóban");
if (c.risks.includes("hiperventillacio") && b.difficulty >= 3 && c.level === "fokozott" && /perc/.test(b.practice.advanced) && /4[05]|60/.test(b.practice.advanced)) e("45-60 perces hiperventiláció nem magas szinten");
```

**[Biztonság | 🟠 Fontos] Wim Hof kezdő szint: „hivatalos kurzus alapján”**
- **Hely:** `src/data/breathwork/katarzis.ts:160`
- **Elemzés:** A hivatalos kurzus online, felügyelet nélküli; ez ellentmond a `magas` szint „képzett vezetővel” feltételének.
- **Javasolt szöveg:** „1-2 kör 30 légvétellel, rövid tartással, képzett oktató jelenlétében (élőben vagy élő online alkalmon), ülve vagy fekve.”

**[Idegtudomány | 🟡 Finomhangolás] Fiziológiás sóhaj: „felületaktív anyag eloszlása”**
- **Hely:** `src/data/breathwork/klinikai.ts:54`; `src/data/breathwork/taxonomy.ts:267`
- **Elemzés:** A sóhaj alveolus-újranyitó szerepe élettanilag megalapozott (Li és mtsai 2016, Nature), de a „javítja a gázcserét” egészséges, nyugalomban lévő embernél nem mérhető állítás.
- **Javasolt szöveg:** „A második belégzés újranyithatja a kissé összeesett léghólyagocskákat; a hosszú kilégzés a légzési szinusz-aritmia révén lassítja a szívet.”

**[Pedagógia | 🟡 Finomhangolás] Állva végzett hiperventiláció általános szabálya**
- **Hely:** `src/data/breathwork/taxonomy.ts:215–219` (RISKS.hiperventillacio)
- **Javasolt kiegészítés a `warning` végére:** „Csak ülve vagy fekve végezd: állva az ájulás eleséssel és sérüléssel járhat.”

### 3.4 Meditációs Enciklopédia

**[Biztonság | 🟠 Fontos] Osho Csakra Légzés és Osho dinamikus: álló helyzetű hiperventiláció**
- **Hely:** `src/data/meditations/osho.ts:340`, `:21` (dinamikus)
- **Elemzés:** Az adatlap helyesen `magas`, de a testtartásnál nincs ájulás/elesés figyelmeztetés.
- **Javasolt `safety` kiegészítés:** „Ha szédülést, zsibbadást vagy látászavart érzel, azonnal ülj vagy feküdj le, és lélegezz lassan orron át: állva a túllégzés ájulást és elesést okozhat.”

**[Konzisztencia | 🟠 Fontos] Nádí sódhana két adatlapon, két szinten**
- **Hely:** `src/data/meditations/hindu-joga.ts:883` (d1, `alap`) vs. `src/data/breathwork/hatha.ts:170` (d3, `fokozott`)
- **Elemzés:** Ugyanaz a gyakorlat, ellentétes kockázati jelzéssel; a meditációs adatlap visszatartásos formát is leír.
- **Javaslat:** a meditációs adatlap szintje `fokozott` (vagy kifejezetten a tartás nélküli formára szűkítve, a tartásos formához a légzéstechnikai adatlapra utalva). Írásmód egységesítése: slug `nadi-sodhana` mindkettőben.

**[Idegtudomány | 🟡 Finomhangolás] Werntz 1983 (orrciklus–agyfélteke)**
- **Hely:** `src/data/meditations/hindu-joga.ts:910`
- **Javasolt szöveg:** „Egy korai vizsgálat az orrciklus és az agyféltekék aktivitása közti összefüggést írt le (Werntz és mtsai, 1983); ezt a későbbi kutatások nem erősítették meg egyértelműen.”

**[Idegtudomány | 🟡 Finomhangolás] Jóga nidra: „65 százalékos dopamin-felszabadulás”**
- **Hely:** `src/data/meditations/hindu-joga.ts:324`
- **Elemzés:** A Kjaer-vizsgálat 8 fős; a 65% a raklopridkötés 7,9%-os csökkenéséből becsült érték. Hivatkozva helyes, de a mintanagyság nélkül túlzó hatású.
- **Javasolt kiegészítés:** „(8 résztvevős PET-vizsgálat; a 65 százalék a kötődési adatokból becsült érték)”.

**[Idegtudomány | 🟡 Finomhangolás] Polivagális modell az ajánlóban árnyalás nélkül**
- **Hely:** `src/data/meditations/taxonomy.ts:255`
- **Javasolt szöveg:** „A népszerű, de élettani részleteiben vitatott polivagális modell szerint…”. Ugyanitt a 262. sorban „az MBCT-kutatások igazolják” → „az MBCT-kutatások támogatják”.

**[Pedagógia | 🟡 Finomhangolás] Nemkívánatos meditációs élmények gyakorisága**
- **Hely:** `src/data/encyclopedia-basics.ts:75`
- **Javasolt kiegészítés:** „Kutatások szerint a rendszeresen meditálók egy része (vizsgálattól függően kb. 6–25%) tapasztal átmeneti nehéz élményt: szorongást, régi emlékek felbukkanását, a test vagy a környezet idegenné válását. Ilyenkor rövidítsd az ülést, gyakorolj nyitott szemmel, mozdulj meg, figyelj a talpadra és a körülötted lévő hangokra; ha az élmény napok múlva sem múlik, fordulj szakemberhez.”

### 3.5 Jógaanatómia és testtartás

**[Anatómia | 🟠 Fontos] Nincs egységes ülőpóz-biztonsági útmutató**
- **Hely:** 58 előfordulás (`padmászana`, `lótusz`, `vadzsrászana`, `szidhászana`), pl. `src/data/breathwork/hatha.ts:246`, `src/data/meditations/hindu-joga.ts:56`, `src/data/meditations/mahajana-zen.ts:346`; kivétel jó példa: `mahajana-zen.ts:49`, `:53`
- **Elemzés:** A padmászana kérdése anatómiai: a mozgásnak a csípőízület kirotációjából kell jönnie; ha a csípő nem enged, a térd kerül csavaró (rotációs) terhelés alá, ami a mediális meniszkusz sérülésének klasszikus mechanizmusa. Az adatlapokon a póz neve megjelenik, a védelmi szabály nem.
- **Javasolt megoldás:** új blokk a `src/data/encyclopedia-basics.ts`-be („Hogyan ülj biztonságosan?”), és minden `posture` mezőben, amely lótuszt vagy térdelést említ, utalás rá:
  > „A stabil ülés alapja, hogy a csípőd magasabban legyen a térdednél: ülj párnára, összehajtott takaróra vagy meditációs zsámolyra, így az ágyéki szakasz megtartja természetes ívét. Keresztezett lábú ülésben a mozgás a csípőből jöjjön. A térdet soha ne feszítsd, ne csavard, és ne told le kézzel. Ha a térd belső vagy külső oldalán éles, szúró fájdalmat érzel, azonnal engedj ki a pózból: ez nem nyújtási érzés, hanem ízületi jelzés. Fél- és teljes lótusz csak akkor, ha a csípőd szabadon kirotál; térd- vagy meniszkuszsérülés, térdprotézis, csípőprotézis után ne gyakorold. Sarkon ülésnél (vadzsrászana) tegyél párnát a sarkad és a feneked közé, és a lábfejed alá takarót. A szék mindig teljes értékű választás.”

**[Anatómia | 🟠 Fontos] „Biztonságos lótuszülés mesterkurzus”**
- **Hely:** `src/lib/community.ts:79`, `:128–129`; `src/app/(site)/page.tsx:20`; `src/lib/intro-letters.ts:443`
- **Elemzés:** A „biztonságos” jelző garanciának olvasható, miközben a lótusz a meniszkusz- és szalagsérülések ismert kockázati helyzete. A kurzus tartalma nem ellenőrizhető.
- **Javasolt leírás:** „Lépésről lépésre a lótuszülés felé, a csípő mozgékonyságára építve és a térd védelmével. Mindenki a saját tempójában halad; akinek a térde vagy csípője nem engedi, ugyanilyen stabil, kényelmes ülést talál.” A kurzus elejére belépési kizáró okok (térdsérülés, térd/csípőprotézis, akut derékfájás, várandósság 2–3. trimesztere) és stop-szabály (éles térdfájdalom = azonnal ki a pózból).

**[Anatómia | 🟡 Finomhangolás] E-mail bevezető: gerinccsavarás, előrehajlás**
- **Hely:** `src/lib/intro-letters.ts:134`, `:159`, `:161`
- **Elemzés:** A mozdulatok kíméletesek és jól adagoltak. Csontritkulásban és friss porckorongsérvben a terhelt hajlítás + csavarás kerülendő.
- **Javasolt mondat a 6. levélbe (`:165` után):** „Ha csontritkulásod vagy friss porckorongsérved van, a kerekített hátú előrehajlást és a csavarást csak kis mozdulattal végezd, vagy hagyd ki.”

**[Biztonság | 🟠 Fontos] E-mail bevezető: a biztonsági lábléc csak az 1. levélben van**
- **Hely:** `src/lib/intro-letters.ts:53–56` (egyetlen `small` blokk); `renderIntroLetter` (`:470` körül)
- **Elemzés:** Aki a 4–10. levélnél (mozgás, légzés) kapcsolódik be vagy nem olvasta az elsőt, nem látja a stop-szabályt.
- **Javasolt megoldás:** a `renderIntroLetter` minden levél végére tegye hozzá a meglévő szöveget (állandó láblécként), vagy legalább a 4–13. levélhez.

### 3.6 Jogi és orvosi felelősségvállalás

**[Jogi | 🟡 Finomhangolás] Jó alap, egy hiány**
- **Hely:** `src/app/(site)/aszf/page.tsx:55–66`, `src/app/(site)/page.tsx:148`, `rolam/page.tsx:346`, minden adatlap alja.
- **Értékelés:** A kizáró nyilatkozatok pontosak, gyógyítási ígéret nincs (a `docs/ARCULAT.md:88` tiltólista betartva).
- **Hiány:** a Skool-tagság előtt nincs rögzített egészségügyi önnyilatkozat. **Javaslat:** egy 8–10 kérdéses, nem tárolt vagy minimálisan tárolt önértékelés a Jelenlét modul első leckéjében (szívbetegség, magas vérnyomás, epilepszia, várandósság, glaukóma, pánikbetegség, pszichiátriai kezelés, friss műtét, sérv, disszociációs tapasztalat). Bármelyik „igen” esetén: „A tartásos és a gyors légzéstechnikákat hagyd ki, vagy előbb egyeztess orvosoddal; a lassú, tartás nélküli légzés és a nyitott szemű meditáció neked is ajánlott.”

### 3.7 Pozitívumok (megtartandó minták)

- `src/data/breathwork/taxonomy.ts:208–240` (RISKS): egységes, klinikailag pontos figyelmeztetések; a hiperventilációs blokk helyesen írja le a hipokapnia–agyi érszűkület–tetánia láncot, és a „gyors légzés több oxigént ad az agynak” mítoszt nem ismétli.
- `src/data/breathwork/sport.ts:37`, `:50`: a Bohr-effektus és a Butejko-elmélet árnyalt, kritikus kezelése.
- `src/data/breathwork/klinikai.ts`, Butejko: „az inhalátort soha ne hagyd el orvosi döntés nélkül”.
- `src/data/meditations/szekularis.ts:509`, `src/data/breathwork/szomatikus.ts:40`: a polivagális elmélet vitatottsága jelölve.
- `scripts/check-breathwork.ts:40–50`: automatikus biztonsági invariánsok (pl. pánik-állapothoz csak könnyű technika). Ez a minta bővítendő (lásd 3.3).
- `docs/blog-piszkozatok/01`: példás forrásolás és „nem gyógyít” megfogalmazás.
- Az ütemező magas kockázatú technikánál nem jelenik meg, és csökkentett mozgásnál nem animál.

---

## 4. Kontraindikációs és terminológiai mátrix

### 4.1 Technikánkénti biztonsági hiánylista

| Technika / oldal | Hely | Pótlandó |
| --- | --- | --- |
| 4-7-8 légzés | `klinikai.ts:254` | `visszatartas` címke; ütemező: max. 4 kör kezdőknek, 8 felső határ; „gyorsabb számolás” kapcsoló |
| Dobozlégzés, taktikai légzés, háromszög-légzés | `klinikai.ts:89`, `sport.ts`, `klinikai.ts` (53.) | `visszatartas` címke; „rövidebb tartás” kapcsoló; kontraindikációk az ütemező előtt |
| Oroszlánlégzés | `kundalini.ts:83` | ütemező kör-korlát (3); „erős torokfájás, hangszalag-betegség esetén halkan” |
| Egyperces légzés | `kundalini.ts:157` | ütemező kikapcsolása vagy d3; tartás nélküli opció |
| Fordított hasi légzés | `taoista.ts:88` | `fokozott` szint |
| Nádí sódhana (meditáció) | `hindu-joga.ts:883` | szint egyeztetése a légzéstechnikai adatlappal |
| Transformational Breath | `katarzis.ts:322` | `magas` szint |
| Sétáló légzésvisszatartás | `sport.ts:148`, `:159` | víz és kerékpár teljes tiltása; `magas` szint |
| Wim Hof | `katarzis.ts:160` | „élő oktató jelenlétében”; kivétel az állapot-ajánlóból |
| Alkaline breathing | `katarzis.ts:17`; `tananyag.md:49` | kivétel az állapot-ajánlóból; a tananyagból eltávolítás vagy élő alkalomra korlátozás |
| Osho Csakra Légzés, dinamikus, Misztikus Rózsa | `osho.ts:296`, `:33`, `:486`; `tananyag.md:125` | állva: ájulás/elesés figyelmeztetés; kivétel az állapot-ajánlóból; tananyagban csere |
| Kapálabháti, Trátaka (tananyag) | `tananyag.md:145` | Skool-leckében kizáró okok és stop-szabály a gyakorlás előtt |
| Minden hiperventilációs technika | `taxonomy.ts:215` | „csak ülve vagy fekve” |
| Minden ülőpózt említő adatlap | 58 hely | utalás az egységes ülésbiztonsági blokkra |
| 14 napos bevezető | `intro-letters.ts` | biztonsági lábléc minden levélben; csontritkulás/sérv módosítás |
| Skool-tananyag egésze | `tananyag.md` | belépéskori önértékelés; nemkívánatos élmények protokollja és elérhetőség |

### 4.2 Egységes stop-szabály (javasolt, minden légzés- és meditációs leckébe beilleszthető)

> „Azonnal hagyd abba, és térj vissza a természetes, nyugodt légzéshez, ha szédülést, látászavart, fülzúgást, zsibbadást vagy bizsergést a kezedben vagy a szád körül, izomgörcsöt, mellkasi szorítást vagy fájdalmat, szapora vagy rendetlen szívverést, légszomjat vagy pánikot érzel, vagy ha az érzelmek elárasztanak. Nyisd ki a szemed, nézz körül, nevezz meg magadban néhány tárgyat, és érezd a talpad a földön. Légzőgyakorlatot és mély relaxációt soha ne végezz vízben, kádban, járművezetés vagy gépkezelés közben, és a gyors vagy tartásos technikákat ne végezd állva. Ha a tünetek nem múlnak el néhány perc alatt, vagy mellkasi fájdalommal járnak, hívj orvost (112).”

### 4.3 Egységes szakmai fogalomtár

| Jelenlegi alak(ok) | Javasolt egységes alak | Szakmai indoklás |
| --- | --- | --- |
| hiperventilláció (54×) / hiperventiláció (18×) | **hiperventiláció** | Az orvosi helyesírás (OH.) és a magyar szakirodalom egy *l*-lel írja; a kódban a `hiperventillacio` azonosító maradhat. |
| fiziológiai sóhaj (kvíz, tananyag) / fiziológiás sóhaj (enciklopédia) | **fiziológiás sóhaj** (ciklikus sóhajtás) | Az enciklopédia címe ez; a kvíz és a tananyag térjen át rá. |
| polyvagális / polivagális | **polivagális** | Magyaros átírás, a többi idegen szóval összhangban. |
| kumbaka / kumbhaka | **kumbhaka** (antar, bahja) | Szanszkrit *kumbhaka*; a „kumbaka” hibás. |
| Nadi Shodhana / nádí sódhana | **nádí sódhana** (váltott orrlyukas légzés) | A tudományos magyar átírás, az enciklopédiával egyezően. |
| Kapal Bhati / Kapalabhati / kapálabháti | **kapálabháti** | Egy szó; nem pránájáma, hanem sat karma (tisztító eljárás), ezt a saját adatlap helyesen jelzi. |
| Yoga Nidra / jóga nidra | **jóga nidra** | Magyaros írásmód. |
| Ánápánaszati / Anapanaszati / ánápánaszati | **ánápánaszati** (mondat elején nagybetűvel) | Páli *ānāpānasati*. |
| Sama Vritti / szama vritti | **szama vritti** (egyenlő arányú légzés) | Külön kezelendő a dobozlégzéstől (négy egyenlő fázis, két tartással). |
| Bhramari / bhrámarí | **bhrámarí** (zümmögő légzés) | |
| Trataka / trátaka | **trátaka** | |
| Vipassana / vipasszaná | **vipasszaná** | Páli *vipassanā*. |
| Ujjayi / uddzsájí | **uddzsájí** | |
| pranayama / Pranayama / pránájáma | **pránájáma** | |
| „légzőgyakorlat” mint a pránájáma szinonimája | **pránájáma** = a légzés szabályozása és megtartása a jóga negyedik ágaként; **légzőgyakorlat** = tágabb, hagyományfüggetlen gyűjtőfogalom | A kettő nem csereszabatos; a hatha-adatlapokon a pránájáma, a klinikai adatlapokon a légzőgyakorlat a pontos. |
| dháraná / dhjána / szamádhi | **dháraná** (összpontosítás egy tárgyon), **dhjána** (megszakítatlan elmélyülés), **szamádhi** (feloldódás a tárgyban) | A tananyagban és a meditációs adatlapon (`hindu-joga.ts`, 46.) a három lépcső különválasztása helyes; a „meditáció” szót dhjána értelemben jelölni kell. |
| „agyfélteke-szinkronizáció” | törlendő; helyette: „lassú, egyenletes ritmus, figyelmi fókusz” | Neuro-mítosz. |
| „a DMN lecsendesítése / teljes lecsendesítése” | **„a kalandozó, önmagán rágódó gondolkodás csökkenése (az alapértelmezett hálózat, DMN működésének változása)”** | A DMN nem kapcsolható ki, és nem csak a rágódásért felel. |
| „vagus-stimuláló”, „erősíti a vagust” | **„a vagus közvetítette (vagális) szívszabályozást erősíti”** | Pontosabb: a légzés a szívre ható vagális aktivitást modulálja, mérhetően a HRV-n keresztül. |
| nádí = szimpatikus/paraszimpatikus, csakra = plexus/mirigy, prána = ATP | **„hagyományos tapasztalati térkép; nem anatómiai megfeleltetés”** | A két világ összemosásának elkerülése. |

---

## 5. Javasolt végrehajtási sorrend

1. **Azonnal (adat- és szövegszint, egy munkanap):** RF-1, RF-2 (tananyag csere), RF-5 (sport.ts két sor), RF-6 (`states` ürítése 7 adatlapon), RF-4 (`safetyFirst` egy sor), kvíz 1. kérdés.
2. **Egy héten belül (komponens):** RF-3 ütemező-korlátok (`pacerMaxCycles`), „rövidebb tartás / tartás nélkül” kapcsoló, `aria-live="polite"`, ütemező bevezető mondat.
3. **Két héten belül:** szintek egységesítése (3.3 táblázat), új invariánsok a `check-breathwork.ts`-ben és a `check-meditations.ts`-ben, egységes ülésbiztonsági blokk, e-mail lábléc.
4. **A Skool-tananyagban:** belépési önértékelés, egységes stop-szabály (4.2) minden lecke elején, neuro-mítoszok cseréje, ezoterikus zárórituálék átnevezése, terminológia (4.3).

---

## 6. Módszertani megjegyzés az ütemező és a tartalmi szabály viszonyáról

A CLAUDE.md 7.17 kivétele szerint az enciklopédia „nem lépésről lépésre vezetett gyakorlás”. Az ütemező valójában vezetett gyakorlást ad (ritmus, idő, fázisfeliratok, pl. „Bal orrlyukon be”). Ez szakmailag rendben van a kezdő, lassú technikáknál, de akkor a vezetett gyakorlás biztonsági követelményeinek (technikára szabott adag, módosítási lehetőség, látható kontraindikáció) is meg kell felelnie. Az 1–3. fejezet javításai ezt a rést zárják.

## 7. Ellenőrzőlista a repón kívüli tartalmakhoz (Skool)

- Minden légzésvideó elején: kizáró okok (30 mp), stop-szabály, testhelyzet (ülve/fekve).
- Minden vezetett meditáció hanganyagában legalább egyszer: „Ha bármikor sok lesz, nyisd ki a szemed, és nézz körül.”
- 45–90 perces ülések előtt: mozgásszünet és a test megmozgatásának lehetősége; járó meditáció mint egyenértékű alternatíva.
- Lótuszkurzus: belépési kizáró okok, fokozatos csípőnyitás, éles térdfájdalom = azonnali kilépés, alternatív ülések egyenrangúként.
- Ászana-videótár: minden videó elején módosítások (szék, fal, segédeszköz), a nyújtási érzés és az éles, szúró ízületi fájdalom megkülönböztetése.
- Elérhetőség: hová írjon a tag, ha gyakorlás után napokig tartó nyugtalanságot, alvászavart, idegenségérzést tapasztal (és mikor forduljon orvoshoz, pszichológushoz).

---

## 8. Javítások tételesen (2026. december 13.)

### 8.1 Kritikus riasztások

| # | Javítás | Fájl(ok) |
| --- | --- | --- |
| RF-1 | Az IP 1 zárásából kikerült az Alkaline breathing; helyette 15 perces koherens légzés és személyes lezáró beszélgetés. A visszahozatal feltételei (csak élő, vezetett alkalom, önértékelés, tartás nélkül, max. 2 × 20 légvétel) az „Eldöntendő” részben. | `docs/tananyag.md` |
| RF-2 | Az Osho csakra-meditáció helyett Osho Csakra Hangok (hangadás, lassú légzés), indoklással. | `docs/tananyag.md` |
| RF-3 | Az ütemező technikára szabott adagot kap: `pacerCycles` (4-7-8: 4 vagy 8 kör, oroszlánlégzés: 3 vagy 5 kör), körszámlálóval és a kör végén automatikus leállással; tartásos ritmusnál az alapértelmezés 1 perc. | `src/types/breathwork.ts`, `src/components/breath-pacer.tsx`, `src/data/breathwork/klinikai.ts`, `kundalini.ts` |
| RF-4 | Ha van ütemező, a kontraindikációs blokk mindig elé kerül; a nyilatkozat szövege „a fenti kontraindikációkra” hivatkozik, és az ülő vagy fekvő testhelyzetet is tartalmazza. | `src/app/(site)/legzestechnikak/[slug]/page.tsx`, `breath-pacer.tsx` |
| RF-5 | Sétáló légzésvisszatartás: víz, kerékpár, forgalom teljes tiltása, szint `magas`. | `src/data/breathwork/sport.ts` |
| RF-6 | Az állapot szerinti ajánló (légzés és meditáció) nem listáz `magas` szintű technikát, és ezt a felületen jelzi; a Wim Hof és az Alkaline breathing kikerült az „elfojtott” állapotból; a „befagyott” állapot iránya szelíd, nyitott szemű aktiválást ajánl, katarzist csak élő vezetéssel. Új ellenőrző szabály: magas szint nem lehet az ajánlóban. | `legzestechnikak/browser.tsx`, `meditaciok/browser.tsx`, `katarzis.ts`, `meditations/taxonomy.ts`, `scripts/check-breathwork.ts` |
| RF-7 | Kötelező biztonsági keret a tananyagban: 9 kérdéses belépési önértékelés teendőkkel, egységes stop-szabály, a tartások általános szabálya, a nemkívánatos meditációs élmények kezelése (szünet, járó meditáció, elérhetőség). | `docs/tananyag.md` |

### 8.2 Finomhangolások (🟡)

| Észrevétel | Javítás | Fájl |
| --- | --- | --- |
| `aria-live="assertive"` | `polite` | `breath-pacer.tsx` |
| Első percek figyelmeztetés | Új bevezető mondat (ülve vagy fekve; erőltetett fázisnál leállítás) | `breath-pacer.tsx` |
| Kvíz előkészítő protokoll | Egységesen 3–5 fiziológiás sóhaj + 9 kör bhrámarí a kvízben és a tananyagban | `kviz/jelenlet/page.tsx`, `docs/tananyag.md` |
| Ezoterikus zárórituálék | „Személyes lezáró beszélgetés” | `docs/tananyag.md` |
| „Trauma rögzül a szövetekben”, Szvapna EEG | Pontos megfogalmazás; a turíja filozófiai fogalomként jelölve | `docs/tananyag.md` |
| Metta „haragosok”, tonglen | Traumaérzékeny leckeszövegek, a sötét füst helyett választható semleges kép | `docs/tananyag.md` |
| Fiziológiás sóhaj „felületaktív anyag” | Az alveolus-újranyitás óvatos megfogalmazása forrással (Li és mtsai, 2016) | `klinikai.ts`, `breathwork/taxonomy.ts` |
| Állva végzett hiperventiláció | A hiperventilációs kockázati figyelmeztetés kiegészítve („Csak ülve vagy fekve…”), és az Osho dinamikus, Csakra Légzés adatlapon külön mondat | `breathwork/taxonomy.ts`, `meditations/osho.ts` |
| Werntz 1983 | Gyenge, nem megerősített összefüggésként | `meditations/hindu-joga.ts` |
| Kjaer 2002 (65%) | 8 fős minta és becsült érték jelölve | `meditations/hindu-joga.ts` |
| Polivagális modell, MBCT | „népszerű, de vitatott”; „támogatják” | `meditations/taxonomy.ts` |
| Nemkívánatos meditációs élmények | Gyakoriság és teendők az alapozó részben | `src/data/encyclopedia-basics.ts` |
| Csontritkulás, porckorongsérv | Módosítás a gerinces levélben (kódban és a dokumentációban) | `src/lib/intro-letters.ts`, `docs/bevezeto-levelek.md` |
| Belépési önértékelés (3.6) | Kérdések és teendők a tananyag biztonsági keretében | `docs/tananyag.md` |

### 8.3 Fontos észrevételek (🟠), amelyek szintén javítva

- **Tartás rövidítése az ütemezőben:** „Az adatlap szerint / Rövidebb (legfeljebb 2 mp) / Tartás nélkül” választó minden tartásos ritmusnál, magyarázó szöveggel; 4-7-8-nál „gyorsabb számolás” (`pacerFastCount`, az arány marad, 60%-os fázisok).
- **Egyperces légzés:** nincs ütemező (4-es nehézség); az oldal külön indoklást ír ki. Új szabály: 4-es vagy nehezebb technikához nincs ütemező.
- **Szintek egységesítése:** Transformational Breath `magas`/d4; bhasztriká `magas` (és kikerült a „fáradt” állapotból; a fáradtság-ajánló a lassú tempójú kapálabhátit említi); kévala kumbhaka és embrionális légzés `magas`; fordított hasi légzés `fokozott`; a 4-7-8, a dobozlégzés, a háromszög- és a taktikai légzés `visszatartas` címkét kapott. Új szabályok: 5-ös nehézség csak `magas` szinten; 4 mp-es vagy hosszabb tartás csak visszatartás-címkével; `alap` szinten a rövid tartáson kívül nincs kiemelt kockázat.
- **Wim Hof kezdő szint:** „képzett oktató jelenlétében, ülve vagy fekve”.
- **Nádí sódhana (meditáció):** `fokozott` szint, utalás a légzéstechnikai adatlap tartásos fokozataira. A slug (`nadi-shodhana`) a már kiadott linkek miatt változatlan.
- **Egységes ülésbiztonsági útmutató:** `src/data/seating.ts` + `src/components/seating-note.tsx`; az enciklopédiák alapozó részében és mind a 23 adatlapon (13 meditáció, 10 légzéstechnika), ahol lótusz-, térdelő, sarkon ülő vagy keresztezett lábú póz szerepel.
- **Lótuszkurzus leírása:** csípőalapú megközelítés, éles térdfájdalomnál kilépés, egyenrangú alternatív ülés (`src/lib/community.ts`). A „Biztonságos lótuszülés mesterkurzus” terméknév üzleti döntés (CLAUDE.md, ARCULAT), ezért nem változott.
- **E-mail bevezető:** a biztonsági lábléc (`SAFETY_NOTE`) mind a 15 levél végén megjelenik.
- **Kvíz 1. kérdés** és az alapozó szöveg: a légzés kettős irányítású, nem „az egyetlen autonóm folyamat”.
- **Tananyag neuro-mítoszai:** agyfélteke-szinkronizáció, finomtest = anatómia, prána = ATP, „DMN teljes lecsendesítése”, n. phrenicus, „azonnal aktiválja”, „leállítja az üss vagy fuss reakciót” pontos megfogalmazásra cserélve; szama vritti és dobozlégzés szétválasztva; a „teljes fiziológiás sóhaj” saját összeállításként jelölve.
- **Kapálabháti és trátaka a tananyagban:** beilleszthető leckeszöveg a kizáró okokkal és az adaggal.
- **Terminológia:** `hiperventilláció` → `hiperventiláció` (a teljes kódbázisban és dokumentációban, az azonosítók változatlanok), `polyvagális` → `polivagális`, a kvízben és a tananyagban fiziológiás sóhaj, bhrámarí, ánápánaszati, kumbhaka, nádí sódhana, kapálabháti, trátaka, jóga nidra, szama vritti, vipasszaná.

### 8.4 Nyitva maradt (a repón kívül, vagy döntést igényel)

- A Skool-tartalmak (videók, hanganyagok, lótuszkurzus, ászana-videótár) átnézése a 7. fejezet listája szerint, és az önértékelés, a stop-szabály tényleges beépítése a leckékbe.
- Az Alkaline breathing esetleges visszahozatala élő alkalomra (Bálint döntése).
- Az adatbázisban már közzétett blogcikkekben a régi írásmód (`hiperventilláció`) kézi cseréje, ha előfordul.
