# CLAUDE.md – akardosbalint.hu (Kardos Bálint)

Ez a fájl a **mai állapotot** írja le (2026. december 19-i átírás). A döntések teljes, időrendi naplója és minden
korábbi részlet: `docs/DONTESEK_TORTENETE.md`. Ha valami itt nem szerepel, ott keresd; ha ütközik, ez a fájl az irányadó.
Új döntésnél ezt a fájlt frissítsd (a megfelelő szakaszban, tömören), és a történeti fájl végére írj egy dátumozott sort.

---

## 1. Szabályok, amelyeket mindig betartunk

- **Titkok:** a `.env.local` tartalmát soha ne olvasd be és ne írd ki (csak a `.env.example` sablont kezeld). Titkot
  csevegésbe nem írunk. Minden jogosultság-ellenőrzés szerveroldalon (és az RLS-ben) történik.
- **Élesítés (Vercel production) csak Bálint kifejezett engedélyével.** A módosításokat összegyűjtjük, és egyben
  élesítjük. A fejlesztői ágon a Vercel automatikus buildje ki van kapcsolva (`vercel.json` → `git.deploymentEnabled`).
- **Éles adatbázis-migráció csak Bálint jóváhagyásával**, és mindig a kód élesítése *előtt*. Előtte próbafuttatás az éles
  adatbázison tranzakcióban, kivétellel visszagörgetve.
- **Idő:** minden ütemezés Europe/Budapest szerint értendő (a pg_cron és a Vercel UTC-ben fut).
- **Infrastruktúra:** Supabase `kqvxosoqmwscymaoqhyj` (eu-west-1, Free), Vercel csapat `akardosbalint1`, projekt
  `akardosbalint` (Hobby), GitHub `akardosbalinthu/sadhanaco`. Költségnövelő változtatás csak Bálint döntésével.
- **Commit:** modellazonosító nem kerülhet commitba vagy kódba.

## 2. Bálint és a vállalkozás

- **Bemutatkozás:** „Jógaoktató és életmódorvoslás-alapú életmód-tanácsadó vagyok.” Soha nem „Kardos Bálint vagyok”,
  helyette „A nevem Kardos Bálint”. Orvosnak nem nevezzük, gyógyítást nem ígérünk. Az „integratív” és a „holisztikus
  életmód-tanácsadó” megnevezés nem használható.
- **Végzettségek:** RYT-500 jógaoktató (Rudra YogPeeth Yoga Ashram, Rishikesh, https://www.rudrayogpeeth.org);
  életmódorvoslás-alapú életmód-tanácsadó (LifestylePro Academy, https://lifestylepro.hu). A felhasználónak látható
  bemutatkozásban utána: „(Lifestyle Medicine Consultant, LifestylePro)”; a keresőleírásokban, a strukturált adatban és
  a főoldali bizalmi sorban nem. A képzőhelyek linkelve (`src/components/credential-links.tsx`), a főoldalon nem.
  A „RYT-500” a főoldali bizalmi sorban nem szerepel, a bemutatkozásban és a Rólam oldalon igen.
- **Saját út (ahol a saját gyakorlásáról írunk):** 2009 óta meditál (14 évesen kezdte); 2011-től a buddhizmus és a
  keleti hagyományok, szent könyvek olvasása; első jógaóra 2016; 2020 óta egészséges életmód, néhány évig séf (5 ország,
  60+ esemény, 1000+ vendég); 2021 késő tavaszától 2023 elejéig krónikus álmatlanság és pánikbetegség (gyógyulási
  ígéretként nem használjuk, „kérj orvostól vagy pszichológustól is segítséget”); első légzéstechnikai
  műhelyfoglalkozás 2022; 2023 februárja óta az ECO (Energy of Consciousness, https://ecokozosseg.hu) módszereit
  gyakorolja. A főoldalon: „2009 óta meditálok”.
- **Megkülönböztető érték:** jógaoktató (keleti, gyakorlati oldal) és életmódorvoslás-alapú tanácsadó (nyugati,
  tudományos oldal) egyszerre. Hero-cím: „Ősi jógikus gyakorlatok modern tudományos alapon.” Főoldali szakasz: „Két
  irányból vizsgálom ugyanazt”. A kommunikáció középpontjában a légzőgyakorlatok és a meditáció állnak.
- **Számlázás:** Kardos Bálint egyéni vállalkozó, KATA, alanyi adómentes (`AAM`), csak magánszemélynek (céges számla
  2027 előtt nem). A Stripe Checkoutban `tax_id_collection` kikapcsolva. Számlázás jelenleg kézi
  (`app_settings.invoice_provider = 'manual'`): az `invoices` tábla rögzíti a tételt, Bálint kiállítja és utólag
  beírja a sorszámot; a Billingo API később jöhet (`src/lib/invoicing`). Bevételi határ: 2026-ban 18 M Ft (KATA),
  2027-től a kötő határ 20 M Ft (`revenue_limits`).
- **Stripe-fiók:** a weboldalé. Az Okoskonyha (korábban ugyanebben a fiókban) 2026 decemberében megszűnt; a webhook
  csak a saját termékeket dolgozza fel (`open_evening_guest`, `training_guest`), minden más esemény tartalmát azonnal
  törli. Teendők: `docs/stripe-katalogus.md`.

## 3. Amit kínálunk (ajánlási sorrend)

Minden felhívásban és ajánlóban: **1. a Tréning, 2. a Meditációs Est, 3. az Upāya Társaság**; az ingyenes alapozó
legfeljebb szöveges link. Az út oldala (`/ut`, „Az út négy lépésben”, 0–3) mindegyik lépést választhatónak mutatja.

1. **Bevezetés a Jelenlétbe – egynapos élő Tréning** (`events.kind = 'kepzes'`, `/elo-esemenyek/trening/[id]`):
   21 270 Ft/fő, 9:00–17:00, 15 fő, Udgama ECO Központ (1094 Budapest, Bokréta utca 32-36.). Tartalom: egy kíméletes,
   stresszhelyzetben is használható légzés, egy kezdőbarát meditáció, vezetett mélyrelaxáció (`TRAINING_PRACTICES`,
   gyakorlatnév a felületen nincs). Tananyaga nem ütközik a Skool-tananyaggal. **Elégedettségi garancia:** „ha úgy
   érzed, nem érte meg, szólj nekem a tréning végén, és kérdés nélkül visszaadom a teljes részvételi díjat.” (az ÁSZF
   írja a 30 napot és az e-mailes megerősítést; visszatérítés kézzel a Stripe-ban). Mindig **nagy T-vel**: „a Tréning”,
   gomb: „Jelentkezem a Bevezető Tréningre · január 30.”, dátum nélkül „Megnézem a Bevezető Tréninget”.
2. **Meditációs Est** (technikai név: `nyilt_est`, `/nyilt-estek/[id]`): havonta más témával és meditációval,
   3470 Ft/fő Stripe-pal, fizetésenként legfeljebb 2 jegy, a hely a fizetésig tartva (`reserve_open_evening`).
   Nincs visszatérítés, a jegy átadható; ha Bálint mondja le, a díj visszajár. Elállási jog nincs
   (`date_bound_event_no_withdrawal`). Gomb: „Jelentkezem a Meditációs Estre · …”.
3. **Upāya Társaság** (Skool; ā = U+0101, névelővel: „az Upāya Társaság”, ASCII: `upaya`): a fő program neve
   **Út a Belső Szabadságig** (Jelenlét → Tudatosság → Szabadság modul, mindegyikhez tréning + 8+1 hetes integráció;
   a 2. és 3. modul közösségi aktivitással nyílik: Skool-szint 4 és 5). Szintek: **Standard** 27 USD/hó vagy 270 USD/év,
   **Premium** 67 USD/hó vagy 670 USD/év (+ havi konzultációs nap 25 perces egyéni konzultációval, élő
   kérdezz-felelek kérdezési joggal, havi műhelyfoglalkozás). 7 napos próbaidő mindkét szinten („Kipróbálom 7 napig
   ingyen”). Éves előfizetés ajándéka: 2 hónap ingyen, 4×60 perc egyéni konzultáció; Premiumnál közvetlen üzenetváltás
   Bálinttal is. Minden szinten: heti élő közös meditáció, „Lótuszülés mesterkurzus, a térd és a csípő védelmével”,
   ászana-videótár, recepttár, havi közös túra, negyedéves Társasági Találkozó. Forrás: `MEMBERSHIPS`,
   `COMMUNITY` (`src/lib/community.ts`); dollárár: `formatUsd` („27 USD/hó”), mellette forint: „havonta kb. 9 000 Ft-tól”.
   A díjat és a számlát a Skool intézi. Az „Upāya-módszer” név a felületen nem szerepel. Oldal: `/upaya-tarsasag`.
4. **Ingyenes alapozó** (program neve: A Jelenlét Alapjai, `/ingyenes`): e-mailes sorozat, a fő sorozat 14 levél
   (`src/lib/arm/sequences/main-sos.ts`, `ARM_SOS_VERSION=2`), reggel 6:00-kor a feliratkozó helyi ideje szerint.
5. **Ingyenes eszközök és Tudástár:** Életmód-térkép (`/eletmod-terkep`), ászana-gyakorlástervező
   (`/asanak/tervezo`), gyűjtemények (ászanák, légzéstechnikák, meditációk, mantrák), Fogalomtár, Kutatástár,
   életmódorvoslás, tévhitek, mozgásos meditációk, klasszikus szövegek, segédoldalak, blog. Gyűjtőoldal: `/tudastar`.

Megszűnt (csak régi linkek miatt átirányítás él): egyéni program, Acélidegek, konzultáció, Egy Kedves Üzenet, Cégeknek,
Napi Közlöny, VIP-szint, résztvevői felület, tagsági rendszer. Ezekről nem írunk, és nem építünk rájuk.

## 4. Hangnem és nyelv (minden felhasználónak látható szöveg)

Részletek: `docs/ARCULAT.md`, `docs/hangnem.md`, `docs/stilus-utmutato.md`.

- **Tilos:** gondolatjel és változatai (–, —, gondolatjelként használt -); a „nemcsak X, hanem Y” szerkezet; ezoterikus
  sallang, misztifikálás, „hustle” marketing; tükörfordítás (például „földelés”, „1-on-1”, „&”, „fókuszálás”,
  „energetizáló”); kitalált vélemény (csak valós, hozzájárulással idézett visszajelzés, `src/lib/testimonials.ts`);
  gyógyulási ígéret; a szabad helyek számának kiírása (csak a betelt állapot látszik).
- **Így írjuk:** Bálint egyes szám első személyben („küldöm”, „várlak”), a jogi szövegek többes számban;
  „Meditációs Est”, „a Tréning”, „élő események”, „gyűjtemény” (nem enciklopédia), „Főoldal” (nem kezdőlap),
  „előrehajlás”, „ászanasorozat”, „modul”, „műhelyfoglalkozás” (nem workshop), „kérdezz-felelek” (nem Q&A),
  „jelentkezni” (nem regisztrálni), „Ui.” (nem P.S.), „néhány perces”; mértékegység: „3470 Ft/fő”, „21 270 Ft/fő”.
- **Gyakorlatnevek:** Bálint saját tananyagáról (Skool, Tréning) gyakorlatnevet nem közlünk. A Tudástár
  gyűjteményei és a blog megnevezhetik az általánosan ismert technikákat, leírhatják hátterüket, hatásukat,
  kockázataikat, de lépésről lépésre vezetett gyakorlást nem adnak, és nem írják le, mi van a programban.
- **Biztonság a szakmai tartalomban:** minden légzés-adatlapon „Mikor hagyd abba azonnal?”, minden ászana-adatlapon
  „Mikor állj meg?”, minden meditációs oldalon „Ha túl sok lesz” blokk; a felügyeletet igénylő technikát semmi nem
  ajánlja, az ütemező nem indítja; segélyszámok: 116-123, 112, központi orvosi ügyelet 1830. Mantrából csak nyílt
  mantra. A szakmai lektori riportok: `docs/EXPERT_REVIEW_REPORT_*.md`, `EXPERT_REVIEW_REPORT.md`.
- **Ellenőrző szkriptek:** `scripts/check-*.ts` (a CI mindegyiket futtatja; új adatnál a darabszámot is).

## 5. A weboldal felépítése

- **Menü (hat pont):** Az út, Ingyenes alapozó, Tudástár, Élő események, Upāya Társaság, Rólam. A Főoldalra a név és a
  jel visz; a Blog a Tudástárból, a Kapcsolatfelvétel (`/kapcsolat`) és a Sajtó (`/sajto`) a láblécből érhető el.
- **Főoldal:** rövid elosztóoldal (nyitás bizalmi sorral, „Hol kezdjem?”, ingyenes eszközök, bemutatkozás, Skool-blokk,
  Meditációs Est-sáv, blog). A bizalmi sor szövege: „Jógikus gyakorlatokkal, az orvostudományi kutatások eredményeire
  építve megtanítom, hogyan ébredhetsz kipihenten, őrizheted meg a nyugalmad a leginkább embert próbáló helyzetekben
  is, és válhat ez a működés a hétköznapjaid részévé.”
- **Admin:** a `tarsasag.akardosbalint.hu` aldomain kizárólag az admin felület (helyben `/tarsasag`), belépés magic
  linkkel, csak admin vagy superadmin (`akardosbalint.hu@gmail.com`), kétlépcsős belépés (TOTP, `aal2`) ha be van
  állítva. Menük: Áttekintés, Statisztika, Élő események, Visszajelzések, Blog, Bevezető, Levelek (sorozatok,
  szegmentálás, kézi levél), Tervkérők, Életmód-térkép, Fiókok, Adatvédelem (GDPR-kikérés és -törlés), Biztonság, Rendszer.
- **Mérés:** saját, süti nélküli (`site-tracker` → `/api/m`); sütisáv a GTM, Clarity, Meta Pixel miatt (Consent Mode v2).
  Saját látogatás kizárása: `?ne-merj=1`. Mért gomb: `data-track`.
- **SEO:** `metaDescription()`, `fitTitle` (legfeljebb 60 karakter), JSON-LD (Event, Course, Article, ProfilePage),
  dátumok a `src/data/revisions.ts`-ből; `/llms.txt`, `/llms-full.txt`; megosztóképek: `node scripts/og-images.mjs`.

## 6. Technikai architektúra

- **Stack:** Next.js 15 (App Router, Server Actions), React 19, TypeScript strict, Tailwind 4, Lucide; Supabase
  (Postgres 17, minden táblán `FORCE ROW LEVEL SECURITY`, `SECURITY DEFINER` függvények `set search_path = ''`-vel,
  pg_cron, pg_net); Stripe (HUF, Checkout); Resend (feladó `balint@akardosbalint.hu`, válaszcím a Gmail; ingyenes
  csomag: napi 100, havi 3000 levél); Vercel Hobby; GitHub Actions.
- **Adatbázis-típusok:** `src/lib/supabase/database.types.ts` kézzel karbantartott; új táblánál, függvénynél bővítsd.
- **Fizetés:** `/api/webhooks/stripe` → `src/lib/billing/webhook.ts` (aláírás, atomi eseményzár `claim_stripe_event`,
  saját termékek, `checkout.session.expired` felszabadítja a helyet, `charge.refunded` rögzíti a visszatérítést,
  vitatott terhelésnél levél). Fizetés után a Meditációs Est és a Tréning oldala újraépül (`revalidatePath`).
- **Levelek (ARM 3.0):** egy központi lista (`intro_subscribers`), egységes hozzájárulás (`MARKETING_CONSENT_TEXT`),
  tagek (`subscriber_tags`), sorozatmotor (`sequence_enrollments`), link trigger (`/l/<token>`), gombos jelentkezés
  (`/kerem/<token>`), eseményhez kötött bevezető, emlékeztető, köszönőlevél visszajelző linkkel (`/visszajelzes`),
  továbblépő levél. Naponta legfeljebb egy marketinglevél. Megerősítés és leiratkozás mindig gombnyomásra (POST), a
  levelekben `List-Unsubscribe` egykattintásos fejléc. Leírás: `docs/arm-email-rendszer.md`. Beérkező levelek a
  Resendből a Gmailre továbbítva (`src/lib/inbound-forward.ts`). Megnyitás- és kattintáskövetés be van kapcsolva.
- **Ütemezés:** a pg_cron hívja a Vercel végpontokat (`/api/cron/reggeli-levelek` negyedóránként, `/api/cron/megerosites`
  óránként), a Vercel Cron naponta a `/api/cron/bevezeto`-t; kulcs-összevetés állandó időben (`src/lib/cron-auth.ts`).
- **Biztonság:** biztonsági fejlécek és HSTS (`next.config.ts`); az admin aldomainen kikényszerített, nonce-alapú CSP
  (`src/lib/csp.ts`); a fő weboldal szkript-CSP-je jelentő módban, a jelzések az adatbázisban (`csp_reports`,
  admin › Rendszer), élesíthető, ha két hétig csak ismert forrás jelez. Turnstile minden nyilvános űrlapon,
  adatbázis-alapú kéréskorlát (`rate_limit_hit`), robotcsapda, `personName` ellenőrzés. Külön titkok:
  `LINK_SIGNING_SECRET`, `ANALYTICS_SALT`.
- **Üzemeltetés és figyelés:** szerveroldali hibák (`src/instrumentation.ts` → `app_errors`), életjelek
  (`ops_heartbeats`), óránkénti riasztó levél (`claim_ops_alerts`, `src/lib/ops-alerts.ts`), napi rendszerjelentés
  csak ha van tétel (`ops_daily_report`, `ops_usage`: adatbázis-méret, levélkeret). Admin › Rendszer.
- **Adatvédelem és megőrzés:** adatkezelési tájékoztató (`/adatkezeles`, minden új adatkezelésnél frissítendő, a
  hatálydátummal együtt); napi takarítás (`purge_*` függvények); Stripe-esemény tartalma 90 nap, jelentkezés az esemény
  után 1 év, hibák 30 nap, CSP-jelzések 60 nap, látogatottság 25 hónap, levélnapló 13 hónap.
- **Tesztek és CI** (`.github/workflows/ci.yml`): minden feltöltésnél típusok, lint, adatellenőrzők; pull requestnél,
  kézi indításra és éjjel (az alapértelmezett ágon) helyi Supabase-szel pgTAP (`supabase/tests/database`), Stripe
  webhook-teszt (`tests/webhook.test.ts`) és böngészős tesztek (Playwright, `e2e/`, Resend- és Stripe-utánzattal, a
  fizetés teljes útjával: `e2e/payment.spec.ts`). Ez a
  költségmentes próbakörnyezet: éles adat, levél és fizetés nem érintett. Új funkcióhoz teszt is jár.
- **Mentés:** `.github/workflows/backup.yml` naponta titkosított adatbázis-mentés (30 nap), ha a `SUPABASE_DB_URL` és a
  `BACKUP_PASSPHRASE` titok be van állítva. Az ütemezett GitHub-futások csak az alapértelmezett ágon indulnak.
- **Migrációk:** `supabase/migrations/`, üres adatbázison is le kell futniuk (a CI ellenőrzi).
- **Régi tagsági rendszer:** táblái a `legacy_archive` sémában (API nem éri el), 2027. január 19-én a
  `drop-legacy-archive` pg_cron feladat véglegesen törli. Régi függvény, trigger, ütemezés nincs; ezekre nem építünk.

## 7. Nyitott teendők Bálintnál (2026. december 19.)

- GitHub: az alapértelmezett ág legyen `claude/exciting-wright-1bokwb`; mentési titkok (`SUPABASE_DB_URL`,
  `BACKUP_PASSPHRASE`).
- Admin › Biztonság: TOTP beállítása. Supabase Auth: kiszivárgott jelszavak ellenőrzése.
- Cloudflare DNS: DMARC `rua`, majd `quarantine`. Stripe: webhook-események szűkítése; az Okoskonyha-előfizetések
  lemondása és termékeinek archiválása.
- Döntésre vár (költséggel): Supabase Pro, Vercel Pro.
