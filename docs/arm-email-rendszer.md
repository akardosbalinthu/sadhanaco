# E-mail marketing az ARM 3.0 elvei szerint (2026. december 19.)

Belső leírás. Kód: `src/lib/arm/`, migráció: `supabase/migrations/20261219100000_arm_email_engine.sql` és `20261219110000_arm_customer_journey.sql`.

## Egy lista, egységes hozzájárulás

- A központi névjegyzék az `intro_subscribers` (minden forrásból: bevezető, tervező, térkép, Meditációs Est értesítő,
  jelentkezés opcionális jelölőnégyzettel, levélből nyíló gomb). A régi `open_evening_waitlist` sorai beolvadnak
  (`int:est` taggel), a tábla üres marad; a régi RPC-nevek a központi listán dolgoznak.
- Egyetlen hozzájárulás: `marketing_consent_at` (+ `marketing_consent_source`), szövege: `MARKETING_CONSENT_TEXT`
  (`src/lib/arm/consent.ts`). Visszamenőleges hozzájárulást nem rögzítünk; a december 12. előtti feliratkozók
  (`legacy_followup_at`) Bálint döntése szerint kaphatnak levelet.
- Elérhető (kaphat a bevezetőn túli levelet): megerősített, nem leiratkozott, `status = 'active'`, és hozzájárult vagy
  régi feliratkozó (`_arm_reachable`).

## Tagek (`subscriber_tags`)

`src:` forrás · `int:` érdeklődés (kattintás) · `hr:` jelentkezés gombbal (`hr:e-<esemény>`) · `engaged:reply`,
`engaged:kerem` · `status:marad`. Leírás: `src/lib/arm/tags.ts`.

## Sorozatok

| Sorozat | Indul | Levél | Ütem |
|---|---|---|---|
| Main SOS (`sos_version` 1 vagy 2) | megerősítéskor | 16 (régi) / 14 (e01–e14, `main-sos.ts`) | napi 6:00 helyi idő |
| Mellékszál `sub-alvas`, `sub-stressz`, `sub-kezdo`, `sub-abbamarad`, `sub-halado` | a fő sorozat után, az első érdeklődési tag szerint (napi futás) | 3 | 2 naponta |
| Eseménybevezető `invite:<id>` | admin indítja (Levelek › Sorozatok) | 1, gombbal | |
| Triád `triad:<id>` | gombnyomás (`/kerem`); ha a gombnyomáskor nincs meghirdetett időpont, a visszaigazolás ezt mondja ki (`?kesz=varolista`), és a következő eseménybevezető indításakor a 12 hónapon belül jelzők (`hr:trening` / `hr:est`) kérdező levél helyett rögtön a triádot kapják | 3 | naponta |
| Újraaktiválás `reengage` | 90 nap aktivitás nélkül (napi futás) | 2, „maradok” gombbal | 4 naponta; utána inaktív, 12 hónap után törlés |
| Érdeklődési kérdés `profil` | admin indítja (Levelek › Sorozatok) azoknak, akik a bevezetőt kérték, és nincs érdeklődési tagjük | 1 (ugyanaz az öt válasz, mint az e01-ben; a válasz után a mellékszál indul) | |
| Továbblépő levél `utan:<id>` | a köszönőlevél után, ha a résztvevő a listán van (5 nap késleltetéssel, a 6. napon) | 1 (Est után: Tréning; Tréning után: Upāya Társaság) | |
| Upāya-sorozat `upaya` | `int:upaya` kattintás az elmúlt 30 napban, nincs futó sorozat (napi futás) | 3 (miért együtt, mi vár, 7 napos próba és árak) | 2 naponta |

Leállás jelentkezés után (javítás, 2026. december 19.): a sikeres fizetés után (`finalizeOpenEveningBooking`) az
`arm_customer_registered` minden jelentkezőnél leállítja az eseményhez tartozó `invite:` és `triad:` sorozatot, akkor
is, ha a további leveleket nem kérte. Biztonsági háló a kiküldés előtt (`claim_sequence_due`): ha a címzettnek van
megerősített jelentkezése az eseményre, a sorozat leáll; a Meditációs Est utáni továbblépő levél akkor is, ha a
címzett közben egy következő Tréningre jelentkezett. Az eseménybevezető indításakor a már jelentkezettek kimaradnak.

## Résztvevői levelek (tranzakciós)

`src/lib/event-customer-letters.ts`, a negyedóránkénti futás hívja, csak nappal (8 és 20 óra között, Budapest):
- emlékeztető 48 órával a kezdés előtt (aki 72 órán belül jelentkezett, annak nem): időpont, helyszín, mit hozz,
  érkezés, egészségi változás, jegyátadás, naptárlink (`reminder_sent_at`);
- köszönőlevél legalább 12 órával a befejezés után: válaszlevél kérése (közzététel nélkül, idézés csak engedéllyel),
  egy otthoni gyakorlat a megállási szabállyal, ajánlat nélkül (`thanks_sent_at`). A bevezetéskor a már lezajlott
  eseményekre jelentkezők nem kapnak utólag köszönőlevelet.
Minden megerősített jelentkezőnek megy (a megvett alkalomhoz tartozik). Kategória: `esemeny_resztvevo`.

Visszajelzés (2026. december 19.): a köszönőlevél gombja egyedi, aláírt linkkel a `/visszajelzes/<jelentkezés>.<aláírás>`
oldalra visz (`src/lib/event-feedback.ts`). Három pontszám 1-10 (összbenyomás, vezetett gyakorlás, ajánlás), két
szöveges kérdés (mi tetszett, min változtatnál), és külön, nem kötelező hozzájárulás az idézéshez (nem / névtelenül /
keresztnévvel). Jelentkezésenként egy kitöltés, az esemény kezdete után 90 napig módosítható. Tárolás: `event_feedback`
(`submit_event_feedback`, `event_feedback_context`); a nem idézhető válaszok 2 év után törlődnek (`purge_event_feedback`,
pg_cron). Admin: Visszajelzések (eseményenként átlagok és a válaszok, az idézhetőség jelölésével). Migráció:
`20261219120000_event_feedback.sql`.

## Kézi levél tag szerint

Admin › Levelek: a levélhez megadható egy tag (`followup_letters.tag`), ilyenkor csak az a csoport kapja (a
szokásos feltételek mellett: elérhető, és ha be van jelölve, a bevezetőt befejezte). A címzettszám a mentés után frissül.

## Mérés

Levelek › Sorozatok › Konverzió: sorozatonként (és a fő sorozatra `fo:1`, `fo:2`) hány beiratkozott jelentkezett
fizetősen Tréningre, illetve Meditációs Estre a beiratkozás (a fő sorozatnál a megerősítés) után 60 napon belül. Az
Upāya Társaság csatlakozásait a Skool méri; arra a Skool-link kattintásai utalnak.

Későbbre hagyva (adat kell hozzá): mellékszál az `int:eletmod` és az `int:mozgas` tagre (mivel mindenki egy
mellékszálat kap, és az e01, illetve a `profil` válasza korábban érkezik, ezek most szinte soha nem indulnának), és a
tárgysorok A/B tesztje (néhány tucat címzettnél a különbség nem mérhető; 500 fölötti listánál érdemes bevezetni).

Szabályok: címzettenként naponta legfeljebb egy sorozatlevél (18 óra), a fő sorozat alatt más sorozat nem küld,
mindenki egy mellékszálat kap. Az új feliratkozók fő sorozata `ARM_SOS_VERSION` (alapból 1; a 2. változat Bálint
jóváhagyása után kapcsolható be a Vercelben `ARM_SOS_VERSION=2`-vel).

## Végpontok

- `/l/<token>`: link trigger. Aláírt token (feliratkozó, link kulcsa, levél), a cél a kulcsból jön (nincs nyílt
  átirányítás). Robot-böngésző, HEAD, vagy ugyanabból a levélből 3 mp-en belül több link: gyanús, tag nem lesz.
- `/kerem/<token>`: gombos jelentkezés. A megnyitás semmit nem rögzít, a gomb (POST) igen
  (`src/lib/arm/hand-raise.ts`: levelek, est, trening, esemeny, marad).
- `/api/cron/reggeli-levelek` (negyedóránként): fő sorozat, utána `runSequences`, végül `runCustomerLetters`.
- `/api/cron/bevezeto` (napi): `runDailyMaintenance` (mellékszál, Upāya-sorozat, újraaktiválás, inaktív).
- Resend webhook: a beérkező válasz feladója `engaged:reply` tagot kap.

## Ellenőrzés

`LINK_SIGNING_SECRET=x NEXT_PUBLIC_SUPABASE_URL=http://x NEXT_PUBLIC_SUPABASE_ANON_KEY=x npx tsx --conditions=react-server scripts/check-arm-letters.ts [mappa]`
(hangnem, tárgyhossz, bekezdéshossz, megjelenítés, a résztvevői levelek is; mappával a levelek HTML- és szöveges változata kiírva).

## Élesítés

2026. december 19., Bálint jóváhagyásával: a három migráció (`20261219100000`, `20261219110000`, `20261219120000`) az éles adatbázison, `ARM_SOS_VERSION=2` a Vercel Production környezetében, utána a weboldal élesítése. Az új feliratkozók ettől kezdve a 14 leveles fő sorozatot kapják; aki a régi 16 levélben jár, ott folytatja.
