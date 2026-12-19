# E-mail marketing az ARM 3.0 elvei szerint (2026. december 19.)

Belső leírás. Kód: `src/lib/arm/`, migráció: `supabase/migrations/20261219100000_arm_email_engine.sql`.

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

Szabályok: címzettenként naponta legfeljebb egy sorozatlevél (18 óra), a fő sorozat alatt más sorozat nem küld,
mindenki egy mellékszálat kap. Az új feliratkozók fő sorozata `ARM_SOS_VERSION` (alapból 1; a 2. változat Bálint
jóváhagyása után kapcsolható be a Vercelben `ARM_SOS_VERSION=2`-vel).

## Végpontok

- `/l/<token>`: link trigger. Aláírt token (feliratkozó, link kulcsa, levél), a cél a kulcsból jön (nincs nyílt
  átirányítás). Robot-böngésző, HEAD, vagy ugyanabból a levélből 3 mp-en belül több link: gyanús, tag nem lesz.
- `/kerem/<token>`: gombos jelentkezés. A megnyitás semmit nem rögzít, a gomb (POST) igen
  (`src/lib/arm/hand-raise.ts`: levelek, est, trening, esemeny, marad).
- `/api/cron/reggeli-levelek` (negyedóránként): fő sorozat, utána `runSequences`.
- `/api/cron/bevezeto` (napi): `runDailyMaintenance` (mellékszál, újraaktiválás, inaktív).
- Resend webhook: a beérkező válasz feladója `engaged:reply` tagot kap.

## Ellenőrzés

`LINK_SIGNING_SECRET=x NEXT_PUBLIC_SUPABASE_URL=http://x NEXT_PUBLIC_SUPABASE_ANON_KEY=x npx tsx --conditions=react-server scripts/check-arm-letters.ts [mappa]`
(hangnem, tárgyhossz, bekezdéshossz, megjelenítés; mappával a levelek HTML- és szöveges változata kiírva).
