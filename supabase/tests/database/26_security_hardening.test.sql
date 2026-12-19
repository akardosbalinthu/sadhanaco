-- =============================================================================
-- 26_security_hardening.test.sql — a 2026. december 15-i biztonsági migráció (SECURITY_AUDIT_REPORT.md):
-- kéréskorlát, a vendégek függő foglalásainak felső határa, az értesítési lista dupla megerősítése,
-- a Stripe-események atomi zárolása, egyedi fizetési szándék, app_settings és a függvényjogok szűkítése.
-- =============================================================================
begin;
create extension if not exists pgtap with schema extensions;
select plan(31);

create function pg_temp.err(p_sql text) returns text language plpgsql as $f$
declare h text;
begin
  execute p_sql;
  return 'NO_ERROR';
exception when others then
  get stacked diagnostics h = pg_exception_hint;
  return case when h ~ '^[A-Z_]+$' then h else sqlstate end;
end $f$;
grant execute on all functions in schema pg_temp to anon, authenticated, service_role;

create function pg_temp.as_service() returns void language sql as $f$
  select set_config('request.jwt.claims', '{"role":"service_role"}', true);
$f$;
create function pg_temp.act_as(p_uid uuid) returns void language sql as $f$
  select set_config('request.jwt.claims', json_build_object('sub', p_uid, 'role', 'authenticated')::text, true);
$f$;

-- Egy sima (nem admin) fiók és egy admin.
insert into auth.users (id, instance_id, aud, role, email, raw_user_meta_data, created_at, updated_at)
values ('00000000-0000-0000-0000-00000000a001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
        'valaki@example.test', '{}'::jsonb, now(), now()),
       ('00000000-0000-0000-0000-00000000a002', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
        'admin@example.test', '{}'::jsonb, now(), now());
update public.profiles set role = 'admin' where id = '00000000-0000-0000-0000-00000000a002';

-- 4 fős Meditációs Est (a függő vendégfoglalások felső határa: 2 hely)
insert into public.events (id, kind, title, starts_at, capacity, members_only, registration_opens_at,
                           price_external_huf, is_published)
values ('00000000-0000-0000-0000-0000000ee261', 'nyilt_est', 'Meditációs Est', now() + interval '10 days',
        4, false, now() - interval '3 days', 3470, true);

-- ---- 1. Kéréskorlát ------------------------------------------------------------
set local role anon;
select is(pg_temp.err($$select public.rate_limit_hit('x', 'k', 1, 60)$$), '42501', 'anon nem hívhatja a kéréskorlátot');
reset role;
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-00000000a001');
select is(pg_temp.err($$select public.rate_limit_hit('x', 'k', 1, 60)$$), '42501', 'bejelentkezett felhasználó sem');
reset role;

set local role service_role;
select pg_temp.as_service();
select ok(public.rate_limit_hit('teszt', 'kulcs', 2, 3600), '1. kérés belefér');
select ok(public.rate_limit_hit('teszt', 'kulcs', 2, 3600), '2. kérés belefér');
select ok(not public.rate_limit_hit('teszt', 'kulcs', 2, 3600), '3. kérés túllépi a keretet');
select ok(public.rate_limit_hit('teszt', 'masik', 2, 3600), 'más kulcs külön keretet kap');
select is(pg_temp.err($$select public.rate_limit_hit('teszt', 'kulcs', 0, 3600)$$), 'INVALID_LIMIT', 'érvénytelen korlát');

-- ---- 2. Függő vendégfoglalások felső határa ------------------------------------
select is((select seats from public.reserve_open_evening('00000000-0000-0000-0000-0000000ee261', 'Kiss Anna',
          'anna@example.test', 1, '', '', 'Nincs', true)), 1::smallint, '1. függő foglalás rendben');
select is((select seats from public.reserve_open_evening('00000000-0000-0000-0000-0000000ee261', 'Nagy Béla',
          'bela@example.test', 1, '', '', 'Nincs', true)), 1::smallint, '2. függő foglalás rendben (elérte a felét)');
select is(pg_temp.err($$select public.reserve_open_evening('00000000-0000-0000-0000-0000000ee261', 'Robot Egy',
          'robot1@example.test', 1, '', '', 'Nincs', true)$$), 'TOO_MANY_PENDING', 'a kapacitás felén túl nem tartható több függő hely');
select ok(public.release_registration_hold((select id from public.event_registrations where guest_email = 'anna@example.test')),
          'lejárt Checkout: a hely felszabadul');
select ok(not public.release_registration_hold((select id from public.event_registrations where guest_email = 'anna@example.test')),
          'a felszabadítás ismételve nem módosít');
select is(pg_temp.err($$select public.reserve_open_evening('00000000-0000-0000-0000-0000000ee261', 'Kiss Cecília',
          'cecil@example.test', 1, '', '', 'Nincs', true)$$), 'NO_ERROR', 'a felszabadult hely újra foglalható');
-- Fizetett foglalás nem számít a függő keretbe.
select public.confirm_registration_payment((select id from public.event_registrations where guest_email = 'bela@example.test'));
select is(pg_temp.err($$select public.reserve_open_evening('00000000-0000-0000-0000-0000000ee261', 'Tóth Dóra',
          'dora@example.test', 1, '', '', 'Nincs', true)$$), 'NO_ERROR', 'a fizetett hely nem foglalja a függő keretet');

-- ---- 3. Értesítési lista dupla megerősítéssel -----------------------------------
select is(public.subscribe_open_evening_waitlist('Lista@Example.test', 'Lilla', '/elo-esemenyek', true) ->> 'status', 'pending',
          'új cím: megerősítésre vár');
select is(public.subscribe_open_evening_waitlist('lista@example.test', 'Lilla', '/elo-esemenyek', true) ->> 'status', 'throttled',
          '10 percen belül nem megy új megerősítő levél');
select is(public.confirm_open_evening_waitlist(gen_random_uuid()) ->> 'status', 'invalid', 'ismeretlen token érvénytelen');
select is((select count(*)::int from public.intro_subscribers where email = 'lista@example.test' and confirmed_at is null), 1,
          'megerősítésig nem megerősített');
update public.events set waitlist_notified_at = null where id = '00000000-0000-0000-0000-0000000ee261';
select is((select count(*)::int from public.claim_open_evening_waitlist('00000000-0000-0000-0000-0000000ee261')
            where email = 'lista@example.test'), 0, 'meg nem erősített cím nem kap értesítést');
select is(public.confirm_open_evening_waitlist((select confirm_token from public.intro_subscribers where email = 'lista@example.test')) ->> 'status',
          'confirmed', 'megerősítés');
select is(public.confirm_open_evening_waitlist((select confirm_token from public.intro_subscribers where email = 'lista@example.test')) ->> 'status',
          'already', 'ismételt megerősítés: már megerősítve');
select is(public.subscribe_open_evening_waitlist('lista@example.test', 'Idegen', '/x', true) ->> 'status', 'already',
          'megerősített címet idegen nem írhat felül');
update public.events set waitlist_notified_at = null where id = '00000000-0000-0000-0000-0000000ee261';
select is((select count(*)::int from public.claim_open_evening_waitlist('00000000-0000-0000-0000-0000000ee261')
            where email = 'lista@example.test'), 1, 'megerősített cím értesítést kap');

-- ---- 4. Stripe-események zárolása, egyedi fizetési szándék -----------------------
select is(public.claim_stripe_event('evt_teszt_1', 'checkout.session.completed', '{}'::jsonb), 'claimed', 'első kézbesítés: feldolgozza');
select is(public.claim_stripe_event('evt_teszt_1', 'checkout.session.completed', '{}'::jsonb), 'busy', 'párhuzamos kézbesítés: foglalt');
select public.finish_stripe_event('evt_teszt_1', 'hiba');
select is(public.claim_stripe_event('evt_teszt_1', 'checkout.session.completed', '{}'::jsonb), 'claimed', 'hiba után újrapróbálható');
select public.finish_stripe_event('evt_teszt_1', null);
select is(public.claim_stripe_event('evt_teszt_1', 'checkout.session.completed', '{}'::jsonb), 'duplicate', 'feldolgozott esemény: ismétlés');
insert into public.invoices (product_code, description, amount_huf, country, region, invoice_provider, billing_entity, stripe_payment_intent_id)
values ((select min(code) from public.price_catalog), 'teszt', 3470, 'HU', 'HU', 'manual', '{}'::jsonb, 'pi_teszt_1');
select is(pg_temp.err($$insert into public.invoices (product_code, description, amount_huf, country, region, invoice_provider, billing_entity, stripe_payment_intent_id)
          values ((select min(code) from public.price_catalog), 'teszt', 3470, 'HU', 'HU', 'manual', '{}'::jsonb, 'pi_teszt_1')$$), '23505',
          'ugyanarra a fizetési szándékra nem lehet második számlatétel');
reset role;

-- ---- 5. app_settings és függvényjogok --------------------------------------------
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-00000000a001');
select is((select count(*)::int from public.app_settings), 0, 'nem admin nem látja az app_settings sort');
select is(pg_temp.err($$select public.leaderboard('week')$$), '42883', 'megszűnt tagi függvény már nem is létezik (20261219170000)');
select pg_temp.act_as('00000000-0000-0000-0000-00000000a002');
select is((select count(*)::int from public.app_settings), 1, 'admin látja az app_settings sort');
reset role;

select * from finish();
rollback;
