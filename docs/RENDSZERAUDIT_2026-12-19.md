# Teljes rendszeraudit: akardosbalint.hu (sadhanaco)

**Dátum:** 2026. december 19.
**Vizsgált állapot:** `claude/exciting-wright-1bokwb` ág, `fb1dd22` (megegyezik az éles verzióval)
**Módszer:** csak olvasás. A repóban nem változott semmi. Bálint engedélyével (2026. december 19.) az éles rendszert is megnéztem, csak olvasó lekérdezésekkel: Supabase-csomag és Advisors, adatbázis-sorszámok, cron-futások, Stripe-események, Resend-domain és -webhook, Vercel-projekt. Az eredményeket a 4. fejezet foglalja össze; ahol ezek felülírják a kódból levont becslést, ott ez az irányadó.

---

## 0. Vezetői összefoglaló

A rendszer biztonsági alapjai jóval erősebbek, mint egy egyszemélyes vállalkozás oldalán megszokott. Mind az 56 táblán FORCE RLS van, minden SECURITY DEFINER függvénynek rögzített a `search_path`-ja, a Stripe-webhook aláírt és atomi zárral idempotens, a linkek HMAC-kal aláírtak, és az `npm audit` 0 találatot ad. **Kritikus, azonnal kihasználható biztonsági rést nem találtam.** Az éles ellenőrzés viszont egy kritikus üzemeltetési kockázatot hozott elő: **a Supabase-projekt az ingyenes (Free) csomagon fut, így nincs automatikus adatbázis-mentés** (lásd L-1). Kiderült az is, hogy **a Stripe-fiókot egy másik termék (Okoskonyha) is használja**, és annak eseményei ide futnak be (L-2).

A kockázatok máshol vannak:

1. **Üzemeltetési vakság.** Nincs hibafigyelés és riasztás, nincs CI, és nincs előnézeti (staging) környezet. Minden élesítés közvetlenül a productionbe megy. Ha a Stripe-webhook vagy a levélküldő cron csendben elhal, napokig senki nem veszi észre.
2. **Jogi és üzemeltetési kitettség.** A Vercel Hobby csomag a szolgáltatási feltételek szerint nem használható kereskedelmi célra. A GDPR-törlési kérelmet ma csak kézzel, nyolc-tíz táblában lehet végrehajtani. A sütihozzájárulás egyetlen gombbal köti össze a mérést és a hirdetési pixelt.
3. **Csendesen hibás számok.** A PostgREST 1000 soros korlátja miatt az admin statisztikák és CSV-exportok egy bizonyos méret felett csonkolódnak. A visszatérítések nem csökkentik a KATA-összesítőt.
4. **Szerkezeti teher.** A megszűnt termékek (tagság, program, Kedves Üzenet, konzultáció) kódja, táblái és függvényei bent maradtak. A CLAUDE.md több, egymásnak ellentmondó korszakot ír le.

| Súlyosság | Darab |
|---|---|
| CRITICAL | 1 (L-1, éles ellenőrzésből) |
| HIGH | 6 (+ L-2) |
| MEDIUM | 14 (+ L-3) |
| LOW | 16 (+ L-4, L-5) |

---

## 1. Ami jól működik (ellenőrizve)

Ezekhez nem kell nyúlni.

- **Adatbázis:**
  - Minden táblán `ENABLE` és `FORCE ROW LEVEL SECURITY`.
  - 176 függvény, mindegyik SECURITY DEFINER `set search_path = ''`-vel.
  - Az `anon` szerepkör csak a `public_open_evenings` és a `public_trainings` függvényt futtathatja.
  - Az alapértelmezett jogosultságok visszavonva.
- **Stripe:**
  - Aláírás-ellenőrzés.
  - Atomi eseményzár (`claim_stripe_event` / `finish_stripe_event`, párhuzamos kézbesítésnél 409).
  - Számlatétel `onConflict`-tal.
  - `tax_id_collection` kikapcsolva.
  - Rögzített API-verzió.
- **Resend-webhook:**
  - Svix-aláírás állandó idejű összevetéssel, 5 perces időablakkal.
  - Ismételt kézbesítés kiszűrése `svix-id` alapján.
- **Cron-végpontok:** `timingSafeEqual` kulcs-összevetés (`src/lib/cron-auth.ts`).
- **Admin:**
  - Minden szerverművelet `requireAdmin`/`requireSuperadmin`-nal indul.
  - A CSV-végpontok `is_admin` RPC-vel és RLS-sel védettek.
  - A belépés utáni átirányítás `safeInternalPath`-szal védett.
  - A CSV-cellák képletbefecskendezés ellen védettek.
- **Linkek:**
  - A `/l/[token]` HMAC-kal aláírt, a cél kulcs szerint keresett (nincs nyílt átirányítás).
  - A leiratkozás RFC 8058 szerinti POST.
  - `List-Unsubscribe` fejléc a fő levéltípusokon.
- **Blogkép-feltöltés:** típus-fehérlista (SVG nincs benne), 5 MB-os korlát, véletlen fájlnév.
- **Mérés:**
  - Süti nélküli, naponta változó HMAC-azonosító.
  - Bot-szűrés.
  - Kéréskorlát adatbázisban.
- **Megőrzés:** 13 ütemezett törlő feladat (pg_cron).
- **Fejlécek és hozzájárulás:**
  - HSTS, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`.
  - Az admin aldomainen kikényszerített, nonce-alapú CSP.
  - A GTM, a Clarity és a Meta Pixel csak hozzájárulás után tölt be.
- **Függőségek:** `npm audit --omit=dev` 0 sérülékenység, Dependabot hetente.
- **Middleware:** a fő domainen nem hív Supabase-t, így a nyilvános oldalak nem fizetnek auth-körutat.

---

## 2. Megállapítások területenként

Jelölés: **[H]** HIGH, **[M]** MEDIUM, **[L]** LOW.

### 2.1 Architektúra és kódminőség

**[M] A-1. Megszűnt termékek kódja és sémája az élő rendszerben**
- **Hely:**
  - `src/app/api/webhooks/stripe/route.ts`: `onProgramCheckout`, tagsági és `member_event` ágak, `PROGRAM_INSTALLMENTS`, benne a már megszűnt 8 részletes móddal.
  - `src/lib/consultation.ts`, `src/lib/member.ts`, `src/lib/program-payment.ts`.
  - Kb. 20 megszűnt tábla és a hozzájuk tartozó RPC-k: `kind_messages`, `posts`, `lessons`, `destination_polls`, `xp_events`, `progression_requests` stb.
  - `package.json` név: `sadhana-tarsasag`.
- **Probléma:**
  - Minden megmaradt RPC és webhook-ág támadási felület és karbantartási teher.
  - A webhook olyan fizetéstípusokat is feldolgozna, amelyeket ma senki nem árul. Egy véletlenül élve hagyott Stripe-ár vagy régi link így jogosultságot és számlatételt hozhat létre egy nem létező termékre.
  - Az új fejlesztő (vagy egy AI-asszisztens) a régi kódból téves következtetést von le.
- **Megoldás:**
  - Leltár a még élő Stripe-árakról.
  - A webhook a nem ismert `metadata.kind` értékre csak naplózzon és értesítsen.
  - A halott modulok törlése egy külön ágon.
  - Egy „sunset” migrációban az üres táblák archiválása vagy eldobása, előtte `pg_dump`.

**[M] A-2. A CLAUDE.md ellentmondásos korszakokat tartalmaz**
- **Hely:** `CLAUDE.md` 1–7.20.
- **Probléma:** a fájl egyszerre írja le a 2026. novemberi tagsági rendszert (árak, XP, rendek, Kedves Üzenet) és a mai Skool + élő esemény modellt. A „felülírja” jelölések láncát követni kell. Ez a legnagyobb forrása annak, hogy a jövőbeni módosítás rossz szabályt követ.
- **Megoldás:**
  - A CLAUDE.md legyen rövid, a jelenlegi állapotot leíró dokumentum.
  - A történeti döntések kerüljenek a `docs/dontesek-archivum.md`-be.

**[L] A-3. Nagy, sokfelelősségű fájlok**
- **Hely:** `src/app/tarsasag/admin/page.tsx` (sok párhuzamos lekérdezés és aggregálás a komponensben), a Stripe-webhook route (minden termék egy fájlban).
- **Megoldás:** a lekérdezések adatbázis-függvénybe vagy `src/lib/admin-stats.ts`-be. Webhook: termékenként egy kezelő egy `Record<kind, handler>` táblában.

**[L] A-4. Tartalom és kód egy repóban, kézi darabszám-ellenőrzéssel**
- **Hely:** `scripts/check-*.ts`. A várt darabszám kézzel megadott argumentum, és a CLAUDE.md-ben is szerepel.
- **Probléma:** például a `check-meditations.ts 136` a CLAUDE.md szerint helyes, de a valós szám 135, így a „hivatalos” parancs hibát ad. A darabszám három helyen él (adat, CLAUDE.md, blog-migrációk), és ezek eltérnek.
- **Megoldás:** a szkriptek ne darabszámot várjanak, hanem szerkezeti invariánsokat. A CI futtassa mindet (lásd D-2).

### 2.2 Frontend, UX, teljesítmény

**[M] F-1. Közvetlen lekérdezésű (force-dynamic) oldalak a konverziós útvonalon**
- **Hely:** `src/app/(site)/elo-esemenyek/page.tsx:45`, `elo-esemenyek/trening/[id]/page.tsx:27`.
- **Probléma:** minden megtekintés szerveroldali renderelés és adatbázis-hívás. Ez a fizetett hirdetések céloldala. Lassabb TTFB, és egy Supabase-zavar esetén a jelentkezési oldal is elhal.
- **Megoldás:**
  - `revalidate = 60`.
  - A betelt állapot frissítése `revalidateTag`-gel a jelentkezés megerősítésekor (`finalizeOpenEveningBooking`).
  - A foglalás amúgy is az adatbázisban dől el, ezért a pár másodperces elavulás biztonságos.

**[L] F-2. Middleware minden kérésen**
- **Hely:** `src/middleware.ts:62`.
- **Probléma:** a fő domainen csak útvonalvizsgálat fut, de ez is minden kérésnél, az `/api/m` mérési hívásait is beleértve. Ez Edge-hívást jelent.
- **Megoldás:** a matcherből zárd ki az `/api/m`, `/api/kereses`, `/sitemap.xml`, `/robots.txt`, `/llms*.txt` útvonalat.

**[L] F-3. A sütisáv és a hozzájárulási felület egyszerűsége**
- Lásd G-3 (jogi oldal).
- UX-szempontból: a „Beállítások” hiánya miatt a gondos felhasználó csak elutasítani tud. Ez a mérés lefedettségét is rontja.

> Amit nem tudtam mérni: a valós Core Web Vitals (CrUX) és a bundle-méret oldalanként, mert build és böngésző nélkül csak a `.next` mappa 99 MB-ja látszik. Javaslat: `@next/bundle-analyzer` egyszeri futtatása, és a Vercel Speed Insights (Pro csomagban) vagy a saját `/api/m` betöltési adatainak 75. percentilise.

### 2.3 Technikai SEO

A 4. és az 5. audit javításai a kódban vannak: canonical a `src/lib/seo.ts:58`-ban, sitemap a `REVISIONS` dátumaival, `robots.ts` AI-robot-engedéllyel, `llms.txt`, JSON-LD (Event, Course, Article, ProfilePage, ContactPage), 60 karakteres címkorlát.

**[M] S-1. Előnézeti környezet hiányában a SEO-változásokat élesben teszteljük**
- **Probléma:** strukturált adat, átirányítás és canonical hibája csak élesítés után derül ki.
- **Megoldás:** D-3 (előnézeti környezet), és egy CI-lépés, amely a buildelt oldalakból JSON-LD-t és canonicalt validál, például egy `schema-dts` típusellenőrzéssel vagy egy saját szkripttel.

**[L] S-2. Hiányzó `hreflang` és `og:locale`-ellenőrzés**
- Egynyelvű oldalnál a `<html lang="hu">` elég, de az `og:locale = hu_HU` legyen mindenhol, ellenőrizve.

**[L] S-3. Blogcikkek dátuma két forrásból**
- **Probléma:** a cikkek dátuma az adatbázisból, a gyűjteményeké a `src/data/revisions.ts`-ből jön. Kézi frissítés nélkül a sitemap `lastmod` elavul.
- **Megoldás:** a `revisions.ts` frissítését a CI kérje számon, ha az adatfájlok változtak.

### 2.4 Backend és API

**[H] B-1. Túlfoglalás lehetséges lejárt tartás után**
- **Hely:** `supabase/migrations/20261208100000_paid_open_evenings.sql`, `confirm_registration_payment`.
- **Probléma:**
  - Ha a vásárló a hely tartásának lejárta után (DB: `payment_hold_minutes` ≈ 35 perc, Stripe-munkamenet: 31 perc, ami jó) fizet, és közben a helyet más elfoglalta, a függvény mégis megerősíti a jelentkezést, és csak egy `admin_notifications` sort ír.
  - A Stripe `expires_at` és a tartás ma összhangban van. A kockázat a késleltetett fizetési módoknál és a webhook késésénél van.
  - Az `admin_notifications` sort a felületen senki nem kapja meg levélben, így egy 15 fős teremben 16-17 ember jelenhet meg.
- **Megoldás:**
  - Túlfoglalásnál azonnali levél Bálintnak (`SITE.adminEmail`).
  - Döntés: automatikus visszatérítés (`stripe.refunds.create`) és udvarias levél a vásárlónak, vagy tudatos túlfoglalási tűrés (például +1 fő) a teremkapacitáson belül.

**[M] B-2. A visszatérítések nincsenek követve**
- **Hely:** `src/app/api/webhooks/stripe/route.ts`. Nincs `charge.refunded` kezelő.
- **Probléma:**
  - A Tréning elégedettségi garanciája kézi Stripe-visszatérítéssel működik.
  - Az `invoices` tábla összege, a KATA- és alanyi adómentességi határ figyelésének alapja, így túlbecsül.
  - A jelentkezés `confirmed` marad, a helyet foglalja, és a résztvevő emlékeztető és köszönőlevelet kap.
- **Megoldás:**
  - `charge.refunded` kezelő: a számlatétel `refunded_amount` mezője, a jelentkezés `refunded` állapota, a hely felszabadítása, a résztvevői levelek leállítása.
  - Az admin összesítő nettó összeget mutasson.
  - KATA-szempontból egyeztetni kell a könyvelővel, hogyan kezelendő a visszatérített, már kiállított számla (helyesbítő számla kell-e).

**[M] B-3. A vitatott terhelés (chargeback) csak adatbázissorral jelez**
- **Hely:** a Stripe-webhook `charge.dispute.created` ága.
- **Probléma:** a vitára 7–21 nap a válaszidő. Ha a jelzés csak az admin felületen látszik, a határidő könnyen lejár.
- **Megoldás:** azonnali levél Bálintnak, a határidővel (`evidence_details.due_by`).

**[M] B-4. A Turnstile hibánál átenged (fail-open)**
- **Hely:** `src/lib/turnstile.ts`.
- **Probléma:** ha a Cloudflare ellenőrző végpontja nem érhető el, az űrlap ellenőrzés nélkül átmegy. Ezt célzottan ki lehet használni, ha valaki időtúllépést tud okozni. A kéréskorlát ettől még véd.
- **Megoldás:**
  - Hálózati hibánál átengedés, de a kéréskorlát szigorítva (például órás helyett 10 perces ablak).
  - Plusz naplózás, hogy lássuk, milyen gyakori.
  - Fizetéssel járó űrlapnál inkább fail-closed.

**[L] B-5. A CSP-jelentés deduplikálása példányonkénti memóriában**
- **Hely:** `src/app/api/csp-report/route.ts`.
- **Probléma:** serverless környezetben minden példány újra jelenti ugyanazt, a naplózás így zajos és költséges lehet.
- **Megoldás:** mintavétel (például 10%), vagy a jelentések az adatbázis kéréskorlátján keresztül.

**[L] B-6. A régi link-aláírási kulcs tartalékként él**
- **Hely:** `src/lib/server-secrets.ts`.
- **Probléma:** a `SUPABASE_SERVICE_ROLE_KEY` még elfogadott HMAC-kulcs a régi linkekhez és a mérési sóhoz. Ha ez a kulcs valaha kiszivárog, linkeket is lehet vele hamisítani.
- **Megoldás:** 2027 februárja körül (a legrégebbi kiküldött link lejárta után) `LEGACY_LINK_SIGNATURES=off`, majd a tartalék kódjának törlése.

### 2.5 Adatbázis

**[M] DB-1. A PostgREST 1000 soros korlátja csonkolja az admin adatait**
- **Hely:** `supabase/config.toml:19` (`max_rows = 1000`; élesben a Supabase alapértéke ugyanez). Érintett lekérdezések `.limit(2000…50000)`-rel:
  - `src/app/tarsasag/admin/statisztika/levelek/page.tsx:116-117`;
  - `src/app/tarsasag/admin/page.tsx:82, 87, 89, 477, 478`;
  - `admin/bevezeto/page.tsx:92, 97`;
  - `admin/tervezo/page.tsx:18`;
  - `admin/terkep/page.tsx:19`;
  - `admin/visszajelzesek/page.tsx:37`;
  - `src/lib/admin.ts:126, 137, 156` (`fetchWaitlist`: az 1000 legújabb feliratkozót tölti be, és utána szűr tagre);
  - a CSV-exportok.
- **Probléma:** a `.limit(5000)` nem írja felül a szerver korlátját. 1000 sor felett a statisztika, a várólista és a CSV csendben hiányos, hibaüzenet nélkül. A levélnapló és a feliratkozók száma már a közelében lehet. A kiküldést ez nem érinti, mert az RPC-ken kötegelve megy.
- **Megoldás:**
  - Összesítő SQL-függvények (`count`, `group by` az adatbázisban), mert a kliensoldali aggregálás amúgy is drága.
  - A listákhoz és CSV-hez lapozás `.range()`-dzsel, ciklusban.
  - Egy pgTAP- vagy integrációs teszt 1001 sorral.

**[M] DB-2. Hiányzó tesztlefedettség az új sémarészeken**
- **Hely:** `supabase/tests/database/01..27`. Nincs teszt a következőkre:
  - ARM-motor (`sequence_enrollments`, `claim_sequence_due`, `subscriber_tags`);
  - `event_feedback`;
  - `site_stats`, kéréskorlát;
  - `followup_*`;
  - `claim_event_customer_letters`.
- **Probléma:** a decemberi `seats` (smallint/integer) hiba éppen ilyen típushiba volt. Napokig minden nappali futás elbukott, és csak kézi vizsgálat derítette ki.
- **Megoldás:** pgTAP-tesztek minden `claim_*` függvényre: visszatérési típus, kettős kiküldés kizárása, a „naponta legfeljebb egy levél” szabály, leiratkozott címzett kizárása.

**[L] DB-3. Indexek a növekvő táblákon**
- **Hely:** 17 migráció tartalmaz `create index` utasítást. A `site_views`, `site_events`, `email_log`, `email_log_events` és `rate_limit_hits` tábla gyorsan nő.
- **Megoldás:** egyszeri ellenőrzés a Supabase Advisors (Performance) felületén, a „unindexed foreign keys” és a lassú lekérdezések listájával. Ez éles olvasás, ezért Bálint engedélyével.

**[L] DB-4. Mentés és visszaállítás nincs dokumentálva**
- **Probléma:** a repóban nincs leírás arról, hogy a Supabase-csomag ad-e PITR-t, és mi a visszaállítási eljárás. A Free csomag nem ad napi mentést, a Pro csak 7 napot. Egy hibás migráció (az éles migrációk kézzel futnak) adatvesztést okozhat.
- **Megoldás:**
  - Ellenőrizni kell a csomagot. A fizető ügyféladatok és a számlatételek miatt legalább Pro csomag kell, ideálisan PITR-rel.
  - Heti `pg_dump` saját tárolóba (például GitHub Actions és titkosított artefakt, vagy S3).
  - `docs/visszaallitas.md`, évente egyszer próbával.

### 2.6 E-mail infrastruktúra

**[M] E-1. Az ARM-motor hibái nem riasztanak**
- **Hely:** `/api/cron/reggeli-levelek`, `/api/cron/megerosites` (pg_cron és pg_net), `src/lib/arm/engine.ts`.
- **Probléma:**
  - A pg_net hívás eredményét senki nem nézi.
  - Ha a végpont 500-at ad (mint a `seats`-hibánál), a sorozat csendben áll.
  - A `send_failures` 5 után megállítja a feliratkozót, de erről sem jön jelzés.
- **Megoldás:**
  - Napi „egészségjelentés” levél Bálintnak: kiküldött levelek, hibák, elakadt sorok, `net._http_response` nem 2xx válaszai.
  - Vagy egy ingyenes heartbeat-szolgáltatás (Healthchecks.io, Better Stack), amelyet a cron minden sikeres futás végén megpingel.

**[L] E-2. Hiányzó `List-Unsubscribe` az Életmód-térkép emlékeztetőjén**
- **Hely:** `src/lib/compass-reminders.ts`.
- **Probléma:** a Gmail és a Yahoo 2024-es szabálya tömeges küldőknél kötelezővé teszi. Ez egyedi levél, de a hiánya ronthatja a domain hírnevét.
- **Megoldás:** ugyanaz a fejléc, mint az `arm/engine`-ben.

**[L] E-3. A DMARC-szabály szigorúsága nem ellenőrzött**
- **Probléma:** a beérkező levelek a Resendbe mennek (MX). Ha a DMARC `p=none`, a domain nevében hamisított levelek is kézbesülhetnek.
- **Megoldás:**
  - Ellenőrizni kell a `_dmarc.akardosbalint.hu` rekordot.
  - Ha a DMARC-jelentések pár hétig tiszták, legyen `p=quarantine`, majd `p=reject`.

**[L] E-4. Válaszcím a Gmail-címen**
- **Probléma:** ez tudatos döntés (CLAUDE.md), de a levelek feladója `balint@akardosbalint.hu`, a válaszcím pedig gmail.com. Ezt egyes szűrők gyanúsnak jelölik, és a magánszemély Gmail-címe is publikus lesz.
- **Megoldás:** a beérkező levelek továbbítása már működik (Resend inbound). A válaszcím mehet a saját domainre, így a Gmail-cím nem látszik.

### 2.7 Biztonság

**[M] SEC-1. Az admin belépés egyetlen faktoros (magic link)**
- **Hely:** `src/app/tarsasag/belepes/actions.ts`, `requireAdmin`.
- **Probléma:** aki hozzáfér az admin Gmail-fiókhoz, az a teljes ügyféladatbázishoz (egészségi megjegyzések, nevek, e-mailek) és a tömeges levélküldéshez is hozzáfér.
- **Megoldás:**
  - A Supabase Auth TOTP MFA bekapcsolása, és `aal2` megkövetelése a `requireAdmin`-ban.
  - Rövidebb admin munkamenet.
  - A Gmail-fiókon hardverkulcs vagy passkey.

**[M] SEC-2. A fő oldal szkript-CSP-je csak jelentő módban fut, `'unsafe-inline'`-nal**
- **Hely:** `next.config.ts`.
- **Probléma:** XSS esetén nincs második védelmi vonal. Ez tudatos döntés a GTM miatt, a két hét megfigyelés ma lejár.
- **Megoldás:**
  - Nonce-alapú CSP a fő oldalon is, mint az admin aldomainen.
  - A GTM helyett a három címke (GA4, Clarity, Meta) közvetlen, nonce-szal betöltött beépítése. A GTM tetszőleges szkriptet futtathat, ez maga is kockázat.

**[L] SEC-3. Supabase Auth-beállítások csak a `config.toml`-ban**
- **Probléma:** a regisztráció kikapcsolása és az e-mail-megerősítés az éles projektben kézi beállítás (a CLAUDE.md szerint teendő volt). Ha nincs beállítva, bárki létrehozhat `authenticated` fiókot. Ez az RLS miatt nem ad adatot, de hívhatja az `authenticated`-nek engedélyezett 10 függvényt.
- **Megoldás:** egyszeri ellenőrzés a Supabase Dashboardon: Auth → Providers → „Allow new users to sign up” = ki.

**[L] SEC-4. Titokkezelés**
- **Probléma:** a Vercel Production környezetében sok hosszú életű kulcs van (Stripe, Resend ×2, Supabase service role, Turnstile, LINK_SIGNING, ANALYTICS_SALT, CRON_SECRET, INTERNAL_API_SECRET). Rotációs terv nincs.
- **Megoldás:**
  - `docs/titkok.md`: melyik kulcs mire való, hol él, hogyan rotálható.
  - Évente egyszer rotáció.
  - A megszűnt `INTERNAL_API_SECRET` és a hozzá tartozó végpont (Privát Közlöny) törlése, ha még létezik.

### 2.8 GDPR és megfelelés

**[H] G-1. Nincs eszköz az érintetti jogok (törlés, hozzáférés) teljesítésére**
- **Hely:** személyes adat a következő táblákban:
  - `intro_subscribers`, `subscriber_tags`, `sequence_enrollments`;
  - `event_registrations` (egészségi adattal!), `event_feedback`;
  - `compass_requests`, `asana_plan_requests`;
  - `purchase_consents`;
  - `email_log` és `email_log_events`;
  - `stripe_events` (payload);
  - `invoices`, `followup_sends`.
- **Probléma:**
  - A GDPR 17. cikke szerinti kérelmet 30 napon belül teljesíteni kell. Ma ez kézi SQL-munka tíz táblában, hibalehetőséggel.
  - A 15. cikk szerinti hozzáférési kérelemre (adatkikérés) sincs eszköz.
  - Az egészségi adat különleges kategória, a mulasztás súlyosabb.
- **Megoldás:**
  - `admin_forget_person(email)` SECURITY DEFINER függvény: törlés vagy álnevesítés táblánként. A számlatételek és a Stripe-azonosítók a számviteli törvény miatt 8 évig maradnak, név nélkül.
  - `admin_export_person(email)` JSON-kimenettel.
  - Admin felület, napló (`gdpr_requests`: ki, mikor, mit), és pgTAP-teszt, amely ellenőrzi, hogy egy új tábla nem marad ki.

**[M] G-2. Megőrzési rések**
- **Hely:** `purchase_consents` (IP-cím, böngészőazonosító), `stripe_events.payload` (név, e-mail, cím), `event_registrations` (név, e-mail, telefon korlátlan ideig; csak az egészségi megjegyzés törlődik).
- **Probléma:** az adatkezelési tájékoztatóban vállalt megőrzési időkhöz nincs mindenhol törlőfeladat. A korlátlan megőrzés sérti a célhoz kötöttség és a korlátozott tárolhatóság elvét.
- **Megoldás:**
  - `stripe_events.payload` 90 nap után nullázva (az azonosító marad a deduplikáláshoz).
  - `purchase_consents` IP-címe és böngészőazonosítója 3 év (elévülés) után törölve.
  - Az `event_registrations` nevei és telefonszámai az esemény után 1 évvel álnevesítve.
  - A tájékoztató és a törlőfeladatok összevetése egy táblázatban.

**[M] G-3. Egyetlen gombos, csomagolt sütihozzájárulás**
- **Hely:** `src/components/analytics.tsx:124-139`.
- **Probléma:**
  - Egy „Elfogadom” egyszerre engedélyezi az analitikát (GA4, Clarity) és a hirdetést (Meta Pixel). A GDPR és az ePrivacy célonkénti, granuláris hozzájárulást vár.
  - A Google Consent Mode v2 hiánya miatt a Google Ads/GA4 EGT-s mérése és remarketingje 2024 márciusa óta korlátozott.
- **Megoldás:**
  - Két kapcsoló („Mérés”, „Hirdetés”), mindkettő alapból kikapcsolva.
  - A „Mindent elfogadok” és a „Csak a szükségeset” gomb egyenrangú.
  - Consent Mode v2 jelzések (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`).

**[L] G-4. A Tréning vásárlásánál rossz hozzájárulás-típus kerül rögzítésre**
- **Hely:** `src/app/(site)/nyilt-estek/[id]/registration-actions.ts`. A `consent_kind` értéke `date_bound_event_no_withdrawal` akkor is, ha Tréningről van szó.
- **Probléma:** a Tréningnél elégedettségi garancia van. Vita esetén a tárolt hozzájárulás nem a valós szerződési feltételt tükrözi.
- **Megoldás:** külön `consent_kind` (például `training_satisfaction_guarantee`), a tényleges jelölőnégyzet szövegével és ÁSZF-verzióval.

**[L] G-5. Adatfeldolgozói lista**
- **Probléma:** Resend (USA, japán küldés), Vercel (USA), Supabase (EU), Stripe, Cloudflare, Google, Microsoft (Clarity), Meta. Ellenőrizni kell, hogy az adatkezelési tájékoztató mindegyiket és a továbbítás jogalapját (DPF) tartalmazza-e, és hogy a DPA-k el vannak-e fogadva.
- **Megoldás:** egyszeri lista `docs/adatfeldolgozok.md`-ben, DPA-linkekkel.

### 2.9 Fizetés és számlázás

**[H] P-1. Kézi számlázás, emlékeztető és ellenőrzés nélkül**
- **Hely:** `app_settings.invoice_provider = 'manual'`, `invoices` tábla.
- **Probléma:**
  - Minden fizetés után Bálintnak kézzel kell számlát kiállítania. A magyar szabály szerint ezt a teljesítéstől számított rövid határidőn belül kell megtenni, a NAV-adatszolgáltatással együtt.
  - Nincs jelzés a kiállítatlan tételekről.
  - Egy forgalmasabb hónapban (több tréning és est) egy elmaradt számla bírságot jelent.
  - A KATA-határ figyelése is ezen az adaton alapul.
- **Megoldás:**
  - Rövid távon: napi vagy heti levél „X kiállítatlan számlatétel” listával, a 3 napnál régebbiek kiemelve.
  - Hosszú távon: a Billingo API bekötése (a réteg már cserélhető, `src/lib/invoicing`), AAM-mal és a KATA-jelöléssel, a meglévő idempotens tételből.

**[M] P-2. A KATA- és alanyi adómentességi összesítő bruttó, visszatérítés nélkül**
- Lásd B-2. A határ közelében ez a különbség döntő lehet a regisztráció lezárásánál.

**[L] P-3. Halott Stripe-termékek és -árak**
- Lásd A-1. Javaslat: a Stripe Dashboardon a megszűnt termékek archiválása (`active=false`), így régi linkkel sem fizethetők.

### 2.10 DevOps, CI/CD, megfigyelhetőség

**[H] D-1. Nincs hibafigyelés és riasztás**
- **Hely:** az egész alkalmazás. Csak `console.error` van, nincs Sentry vagy hasonló.
- **Probléma:**
  - A Vercel Hobby naplómegőrzése nagyon rövid (kb. 1 óra).
  - Egy éjszakai webhook- vagy cron-hiba reggelre nyom nélkül eltűnik.
  - A decemberi `seats`-hiba is így maradt rejtve.
- **Megoldás:**
  - Sentry (ingyenes szint elég) a `@sentry/nextjs`-szel, szerver- és kliensoldalon, PII-szűréssel.
  - Riasztás minden új hibatípusra e-mailben.
  - A Stripe Dashboardon a webhook-hibák e-mail-értesítésének bekapcsolása.

**[H] D-2. Nincs CI**
- **Hely:** a `.github/` mappában csak `dependabot.yml` van.
- **Probléma:**
  - Sem a `tsc`, sem az `eslint`, sem a `check-*.ts` szkriptek, sem a `test:webhook`, sem a pgTAP nem fut automatikusan.
  - A Dependabot PR-jai is ellenőrzés nélkül olvasztható zöldnek tűnnek.
  - A minőség a fejlesztő (ma: Claude) fegyelmén múlik.
- **Megoldás:**
  - Egy GitHub Actions workflow, amely minden pushra és PR-ra lefuttatja: `npm ci`, `tsc --noEmit`, `eslint`, a `check-*` szkripteket, a `test:webhook`-ot, a `supabase start` + `supabase test db` lépést és a `next build`-et.
  - Ingyenes (publikus vagy privát repón havi 2000 perc).

**[H] D-3. Nincs előnézeti vagy staging környezet, minden élesítés közvetlenül a productionbe megy**
- **Hely:** `vercel.json` (`git.deploymentEnabled`: `claude/**` és `dependabot/**` kikapcsolva), a migrációk kézzel futnak az éles adatbázison.
- **Probléma:**
  - A változásokat élő ügyfeleken teszteljük.
  - A migrációk visszaállítása nincs megtervezve.
  - A Supabase-ben nincs fejlesztői ág (branch), így a migráció is csak élesben fut le először.
- **Megoldás:**
  - Vercel Pro (lásd FIN-1) után előnézeti build az ágakon, külön Supabase-projekttel vagy Supabase Branchinggel.
  - Élesítés csak zöld CI és előnézeti ellenőrzés után.
  - A migrációkhoz `-- down` szakasz vagy legalább egy dokumentált visszaállítási lépés.

**[L] D-4. A pg_cron és a pg_net hívások eredménye nincs naplózva**
- Lásd E-1. Ide tartozik a `cron.job_run_details` táblában a sikertelen futások figyelése is.

### 2.11 Tesztelés és minőségbiztosítás

**[M] T-1. Vékony automatikus tesztlefedettség**
- **Hely:** `tests/webhook.test.ts` (egyetlen alkalmazásszintű teszt), `supabase/tests/database/01..27`.
- **Probléma:**
  - A teljes jelentkezés és fizetés útvonalra (űrlap → tartás → Stripe → webhook → levél) nincs végponttól végpontig tartó teszt.
  - Az ARM-motorra nincs teszt, pedig ott egy hiba tömeges levélküldést vagy elmaradt sorozatot okoz.
- **Megoldás:**
  - Playwright-teszt a három fő útvonalra: feliratkozás → megerősítés; Meditációs Est-jelentkezés Stripe teszt módban; Tréning-jelentkezés. A konténerben a Chromium elérhető.
  - Egységtesztek az `arm/engine.ts` időzítésére és szabályaira (naponta egy levél, főszálon nincs mellékszál, időzóna).

**[L] T-2. A `check-*` szkriptek nem futnak automatikusan, a darabszámuk kézi**
- Lásd A-4 és D-2.

### 2.12 FinOps

**[H] FIN-1. Vercel Hobby csomag kereskedelmi célra**
- **Hely:** Vercel `akardosbalint1` csapat. A CLAUDE.md szerint „a Vercel Hobby csak napi ütemezést enged”.
- **Probléma:**
  - A Vercel Hobby feltételei szerint a csomag csak nem kereskedelmi, személyes használatra jogosít. A Stripe-os értékesítés ezt sérti, a Vercel akár figyelmeztetés nélkül felfüggesztheti a projektet.
  - Ehhez jönnek a Hobby korlátai: napi cron, rövid naplómegőrzés, nincs előnézet-védelem, napi élesítési keret (a CLAUDE.md 7.6-ban leírt „napi keret túllépése” is ebből fakad).
- **Megoldás:**
  - Vercel Pro (havi 20 USD egy fővel).
  - Ezzel a cronok közvetlenül futhatnak (a pg_cron + pg_net kerülőút egyszerűsödik), lesz előnézet és hosszabb napló, és megszűnik az élesítési keret miatti „gyűjtsük egybe” kényszer.

**[L] FIN-2. Költségoptimalizálás**
- A force-dynamic oldalak ISR-re váltása (F-1).
- A middleware matcher szűkítése (F-2).
- A CSP-jelentések mintavétele (B-5).
- A mérési táblák (`site_views`, `site_events`) 25 hónapos megőrzése sok sort jelent. A Supabase-tárhely figyelése, és szükség esetén havi aggregálás, a nyers sorok 3 hónap után törölve.

### 2.13 Üzleti folyamatok végponttól végpontig

**[M] BF-1. Meditációs Est és Tréning: a visszatérített résztvevő a rendszerben marad**
- **Probléma:** B-2 miatt a garancia alapján visszatérített résztvevő a résztvevői listán marad, emlékeztetőt és köszönőlevelet kap, visszajelzést kérünk tőle, és a továbblépő levél is a „Tréning után” ágon indul.
- **Megoldás:** a `charge.refunded` kezelő állítsa le a résztvevői leveleket és a `utan:` sorozatot.

**[M] BF-2. Telt házas eseménynél nincs várólista**
- **Probléma:** betelt eseménynél a látogató elveszik. A Meditációs Est értesítési listája beolvadt az ARM-be (`int:est`), de eseményszintű várólista (egy hely felszabadul → értesítés) nincs.
- **Megoldás:** egyszerű „Szólj, ha felszabadul hely” gomb (tag: `varolista:<esemény>`), és a `release_registration_hold`, illetve a visszatérítés után automatikus levél a várólistán elsőnek.

**[L] BF-3. A fő levélsorozat két verziója párhuzamosan él a kódban**
- **Hely:** `ARM_SOS_VERSION=2`, a régi 16 leveles sorozat és az új 14 leveles `main-sos.ts`.
- **Megoldás:** amikor a régi sorozaton már senki nincs (adatbázis-ellenőrzés), a régi kód és a kapcsoló törlése.

**[L] BF-4. Az `/upaya-tarsasag` → Skool átkattintás után nincs visszacsatolás**
- **Probléma:** a konverzió a Skoolon történik, ezért a weboldal nem látja, ki lett tag. Az ARM `int:upaya` tagje csak az érdeklődést méri.
- **Megoldás:** UTM-paraméter minden Skool-linken. Ha a Skool engedi, egy Zapier/Make-integráció a tagfelvételről, amely tagként visszaírja (`skool_member`), és leállítja az Upāya-sorozatot.

---

## 3. Priorizált cselekvési terv

### Gyors eredmények (1–2 hét, nagyrészt beállítás vagy kis kód)

| # | Teendő | Kapcsolódó | Ráfordítás |
|---|---|---|---|
| 1 | **Vercel Pro csomag** (jogi megfelelés, napló, előnézet) | FIN-1, D-3 | 10 perc, 20 USD/hó |
| 2 | **Sentry** bekötése és e-mailes riasztás; a Stripe webhook-hibaértesítés bekapcsolása | D-1 | ½ nap |
| 3 | **GitHub Actions CI**: tsc, eslint, check-szkriptek, webhook-teszt, build | D-2 | ½ nap |
| 4 | **Azonnali levél Bálintnak**: túlfoglalás, chargeback, kiállítatlan számla (napi összesítő) | B-1, B-3, P-1 | 1 nap |
| 5 | **Napi „egészségjelentés”** vagy heartbeat a cronokra és a levélküldésre | E-1, D-4 | ½ nap |
| 6 | **Supabase-ellenőrzés**: regisztráció ki, PITR vagy mentés, Advisors-jelentés | SEC-3, DB-4, DB-3 | 1 óra (Bálint engedélyével) |
| 7 | **Admin MFA** (TOTP, `aal2`) és passkey a Gmail-fiókon | SEC-1 | ½ nap |
| 8 | `List-Unsubscribe` a térkép-emlékeztetőn, a Tréning `consent_kind` javítása | E-2, G-4 | 1 óra |
| 9 | DMARC-rekord ellenőrzése, a megszűnt Stripe-termékek archiválása | E-3, P-3 | 1 óra |

### Középtáv (1–2 hónap)

| # | Teendő | Kapcsolódó |
|---|---|---|
| 10 | **GDPR-eszköz**: `admin_forget_person` és `admin_export_person`, felülettel, naplóval, teszttel | G-1 |
| 11 | **`charge.refunded` kezelő**: nettó KATA-összesítő, hely felszabadítása, levelek leállítása | B-2, P-2, BF-1 |
| 12 | **Az 1000 soros korlát megszüntetése**: összesítő RPC-k és lapozott CSV | DB-1 |
| 13 | **Granuláris sütihozzájárulás** és Consent Mode v2 | G-3 |
| 14 | **Megőrzési törlőfeladatok** (`stripe_events.payload`, `purchase_consents`, `event_registrations`) | G-2 |
| 15 | **pgTAP-tesztek** az ARM-re, a `claim_*` függvényekre, és Playwright a három fő útvonalra | DB-2, T-1 |
| 16 | **ISR** az élő események oldalain, `revalidateTag`-gel | F-1 |
| 17 | **Előnézeti környezet** külön Supabase-szel, élesítés csak zöld CI után | D-3, S-1 |

### Hosszú táv (negyedév)

| # | Teendő | Kapcsolódó |
|---|---|---|
| 18 | **Billingo API** automatikus AAM/KATA-számlával | P-1 |
| 19 | **Megszűnt termékek kódjának és sémájának leépítése** („sunset” migráció, előtte mentés) | A-1, BF-3 |
| 20 | **CLAUDE.md újraírása** a jelenlegi állapotra, a történeti döntések archívumba | A-2 |
| 21 | **Nonce-alapú, kikényszerített CSP a fő oldalon**, a GTM helyett közvetlen címkékkel | SEC-2 |
| 22 | Titokleltár és éves rotáció, a régi link-aláírási tartalék kivezetése 2027 februárjában | SEC-4, B-6 |
| 23 | Várólista a betelt eseményekre, Skool-konverzió visszacsatolása | BF-2, BF-4 |
| 24 | Kft.-átállásra felkészülés: a számlázási entitás konfigurációja (már előkészítve, `src/lib/invoicing`) és az ÁSZF céges kiegészítése | 7.1 pont |

---

## 4. Éles ellenőrzés eredményei (2026. december 19., Bálint engedélyével, csak olvasás)

### 4.1 Új megállapítások

**[CRITICAL] L-1. A Supabase-projekt az ingyenes (Free) csomagon fut, nincs adatbázis-mentés**
- **Tény:** a „sadhana” szervezet csomagja `free`. A projekt `ACTIVE_HEALTHY`, Postgres 17, eu-west-1.
- **Probléma:**
  - A Free csomagban nincs elérhető napi mentés és nincs PITR. Egy hibás éles migráció, egy véletlen `delete`, vagy egy Supabase-oldali incidens után a feliratkozói lista, a jelentkezések, a hozzájárulások és a levélnapló visszaállíthatatlanul elveszhet.
  - Az éles migrációk kézzel futnak, előnézeti adatbázis nélkül (D-3), ezért a kockázat nem elméleti.
  - A Free projektet a Supabase alacsony aktivitásnál szüneteltetheti. A mai forgalom és a pg_cron mellett ez nem valószínű, de üzleti rendszernél nem vállalható.
- **Megoldás:**
  - Supabase Pro (havi 25 USD): napi mentés 7 napig. A PITR kiegészítő díjért kapcsolható, ha a vásárlások száma nő.
  - Addig is, azonnal: egy kézi `pg_dump` vagy `supabase db dump` (séma és adat) titkosítva, saját helyre. Utána heti automatikus mentés (GitHub Actions, titkosított artefakt).
  - Minden éles migráció előtt egy friss mentés legyen kötelező lépés.

**[HIGH] L-2. A Stripe-fiókot az Okoskonyha is használja, és az eseményei ide futnak be**
- **Tény:**
  - A `stripe_events` táblában 2026. december 12-én két `customer.subscription.updated` és két `invoice.paid` esemény érkezett az „Okoskonyha Alaptagság” (5 990 Ft/hó) előfizetésről, `okoskonyha.akardosbalint.hu` paywall-forrással, éles módban.
  - A webhook hiba nélkül „feldolgozta” őket. Mivel nem talált hozzájuk felhasználót, nem tett semmit.
- **Probléma:**
  - **KATA- és alanyi adómentességi határ:** a határ az egyéni vállalkozó *összes* bevételére vonatkozik. Az admin felület bevételi összesítője (`invoices`) csak az itteni eladásokat látja, az Okoskonyha bevételét nem. Ha a két termék ugyanannak a vállalkozásnak a bevétele, a határfigyelés hiányos, és a lezárási döntés rossz számra épülhet.
  - **Adatvédelem:** az Okoskonyha vásárlóinak adatai (a Stripe-esemény teljes tartalma: név, e-mail-cím, számlázási cím) ebben az adatbázisban is tárolódnak, célhoz kötöttség nélkül, és erről az itteni adatkezelési tájékoztató nem szól.
  - **Kockázat:** a webhook olyan előfizetési eseményeket is feldolgoz, amelyek nem ehhez az oldalhoz tartoznak. Ha egy Okoskonyha-vásárló Stripe-azonosítója valaha egyezne egy itteni profillal, a régi tagsági logika jogosultságot módosíthatna.
- **Megoldás:**
  - A Stripe webhook-végpontját csak a szükséges eseményekre kell feliratkoztatni (`checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.expired`, `charge.dispute.created`, később `charge.refunded`). A tagsági eseményekre (`invoice.*`, `customer.subscription.*`) már nincs szükség, mert a tagság megszűnt.
  - A webhook a `metadata.kind` alapján dobja el (csak naplózza, payload nélkül) a nem saját eseményeket.
  - A KATA-határ figyeléséhez a két termék bevételét össze kell vezetni: egy havi kézi összesítő az adminban, vagy a Stripe-ból közvetlenül lekérdezett teljes bevétel. Ezt a könyvelővel is érdemes egyeztetni.
  - A már tárolt idegen események payloadját törölni kell.

**[MEDIUM] L-3. A cron „sikeres” jelzése csak azt jelenti, hogy a hívás elindult**
- **Tény:**
  - A `cron.job_run_details` szerint az elmúlt 7 napban minden feladat `succeeded` (például `intro-morning-letters`: 672 futás).
  - A `net._http_response` táblában viszont ma 09:45 UTC-kor egy `SSL connect error` szerepel: abban a negyedórában a reggeli levelek végpontja nem futott le. A következő futás pótolta, levél nem maradt el.
- **Probléma:** a pg_cron csak a HTTP-kérés sorba állítását látja, a választ nem. A `net._http_response` pedig csak néhány óráig őrzi az eredményt. Ha a végpont tartósan hibázik (mint a `seats`-hibánál), a cron továbbra is „sikeres”.
- **Megoldás:** ez az E-1 és a D-4 tétel éles megerősítése. Egy óránkénti ellenőrző feladat írja be a nem 2xx válaszokat egy saját naplótáblába, és ha az elmúlt órában a hibák aránya magas, küldjön levelet.

**[LOW] L-4. Lejárt tartású jelentkezés „fizetésre vár” állapotban marad**
- **Tény:** egy 2026. december 12-i jelentkezés (Meditációs Est, 2027. január 14.) `pending_payment` állapotban van, a tartása 2026. december 12-én lejárt.
- **Probléma:** a helyszámítás helyesen figyelmen kívül hagyja (a `public_open_evenings` és a `reserve_open_evening` is nézi a `hold_expires_at`-ot). Az admin listában és a CSV-ben viszont „fizetésre vár” jelöléssel látszik, ami félrevezető. A `checkout.session.expired` esemény nem érkezett meg, mert ez a jelentkezés a feliratkozás (december 15.) előtt jött létre.
- **Megoldás:** egy napi feladat állítsa `expired` állapotba a lejárt tartásokat, vagy a felület ezeket „lejárt” címkével mutassa.

**[LOW] L-5. Supabase Advisors**
- **Biztonság:**
  - A 14 jelzett, bejelentkezett felhasználónak futtatható függvény mindegyike ellenőrzi az `is_admin()`/`is_superadmin()` feltételt (egyenként megnéztem), és rajtad kívül nincs más felhasználó (`auth.users`: 1). Valós kockázat nincs.
  - A `resend_webhook_events` táblán nincs szabály. Ez szándékos, mert csak a szerver éri el.
  - A „szivárgott jelszó elleni védelem” kikapcsolva. Jelszavas belépés nincs (magic link), de a beállítás egy kattintással bekapcsolható, és nem árt.
- **Teljesítmény:**
  - 28 index nélküli idegen kulcs, ebből 26 a megszűnt táblákon (A-1). Ami számít: `sequence_sends` (2 db), `followup_sends`.
  - 14 nem használt index, a mai forgalomnál lényegtelen.
  - 12 tábla több megengedő szabállyal, főleg a megszűnt táblákon.

### 4.2 A korábbi megállapítások pontosítása az éles adatok alapján

| Tétel | Éles adat | Módosul |
|---|---|---|
| **DB-1** (1000 soros korlát) | A legnagyobb tábla a `site_events` (1515 sor), de a statisztika RPC-n megy, nem érintett. Az érintett listák (`email_log`: 216, `intro_subscribers`: 25) messze vannak a határtól. | MEDIUM marad, de nem sürgős: a mai ütemben hónapok múlva válik valós hibává. |
| **SEC-1** (admin MFA) | 1 admin, 0 ellenőrzött MFA-tényező. | Megerősítve. |
| **SEC-3** (regisztráció) | Az `auth.users`-ben csak az admin fiók van, idegen regisztráció nem történt. | A beállítást a Dashboardon érdemes ellenőrizni; tényleges visszaélés nincs. |
| **P-1** (kézi számlázás) | Az `invoices` tábla üres. Fizetős eladás eddig nem volt: a 3 megerősített jelentkezés novemberi, adomány alapú estre szólt. | Látens kockázat, az első fizetős Meditációs Esttől (2027. január) válik élessé. Az emlékeztetőt addig érdemes elkészíteni. |
| **B-1** (túlfoglalás) | Az `admin_notifications`-ben 5 régi sor van (jelentkezés, konzultáció; november 28.), túlfoglalás nem volt. | Változatlan. |
| **E-3** (DMARC) | Resend: a DKIM, az SPF (`send`, `rsend`), a beérkező MX és a követő aldomain ellenőrzött. **DMARC: `v=DMARC1; p=none;`**, jelentési cím (`rua`) nélkül. A DNS a Cloudflare-en van. | **MEDIUM-ra emelve.** A `p=none` miatt a domain nevében hamisított levelek is kézbesülhetnek, és jelentés híján erről nem is tudunk. Lépések: 1) `rua=mailto:…` jelentési cím (például a Cloudflare ingyenes DMARC Management szolgáltatása), 2) 2–4 hét tiszta jelentés után `p=quarantine`, 3) majd `p=reject`. Előtte ellenőrizni kell, hogy a Gmailből a saját domain nevében küldött levelek (ha vannak) is DKIM-aláírtak legyenek. |
| **E-1** | A Resend-webhook az összes szükséges eseményre fel van iratkozva, a küldési régió Tokió, a megnyitás- és kattintáskövetés be van kapcsolva (megfelel a CLAUDE.md-nek). | Lásd L-3. |
| **FIN-1** (Vercel Hobby) | A Vercel számlázási lekérdezése „nincs költség” választ adott, ami a Hobby csomaggal egyezik. Az előnézeti telepítéseken SSO-védelem van. | Megerősítve. |

### 4.3 Ami továbbra sem ellenőrizhető ebből a környezetből

- **Stripe Dashboard:** nincs Stripe-hozzáférésem. Ellenőrizni kell, hogy a webhook milyen eseményekre van feliratkozva (L-2), szerepel-e köztük a `checkout.session.expired`, be vannak-e kapcsolva a webhook-hibaértesítések, és melyik régi termék és ár aktív még (P-3).
- **Supabase Auth-beállítások** (regisztráció, e-mail-megerősítés): a Dashboardon nézhetők meg.
- **Valós Core Web Vitals:** a Vercel Speed Insights Hobby csomagon korlátozott.

### 4.4 A cselekvési terv módosulása

A 3. fejezet gyorstennivalói elé két új tétel kerül:

- **Azonnal:** kézi adatbázis-mentés, és döntés a Supabase Pro csomagról (L-1).
- **Egy héten belül:** a Stripe webhook-feliratkozások szűkítése, és a KATA-bevétel összevezetése az Okoskonyhával, a könyvelővel egyeztetve (L-2).
