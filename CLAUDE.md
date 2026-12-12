# CLAUDE.md — Kardos Bálint & Sadhana Idegrendszerfejlesztő Társaság (Teljes Kontextus és Rendszer-specifikáció)

## 1. Alapító, Számlázási Entitás és Szakmai Háttér
- **Név:** Kardos Bálint
- **Szakmai titulus és kompetenciák:**
  - Jógaoktató, életmódorvoslás-alapú életmód-tanácsadó (titulus, 2026. december 1.; mondatban: „Jógaoktató és életmódorvoslás-alapú életmód-tanácsadó vagyok.”; a „holisztikus életmód-tanácsadó” megnevezés helyett; a korábbi „Idegrendszer-fejlesztő mentor…” titulus megszűnt; az „integratív” szó nem használható)
  - **Életmódorvoslás-alapú életmód-tanácsadó** (LifestylePro Academy; angolul Lifestyle Medicine Consultant) – a pontos magyar megnevezés (2026. december 1.); lényege: holisztikusan, az életmódorvoslás hat pillére (táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok, káros szerek kerülése) mentén élni egészséges, kiteljesedett életet. A szakterület neve a felületen: „életmódorvoslás”.
  - RYT-500 minősítésű jógaoktató (Rishikesh, India — 500 órás képzés)
  - Az *Egy Kedves Üzenet* (műsor és márka) házigazdája és az *Integrált meditációs és idegrendszer-fejlesztő podcast* alkotója
- **Számlázási és jogi entitás (KRITIKUS):**
  - **Kardos Bálint egyéni vállalkozó (KATA adózó, alanyi adómentes — `AAM`)**.
  - A KATA törvényi szabályai miatt a platform kizárólag **magánszemélyeknek** értékesíthet, céges (B2B) adószámos számlázás szigorúan tilos!
  - Minden Számlázz.hu e-számlán az áfakulcs: **`AAM`**, nettó = bruttó összeggel, a fejlécben `kata="true"` jelöléssel.
- **Módszertani alapvetés és hangnem:**
  - A klasszikus kontemplatív hagyományok (légzésszabályozás, meditáció, szomatikus figyelemirányítás) és a modern idegtudomány / életmód-orvostan (polyvagális elmélet, vagus-tónus stimuláció, HRV, Default Mode Network szabályozás) ötvözése.
  - **Szigorúan tilos:** Bármilyen ezoterikus sallang, dogma, misztifikálás, spirituális zsargon vagy teljesítménykényszert keltő „hustle” marketing nyelvezet.
  - **Stílus:** Nyugodt, tiszta, földelt, tudományosan megalapozott, emberi és közvetlen magyar kommunikáció.

---

## 2. A Teljes Digitális és Fizikai Ökoszisztéma

A **Sadhana Idegrendszerfejlesztő Társaság** egy összehangolt ökoszisztéma központi elmélyülő tere:

1. **`akardosbalint.hu` (Központi weboldal és szakmai hub):**
   - Vercel hostingon fut (`DNS A: 216.198.79.1`), levelezése Zoho Mailen keresztül működik (`balint@akardosbalint.hu`, `info@akardosbalint.hu`).
   - Innen indulnak a látogatók a havi budapesti Nyílt Meditációs Estekre, a podcasthoz és a Társaságba.
2. **`tarsasag.akardosbalint.hu` (vagy `akardosbalint.hu/tarsasag`) — Sadhana Idegrendszerfejlesztő Társaság:**
   - **Ezt az egyedi Next.js webalkalmazást építjük most.**
3. **`egykedvesuzenet.hu` — Egy Kedves Üzenet (a műsor és a teljes márka neve; az „Egy Kedves Műsor” elnevezés nem használható):**
   - Élőben közvetített (YouTube / TikTok Live) és rövid videós formátum, ahol a nézők/tagok által beküldött hálaüzeneteket Bálint meglepetés-telefonhívásokon keresztül adja át.
   - Kapcsolódó fizikai termékek: *Egy Kedves Kártyajáték*, *Egy Kedves Könyv*, *Egy Kedves Doboz*.
   - **Integráció a Társasággal:** A Társaság tagjai havi keretük erejéig díjmentes **Elsőbbségi Kedves Üzenetet** küldhetnek (Társasági Tagság: havi 1 db; Belső Kör: havi 3 db), ezen felül pedig szabadon választott összegű díjért küldhetnek további üzeneteket (amelyek az összeg csökkenő sorrendjében kerülnek feldolgozásra). Jogilag ez **digitális szolgáltatás, nem adomány** — minden befizetésről AAM számla készül.
4. **`privatkozlony.hu` — Privát Közlöny *(jelenleg fejlesztés alatt álló projekt)*:**
   - AI-szerkesztett, éjszaka automatikusan (04:30-kor) kinyomtatott reggeli A4-es fekete-fehér fizikai újság (*Email-to-Print* támogatással), amely kiváltja a reggeli okostelefon-használatot és értesítési zajt.
   - **Integráció a Társasággal:** A Társaság adatbázisa előkészíti hozzá a jogosultsági zászlót (`profiles.privat_kozlony_pro = true`), és egy védett belső végpontot (`GET /api/internal/member-status`) biztosít, így amint a *Privát Közlöny* élesedik, az aktív Társasági tagok automatikusan, külön díj nélkül megkapják a teljes PRO verziót.
5. **Integrált meditációs és idegrendszer-fejlesztő podcast:**
   - 5–10 perces szóló epizódok (Spotify / Apple Podcasts) a stressz, a légzés és a figyelem neurobiológiájáról.
6. **Élő események Budapesten (pl. Udgama ECO Központ, max. 15 fő):**
   - Havi **Nyílt Meditációs Estek** (adomány / terembérleti hozzájárulás alapon, külsősök és tagok számára vegyesen).
   - Évi 4 zárt **Élő Gyakorlónap** (kizárólag a Társaság tagjainak).
   - Évi 3 zárt **Szabadság Elvonulás** (3–4 napos, kizárólag az *IP 3* programot elvégzett tagoknak).

---

## 3. A Sadhana Idegrendszerfejlesztő Társaság Működési Filozófiája

- **Jelmondat:** *Jelenlét – Tudatosság – Szabadság*
- **Közösségi kultúra („Tapasztalat, nem tanácsadás”):**
  - A Társaság nem egy egyszemélyes színház, ahol Bálint mindent megmond, hanem egy **öntevékeny, kölcsönös megtartó közösség (peer-to-peer ökoszisztéma)**.
  - A tagok nem diagnosztizálják és nem okítják egymást — saját gyakorlati tapasztalataikat, megfigyeléseiket osztják meg (pl. mi segített egy nehezebb esti gyakorlásnál).
  - **UI/UX tervezési törvények (Idegrendszer-barát felület):**
    - **TILOS** a villogó jelvények és a tolakodó push/e-mail értesítések. *(A ranglistára vonatkozó korábbi tilalmat a 7.16 felülírja: tagi ranglista van.)*
    - Nyugodt, papírszerű, minimalista dizájn: meleg törtfehér háttér (`#FAF9F6`), mély olajzöld/földszínű akcentusok (`#2D4739`), sötét antracit szöveg (`#1F2421`).
    - A posztoknál a klasszikus „Like” helyett két nyugodt reakciógomb van: **`Köszönöm, hasznos volt`** és **`Hasonlót tapasztaltam`**.
    - A hozzászólók neve mellett diszkréten megjelenik az aktuális gyakorlási fázisuk (`current_stage_label`, pl. `I. Modul · 4. hét` vagy `IP 3 Felkészülő`).
    - Külön szűrő van a **`Megválaszolatlan posztok`** kiemelésére, hogy a haladóbb tagok figyelme természetes módon azok felé forduljon, akik még nem kaptak választ.
    - Minden péntek reggel automatikusan kimegy egy közösségi körkérdés (`penteki_kor`) 3 egyszerű kérdéssel (*Mi volt a legnehezebb idegrendszeri helyzet a héten? Melyik gyakorlat működött élesben? Miben segíthet most a társaság?*).

---

## 4. Fejlődési és Tananyag-ív (Lépcsőzetes Hozzáférés)

A tananyag négy egymásra épülő lépcsőből áll. A belépő tagok látják a teljes ívet a menüben (zárt lakat ikonnal a még nem nyitott lépcsőknél), hogy lássák a fejlődési utat:

1. **1. Lépcső: I. Modul (Jelenlét) + I. Integrációs Program (IP 1 — 8+1 hét)**
   - Belépéskor azonnal elérhető minden aktív tagnak (`tier <> 'none'`).
   - Heti ütemezéssel (`week_number = 1..9`) nyílnak meg a rövid elméleti videók és napi 10–15 perces vezetett hanganyagok (légzésmechanika, Anapanaszati, Sama Vritti, Nadi Shodhana, Kájánupassaná), napi gyakorlás-pipálással.
2. **2. Lépcső: II. Modul (Tudatosság) + II. Integrációs Program (IP 2 — 8+1 hét)**
   - Elérhető: közösségi aktivitással vagy egyszeri gyorsított fizetéssel (`54 940 Ft`), illetve a *Belső Kör* tagjainak külön díj nélkül.
   - **Kritikus szabály:** Minden esetben **kizárólag admin manuális jóváhagyással** (`m2_unlocked = true`) nyílik meg a biztonságos folytonosság érdekében.
3. **3. Lépcső: III. Integrációs Program (IP 3 — 8+1 hét)**
   - A *III. Modul (Szabadság Elvonulás)* kötelező előfeltétele.
   - Elérhető: közösségi aktivitással vagy egyszeri gyorsított fizetéssel (`44 940 Ft`; *II. Modul + IP 3* kombinált csomagban: `89 940 Ft`), illetve a *Belső Kör* tagjainak külön díj nélkül.
   - **Kritikus szabály:** Kizárólag **admin manuális jóváhagyással** (`ip3_unlocked = true`) nyílik meg.
4. **4. Lépcső: III. Modul — Szabadság Elvonulás (évente 3 alkalommal, 3–4 napos zárt elvonulás)**
   - Kizárólag az *IP 3* elvégzése és admin jóváhagyás (`retreat_unlocked = true`) után válik láthatóvá és foglalhatóvá. Külsősök számára nem elérhető.

---

## 5. Tagsági Szintek, Árazás (HUF) és Kapacitási Szabályok

### Tier 1: Társasági Tagság (`tier = 'tarsasagi'`)
- **Ár:** `9 940 Ft / hó` | `99 400 Ft / év` *(2 hónap ajándék)* | Alapítói bevezető kuponnal: `7 940 Ft / hó`
- **Jogosultságok:**
  - Teljes közösségi tér és napi gyakorlási napló.
  - `I. Modul (Jelenlét) + IP 1 (8+1 hét)` azonnal nyitva.
  - Haladó modulok (`II. Modul + IP 2`: `54 940 Ft`, `IP 3`: `44 940 Ft`, csomagban: `89 940 Ft`) aktivitással vagy gyorsított vásárlással + admin jóváhagyással.
  - **Heti 1 online közös meditáció** (élő részvétel) + **Havi Q&A felvétel archívum** (kérdéseket élőben csak a *Belső Kör* tehet fel).
  - **Privát Közlöny PRO:** Aktív tagság alatt díjmentes (`privat_kozlony_pro = true`).
  - **Elsőbbségi Kedves Üzenet:** Havi `1 db` díjmentes (`free_messages_remaining = 1`); további üzenetek adomány alapon (összeg szerint csökkenő sorrendben feldolgozva).
  - **Havi Nyílt Meditációs Estek (Budapesten és online):** A személyes férőhelyek **maximum 50%-a** (pl. 15 fős teremben max. 7 fő) foglalható le a Társaságon belül, hogy mindig maradjon hely külsősöknek. A *Belső Kör* 48 órás előfoglalása után a fennmaradó társasági kvótára `3 200 Ft` terembérleti hozzájárulással (35% kedvezmény a 4 940 Ft-os külsős árból) lehet jelentkezni.
  - **Élő Gyakorlónapok (évi 4x — zárt közösségi esemény):** Külsősök elől teljesen zárt; részvétel `6 460 Ft` terembérleti hozzájárulással.
  - **III. Modul: Szabadság Elvonulás (évi 3x, IP 3 után):** Részvétel tiszta önköltségi áron (szállás, teljes vegán étkezés és terembérlet — kb. `65 000 – 85 000 Ft`).
  - **1-on-1 privát konzultáció:** Külsősök elől zárt egyéni konzultáció foglalási jog `15 000 Ft / alkalom` tagi alapáron.

### Tier 2: Belső Kör (`tier = 'belso_kor'`)
- **Ár:** `27 940 Ft / hó` | `279 400 Ft / év` *(2 hónap ajándék)* | Alapítói bevezető kuponnal: `22 940 Ft / hó`
- **Jogosultságok (minden Tier 1 elem + az alábbiak):**
  - **Teljes digitális tananyag-ív külön díj nélkül:** `II. Modul + IP 2` és `IP 3` felkészítő program is benne van az árban (admin szakmai ütemezésével és manuális nyitásával).
  - **Havi 1 élő Q&A aktív részvétel és kérdezési jog:** Kizárólag a *Belső Kör* tagjai léphetnek be az élő adásba és tehetnek fel kérdéseket.
  - **Privát Közlöny PRO:** Aktív tagság alatt díjmentes (`privat_kozlony_pro = true`).
  - **Elsőbbségi Kedves Üzenet:** Havi `3 db` díjmentes (`free_messages_remaining = 3`); további üzenetek adomány alapon.
  - **Havi Nyílt Meditációs Estek:** `0 Ft` (díjmentes terembérleti hozzájárulás) + **48 órás elsőbbségi helyfoglalás** az 50%-os társasági kvótán belül.
  - **Élő Gyakorlónapok (évi 4x — zárt):** `0 Ft` (díjmentes) + elsőbbségi helyfoglalás.
  - **III. Modul: Szabadság Elvonulás (évi 3x, IP 3 után):** `0 Ft` (teljesen díjmentes részvétel, szállással és teljes vegán étkezéssel együtt) + elsőbbségi helyfoglalás.
  - **1-on-1 privát konzultáció:**
    - Éves előfizetés (`279 400 Ft / év`) esetén: évi `4 alkalom` díjmentes (`0 Ft`, `free_consultations_remaining = 4`).
    - További alkalmak / havi előfizetőknek: kedvezményes `13 000 Ft / alkalom`.

---

## 6. Technikai Architektúra és Fejlesztési Szabályok

- **Tech Stack:**
  - **Frontend & Backend:** Next.js 15 (App Router, TypeScript, Server Actions, Server Components)
  - **Styling:** Tailwind CSS + Lucide React ikonok
  - **Adatbázis & Auth:** Supabase (PostgreSQL + Magic Link Auth + `FORCE ROW LEVEL SECURITY` minden táblán)
  - **Média tárhely:** Bunny.net Stream / Storage (időkorlátos aláírt URL-ekkel védett meditációs hanganyagok és oktatóvideók)
  - **Fizetés & Számlázás:** Stripe (HUF) + Számlázz.hu Agent API (KATA / `AAM` automatikus e-számlázás)
  - **Tranzakciós e-mailek:** Resend
  - **Hosting & Cron:** Vercel
- **Fejlesztési stratégia (Backend-First):**
  1. **Adatbázis és biztonság:** `001_initial_schema.sql` (`profiles`, `stripe_events`, `modules`, `lessons`, `lesson_completions`, `posts`, `comments`, `post_reactions`, `events`, `event_registrations`, `kind_messages` táblák, `FORCE RLS`) + `002_rpc_functions.sql` (`SECURITY DEFINER` atomi függvények `FOR UPDATE` zárolással a 48 órás előfoglaláshoz és kvótazároláshoz).
  2. **Stripe + KATA Számlázás:**
     - Checkout munkameneteknél `tax_id_collection: { enabled: false }` (csak magánszemélyek vásárolhatnak).
     - Idempotens `/api/webhooks/stripe` végpont: aláírás-ellenőrzés → `stripe_events` deduplikáció → `profiles` jogosultságok és havi/éves keretek frissítése → Számlázz.hu `AAM` + `kata="true"` e-számla kiállítása.
  3. **Belső ökoszisztéma végpont:** `GET /api/internal/member-status?email=...` (`INTERNAL_API_SECRET` fejléccel), amellyel a fejlesztés alatt álló *Privát Közlöny* élesítéskor lekérdezheti a tag `privat_kozlony_pro` státuszát.
  4. **Ütemezett feladatok:** Vercel Cron (`/api/cron/monthly-reset` hó 1-jén a `free_messages_remaining` visszaállítására; `/api/cron/friday-checkin` péntek reggelenként az automatikus közösségi körkérdéshez).
  5. **Szigorú tilalom:** Soha ne olvasd be és ne írd ki a `.env.local` fájl tartalmát (csak a `.env.example` sablont kezeld). Minden jogosultság-ellenőrzés szerveroldalon történjen.

---

## 7. Rögzített üzleti döntések (2026. november — kötelező érvényű)

> **Irányváltás (2026. november 25.):** A Társaság megszűnik. A fő szolgáltatás egy egyéni, 4+4 hónapos online idegrendszer-fejlesztő program, nem nyilvános árral, kötelező felmérés és konzultáció után. A Napi Közlöny megszűnik; a Nyílt Est és az Egy Kedves Üzenet marad. Részletek: `docs/KONCEPCIO.md` — ahol ütközik az alábbiakkal, az az irányadó.

> **Arculat (2026. november 25-től mérvadó):** minden felhasználónak látható szövegnek a `docs/ARCULAT.md` arculati alapjához kell illeszkednie: egyéni, holisztikus program (a jóga nyolc ága + az életmód-orvostan hat pillére), fő cím: „Találd meg a nyugalmad – és tartsd is meg a hétköznapokban.”, alcím: „Több ezer éves jógikus légző- és meditációs gyakorlatok, modern életmód-orvostani keretrendszerben – rád szabva.” Központi üzenet: hosszú távú út, már ma használható eszközökkel. Tipográfia: magyar gondolatjel (–). Végzettség: RYT-500 marad mindenhol. Ahol ez és a korábbi pontok ütköznek, az ARCULAT.md az irányadó.

> **A program 16 hetes (2026. november 28.):** a 4+4 hónap helyett 16 hét, hetente egy 60 perces egyéni online alkalom (1–8. hét Jelenlét, 9–16. hét Tudatosság, a második modul a 9. héten nyílik). Fizetés: egy összeg vagy 4 havi részlet (a 8 részletes mód megszűnt); az ár még eldöntendő. A heti beszámoló csak a 16 hét alatt küldhető; a tananyag, a gyakorlási terv és a napló utána is elérhető marad (025-ös migráció).

> **Új név (2026. december 1., védjegy-ellenőrzés alatt, a `rebrand/upaya-tarsasag` ágon):** a márka neve **Upāya Társaság** (ā = U+0101), a módszeré **Upāya-módszer**. Névelő: mindig „az Upāya Társaság”; oldalanként az első előfordulás teljes név, utána maradhat „a Társaság”. ASCII-alak (URL, azonosító): `upaya`. A tagsági szint neve marad: „Társasági tagság”. Az alábbi „Sādhana Társaság” említések így értendők.

> **Sādhana Társaság (2026. november 29.) – a legfrissebb, minden korábbit felülír:** a fő termék havidíjas Skool-közösség (Jelenlét → Tudatosság → Szabadság, mindegyikhez tréning + 8+1 hetes integrációs program; sorrend: T1 → IP1 → T2 → IP2 → T3 → IP3; belépéskor csak a Jelenlét nyitott, a 2. és 3. szakasz egyszeri díjjal vagy Skool-szint elérésével nyílik; szakmai törzsanyag: `docs/tananyag.md`). **A VIP szint 2026. december 10-én megszűnt (Bálint döntése), két szint maradt: Standard és Premium; a VIP-re vonatkozó alábbi részek csak történetiek.** Három szint (2026. december 4.; a helyes megnevezés **Standard / Premium / VIP**, 2026. december 7.): Standard (27 USD/hó), Premium (67 USD/hó: + havi konzultációs nap 25 perces egyéni konzultációval, élő kérdezz-felelek kérdezési joggal, havi workshop, saját ritmusú szakasznyitás), VIP (297 USD/hó: + kéthetente 55 perces egyéni alkalom, 90 perces első alkalom, közvetlen üzenetváltás); éves díj = 10 havi díj; a Skoolon USD-ben, mindhárom szinten (a VIP-en is) 7 napos próbaidővel; a díjfizetést és a számlázást a Skool intézi. Részletek: `docs/ARCULAT.md` 00. pont, `src/lib/community.ts`. A 2. és a 3. szakasz Standardban közösségi aktivitással díj nélkül nyílik (szintküszöb: Tudatosság a 4., Szabadság az 5. Skool-szintnél); a fizetős gyorsítás 2026. december 4-én megszűnt. A korábbi „Társasági tagság” / „Belső Kör” név nem használható. Minden szinten (2026. december 8.): heti 1 élő közös meditáció (a heti jógaórák a weboldalon nem szerepelnek, Bálint kérése), biztonságos lótuszülés mesterkurzus (a havi kihívás helyett; írásos bejelentkezésekkel), átmozgató ászana-gyakorlatok videótára (reggeli-esti rutin, 10–15–30 perces gyakorlások), egészséges recepttár. Az egyéni program, az Egy Kedves Üzenet és a Cégeknek oldal megszűnt, a Nyílt Est marad. Részletek: `docs/ARCULAT.md` 00. pont, `src/lib/community.ts`. **Fókusz (2026. december 1.):** a kommunikáció középpontjában a légzőgyakorlatok és a meditáció állnak; az idegrendszer fejlesztése ezek velejárója, nem a fő téma. **A fő megkülönböztető érték (USP):** Bálint egyszerre jógaoktató (keleti, gyakorlati oldal) és életmódorvoslás-alapú életmód-tanácsadó (nyugati, tudományos, holisztikus oldal) – az ősi gyakorlatokat az életmódorvoslás szemével tanítja; minden fő üzenet erre épül (hero-cím: „Ősi jógikus gyakorlatok modern tudományos alapon.” (Bálint saját megfogalmazása); az alcím a „Mindenki helyett helytállsz – de rád ki figyel?” kérdéssel indul (fő fájdalompont: krónikus túlterheltség – munka, otthon, család, megfelelés mindenkinek) – a cím legfeljebb egy rövid mondat, a megkülönböztető érték a cím alatti szövegben és a külön szakaszban jelenik meg; főoldali szakasz: „Két irányból vizsgálom ugyanazt”). Orvosnak nem nevezzük, gyógyítást nem ígérünk. **Copywriting-tiltólista (2026. december 1.):** gondolatjel és változatai (–, —, gondolatjelként használt -) és a „nemcsak X, hanem Y” szerkezet nem szerepelhet a felhasználónak látható szövegben (részletek: `docs/hangnem.md`).

> **Acélidegek Mentorprogram (2026. november 28., megszűnt 2026. november 29-én):** a weboldal egyetlen célja a konzultációfoglalás az Acélidegek Mentorprogramra (fő ígéret: „Vedd újra a kezedbe az életed irányítását. Az út az idegrendszered fejlesztésén át vezet.”). Ár, programfelépítés, gyakorlatnév, mérőeszköz, létszám a nyilvános oldalon nem szerepel. Ingyenes, 55 perces konzultáció; a jelentkezés a kérdőívvel indul (4. változat, 14 kérdés, Idegrendszer-térkép; 027-es migráció, `submit_application_v4`), a `/konzultacio` oda irányít. Részletek: `docs/ARCULAT.md` 0. pont.

> **Admin-only aldomain (2026. december 8.):** a `tarsasag.akardosbalint.hu` kizárólag az admin felület (Áttekintés, Nyílt Estek, Blog, Fiókok; a Számlák oldal és a bevételi határ kijelzése 2026. december 8-án megszűnt). A résztvevői oldalak (program, gyakorlás, napló, közösség, Kedves Üzenet, konzultáció stb.) és a megszűnt admin részek (jelentkezések, időpontok, résztvevők, ajánlatkérések, tananyag, túrák, továbblépés, Kedves Üzenetek) törölve; a régi linkek az `/admin`-ra irányítanak (`src/middleware.ts`, `ADMIN_PATHS`). Belépő linket csak admin vagy superadmin jogú fiók kap. Az adatbázis táblái megmaradtak, csak a felület szűnt meg.

> **Statisztika (2026. december 11., Bálint kérése):** az adminban „Statisztika” menüpont (`/admin/statisztika`): Weboldal (látogatók, munkamenetek, oldalak, belépő és kilépő oldalak, források és csatornák, UTM-kampányok, eszközök, országok, napszak-hőtérkép, kattintások, keresések, 404-ek, betöltési sebesség; oldalankénti részletek: `/admin/statisztika/oldal?p=`), Blog (cikkenként megtekintés, olvasási idő, végigolvasás, görgetés, bevezető-feliratkozás) és Levelek (minden kiküldött levél összesítve, típusonként és egyesével: kézbesítés, megnyitás, kattintás, visszapattanás, spam; `/admin/statisztika/levelek/[id]`). Saját, süti nélküli mérés: `src/components/site-tracker.tsx` → `/api/m` → `site_views`, `site_events`; a látogatói azonosító naponta változó HMAC, IP-címet és teljes böngészőazonosítót nem tárolunk; bot-szűrés; a tarsasag aldomain nem mért. Levélnapló: minden `sendEmail`/`sendBulk` hívás az `email_log` táblába ír (kategória: `src/lib/email-categories.ts`), az eseményeket a Resend webhook (`/api/webhooks/resend`) tölti. Megőrzés: látogatottság 25 hónap, levélnapló 13 hónap (`purge_site_stats`, pg_cron). Saját látogatás kizárása: `?ne-merj=1` (visszakapcsolás: `?ne-merj=0`). Migráció: `20261211100000_site_stats.sql` (élesen alkalmazva). Adatkezelési tájékoztató: „A weboldal” szakasz.

> **Meditációs Est (2026. december 12., Bálint döntése):** a „Nyílt Meditációs Est” / „Nyílt Est” neve mindenhol **Meditációs Est**; az alábbi említések így értendők. A technikai nevek (`nyilt_est`, `/nyilt-estek`, `open_evening`) változatlanok. Migráció: `20261212130000_meditacios_est_rename.sql` (díjtétel-címke, blogcikkek).

> **Élő események és egynapos tréning (2026. december 10., Bálint döntése; a 7.18 „Nincsenek tréningnapok” pontját felülírja):** a Nyílt Estek oldal helyett **Élő események** oldal van (`/elo-esemenyek`, a menüben „Élő események”; a régi `/nyilt-estek` 308-cal ide irányít, az egyes estek oldalai maradnak a `/nyilt-estek/[id]` alatt). Rajta az **egynapos tréningek** és a Nyílt Meditációs Estek. **Bevezetés a Jelenlétbe (2026. december 10., Bálint döntése; a korábbi „Upāya Jelenlét modul” tervét felülírja):** egynapos élő tréning, **29 960 Ft / fő**, **9:00 és 17:00 között** (ebédszünettel és rövid szünetekkel), 15 fő, első alkalom: 2027. január 30., Udgama ECO Központ. Bevezető nap, amelynek tananyaga **nem ütközik a Skool tananyagával** (nem a Jelenlét szakasz élő változata); a Skoolra csak továbblépésként utalunk. Az élő alkalmat nem értékeljük le (személyes visszajelzés, egy teljes nap elmélyülés, a csoport). Jelentkezés a weboldalon, Stripe-os bankkártyás fizetéssel, jelentkezésenként egy hely; a Stripe-termék („Egynapos tréning”) az első fizetéskor jön létre, az azonosítója a `price_catalog.kepzes` sorba kerül. **Elégedettségi garancia (Bálint döntése):** ha a résztvevő nem elégedett, a tréning végén szóban, majd a nap végéig írásban (e-mailben) jelzi, és a teljes díjat indoklás nélkül visszakapja (legfeljebb 30 napon belül, az eredeti fizetési módra; a 30 napot és az e-mailes megerősítést csak az ÁSZF említi, a felületen és a levélben csak annyi áll, hogy a tréning végén szóljon (2026. december 10.); a 7.2 és 7.9 „nincs pénzvisszafizetés” szabálya alól kivétel; a visszatérítés kézzel a Stripe-ban). **Cégeknek is:** a tréning oldaláról a „Cégeknek” szakasz és az ajánlatkérő űrlap 2026. december 10-én Bálint kérésére lekerült (a korábbi ajánlatkérések az adminban megmaradnak); korábban: „Cégeknek” szakasz és ajánlatkérő űrlap (ár nincs kiírva; `business_inquiries`, `formats = treningnap`, `submit_business_inquiry`; Bálint értesítő levelet kap; admin: Élő események → Céges ajánlatkérések; 1 év után automatikus törlés); a céges megtartás feltételei külön írásos megállapodásban. Működés: a Nyílt Est foglalási rendszere (`events.kind = 'kepzes'`, `reserve_open_evening`, `public_trainings`, Stripe metadata `training_guest`, számlatétel-kód `kepzes`, visszaigazoló levél: `trainingConfirmationParagraphs`); tartalom: `src/lib/trainings.ts`; oldal: `/elo-esemenyek/trening/[id]`; admin: Élő események (új tréning, adatok módosítása, jelentkezők, CSV); ÁSZF `#kepzes`, adatkezelés `#kepzes`, `#ceges-ajanlat`. Migráció: `20261210180000_event_kind_kepzes.sql` (élesen alkalmazva), `20261210180100_trainings.sql`.

> **Fizetős Nyílt Estek (2026. december 7., januártól érvényes – a lenti 2026. november 27-i pontot felülírja):** a részvétel egyszeri **3 470 Ft / fő**, a weboldalon Stripe Checkouttal fizetve (`nyilt_est_kulsos`, `OPEN_EVENING_PRICE_HUF`). Egy fizetéssel legfeljebb **2 jegy** (`event_registrations.seats`, a helyszámítás a `seats` összegével). A hely a fizetésig az adatbázisban van tartva (`reserve_open_evening`), a sikeres fizetés után megy a visszaigazoló levél (Stripe webhook → `finalizeOpenEveningBooking`); ugyanekkor Bálint is értesítő levelet kap a jelentkezésről (név, e-mail, jegyek, összeg, szabad helyek; `SITE.adminEmail`), az egészségi megjegyzés szövege nélkül (2026. december 9.). **Külső rendszert nem használunk (2026. december 8.):** a jelentkezések csak az adatbázisban vannak, és az admin felületen látszanak (Nyílt Estek: jelentkezők és CSV-letöltés; Áttekintés: legutóbbi jelentkezések); a Google-űrlapba továbbítás megszűnt. **Nincs visszatérítés, a jegy átadható** (e-mailben); ha Bálint mondja le az estet, a teljes díj visszajár. Elállási jog nincs (meghatározott időpontú szabadidős szolgáltatás), a tudomásulvétel a `purchase_consents` táblában (`date_bound_event_no_withdrawal`). Admin: új Nyílt Estnél az „Adomány alapú” alapból nincs bejelölve. Migráció: `20261208100000_paid_open_evenings.sql`.

> **Nyílt Estek (2026. november 27.):** minden Nyílt Meditációs Est adomány alapú (díjmentes részvétel, a helyszínen belátás szerint támogatható); a 4 940 Ft-os részvételi díj és a „program résztvevőinek díjmentes” előny megszűnt. Az admin felületen új eseménynél az „Adomány alapú” alapból be van jelölve.

> **Cégeknek (2026. november 26.):** van „Cégeknek” oldal (`/cegeknek`) cégre szabott tréningnapokkal, többalkalmas programmal, előadással és vezetői egyéni programmal; ár nincs kiírva, csak ajánlatkérő űrlap (`business_inquiries`, `submit_business_inquiry`, admin: Ajánlatkérések, 1 év után automatikus törlés). Bálint közlése szerint 2027-től KATA mellett is lehet cégnek számlázni; addig céggel szerződés és számla nem köthető. A gyakorlatnév-tilalom itt is érvényes. Az ÁSZF jelenleg csak magánszemélyekről szól – céges szerződés előtt ki kell egészíteni.

### 7.1 KATA bevételi határ
- A KATA éves bevételi határának elérésekor **lezárjuk az új jelentkezéseket** (admin kapcsoló: `app_settings.registration_open`). Később valószínűleg Kft. lesz a megoldás — a számlázási réteg legyen cserélhető (számlázási entitás konfigurálható, ne legyen hardcode-olva).
- A rendszer naptári évenként összesíti a kiállított számlák összegét, és a **várható megújulásokat is beszámítva** figyelmeztet (pl. 80%-nál), mert a lezárás csak az új tagokat állítja meg.

### 7.2 Számlázás
- Az Elsőbbségi Kedves Üzenet **digitális szolgáltatás**, nem adomány.
- Nemzetközi (EU-s és EU-n kívüli) vásárlók **engedélyezettek**. A rendszer a bevételt külön összesíti: Magyarország / egyéb EU / EU-n kívül (a 10 000 eurós uniós OSS-határ figyeléséhez). Az ország a Stripe számlázási címből származik.
- **Nincs pénzvisszafizetés, nincs ügyfél által kért sztornó.** Admin-szintű sztornó csak hibásan kiállított számla javítására létezik.
- Fizetéskor kötelező jelölőnégyzet: a vásárló kéri az azonnali teljesítést, és tudomásul veszi, hogy ezzel elveszíti a 14 napos elállási jogát. A hozzájárulás időbélyeggel tárolva.
- Chargeback (`charge.dispute.created`) esetén admin értesítés.

### 7.3 Próbaidő
- **7 napos próba, kizárólag a havi Társasági Tagságra.** Az éves csomagra és a Belső Körre nincs próba. Bankkártya kötelező.
- Próba és alapítói kupon **nem vonható össze**.
- Egy e-mail-cím és egy bankkártya (Stripe card fingerprint) **csak egyszer** kaphat próbát.
- Próba alatt (`trialing`): tananyag + közösség elérhető. **Nem** elérhető: díjmentes Kedves Üzenet, eseményfoglalás, konzultációfoglalás.

### 7.4 Lemondás és visszatérés
- Lemondáskor a ciklus a következő számlázási dátumnál nem indul újra (`cancel_at_period_end`); a kifizetett időszak végéig a hozzáférés megmarad, utána **a teljes rendszerhez megszűnik**.
- Visszatérő tag **mindent elölről kezd**: haladás, admin által nyitott lépcsők (`m2_unlocked`, `ip3_unlocked`, `retreat_unlocked`) és a gyorsítva vásárolt modulok **nem állnak vissza**. Ezt a vásárlásnál és az ÁSZF-ben jól láthatóan jelezni kell.
- Volt tag posztjai és hozzászólásai **a nevével megmaradnak**, de a név nem kattintható, nincs profiloldal, nem jelenik meg gyakorlási fázis, és nem lehet neki üzenni.

### 7.5 Szintváltás
- Társasági Tagság → Belső Kör: **azonnali váltás, időarányos különbözet** (Stripe proration), AAM számlával.

### 7.6 Infrastruktúra
- Supabase projekt: `kqvxosoqmwscymaoqhyj` (eu-west-1). Fejlesztés helyben / külön branch-en, éles migráció csak Bálint jóváhagyásával.
- Vercel csapat: `akardosbalint1`.
- **Élesítés (deploy) csak Bálint kifejezett engedélyével.** Magától Claude nem indít élesítést (a Vercel napi keretének túllépése miatt, 2026. november 25.). A módosításokat összegyűjti, és egyben élesíti, amikor Bálint jóváhagyja. A fejlesztői ágon a Vercel automatikus előnézeti buildje ki van kapcsolva (`vercel.json` → `git.deploymentEnabled`), így a GitHubra feltöltés (push) nem fogyaszt élesítési keretet; build csak jóváhagyott élesítéskor készül.
- Minden ütemezés **Europe/Budapest** idő szerint értendő (a Vercel Cron UTC-ben fut — a nyári/téli időszámítást kezelni kell).

### 7.8 Döntések (2026. november 24.)
- **Superadmin:** `akardosbalint.hu@gmail.com` (regisztrációkor automatikusan `role = 'superadmin'`; `app_settings.superadmin_emails`). Szerepkört csak superadmin oszthat.
- **Számlázó:** a Számlázz.hu helyett **Billingo** (a dokumentum korábbi Számlázz.hu-említései ennek megfelelően értendők). **Jelenleg kézi számlázás** (`app_settings.invoice_provider = 'manual'`): a rendszer minden fizetésről rögzíti a számlázandó tételt az `invoices` táblában (ez adja a KATA/OSS-összesítőt), Bálint kézzel állítja ki a számlát, és az admin felületen utólag rögzíti a sorszámot. A Billingo API később kapcsol be; a réteg cserélhető (`src/lib/invoicing`). Az `AAM` / KATA szabályok változatlanok.
- **E-mail:** Resend, feladó: `balint@akardosbalint.hu`.
- **Stripe:** éles módban létrehozva (`docs/stripe-katalogus.md`). **Nincs alapítói kupon.** A belépési e-mail-cím a Stripe-fizetéskor megadott e-mail-cím.
- **Szabadság Elvonulás:** önköltséges ár eseményenként megadva — jóváhagyva.
- **Nyílt Est külsős résztvevői** bejelentkezés nélkül, a weboldalon keresztül fizetnek ezen a rendszeren (`4 940 Ft`, Stripe `nyilt_est_kulsos`). A külsős a teljes kapacitásig foglalhat; a tagokra az 50%-os kvóta vonatkozik.
- **Kereten felüli Kedves Üzenet:** minimum `1 000 Ft` (`app_settings.kind_message_min_huf`).
- **Címzett telefonszáma:** legfeljebb **180 napig** tárolva, utána napi ütemezett törlés (`purge_kind_message_phones`, pg_cron).

### 7.9 Döntések (2026. november 24., második kör)
- **Heti nyitás:** az egyéni belépés napjától.
- **Lépcsők és továbblépés:** alapból az I. Modul + IP 1 nyitva. A rendszer felkínálja a „Továbblépés” lehetőséget, ha a tag elvégezte az előző lépcsőt (letelt a 9 hét, és a leckék legalább 70%-át pipálta) **és** elérte a szükséges részvételi pontszámot (vagy gyorsítva vásárolt, vagy Belső Kör tag). A továbblépéshez **díjmentes, rövid konzultáció** tartozik Bálinttal, a lépcsőt **mindig Bálint nyitja kézzel** (`progression_requests`, `admin_decide_progression`).
- **Részvételi pontok:** vannak, de **privátak** — csak a tag maga és az admin látja, nincs ranglista, nincs összehasonlítás, másoknak nem jelenik meg (a 3. pont tilalmával összhangban). Súlyok és küszöbök: `app_settings.participation_weights`, `progression_points_required`.
- **Díjak:** **egyik sem adomány**, mindegyik szolgáltatási díj, alanyi adómentes (AAM) számlával — a Nyílt Est részvételi díja is. A dokumentum korábbi „adomány / hozzájárulás” kifejezései így értendők.
- **Online Nyílt Est létszáma:** eseményenként állítható (üresen hagyva korlátlan).
- **Belső Kör konzultációk:** évi 4, évfordulós nullázással, **nem görgethető tovább**.
- **Sikertelen terhelés:** a hozzáférés megmarad, a tag azonnal e-mail értesítést kap; 10 napon belül összesen 5 újrapróbálkozás, utána a hozzáférés megszűnik (`past_due_grace_days = 10`; Stripe-beállítás: `docs/stripe-katalogus.md`).
- **Bevételi határok:** 2026-ban a KATA-határ 18 M Ft; 2027-től 22 M Ft, de az alanyi adómentesség határa 20 M Ft marad — a kötő határ a kettő közül a kisebb (`revenue_limits`). EUR-árfolyamot nem kezelünk, minden fizetés forintban.
- **Sztornószámla nincs.** Lemondás csak a következő számlázási ciklustól él, addig a hozzáférés megmarad (a 7.2 admin-sztornóra vonatkozó mondata ezzel hatályát veszti).
- **Díjmentes Kedves Üzenet és Privát Közlöny PRO:** az első sikeres fizetés napjától jár; próbaidő alatt nem.
- **Ütemezések:** a hó 1-jei keret-visszaállítás, a pénteki kör és a bevételi figyelmeztetés az adatbázisban fut (pg_cron óránként, Budapest-idő szerinti ellenőrzéssel), így nem kell hozzá Vercel Cron.

### 7.10 Döntések (2026. november 24., harmadik kör)
- **Új név:** a „Sadhana Idegrendszerfejlesztő Társaság” neve mostantól **„A Társaság”**. A fókusz: az idegrendszer-fejlesztés mellett **a kedvesség, a figyelmesség, a tudatosság és a segítőkészség**. A dokumentum korábbi elnevezései így értendők.
- **Privát Közlöny → Napi Közlöny.** (Az adatbázisban a jogosultsági mező neve technikai okból `privat_kozlony_pro` marad.)
- **Nincs szakmai podcast** — a weboldalról lekerült.
- **Végzettségek (pontos megnevezés):** Életmód-tanácsadó (Lifestyle Medicine Consultant, LifestylePro Academy); Jógaoktató (RYT-500, Rudra YogPeeth Yoga Ashram, Rishikesh). Bemutatkozó mondat: „Kedves üzeneteket kézbesítek, segítek a telefonmentes napindításban, A Társaság tagjainak pedig az idegrendszer-fejlesztésben.”
- **A fő weboldalon saját aloldal** van az Egy Kedves Üzenetnek (`/egy-kedves-uzenet`) és a Napi Közlönynek (`/napi-kozlony`).

### 7.11 Küldetés és közös túra (2026. november 24.)
- **A Társaság küldetése:** „A Társaság tagjaival azon dolgozunk, hogy jobb hellyé tegyük a világot — először magunkkal kezdve.” Az idegrendszer-fejlesztés ennek egy része (az alapja); mellette a kedvesség, a figyelmesség, a tudatosság és a segítőkészség.
- **Havi 1 közös túra** a Társaság tagjaival, Magyarországon. **Hónaponként egy szavazás**: Bálint **5–10 úti célt** ír ki, a tagok választanak. A túra **a tagoknak ingyenes**; Társaságon kívüliek **csak meghívóval** jöhetnek, és **nekik is ingyenes** (meghívót aktív tag küldhet, túránként legfeljebb `app_settings.hike_guest_invites_per_member` = 2 vendéget; `invite_hike_guest`, `accept_hike_invitation`). A túra nyilvánosan nem foglalható, díj nem állítható be rá. A következő úti célt mindig **a Társaság szavazza meg** (`destination_polls` / `destination_options` / `destination_votes`, `cast_destination_vote`, `admin_close_destination_poll`; eseménytípus: `tura`). A szavazás állása a lezárásig rejtett — csak a saját szavazatodat látod —, hogy ne legyen verseny vagy nyomás. Holtversenynél Bálint dönt.

### 7.12 A Társaság arculata (2026. november 24.)
- **A 4 Rend** (egyenrangú kiindulópontok, belépéskor a Ceremónia kérdőíve dönti el): **Tündék** (finom érzékelés és tudatosság), **Kertőrzők** (jelenlét és belső béke), **Törpök** (állhatatosság és belső rend), **Vándorok** (bátorság és fókusz). A „Hobbit” elnevezés nem használható.
- Gyakorlás = **Küldetések & Napi Hangolások**; haladás = **privát Karakterkártya, XP és rang** (Tanonc → Inas → Legény → Vándorlegény → Mester…, lásd 7.20) — csak a tag látja, nincs ranglista.
- Csomagnevek: lásd 7.16 (**A Társaság Tagja**, **A Belső Kör Tagja**).
- Vizuális nyelv: meleg törtfehér alap, erdőzöld (`#1C2520`), hajszálvékony antik arany (`#C5A059`) díszítés (`src/components/ornaments.tsx`).

### 7.13 Döntések (2026. november 24., negyedik kör)
- **Egy Kedves Üzenet:** egyelőre **nincs tárgyi termék** (kártyajáték, könyv, doboz) és **nincs külön weboldal** — minden, az üzenet beküldése is, ezen a rendszeren történik (`/egy-kedves-uzenet`). A 2.3 pont ennek megfelelően értendő.
  - **Kedves Üzenet (bárki, díjmentes):** bárki küldhet, csak ingyen. A **beérkezés sorrendjében** dolgozzuk fel; **3 sikertelen próbálkozás után sikertelen**, további próbálkozás nincs. Nem tagnál **megerősítő e-mail** kell; egy e-mail-címről **több üzenet** is küldhető.
  - **Elsőbbségi Kedves Üzenet (csak tag):** a havi keretből díjmentesen, **kereten felül fizetősen, a tag által választott összegért** (min. `kind_message_min_huf`). **Elsőként** kerül kézbesítésre, **kézbesítési garanciával**: 3 sikertelen próbálkozás után admin-utánkövetés (`followup`), sikertelennek csak admin zárhatja le.
  - Sorrend: elsőbbségi kereten belüli (beérkezés szerint) → elsőbbségi fizetős (összeg szerint csökkenő) → díjmentes (beérkezés szerint). Implementáció: 005-ös migráció (`submit_kind_message`, `confirm_kind_message`, `admin_record_kind_message_attempt`, `admin_kind_message_queue`).
- **Túravendég:** tagonként túránként 2 vendég — jóváhagyva; **próbaidős tag is meghívhat**.
- **A 4 Rend:** a rendet a belépéskori kérdőív (**Ceremónia**, `docs/ceremonia.md`) eredménye adja; **a tag nem válthat rendet**, hibát csak a **superadmin** javíthat (`superadmin_set_order`).
- **Pontrendszer (jóváhagyva):** privát XP és rang (`xp_events`, `my_character_card`), napi felső határ 60 XP (a lépcső-bónusz kivétel), rangok: lásd 7.20 (céhes út). Csendes mérföldkövek, nincs ranglista, nincs sorozat, nincs levonás. A továbblépési küszöb XP-ben: II. lépcső 500, III. lépcső 1200. Súlyok: `app_settings.xp_rules`. Visszatérő tagnál új ciklus, nulláról.

### 7.14 Döntések (2026. november 24., ötödik kör)
- **Ceremónia:** a rend-beosztó kérdőív neve az „Idegrendszeri Iránytű” helyett **Ceremónia** (a technikai nevek maradnak).
- **A tananyag bemutatása:** a felületen lépcsőnként külön szerepel a **modul** (elmélet és gyakorlatok) és a hozzá tartozó **integrációs program** (8+1 hét, a gyakorlás beépítése a hétköznapokba); az IP 3-nak nincs külön modulja.
- **Új tagsági előnyök (mindkét szinten):** **havi élő szerepjáték- (D&D) és társasjáték-est**; **negyedévente a tíz legaktívabb tag vacsorameghívást kap Bálinttól** (a kiválasztás alapja a privát XP; a lista nem nyilvános, ranglista nincs).

### 7.15 Napi Közlöny (2026. november 24.)
- A Napi Közlöny **a tag e-mailjeiből és naptárbejegyzéseiből** állítja össze (mesterséges intelligenciával) a személyes napi újságot, hogy telefon nélkül is felkészülhessen a napra. A kommunikációban **nem promotáljuk a kávéfogyasztást**.

### 7.16 Ranglista és csomagnevek (2026. november 24.)
- **Csomagnevek:** **A Társaság Tagja** (`tier = 'tarsasagi'`) és **A Belső Kör Tagja** (`tier = 'belso_kor'`).
- **Tagi ranglista:** heti (hétfő–vasárnap), havi és negyedéves, Budapest-idő szerint; mindig **csak az adott időszakban szerzett XP** számít. Csak bejelentkezett, aktív (próbaidős is) tag látja; az **első 10** látszik és a **saját helyed**; megjelenik: név, rend, rang, időszak XP-je. A tag **elrejtheti magát** (`profiles.leaderboard_hidden`) — a saját helyét így is látja. Rendek közti összesítő nincs. Implementáció: 006-os migráció (`leaderboard`, `admin_quarter_top10`).
- **Negyedéves vacsorameghívás:** a negyedéves ranglista **első tíz helyezettje** kapja, az elrejtett tagokat is beszámítva.

### 7.17 A tananyag pontos szerkezete (2026. november 24.)
- A szakmai leírás: `docs/tananyag.md` (belső). **A nyilvános felületen konkrét gyakorlatot (gyakorlatnevet) sehol nem említünk** — csak a célt, a működést és a formátumot.
  - **Kivétel (2026. december 7., Bálint enciklopédia-kérése alapján):** A Meditációk Enciklopédiája (`/meditaciok`, adatok: `src/data/meditations`) a világ meditációs hagyományait mutatja be, ezért ott a technikák nevükkel szerepelnek. Ez nem Bálint saját tananyaga; az enciklopédia nem írja le, mely gyakorlatok vannak a Társaság programjában, és nem ad lépésről lépésre gyakorlási útmutatót. Ellenőrzés: `npx tsx scripts/check-meditations.ts 118`.
  - **Kivétel (2026. december 7.):** ugyanígy A Légzéstechnikák Enciklopédiája (`/legzestechnikak`, adatok: `src/data/breathwork`, 84 technika) is nevükkel mutatja be a légzéstechnikákat, ritmussal, élettani magyarázattal és kiemelt ellenjavallatokkal; nem Bálint tananyaga, és nem lépésről lépésre vezetett gyakorlás. A légzésütemező csak a biztonsági nyilatkozat elfogadása után indul, és a felügyeletet igénylő (magas kockázatú) technikáknál nem jelenik meg. Ellenőrzés: `npx tsx scripts/check-breathwork.ts 84`.
  - **Kivétel (2026. december 7.):** A Mantrák Enciklopédiája (`/mantrak`, adatok: `src/data/mantras`, 77 mantra, 9 hagyomány; Bálint kérésére a Tina Turner által énekelt nyílt mantrák is, a felvétel említésével) a mantrák szövegét, magyar kiejtését és jelentését is közli. Kizárólag nyílt mantrák kerülhetnek bele: amelyeket a saját hagyományuk beavatás és személyes átadás nélkül is mindenkinek tanít (Bálint kritériuma); minden adatlapon indoklás (`openness`), a vitatott vagy beavatáshoz kötött mantrák (pl. Gájatrí, bídzsamantrák) kimaradnak, és a módszertani részben (`EXCLUDED`) szerepelnek. Nem Bálint tananyaga. Ellenőrzés: `npx tsx scripts/check-mantras.ts 77`.
  - **Kivétel (2026. december 8., Bálint döntése):** a blog (`/blog`) az enciklopédiákhoz hasonlóan megnevezhet általánosan ismert légzés- és meditációs technikákat, leírhatja a ritmusukat, a hatásukat és a kockázataikat, és az adatlapjukra linkel; azt nem írja le, mi szerepel a Társaság programjában. SEO-stratégia, ütem (heti 2-3 cikk) és cikktervek: `docs/seo-strategia.md`; a piszkozatok forrása: `docs/blog-piszkozatok/`.
  - **Kivétel (2026. december 10.):** Az Ászanák Enciklopédiája (`/asanak`, adatok: `src/data/asanas`, 164 testhelyzet 9 csoportban, a klasszikus hatha-kézikönyvek, a nevezetes sorozatok szűrője (`?sorozat=`, sorrendben: `src/data/asanas/styles.ts`, `SEQUENCES`: astanga napüdvözlet, álló, első, második (mind a 27 helyzet), harmadik (Advanced A), negyedik (Advanced B, a forrásokban egyező helyzetek) és záró sorozat; a Bikram-sorozat Bálint kérésére kimarad, az 5. és 6. sorozat egységes lista híján nincs feldolgozva; hatha: 12 lépéses napüdvözlet, a sivánanda jóga 12 alapászanája, a Hatha-jóga-pradípiká 15 és a Ghéranda-szamhitá 32 ászanája; a régi `?hagyomany=astanga-...` linkek a sorozatszűrőre váltanak) és a mai órák gyakori változataival; hagyományszűrő, alapforma és változatai közti kapcsolat (`variantOf`); Bálint kérésére minden ászanához vonalas illusztrációval: `src/lib/asana-figure.ts` ízületi szögekből számolt figura, `src/components/asana-figure.tsx`) a jógapózokat nevükkel, anatómiájukkal, történetükkel, kutatási hátterükkel (őszinte bizonyítékszinttel) és ellenjavallataikkal mutatja be; nem Bálint tananyaga, és nem lépésről lépésre vezetett gyakorlás. A fordított és a haladó helyzetek „felügyeletet igényel” jelölést kapnak. Ellenőrzés: `npx tsx scripts/check-asanas.ts 164`. **Rajzok, légzés, tekintet (2026. december 11., Bálint kérése):** mind a 164 rajz egyenként átnézve (a lefelé néző kutya, a háromlábú kutya és a delfin tükrözött volt: az orr a láb felé, a lábujjak a kéz felé néznek); az ellenőrző szkript oldalnézetben anatómiai szögeket is vizsgál (tükrözött csípő, hátrafelé hajló térd vagy könyök; kivételek indoklással). Minden ászanához belépő és kilépő légzés (a gravitációval szembeni mozdulat belégzéssel, a gravitáció irányába tartó kilégzéssel; csavarásnál kilégzés) és tekintetpont (drishti): `src/data/asanas/breath-gaze.ts`; az adatlapon és a tervben is megjelenik. A lótusz- és a láb a fej mögött helyzetek rajza a síkbeli ábrázolás miatt közelítő.
  - **Ászana-gyakorlástervező (2026. december 10., Bálint kérése):** `/asanak/tervezo`, 8 kérdés (szint, idő, cél, testtáj, napszak, tempó, heti gyakoriság, panaszok) alapján egyéni ászanasor (`src/lib/asana-planner.ts`, determinisztikus, adatbázis nélkül). Az oldalon a vázlat látszik, a teljes terv (A/B, pihenőnapi C, kitartási idők, heti beosztás, négyhetes ív) e-mailben, aláírt linkkel (`src/lib/plan-link.ts`, `/asanak/tervezo/terv`); opcionális, alapból be nem jelölt feliratkozás a 14 napos bevezetőre (`src/lib/intro-subscribe.ts`). A „felügyeletet igényel” helyzetek soha nem kerülnek bele; a megjelölt panaszhoz tartozó fokozott vagy haladó helyzetek kimaradnak, az alapszintűek módosítási tanáccsal maradnak; várandósságnál nem készül terv. Sorozatépítés (2026. december 10., ellenőrizve mind a 90 720 válaszkombinációra): ráhangolódás → bemelegítés → (napüdvözlet, de este, nyugalom- és alváscélnál nem) → álló (a csavarások és az álló előrehajlások az álló részben, a végén) → egyensúly → kartámasz → hátrahajlás (mindig egyszerűbb előkészítő helyzettel indul) → semlegesítő csavarás → előrehajlás (mély ülő előrehajlás csak átmelegített comb hátsó részével; előbb ülő, utána fekvő) → lábak fel → levezetés → pihenés; szakaszon belül az egyszerűbbtől a nehezebb felé; a chaturanga legfeljebb 15 mp. A teljes tervet kérők nevét, e-mail-címét és a válaszok egészségi adat nélküli részét (7 jegyű kód) Bálint kérésére tároljuk (`asana_plan_requests`, `record_asana_plan_request`, migráció: `20261210150000_asana_plan_requests.sql`; admin: Tervkérők, CSV-letöltéssel; az utolsó kérés után 2 évvel automatikus törlés); a megjelölt panaszokat nem tároljuk. A hozzájárulás a tervvel kapcsolatos levelekre szól; hírlevél csak a bevezetőre feliratkozottaknak. Tömör, nyomtatható lap a tervhez: `/lap/aszanaterv` (a `(lap)` útvonalcsoport fejléc és lábléc nélkül).
  - **Életmód-térkép (2026. december 10., Bálint kérése; eredetileg „Életmód-iránytű”, ugyanaznap átnevezve, a technikai nevek (`compass`, `lifestyle-compass`, `compass_requests`) maradtak; a régi 2. változatú jelentkezési kérdőív azonos nevű eredménylapja (`/jelentkezes/eredmeny`) csak régi linkekhez él):** `/eletmod-terkep`, 3 perces önfelmérés az életmódorvoslás hat pillére mentén (14 kérdés, konkrét, viselkedéshez kötött válaszokkal; `src/lib/lifestyle-compass.ts`, determinisztikus, adatbázis nélkül). Azonnali eredmény: pókhálóábra (`LifestyleRadar`), pillérenként a kutatás egy mondata és a szinthez illő első lépés, a leggyengébb pillérhez az Upāya Társaság odaillő része (Skool-ajánló). A részletes eredmény (pillérenként három lépés, források, hétnapos terv a leggyengébb pillérhez) e-mailben, aláírt linkkel (`src/lib/signed-code.ts`, `/eletmod-terkep/eredmeny`). A bevezetőre külön, alapból be nem jelölt jelölőnégyzettel lehet feliratkozni (a feliratkozás nem köthető az eredményhez). Az eredményt kérők nevét és e-mail-címét tároljuk (`compass_requests`, `record_compass_request`, migráció: `20261210160000_compass_requests.sql`; admin: Életmód-térkép, CSV-letöltéssel; 2 év után automatikus törlés), a válaszokat és a pontszámokat nem. Források csak valós ajánlások és összefoglaló vizsgálatok (WHO, AASM/SRS, Goyal 2014, Holt-Lunstad 2010 stb.); nem orvosi vizsgálat, gyógyulást nem ígér; a főoldal „Két irányból vizsgálom ugyanazt” szakasza alatt ajánló. **Bővítések (2026. december 10.):** pillérenként ingyenes kezdőlépések a Tudástárból (`src/data/compass-links.ts`, csak 1–2. nehézségű, nem magas kockázatú tételek; a tervezőre előtöltött linkkel: `/asanak/tervezo?cel=&napszak=`); visszamérés (`/eletmod-terkep?elozo=KÓD&es=ALÁÍRÁS`, az előző eredmény szaggatott vonallal, pillérenkénti változás, fél pont alatt „változatlan”); nem kötelező négyhetes emlékeztető (külön jelöléssel; a válaszkódot csak a kiküldésig tároljuk, `claim_compass_reminders`, a napi `/api/cron/bevezeto` futás küldi); egyoldalas nyomtatható lap: `/lap/terkep`. **Reggeli kiküldés (2026. december 10., Bálint kérése):** az ingyenes bevezető neve **A Jelenlét Alapjai** (korábban „A nyugalom alapjai”); az 1. levél a megerősítéskor azonnal megy, a további 14 minden reggel 4:30-kor a feliratkozó helyi ideje szerint (az időzóna a megerősítő kattintás IP-címéből, Vercel `x-vercel-ip-timezone`, `intro_subscribers.time_zone`; ha nem ismert, Budapest szerint); a következő 4:30, amely legalább 4 órával később van (`_intro_next_morning`); küldő: `/api/cron/reggeli-levelek`, negyedóránként a pg_cron hívja; a napi Vercel-futás csak a lemaradt, esedékes leveleket pótolja. Migráció: `20261210190000_intro_morning_letters.sql`. **14 nap, 14 lecke (2026. december 12., Bálint kérése):** 16 levél: üdvözlő levél a megerősítéskor (0. nap, nem lecke), 14 lecke (1–14. nap; az új 14. lecke: a saját napi gyakorlás összeállítása), a 15. napon értékesítő továbblépő levél három úttal: aki most kezdte, meditációs tapasztalat nélkül, annak az egynapos tréning (a legközelebbi meghirdetett időpont adataival, az adatbázisból; ez a fő ajánlat); aki előbb személyesen megismerné Bálintot, annak a Meditációs Est; aki évek óta meditál, csak kíváncsi volt vagy felfrissítené az alapokat, annak a Skool (az Út a Belső Szabadsághoz program, az Upāya-módszer három szakasza és a közösség tartalmai). A szabad helyek számát a levelekben nem írjuk ki (Bálint kérése). A leckék tárgysorának vége: „(Jelenlét Alapozó 14/X. nap)”, az üdvözlő és a továbblépő levélben nincs jelölés; a tárgysorok nyelvhelyesek, tükörfordítás nélkül. A levelek alján (a záró levél kivételével) a három lehetőség: elsősorban a Meditációs Est (bármelyik alkalomra be lehet kapcsolódni), utána az egynapos tréning, végül a Skool. Leírás: `docs/bevezeto-levelek.md`; migráció: `20261212120000_intro_16_letters.sql`. **Régi feliratkozók (2026. december 12., Bálint kérése):** a december 10-i váltás előtt feliratkozottak az új, 15 leveles sorozatot ott folytatják, ahol a régivel tartottak (az első három levél a két sorozatban azonos); nem kezdik elölről (a rövid ideig élő újrakezdést a `20261212110000_intro_resume_old_subscribers.sql` visszavonta, mielőtt levél ment volna ki). **Megerősítési emlékeztetők (2026. december 10., Bálint kérése):** aki egy ingyenes feliratkozást (bevezető, tervezőből vagy térképről is) nem erősített meg, 24, 72 és 168 óra után kap emlékeztetőt (két levél között legalább 24 óra), a harmadik után 24 órával a feliratkozás törlődik (`claim_intro_confirm_reminders`, `purge_unconfirmed_intro`, migráció: `20261210170000_intro_confirm_reminders.sql`; levelek: `src/lib/intro-confirm-reminders.ts`; végpont: `/api/cron/megerosites`, óránként a pg_cron hívja pg_net-tel, a Vaultban keletkezett kulccsal, mert a Vercel Hobby csak napi ütemezést enged).
  - **Tudástár (2026. december 7.):** a négy enciklopédia közös gyűjtőoldala a `/tudastar` (közös keresővel), a fő menüben „Tudástár” néven; a régi címek (`/meditaciok`, `/legzestechnikak`) változatlanok maradnak, mert külső helyeken már linkelve vannak. Telefonon a fő menü hamburgermenü. **Sorrend (2026. december 10-től):** mindenhol először az ászana, utána a légzéstechnika, a meditáció, végül a mantra (a jóga nyolc ága is így épül fel: ászana, pránájáma, majd dhjána). **Kereszthivatkozások (2026. december 7.):** az adatlapokon „Kapcsolódó légzéstechnikák / meditációk / mantrák” blokk (legfeljebb 3 tétel, rövid indoklással), elsősorban hagyományvonalon belül; kézzel összeállított párok: `src/data/crosslinks.ts`. Magas kockázatú légzéstechnika meditáció- és mantraoldalon nem jelenik meg, kezdő (1–2) tétel mellé nem kerül haladó (4–5). Ellenőrzés: `npx tsx scripts/check-crosslinks.ts`. **Módszertan (2026. december 10.):** `/tudastar/modszertan` (források, bizonyítékszintek, óvatossági jelölések, biztonsági elvek, javítás); minden enciklopédia-oldal alján „Utolsó tartalmi átdolgozás” dátum (`src/data/revisions.ts`, tartalmi változásnál kézzel frissítendő). **Légzésütemező:** 1, 3, 5 vagy 10 perc; nem kötelező halk hangjelzés és rezgés fázisváltáskor, esti mód (sötét, teljes képernyő), futás közben ébren tartott képernyő. **Admin Áttekintés:** „Ingyenes eszközök” tölcsér (térkép, tervező, bevezető forrás szerint). **Felhasználóbarátság (2026. december 10.):** „Hol kezdjem?” útválasztó a főoldalon és a Tudástárban (`src/components/start-guide.tsx`, két kérdés, egy ingyenes eszköz ajánlása, csak alap óvatosságú adatlapokra); kereső a fejlécben (gomb, „/” vagy Ctrl+K; index: `/api/kereses`, buildkor; ékezet nélkül, kettőzött betű és egybetűs elgépelés tűrésével: `src/lib/knowledge-search.ts`); e-mail-elgépelés javaslata minden nyilvános űrlapon (`src/components/email-input.tsx`, `src/lib/email-typo.ts`, a címet magától nem írja át); Nyílt Est: naptárba mentés (.ics melléklet és Google Naptár link a visszaigazoló levélben, „Naptárba mentem” és térképlink az est oldalán: `/nyilt-estek/[id]/naptar.ics`); sötét módban is világos színekkel nyomtat. **Nyelvhelyesség és konverzió (2026. december 10., Bálint kérése):** csak élő, magyarul is értelmes kifejezés, angolból átvett tükörfordítás nélkül (például „sor” helyett „sorozat” vagy „gyakorlás”, „földelő” és „fókuszálás” helyett körülírás, illetve „összpontosítás”, „energetizáló” helyett „élénkítő”); egységesen „előrehajlás” (nem „előredőlés”), „ászanasorozat”, és a Társaság részei „szakaszok” (nem „modulok”). Az enciklopédia-adatlapokon a szakmai rész végén diszkrét ajánló az ingyenes bevezetőre (`src/components/practice-cta.tsx`); **Főoldal mint elosztóoldal (2026. december 10., Bálint kérése; az előző mondat útválasztó-elhelyezését felülírja):** a főoldal rövid: nyitás két gombbal (Ingyenes eszközök, Az Upāya Társaság), „Hol kezdjem?” útválasztó, az ingyenes eszközök kártyái (bevezető, Életmód-térkép, Tudástár, ászanatervező), rövid bemutatkozás a „Két irányból vizsgálom ugyanazt” gondolattal, egyetlen Skool-blokk, Nyílt Est-sáv, blog. Az Upāya Társaság teljes bemutatása (miért működik, kutatások, szakaszok, tagsági szintek, gyakori kérdések, FAQ strukturált adat) az `/upaya-tarsasag` oldalon van, a menüben „Upāya Társaság” néven; a régi `/#tagsag` hivatkozások helyett `/upaya-tarsasag#tagsag`.
- **I. lépcső:** IMI Tréning 1 (Jelenlét, egy tréningnap) + IP 1. **II. lépcső:** IMI Tréning 2 (Tudatosság, egy tréningnap) + IP 2. **III. lépcső:** IP 3 (külön tréning nélkül). **IV. lépcső:** IMI Tréning 3 — Szabadság, **kétnapos** elvonulás (a korábbi „3–4 napos” helyett), előfeltétel az IP 3.
- **Integrációs programok:** 8+1 hét, **heti beszámolóval** és **váltakozó gyakorlótársakkal (accountability partner)**; reggeli-esti gyakorlás + heti 3–7 elmélyültebb ülés (IP 1: 15–45, IP 2: 30–60, IP 3: 45–90 perc). A **+1. alkalom a lezárás** (IP 1: legalább 80%-os teljesítés).

### 7.18 Döntések (2026. november 25.)
- **Nincsenek tréningnapok:** a tudásátadás (a modulok) teljesen online, a platformon zajlik; élő alkalom a Gyakorlónap, a Nyílt Est, a túra és a kétnapos Szabadság Elvonulás. A nyilvános felületen az „IMI Tréning” elnevezés nem szerepel.
- **Bemutatkozás:** „A légzés, a figyelem és a testérzékelés **ősi meditációs gyakorlatait** tanítom…”
- **Egy Kedves Üzenet:** nem csak köszönet — bármilyen kedves üzenet küldhető. A küldő **névtelenséget kérhet** (`kind_messages.anonymous`, `set_kind_message_anonymous`): a hívásban a nevét nem mondjuk ki, az adatait továbbra is tároljuk.
- **Nyílt Estek:** a részvétel fizetős (külsős 4 940 Ft, tag 3 200 Ft, Belső Kör díjmentes); **kivétel a 2026. decemberi est, amely adomány alapú**.
- **Napi Közlöny:** nincs PRO változat — egyetlen változat, A Társaságban érhető el, a tagoknak díjmentes, várhatóan karácsonytól. A CTA: „Benézek a Társaságba”.

### 7.19 Értesítések és élő alkalmak (2026. november 25.)
- **Értesítő levél minden új admin-tevékenységről** (közzétett esemény, admin-bejegyzés, túra-szavazás) minden aktív tagnak — a 3. pont e-mail-tilalmát ez felülírja. Tételenként egyszer (`announced_at`, `claim_announcement`), a háttérben (`src/lib/announce.ts`). A tag **leiratkozhat** (`profiles.notify_admin_updates`; Adataim oldal + egykattintásos link: `profiles.email_token`, `/leiratkozas`, `/api/leiratkozas`).
- **Élő alkalmak Google Meettel** (a LiveKit Cloud költsége miatt): az admin eseményenként megadja a Meet-linket (`event_live_links`, csak admin olvassa). A tag a kezdés előtt 15 perccel az Események oldalon kapja meg a belépést (`join_live_event` → átirányítás a Meetre); előre jelentkezni nem kell, próbaidőben nem érhető el. Ingyenes Gmail-lel a 3+ fős hívás 60 perces. Tartalékként a natív LiveKit-szoba megmaradt (csak ha nincs Meet-link és be vannak állítva a LiveKit-kulcsok).
- **A részvétel XP-t ad:** a belépés jelenlétnek számít (`attended_at` → online alkalom 10 XP, személyes 20 XP; `app_settings.xp_rules`).
- **Felvétel:** az admin utólag rendeli hozzá a Bunny-videót (`events.recording_bunny_id`); a tagok az Események oldal „Felvételek” részén érik el.

### 7.20 Rangnevek, arculat, hangnem (2026. november 25.)
- **Rangnevek — céhes út:** Tanonc (0) → Inas (150) → Legény (500) → Vándorlegény (1 200) → Mester (2 500) → Nagymester (4 500) → Bölcs (7 000 XP). A II. lépcső küszöbe a Legény, a III.-é a Vándorlegény rang. (A 7.13 korábbi rangnevei helyett; `app_settings.xp_ranks`, 017-es migráció.)
- **Megszólítás:** a felületen és a levelekben Bálint egyes szám első személyben beszél („küldöm”, „várlak”); a jogi szövegek maradnak többes számban. Megszólítás a levelekben: „Kedves Tagtárs!”. Kerülendő: tükörfordítás („földelés”, „1-on-1”, „&”), „csomag” helyett „tagság”, „Q&A” helyett „kérdezz-felelek”, „egyéni konzultáció”.
- **Arculat:** a meleg törtfehér–erdőzöld–arany paletta marad, de kevesebb keret és díszítés (a sarokdísz csak kiemelt elemen: `GildedCard ornate`), lassú, csak színátmenetes mozgás, nagyobb levegő; saját vonalas illusztrációk: `src/components/illustrations.tsx`.
- **Bemutatkozás:** soha nem „Kardos Bálint vagyok” — Bálint nem a neve. Helyette: „A nevem Kardos Bálint” vagy „Kardos Bálintnak hívnak”.
- **Csak valós vélemények** — kitalált ajánlást nem használunk. 2026. december 9-től a Nyílt Est résztvevőinek valódi, névtelen visszajelzései szerepelnek a főoldalon és a Nyílt Estek oldalon (rövid blokk: csak az összesített átlagpontszám 1-10-es skálán, két tizedesre, zölddel kiemelve, alkategóriák és kitöltőszám nélkül, három szó szerinti idézet; `src/lib/testimonials.ts`, `src/components/testimonials.tsx`). Új visszajelzés szó szerint, az űrlapból kerülhet be; kiegészítés csak a résztvevő hozzájárulásával (az első két idézet második mondata a pontszámaikból készült, Bálint közlése szerint a résztvevők telefonon jóváhagyták).

### 7.7 Nyitott kérdések (implementáció előtt egyeztetni)
- A kereten felüli Kedves Üzenetek és a Nyílt Estek „hozzájárulása” is szabadon választott összegű szolgáltatási díjként, AAM számlával megy-e (feltételezés: igen).
- Mi számít „közösségi aktivitásnak” a II. és III. lépcső megnyitásánál (ne csússzon pontrendszer felé — lehet tisztán admin döntés).
- Az I. Modul és az IP 1 viszonya; a heti nyitás egyéni belépési dátumtól vagy kohorsz-indulással számít.
- Az online Nyílt Estek létszámkorlátja.
- Az éves Belső Kör 4 konzultációja: évfordulós nullázás, fel nem használt alkalmak sorsa, évközi váltás esete.
- A fő `akardosbalint.hu` oldal jelenleg nem található a Vercel `akardosbalint1` csapatban — hol fut?
