# Alkalmazásbiztonsági audit (white-box) – akardosbalint.hu / tarsasag.akardosbalint.hu

**Dátum:** 2026. december 15.
**Hatókör:** a `claude/exciting-cray-0kqpuw` ág forráskódja (Next.js 15.5 App Router, Supabase, Stripe, Resend, Vercel): `src/` (Server Actionök, route handlerek, middleware, könyvtárak), `supabase/migrations/` (67 migráció: RLS, policy-k, `SECURITY DEFINER` függvények, jogosultságok), `supabase/config.toml`, `next.config.ts`, `vercel.json`, `.gitignore`, `.env.example`, függőségek (`npm audit`).
**Módszer:** csak olvasás, statikus elemzés. Forrásfájl nem módosult; az éles Supabase-, Vercel-, Stripe- és Resend-beállításokat nem kérdeztük le (ahol a megállapítás ezektől függ, „éles ellenőrzés szükséges” jelölést kap). A `.env.local` tartalmát nem olvastuk.

---

## Javítások állapota (2026. december 15.)

Az audit utáni javítási kör a P1 és a P2 tételeket kezeli, ugyanezen az ágon (`claude/exciting-cray-0kqpuw`). **Élesítve: 2026. december 15.**, Bálint kérésére: előbb a migráció az éles adatbázison (ellenőrizve: a bejelentkezett szerepkör pontosan a 10 szükséges függvényt hívhatja, a látogató csak a két nyilvános listát; a kéréskorlát táblája, ütemezett törlése és a foglalási szabály él), utána a kód a Vercel productionben (`f186a59`, `dpl_7ikFXdPw6tohwHCAgijgg1kUWPbq`). Az éles oldalon ellenőrizve: HSTS és CSP-jelentés fejléc, az új megerősítő oldal adatbázis-lekérdezéssel működik, futásidejű hiba nincs.

| Azonosító | Állapot | Mi változott |
|---|---|---|
| H-1 | Javítva | Turnstile (ha be van kapcsolva) + adatbázis-alapú korlát a jelentkezésen: IP-címenként óránként 6, e-mail-címenként naponta 6, eseményenként és IP-címenként óránként 3, a webhelyre óránként 120. Adatbázis-szabály: a vendégek fizetésre váró foglalásai együtt legfeljebb a kapacitás felét (legalább 2 helyet) tarthatják (`guard_pending_guest_holds`). A lejárt Stripe-fizetés azonnal felszabadítja a helyet (`checkout.session.expired` → `release_registration_hold`). |
| H-2 | Javítva | Értesítési lista: dupla megerősítés (`/nyilt-estek/megerosites`, gombnyomásra, 7 napos lejárattal; 10 percen belül nem megy új megerősítő levél ugyanarra a címre). Minden levélküldő űrlapon Turnstile és adatbázis-korlát. A személynév csak betű, szóköz, kötőjel, aposztróf és szó végi pont lehet (`personName`), így link vagy webcím nem kerülhet idegen címre küldött levélbe. |
| H-3 | Javítva | `safeInternalPath`: csak `/`-rel kezdődő, perjel és visszaperjel nélküli második karakterű, vezérlőkarakter nélküli, saját originre feloldódó és az `/admin` alá eső útvonal fogadható el (14 esettel ellenőrizve, a `/\evil.example` és a tabulátoros alak is). |
| H-4 | Javítva | A memóriabeli korlátok helyett közös, adatbázisban tárolt korlát (`rate_limit_hit`, `src/lib/rate-limit.ts`) a kapcsolatfelvételen, a visszajelzésen, az alapozón, az Életmód-térképen és az ászanatervezőn; a kulcs titkos sóval képzett kivonat, nyers IP-cím nem kerül az adatbázisba, a sorok 8 nap után törlődnek. Adatbázishibánál a kérés nem megy át (kivéve, ha a függvény még nincs telepítve: akkor naplózunk). |
| H-5 | Részben (kézi lépés kell) | `config.toml`: `enable_signup = false`, `enable_confirmations = true`. Az éles projektben a Supabase felületén kell beállítani (Authentication → Sign In / Providers). Mélységi védelemként az `authenticated` szerepkör már csak 10 függvényt hívhat (M-6). |
| M-1 | Javítva (fő weboldalon részben) | Admin aldomain: kikényszerített, kérésenként új nonce-os CSP (`'strict-dynamic'`, a témaváltó szkript SHA-256 kivonattal, `form-action 'self'`), böngészőben ellenőrizve: sértés nélkül fut. Minden válaszon HSTS (`max-age=63072000; includeSubDomains`; preload nélkül, mert az nehezen visszavonható). A jelentések a `/api/csp-report` végponton a Vercel naplójába kerülnek. A fő weboldal szkript-CSP-je szándékosan marad jelentő módban (a nonce minden oldalt dinamikussá tenne, és a GTM miatt előbb a jelentéseket kell figyelni). |
| M-2 | Javítva | `claim_stripe_event` / `finish_stripe_event`: soronkénti zárral, 5 perces elavulással; párhuzamos kézbesítésnél 409, a Stripe újrapróbálja. Fizetési szándékonként egyetlen számlatétel (egyedi megszorítás; a migráció megáll, ha már van ismétlődés). A visszaigazoló levél atomi zárral megy (`confirmation_sent_at`), hibánál a zár feloldódik. |
| M-3 | Javítva | Külön titok az eredménylinkekhez (`LINK_SIGNING_SECRET`) és a méréshez/kéréskorláthoz (`ANALYTICS_SALT`). Átmenetileg a service role kulcs a tartalék, és a vele aláírt régi linkek elfogadása `LEGACY_LINK_SIGNATURES=off` értékkel kikapcsolható. Élesben a beégetett fejlesztői kulcs nem használható. |
| M-4 | Javítva (a kulcs kérdése nyitott) | Csak a legfelső `Authentication-Results` fejléc kifejezett `dmarc=pass` eredménye számít hitelesnek; minden más „[Ellenőrizetlen feladó]” jelölést és figyelmeztetést kap. Napi 500 továbbítás a felső határ. A teljes jogú `RESEND_INBOUND_API_KEY` továbbra is kell (a Resend nem ad csak olvasási jogú kulcsot); javaslat: rendszeres cseréje. |
| M-5 | Javítva | `/api/m`: csak saját oldalról (`Sec-Fetch-Site`, `Origin`), a gyors korlát IP-címenként (nem látogatónként), és adatbázis-korlát IP-címenként óránként 1500 kérés. |
| M-6 | Részben | Az `authenticated` szerepkör a 10 szükséges függvényen kívül semmit nem hívhat (az `anon` csak a két nyilvános listát); a régi `/jelentkezes/*` oldalak és műveletek törölve, 308-cal az `/ut`-ra visznek. A régi Stripe-webhookágak maradtak: aláírás-ellenőrzöttek, és egy még élő régi előfizetés vagy vita eseményét nem szabad feldolgozatlanul hagyni; eltávolításuk az éles Stripe-fiók ellenőrzése után javasolt. A régi `applications` adatok törlése Bálint döntése. |
| M-7 | Javítva | `app_settings`: csak adminnak olvasható. |
| M-8 | Javítva | `npm audit`: 0 találat (a Next.js saját PostCSS-e `overrides`-szal 8.5.35-re emelve; a build hibátlan). Dependabot hetente, főverzió nélkül; a `dependabot/**` ágakon nincs Vercel-build. A Next.js 16-ra váltás külön, tervezett feladat. |
| M-9 | Javítva | `.ics`: helyes `\;` escape. Stripe API-verzió rögzítve (`2026-11-18.endive`, a telepített SDK alapértelmezése). A webhook válasza csak `{ "received": true }`. |

**Ellenőrzés:** `tsc --noEmit` hibátlan, `eslint` hibátlan, `next build` sikeres. pgTAP (helyi Postgres 17, minden migrációval): az új `26_security_hardening.test.sql` 31/31; a többi tesztfájl eredménye azonos a javítások előtti állapottal (a `01`, `06`, `08`, `13`, `20` fájlok korábbi, a javításoktól független hibái megmaradtak). A `tests/webhook.test.ts` PostgREST hiányában helyben nem futott; az ütközéskezelést SQL-ben ellenőriztük.

**Még hátralévő kézi lépések:**
1. ~~A migráció az éles adatbázison~~ (kész).
2. Vercel környezeti változók (Production): `LINK_SIGNING_SECRET`, `ANALYTICS_SALT` (mindkettő `openssl rand -base64 48`), Turnstile esetén `NEXT_PUBLIC_TURNSTILE_SITE_KEY` és `TURNSTILE_SECRET_KEY`.
3. Stripe: a webhook-végpont eseményei közé a `checkout.session.expired` felvétele.
4. Supabase: „Allow new users to sign up” ki, „Confirm email” be.
5. Bálint döntése: a december 15. előtti értesítésilista-feliratkozók megerősítettnek számítanak-e (jelenleg igen), vagy kapjanak megerősítő levelet.

---

## 1. Vezetői összefoglaló és kockázati értékelés

A kódbázis biztonsági alapjai **erősek**: minden táblán `ENABLE` és `FORCE ROW LEVEL SECURITY` van, a függvényekről következetesen visszavonják a `PUBLIC`/`anon` futtatási jogot, minden `SECURITY DEFINER` függvény rögzített `search_path`-tal fut, az admin műveletek szerveroldali szerepkör-ellenőrzéssel indulnak, a webhookok aláírás-ellenőrzöttek, az árat mindig a szerver határozza meg, a bemeneteket Zod validálja, a HTML-kimenet (levelek, JSON-LD, blog) escape-elt. **Kritikus (P0) sérülékenységet nem találtunk.**

A fő kockázat a **visszaélés-megelőzés** területén van: a nyilvános, költséget vagy kapacitást fogyasztó űrlapok (fizetős helyfoglalás, értesítési lista, visszajelzés, eredményküldő levelek) vagy egyáltalán nincsenek korlátozva, vagy csak kiszolgálópéldányonkénti, memóriában tartott korláttal, ami Vercelen könnyen megkerülhető. Ehhez jön egy **nyílt átirányítás** az admin belépésnél, és néhány mélységi védelmi hiányosság.

| Terület | Pontszám (1–10) | Indoklás röviden |
|---|---|---|
| Hitelesítés és jogosultságkezelés (Auth/RLS) | **8/10** | Kiváló RLS és jogosultság-higiénia; levonás: nyílt átirányítás belépés után, a nyilvános Supabase-regisztráció a konfigurációban be van kapcsolva, sok megszűnt funkció RPC-je még hívható. |
| Titkos kulcsok és konfiguráció védelme | **8/10** | Nincs szivárgás, nincs beégetett titok, a `.env*` ki van zárva; levonás: a service role kulcs HMAC-kulcsként is szolgál, teljes jogú Resend-kulcs a futtatókörnyezetben. |
| Input validáció, XSS és injekció | **8/10** | Zod mindenhol, escape-elés, nincs nyers SQL; levonás: a látogató által megadott név tetszőleges címre küldött levélbe kerül (tartalom-injekció). |
| Fizetés, számlázás és webhookok | **8/10** | Aláírás-ellenőrzés (Stripe, Svix), szerveroldali ár, idempotencia-tábla; levonás: nem atomi deduplikáció, a vendégfizetések számlatételén nincs egyedi kulcs, nincs rögzített Stripe API-verzió. |
| Rate limiting és visszaélés-megelőzés | **4/10** | Helyfoglalás-blokkolás, korlát nélküli levélküldő űrlapok, memóriabeli korlátok, CAPTCHA nincs. |
| HTTP fejlécek és függőségek | **7/10** | Jó alapfejlécek; levonás: a szkript-CSP csak jelentő módban fut, a HSTS nincs kifejezetten beállítva, a Next.js beépített PostCSS-e sérülékeny verzió (build-idejű). |

### A legfontosabb teendők (sorrendben)
1. **Helyfoglalás-védelem:** kéréskorlát és botvédelem (Cloudflare Turnstile) a fizetős jelentkezésen; e-mail- és IP-alapú, adatbázisban tárolt korlát a függő foglalásokra (H-1).
2. **Levélküldő űrlapok:** adatbázis-alapú, globális kéréskorlát; az értesítési listára dupla megerősítés; a névmezők karakterkészletének szűkítése (H-2, H-4).
3. **Nyílt átirányítás javítása** a belépés utáni `next`/`tovabb` paraméternél (H-3).
4. **Éles Supabase Auth:** „Allow new users to sign up” kikapcsolása (H-5).
5. Szkript-CSP élesítése, HSTS kifejezett beállítása, a webhook-deduplikáció atomivá tétele, a megszűnt funkciók RPC-inek és webhook-ágainak eltávolítása (P2).

---

## 2. Priorizált sérülékenységi lista

### 🔴 Kritikus (P0 – azonnali javítás)
*Nincs ilyen megállapítás.* Nem találtunk közvetlen jogosulatlan adathozzáférést, kulcsszivárgást vagy fizetési manipulációt.

### 🟠 Magas (P1 – rövid távon javítandó)
| Azonosító | Megnevezés | Fő fájl |
|---|---|---|
| H-1 | Fizetős helyek lefoglalva tartása robotokkal (készlet-DoS) | `src/app/(site)/nyilt-estek/[id]/registration-actions.ts:71` |
| H-2 | Levélküldés tetszőleges címre, a látogató által megadott szöveggel (spam-relé, domain-hírnév) | `src/app/(site)/nyilt-estek/actions.ts:27`, `eletmod-terkep/actions.ts:48`, `asanak/tervezo/actions.ts:67` |
| H-3 | Nyílt átirányítás az admin belépése után (`/\evil.example`) | `src/app/tarsasag/belepes/actions.ts:20`, `src/app/tarsasag/auth/confirm/route.ts:11` |
| H-4 | Hatástalan (memóriabeli) vagy hiányzó kéréskorlát a levelet generáló űrlapokon | `src/app/(site)/tudastar/feedback-actions.ts:25`, `kapcsolat/actions.ts:29` |
| H-5 | Nyilvános Supabase-regisztráció bekapcsolva, e-mail-megerősítés nélkül (éles ellenőrzés szükséges) | `supabase/config.toml:181`, `:232` |

### 🟡 Közepes / ajánlás (P2 – mélységi védelem)
| Azonosító | Megnevezés | Fő fájl |
|---|---|---|
| M-1 | A szkript-CSP csak jelentő módban fut, a HSTS nincs kifejezetten beállítva | `next.config.ts:8` |
| M-2 | Nem atomi Stripe-deduplikáció; a vendégfizetés számlatételén nincs egyedi kulcs | `src/lib/billing/webhook.ts:265`, `:217` |
| M-3 | A service role kulcs HMAC-kulcsként is szolgál, fejlesztői tartalékkulccsal | `src/lib/signed-code.ts:10`, `src/app/api/m/route.ts:44` |
| M-4 | Beérkező levelek továbbítása: hamisított feladó a saját domain hitelesítésével, teljes jogú Resend-kulcs | `src/lib/inbound-forward.ts:33` |
| M-5 | A mérési végpont korlátja megkerülhető (adatszennyezés, tárhelynövekedés) | `src/app/api/m/route.ts:42` |
| M-6 | Megszűnt funkciók élő támadási felülete (webhook-ágak, 46 `authenticated` RPC, régi jelentkezési tokenoldalak) | `src/lib/billing/webhook.ts`, `src/app/(site)/jelentkezes/` |
| M-7 | Az `app_settings` minden bejelentkezett felhasználónak olvasható (superadmin e-mail-cím) | `supabase/migrations/20261124091931_initial_schema.sql:741` |
| M-8 | Függőségek: sérülékeny PostCSS a Next.js-ben; fejlesztői függőségek | `package.json`, `package-lock.json` |
| M-9 | Apróság: hibás pontosvessző-escape az `.ics` fájlban; nem rögzített Stripe API-verzió | `src/lib/calendar.ts:16`, `src/lib/stripe.ts:10` |

---

## 3. Részletes technikai megállapítások és javítási terv

### H-1 · [Visszaélés-megelőzés | Magas] Fizetős helyek lefoglalva tartása robotokkal

- **Érintett fájl:** `src/app/(site)/nyilt-estek/[id]/registration-actions.ts:71-115`; `supabase/migrations/20261210180100_trainings.sql` (`reserve_open_evening`); `supabase/migrations/20261124091931_initial_schema.sql:73` (`payment_hold_minutes` = 35)
- **Kódrészlet:**
  ```ts
  export async function submitOpenEvening(_prev, fd) {
    if (typeof fd.get("website") === "string" && (fd.get("website") as string).length > 0) { ... } // csak honeypot
    ...
    const { data: reg, error } = await admin.rpc("reserve_open_evening", { p_event_id: d.eventId, p_email: d.email, p_seats: seats, ... });
    ...
    const session = await getStripe().checkout.sessions.create({ ... expires_at: Math.floor(Date.now() / 1000) + 31 * 60, ... });
  ```
- **Kockázati elemzés:** A jelentkezés nem igényel hitelesítést, és nincs rajta kéréskorlát vagy CAPTCHA; a honeypot mezőt egy célzott szkript egyszerűen üresen hagyja. Minden beküldés 35 percre lefoglal 1–2 helyet (`pending_payment`), és az RPC csak *ugyanarra az e-mail-címre* szünteti meg a korábbi függő foglalást. Különböző (akár nem létező) e-mail-címekkel egy 15 fős tréning vagy Meditációs Est **néhány kéréssel teljesen „betelt” állapotba hozható**, és 30 percenként megismételve tartósan az marad. Üzleti hatás: elmaradt bevétel (21 270 Ft/fő a tréningnél), valódi jelentkezők elutasítása („minden hely betelt”), minden kérés egy Stripe Checkout-munkamenetet és egy `purchase_consents` sort is létrehoz.
- **Védelmi javítás:**
  1. **Botvédelem:** Cloudflare Turnstile (vagy hCaptcha) a jelentkezési űrlapon, a token szerveroldali ellenőrzésével a `reserve_open_evening` hívása előtt.
  2. **Adatbázis-alapú korlát** a `reserve_open_evening`-ben (minden Vercel-példányra érvényes), például:
     ```sql
     -- eseményenként legfeljebb N függő foglalás egy IP-ről / óránként, és összesen legfeljebb a kapacitás 50%-a függő állapotban
     if (select count(*) from public.event_registrations
          where event_id = v_event.id and status = 'pending_payment' and hold_expires_at > now()) >= greatest(2, v_event.capacity / 2) then
       raise exception 'Most sokan fizetnek egyszerre, próbáld újra pár perc múlva.' using hint = 'TOO_MANY_PENDING';
     end if;
     ```
     A kliens IP-címét (a Vercel által felülírt `x-forwarded-for` első eleme) a Server Action adja át egy `p_ip` paraméterben, egy külön `reservation_attempts` táblában tárolva rövid megőrzéssel.
  3. A helytartás idejének rövidítése a Stripe minimumához közel (31–32 perc), és a `checkout.session.expired` webhook-esemény feldolgozása a hely azonnali felszabadításához.

---

### H-2 · [Visszaélés-megelőzés / Tartalom-injekció | Magas] Levélküldés tetszőleges címre, a látogató által megadott szöveggel

- **Érintett fájl:**
  - `src/app/(site)/nyilt-estek/actions.ts:27-63` (értesítési lista – **semmilyen kéréskorlát, nincs dupla megerősítés**)
  - `src/app/(site)/eletmod-terkep/actions.ts:36-90` (memóriabeli korlát, óránként 5/IP/példány)
  - `src/app/(site)/asanak/tervezo/actions.ts:33-75` (ugyanígy)
- **Kódrészlet:**
  ```ts
  // nyilt-estek/actions.ts
  const schema = z.object({ firstName: z.string().trim().min(1).max(60), email: z.string()...email(), ... });
  ...
  await sendEmail(d.email, "Szólok, amikor lesz új Meditációs Est", [
    `Kedves ${r.first_name ?? d.firstName}!`, ...
  ]);
  ```
- **Kockázati elemzés:** Bárki megadhat egy idegen e-mail-címet és egy 60 karakteres „keresztnevet” (például `Nyerj! Kattints: bit.ly/xyz`), és a szerver a **`balint@akardosbalint.hu` címről, a domain DKIM-aláírásával** levelet küld az áldozatnak, a beírt szöveggel a megszólításban. A HTML escape-elt (XSS nincs), de a levelezők a sima URL-eket kattinthatóvá teszik. Következmények:
  - a domain és a Resend-fiók hírnevének romlása (spamjelentések), ami a 14 napos bevezető kurzus és a fizetési visszaigazolások kézbesítését is rontja (közös küldő és közös kvóta);
  - az értesítési listánál **nincs dupla megerősítés**: a megadott idegen címek a listára kerülnek, és minden új Meditációs Estnél hirdetési levelet kapnak (GDPR és spam-jogi kockázat, a hozzájárulás nem bizonyítható);
  - a memóriabeli korlát Vercelen példányonként él, hidegindításkor nullázódik, és 5000 bejegyzés felett teljesen törlődik (`recent.clear()`), így elosztott forgalom ellen nem véd.
- **Védelmi javítás:**
  1. Az értesítési listára **dupla megerősítés** (ugyanaz a minta, mint a `subscribe_intro`-nál: megerősítő token, `throttled` állapot), a megerősítésig hirdetési levél nem mehet.
  2. A névmezők szűkítése minden nyilvános űrlapon:
     ```ts
     const personName = z.string().trim().min(1).max(40)
       .regex(/^[\p{L}][\p{L}\p{M} .'-]*$/u, "Csak betűket használj.")
       .refine((s) => !/(https?:|www\.|\.[a-z]{2,}\b)/i.test(s));
     ```
  3. Adatbázis-alapú, globális korlát (e-mail-címenként és IP-nként, például napi 3 levél egy címre) a `record_compass_request`, `record_asana_plan_request`, `subscribe_open_evening_waitlist` függvényekben, a `subscribe_intro` `throttled` mintájára.
  4. Turnstile a három űrlapon.

---

### H-3 · [Hitelesítés | Magas] Nyílt átirányítás az admin belépése után

- **Érintett fájl:** `src/app/tarsasag/belepes/actions.ts:20-22`, `src/app/tarsasag/auth/confirm/route.ts:11-12`, `src/lib/auth-links.ts:17`
- **Kódrészlet:**
  ```ts
  // belepes/actions.ts
  function safeNext(next: string | undefined) {
    if (!next || !next.startsWith("/") || next.startsWith("//")) return tp("/admin");
    return next;
  }
  // auth/confirm/route.ts
  const next = nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : tp("/admin");
  ...
  if (!error) return NextResponse.redirect(new URL(next, origin));
  ```
- **Kockázati elemzés:** A WHATWG URL-értelmező a különleges sémáknál a `\`-t `/`-ként kezeli, a tabulátort és az új sort pedig eldobja. Ellenőrizve (Node): `new URL("/\\evil.example/x", "https://tarsasag.akardosbalint.hu")` → `https://evil.example/x`, illetve `"/\t/evil.example"` → `https://evil.example/`. Támadási lánc: a támadó a belépési oldalon `tovabb=/\evil.example` értékkel kér belépő linket az admin (nyilvánosan ismert) címére. Az admin **valódi, saját rendszerből érkező** levelet kap, a linkre kattintva be is lép, majd azonnal a támadó oldalára kerül (például egy hamis „munkamenet lejárt, add meg a Google-jelszavad” oldalra). A bizalmi lánc miatt hatékony adathalász-vektor az egyetlen kiemelt jogú fiók ellen.
- **Védelmi javítás:** közös, szigorú segédfüggvény mindkét helyen, URL-feldolgozással és saját origin-ellenőrzéssel:
  ```ts
  export function safeInternalPath(raw: string | null | undefined, fallback: string): string {
    if (!raw || !/^\/(?![\\/])[\x21-\x7e]*$/.test(raw)) return fallback; // nincs \\, //, szóköz, vezérlőkarakter
    const u = new URL(raw, "https://belso.invalid");
    return u.origin === "https://belso.invalid" ? u.pathname + u.search : fallback;
  }
  ```
  Ráadásként csak az admin útvonalcsoport engedett (`/admin`, `/tarsasag/admin` előtag).

---

### H-4 · [Visszaélés-megelőzés | Magas] Hatástalan vagy hiányzó kéréskorlát a levelet generáló űrlapokon

- **Érintett fájl:** `src/app/(site)/tudastar/feedback-actions.ts:25-66` (nincs korlát), `src/app/(site)/kapcsolat/actions.ts:29-44` (memóriabeli korlát), `src/app/tarsasag/belepes/actions.ts:43-46`
- **Kódrészlet:**
  ```ts
  // feedback-actions.ts – csak honeypot, kéréskorlát nincs
  const res = await sendEmail(FEEDBACK_TO, `Gyűjtemény-visszajelzés: ${d.collection}`, [...]);
  // kapcsolat/actions.ts
  const recent = new Map<string, number[]>();  // példányonként, újraindításkor nullázódik
  ```
- **Kockázati elemzés:** A gyűjtemény-visszajelzés űrlapja (minden adatlapon elérhető) korlát nélkül küld levelet Bálint postafiókjába, akár 4000 karakteres szöveggel és tetszőleges válaszcímmel. Egy egyszerű ciklus elárasztja a postafiókot, és **elfogyasztja a Resend napi/havi kvótáját**, amin a bevezető kurzus és a fizetési visszaigazolások is mennek (üzletmenet-folytonossági kockázat). A kapcsolatfelvétel korlátja jobb, de Vercelen sok párhuzamos példány fut, ezért a valódi plafon a példányszám többszöröse.
- **Védelmi javítás:** egy közös, Postgres-alapú korlátozó (vagy Vercel KV / Upstash Redis), amelyet minden levélküldő Server Action meghív:
  ```sql
  create table private.rate_limits (bucket text, key text, window_start timestamptz, hits int, primary key (bucket, key, window_start));
  create function public.rate_limit_hit(p_bucket text, p_key text, p_limit int, p_window interval) returns boolean ...
  -- service_role only; atomi insert ... on conflict do update set hits = hits + 1 returning hits <= p_limit
  ```
  Ezen felül globális (minden IP-re együttesen érvényes) napi plafon a visszajelző és a kapcsolati űrlapra, valamint Turnstile.

---

### H-5 · [Hitelesítés | Magas, éles ellenőrzés szükséges] Nyilvános Supabase-regisztráció

- **Érintett fájl:** `supabase/config.toml:181` (`enable_signup = true`), `supabase/config.toml:232` (`enable_confirmations = false`); `supabase/migrations/20261124091931_initial_schema.sql:565-582` (`handle_new_user`)
- **Kódrészlet:**
  ```toml
  [auth]
  enable_signup = true
  [auth.email]
  enable_confirmations = false
  ```
- **Kockázati elemzés:** Az alkalmazás csak admin fiókot használ, a fiókokat a szerver hozza létre (`auth.admin.createUser`). Ha az éles projektben is engedélyezett a regisztráció, a nyilvános `anon` kulccsal (amely a böngészőben látható) bárki létrehozhat egy `authenticated` szerepkörű fiókot, és közvetlenül a PostgREST-en keresztül: olvashatja az `app_settings` táblát (benne a superadmin e-mail-címe és a számlázási beállítások, M-7), a `price_catalog`-ot, és hívhatja a 46, `authenticated` szerepkörnek engedélyezett függvényt (köztük a megszűnt tagsági funkciókét, M-6). Az RLS és a függvények belső ellenőrzése miatt közvetlen adatszivárgást nem találtunk, de a támadási felület indokolatlanul nagy, és egy jövőbeli policy-hiba azonnal kihasználhatóvá válna. Megerősítés nélküli regisztrációnál idegen e-mail-címmel is létrehozható fiók.
- **Védelmi javítás:** Az éles Supabase-projektben: *Authentication → Sign In / Providers → „Allow new users to sign up” = ki*, „Confirm email” = be; a `config.toml`-ban is `enable_signup = false`. A fiókok létrehozása továbbra is a service role-lal történik (ez a beállítás azt nem érinti).

---

### M-1 · [HTTP fejlécek | Közepes] A szkript-CSP csak jelentő módban fut, a HSTS nincs kifejezetten beállítva

- **Érintett fájl:** `next.config.ts:8-26`
- **Kódrészlet:**
  ```ts
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
  { key: "Content-Security-Policy-Report-Only", value: "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com ..." },
  ```
- **Kockázati elemzés:** Jelenleg XSS-hibát nem találtunk, de ha egy jövőbeli változás mégis bevezetne egyet, a böngésző semmilyen szkriptet nem tiltana le. A tervezett szabály is `'unsafe-inline'`-t tartalmaz, ami az inline szkript-injekció ellen nem véd. Jelentési végpont (`report-to`) nincs, így a „két hét megfigyelés” csak kézi konzolfigyeléssel lehetséges. A HSTS-t a megjegyzés szerint a Vercel adja; egyedi domainen ezt érdemes kifejezetten rögzíteni (`includeSubDomains`, az admin aldomain miatt).
- **Védelmi javítás:**
  1. Nonce-alapú CSP a middleware-ben (`script-src 'self' 'nonce-…' 'strict-dynamic'`), a Next.js 15 támogatja; a témaváltó inline szkript nonce-ot kap.
  2. `report-to` / `report-uri` végpont (akár a meglévő `/api/m` mintájára) a jelentések gyűjtéséhez, majd élesítés.
  3. `{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }`.
  4. Az admin aldomainre szigorúbb CSP (ott nincs szükség GTM-re, Clarityre, Meta Pixelre).

---

### M-2 · [Fizetés | Közepes] Nem atomi Stripe-deduplikáció; a vendégfizetés számlatételén nincs egyedi kulcs

- **Érintett fájl:** `src/lib/billing/webhook.ts:265-270` és `:217-227`; `supabase/migrations/20261124091931_initial_schema.sql:304-305`
- **Kódrészlet:**
  ```ts
  const { data: existing } = await d.admin.from("stripe_events").select("processed_at").eq("id", event.id).maybeSingle();
  if (existing?.processed_at) return "duplicate";
  if (!existing) { await d.admin.from("stripe_events").insert({ id: event.id, ... }); } // a hiba nincs ellenőrizve
  ...
  const { data: existing } = pi ? await d.admin.from("invoices").select("id").eq("stripe_payment_intent_id", pi).limit(1) : { data: [] };
  if (!existing?.length) { await recordInvoice(...) } // stripe_invoice_id: null → az upsert onConflict nem véd
  ```
  ```sql
  stripe_invoice_id         text unique,
  stripe_payment_intent_id  text,          -- nincs egyedi index
  ```
- **Kockázati elemzés:** A Stripe ugyanazt az eseményt párhuzamosan is kézbesítheti (újrapróbálás időtúllépés után, kézi „Resend”). Két egyidejű kérés mindkettő „még nem feldolgozott” állapotot lát, így a Meditációs Est és a tréning fizetésénél **két számlatétel** jöhet létre ugyanarra a fizetésre. Ez a KATA- és OSS-bevételi összesítőt torzítja (a bevételi határ figyelését), és kézi számlázásnál dupla számlát eredményezhet. A visszaigazoló levelet a `confirmation_sent_at` mező csak részben védi (szintén olvasás, majd írás).
- **Védelmi javítás:**
  ```sql
  create unique index invoices_payment_intent_uniq on public.invoices (stripe_payment_intent_id) where stripe_payment_intent_id is not null;
  ```
  A `recordInvoice` upsertje `onConflict: "stripe_payment_intent_id"`-ra (vagy `ignoreDuplicates`); az eseményzár atomi „claim”-mel:
  ```sql
  update public.stripe_events set locked_at = now() where id = $1 and processed_at is null
    and (locked_at is null or locked_at < now() - interval '5 minutes') returning id;
  ```
  A levélküldés egy `update … set confirmation_sent_at = now() where id = $1 and confirmation_sent_at is null returning id` után induljon.

---

### M-3 · [Titkos kulcsok | Közepes] A service role kulcs HMAC-kulcsként is szolgál, fejlesztői tartalékkal

- **Érintett fájl:** `src/lib/signed-code.ts:9-10`, `src/app/api/m/route.ts:44`
- **Kódrészlet:**
  ```ts
  return `${scope}:${process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.CRON_SECRET ?? "fejlesztoi-kulcs"}`;
  ```
- **Kockázati elemzés:** A legerősebb titok (RLS-t megkerülő adatbázis-kulcs) egy második, eltérő célra is szolgál: aláírt linkek (Életmód-térkép, ászanaterv) és a látogatói kivonat. Ez a kulcsrotációt megnehezíti (a service role kulcs cseréje minden kiküldött linket érvénytelenít), és ha bármely környezetben (előnézet, helyi build) mindkét változó hiányzik, a beégetett `"fejlesztoi-kulcs"`-csal bárki érvényes aláírást készíthet. A 22 karakteres (132 bites) csonkolt HMAC önmagában megfelelő.
- **Védelmi javítás:** külön `LINK_SIGNING_SECRET` és `ANALYTICS_SALT` környezeti változó (legalább 32 bájt véletlen), tartalék nélkül: éles környezetben hiányzó kulcsnál dobjon hibát (`throw`), ne essen vissza konstansra.

---

### M-4 · [Webhook / levelezés | Közepes] Beérkező levelek továbbítása

- **Érintett fájl:** `src/lib/inbound-forward.ts:33-66`, `src/app/api/webhooks/resend/route.ts:75-83`
- **Kódrészlet:**
  ```ts
  const readKey = process.env.RESEND_INBOUND_API_KEY;               // teljes jogú kulcs
  const auth = (email.headers?.["authentication-results"] ?? "").toLowerCase();
  const unverified = auth.includes("dmarc=fail");
  ... from: `${displayName(sender.name, sender.address)} <${FORWARD_FROM_ADDRESS}>`, html: ... email.html ...
  ```
- **Kockázati elemzés:**
  - A továbbított levél a saját domain DKIM-aláírásával, „Név (akardosbalint.hu)” feladóval érkezik a Gmailbe, így a **Gmail saját hamisítás-figyelmeztetései elvesznek**. Csak a `dmarc=fail` kap jelölést; a DMARC-rekord nélküli domainről (`dmarc=none`) hamisított feladó, illetve a `spf=fail`/`dkim=fail` jelölés nélkül marad.
  - Az `Authentication-Results` fejlécet a feladó is beleírhatja a levélbe; ha több ilyen fejléc van, nem biztos, hogy a fogadó szerveré kerül kiolvasásra.
  - Minden beérkező levél egy kimenő levelet generál (a beérkező spam a kimenő kvótát fogyasztja).
  - A teljes jogú Resend-kulcs (API-kulcsok, domainek kezelése) a Vercel futtatókörnyezetében él; egy szerveroldali kódfuttatási hiba esetén a teljes levelezési infrastruktúra átvehető.
- **Védelmi javítás:** a „hitelesített” állapot pozitív feltétele `dmarc=pass` (vagy `spf=pass` és `dkim=pass` egyezéssel), minden más jelölést kap; a fogadó MTA által hozzáadott, legfelső `Authentication-Results` fejléc kiolvasása; napi továbbítási plafon; a Resend-kulcs jogosultságának szűkítése, amint a Resend olvasási hatókörű kulcsot kínál (addig a kulcs rendszeres rotációja).

---

### M-5 · [Visszaélés-megelőzés | Közepes] A mérési végpont korlátja megkerülhető

- **Érintett fájl:** `src/app/api/m/route.ts:42-60`; `supabase/migrations/20261214120000_site_stats_rate_limit.sql`
- **Kódrészlet:**
  ```ts
  function visitorId(req, ua) { ... update(`${day}|${ip}|${ua}`) ... }
  const visitor = visitorId(req, ua);
  if (overLimit(visitor)) return ok;
  ```
- **Kockázati elemzés:** A korlát (percenként 120, óránként 300/600) a látogatói kivonatra vonatkozik, amely a `User-Agent`-et is tartalmazza. Véletlenszerű User-Agent-tel minden kérés „új látogató”, így a végpont korlátlanul ír a `site_views`/`site_events` táblákba (tárhely- és költségnövekedés, az admin statisztika meghamisítása). Origin-ellenőrzés nincs.
- **Védelmi javítás:** a korlát kulcsa az IP-cím kivonata legyen (UA nélkül), plusz globális óránkénti plafon; `Origin`/`Sec-Fetch-Site` ellenőrzés (csak saját domainről érkező kérés); a Vercel Firewall rate limit szabálya az `/api/m` útvonalra.

---

### M-6 · [Jogosultságkezelés | Közepes] Megszűnt funkciók élő támadási felülete

- **Érintett fájl:**
  - `src/lib/billing/webhook.ts:33-200` és `:235-258` (egyéni program, tagság, Kedves Üzenet, konzultáció ágak: fiókot hoznak létre és belépő linket küldenek)
  - 46 függvény engedélyezett az `authenticated` szerepkörnek (például `book_event`, `send_free_kind_message`, `request_progression`, `submit_weekly_report`, `invite_hike_guest`, `cast_destination_vote`)
  - `src/app/(site)/jelentkezes/eredmeny/page.tsx:15-24`, `src/app/(site)/jelentkezes/idopont/page.tsx`, `src/app/(site)/jelentkezes/actions.ts` (lejárat nélküli bearer tokennel, service role-lal olvassa a régi kérdőívválaszokat és foglal időpontot)
- **Kockázati elemzés:** A projekt sokszor irányt váltott (Társaság, egyéni program, Acélidegek, Skool); a régi üzleti logika jelentős része kódban és adatbázisban is élő maradt. Egyenként védettek (aláírás, belső jogosultság-ellenőrzés, UUID token), de minden fölösleges végpont jövőbeli hibalehetőség. A régi jelentkezési eredményoldal a kérdőívre adott, részben egészségi jellegű válaszokat jeleníti meg bárkinek, aki a linket ismeri (továbbított levél, böngészőelőzmény), határidő nélkül, ami a GDPR adattakarékossági és tárolási korlátozási elvével is ütközik.
- **Védelmi javítás:** a megszűnt webhook-ágak eltávolítása (ismeretlen `metadata.kind` esetén csak naplózás); a megszűnt RPC-kről `revoke execute … from authenticated`, majd törlésük; a `/jelentkezes/*` oldalak 308-as átirányítása az `/ut`-ra a `next.config.ts`-ben, és a régi `applications` adatok megőrzési idejének lejárta után törlésük.

---

### M-7 · [Jogosultságkezelés | Közepes] Az `app_settings` minden bejelentkezett felhasználónak olvasható

- **Érintett fájl:** `supabase/migrations/20261124091931_initial_schema.sql:741-742`, `:916`
- **Kódrészlet:**
  ```sql
  create policy app_settings_select on public.app_settings for select to authenticated using (true);
  grant select, update on public.app_settings to authenticated;
  ```
- **Kockázati elemzés:** A tábla tartalmazza a `superadmin_emails` listát, a számlázási entitást és belső üzleti paramétereket. Ma a nyilvános regisztráció kikapcsolásával (H-5) a kockázat kicsi, de célzott adathalászathoz (H-3) ez adja meg a célpont címét.
- **Védelmi javítás:** `using (public.is_admin())`, a tagi felületnek szükséges értékek (ha még vannak) egy szűkített `SECURITY DEFINER` függvényen át.

---

### M-8 · [Függőségek | Közepes] `npm audit` eredménye

- **Érintett fájl:** `package.json`, `package-lock.json`
- **Eredmény (`npm audit --omit=dev`):** 2 sérülékenység (1 magas, 1 közepes)

  | Csomag | Súlyosság | Megjegyzés |
  |---|---|---|
  | `postcss` ≤ 8.5.22 (a `next` beágyazott függősége) | Magas | GHSA-qx2v-qp2m-jg93 (XSS a CSS-kimenetben), GHSA-6g55-p6wh-862q, GHSA-fxqj-rqcc-2cmp, GHSA-r28c-9q8g-f849 (sourceMappingURL fájlolvasás). Build közben fut, saját CSS-en; futásidőben, felhasználói bemeneten nem. Gyakorlati kockázat: alacsony. |
  | `next` 15.5.29 | Közepes | Csak a fenti PostCSS miatt; a javítás a 16.x főverzió (törő változás). |

  Fejlesztői függőségek (`npm audit`, összesen 6): `cross-spawn` (kritikus, csak Windows-on, csak fejlesztői eszközökben), `esbuild` ≤ 0.24.2 (közepes, csak a fejlesztői szerver), `tsx` (közepes, esbuild miatt), `minimatch` (alacsony). Éles futtatókörnyezetbe nem kerülnek.
- **Védelmi javítás:** `npm audit fix` a fejlesztői függőségekhez; a Next.js 15.x legújabb javítóverziójának követése, és a 16.x-re való átállás tervezése; Dependabot vagy Renovate a GitHub-tárolón; `npm audit --omit=dev --audit-level=high` a CI-ban.

---

### M-9 · [Kódhigiénia | Alacsony] Apróságok

- `src/lib/calendar.ts:16` – a `"\;"` JavaScript-karakterláncban sima `;`, így a pontosvessző nem kap escape-et az `.ics` szövegmezőkben (RFC 5545). Csak admin által megadott szövegre hat, biztonsági hatása elhanyagolható. Javítás: `"\\;"`.
- `src/lib/stripe.ts:10` – `new Stripe(key)` rögzített `apiVersion` nélkül; SDK-frissítéskor csendben változhat a webhook-objektumok szerkezete. Javítás: `new Stripe(key, { apiVersion: "…" })` a Stripe-fiók webhook-verziójával egyezően.
- `src/app/api/webhooks/stripe/route.ts:28` – a válasz a feldolgozás eredményét (`result`) is tartalmazza; nem érzékeny, de a webhookválaszban elég a `{ received: true }`.
- A Supabase munkamenet-sütik (`@supabase/ssr`) nem `HttpOnly`-k (a csomag így működik); ez XSS esetén a munkamenet ellopását teszi lehetővé, ezért is fontos az M-1 (CSP) élesítése az admin aldomainen.

---

## 4. Ellenőrzött és rendben lévő területek (pozitív megállapítások)

| Terület | Megállapítás |
|---|---|
| RLS | Mind a 48 táblán `ENABLE` + `FORCE ROW LEVEL SECURITY`; az alapértelmezett jogosultságok visszavonva (`initial_schema.sql:12-14`, `:912`, `:942`). |
| RPC-jogosultságok | Mind a 137 létrehozott függvénynél kimutatható a `PUBLIC`/`anon` futtatási jog visszavonása; a nyilvános írási műveletek (`reserve_open_evening`, `subscribe_intro`, `record_page_view` stb.) csak `service_role`-nak engedélyezettek. |
| `SECURITY DEFINER` | Mindegyik `set search_path = ''`-val fut; az admin függvények belül ellenőrzik az `is_admin()`-t. |
| Szerepkör-eszkaláció | A `guard_profile_update` trigger tiltja a saját szerepkör, rend és jogosultsági mezők módosítását; szerepkört csak superadmin oszthat (`admin/actions.ts:56-60`). |
| Admin Server Actionök | Mindegyik `requireAdmin()`-nal indul (`admin/actions.ts`, `admin/blog/actions.ts`, `admin/levelek/actions.ts`); a CSV-exportok `is_admin()`-t ellenőriznek, és CSV-képletinjekció ellen védettek. |
| Admin belépés | Belépő link csak admin szerepkörű fióknak megy, egyforma válasz (felhasználó-felsorolás ellen), percenként egy levél címenként. |
| Stripe webhook | `constructEvent` aláírás-ellenőrzés, nyers törzzsel; `stripe_events` deduplikáció; az ár a szerveren az adatbázisból jön (`registration-actions.ts:120-156`); `tax_id_collection: { enabled: false }`. |
| Resend webhook | Svix-aláírás HMAC-SHA256-tal, állandó idejű összevetéssel, 5 perces időbélyeg-ablakkal (`webhooks/resend/route.ts:40-51`). |
| Cron végpontok | `CRON_SECRET` állandó idejű összevetéssel (`cron-auth.ts`), illetve Vaultban tárolt kulcs adatbázis-ellenőrzéssel. |
| Leiratkozás | RFC 8058 POST, UUID token Zod-dal validálva; GET csak megerősítő oldalra visz (linkszkennerek ellen). |
| XSS | Minden `dangerouslySetInnerHTML` JSON-LD-t ír, a `jsonLd()` a `<`-t kódolja (`seo.ts:97`); a blogmegjelenítő csak `http(s)://` és relatív linket és képet fogad el; a levelek minden változója escape-elt (`email.ts:17`); az admin levélelőnézete `sandbox=""` iframe-ben fut. |
| Titkok | Nincs beégetett kulcs a forrásban és a git-előzményben; a `.env*` ki van zárva (`.gitignore`), csak a `.env.example` van verziókezelve; `NEXT_PUBLIC_` alatt csak nyilvános érték (URL, anon kulcs, publishable kulcs); a titkokat használó modulok `server-only`-ként jelöltek. |
| Fejlécek | `X-Frame-Options: SAMEORIGIN`, `frame-ancestors 'self'`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`; CORS-fejléc sehol nincs beállítva (csak azonos eredetű hívások). |
| Server Action CSRF | A Next.js 15 a Server Actionöknél ellenőrzi az `Origin` és a `Host` egyezését. |
| Hibaüzenetek | A nyilvános felület csak előre megírt magyar üzeneteket ad vissza (a `hint` kódokra leképezve); nyers adatbázishiba vagy stack trace nem jut a látogatóhoz. |
| Tárhely | A `blog` bucketbe csak admin írhat (`20261208150000_blog.sql:47-55`); a feltöltés MIME-típus és méret szerint szűrt, a fájlnév véletlen előtagot kap. |

---

## 5. Javasolt ütemezés

| Ütem | Teendő | Becsült ráfordítás |
|---|---|---|
| 1. hét | H-3 (nyílt átirányítás), H-5 (Supabase-regisztráció kikapcsolása), az értesítési lista dupla megerősítése (H-2) | 0,5–1 nap |
| 2. hét | Közös, adatbázis-alapú kéréskorlátozó és Turnstile a nyilvános űrlapokon (H-1, H-2, H-4) | 1–2 nap |
| 3–4. hét | M-1 (nonce-alapú CSP, HSTS), M-2 (egyedi index, atomi zár), M-3 (külön aláírókulcs), M-4 | 1–2 nap |
| Folyamatos | M-6 (megszűnt kód és RPC-k eltávolítása), M-8 (függőségfrissítés, Dependabot), M-5 | igény szerint |

*Megjegyzés:* minden adatbázis-módosítás (migráció) és élesítés a projekt szabályai szerint csak Bálint kifejezett jóváhagyásával történhet (CLAUDE.md 7.6).
