-- =============================================================================
-- 01_rls.test.sql: sorszintű védelem a mai rendszerben (2026. december 19-i átírás, a régi tagsági részek nélkül).
-- Szerkezet: minden public táblán ENABLE + FORCE RLS és policy; SECURITY DEFINER csak explicit search_path-szal.
-- Viselkedés: a névtelen látogató és a bejelentkezett, nem admin felhasználó semmilyen személyes vagy üzemi adatot
-- nem lát és nem ír; az admin látja az admin felület tábláit.
-- =============================================================================
begin;
create extension if not exists pgtap with schema extensions;
select plan(24);

create function pg_temp.mk_user(p_email text) returns uuid language plpgsql as $f$
declare v uuid := gen_random_uuid();
begin
  insert into auth.users (id, instance_id, aud, role, email, raw_user_meta_data, created_at, updated_at)
  values (v, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', p_email, '{}'::jsonb, now(), now());
  return v;
end $f$;

create function pg_temp.act_as(p_uid uuid) returns void language sql as $f$
  select set_config('request.jwt.claims', json_build_object('sub', p_uid, 'role', 'authenticated')::text, true);
$f$;

create function pg_temp.err(p_sql text) returns text language plpgsql as $f$
begin
  execute p_sql;
  return 'NO_ERROR';
exception when others then
  return sqlstate;
end $f$;
grant execute on all functions in schema pg_temp to anon, authenticated;

-- ---- Szerkezet ----------------------------------------------------------------
select is(
  (select count(*)::int from pg_class c join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public' and c.relkind = 'r'
      and not (c.relrowsecurity and c.relforcerowsecurity)),
  0, 'minden public táblán ENABLE + FORCE RLS');
select is(
  (select count(*)::int from pg_class c join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public' and c.relkind = 'r'
      and not exists (select 1 from pg_policies p where p.schemaname = 'public' and p.tablename = c.relname)),
  0, 'nincs policy nélküli tábla');
select is(
  (select count(*)::int from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.prosecdef
      and not exists (select 1 from unnest(p.proconfig) cfg where cfg like 'search_path=%')),
  0, 'minden SECURITY DEFINER függvényen explicit search_path');
select is(
  (select count(*)::int from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname in ('run_scheduled_tasks', '_revenue_status_internal', 'confirm_registration_payment',
                        'handle_new_user', 'compose_display_name', 'order_for_staff', 'purge_registration_details',
                        'purge_audit_retention', 'claim_stripe_event', 'finish_stripe_event', 'registration_refunded')
      and (has_function_privilege('authenticated', p.oid, 'execute')
           or has_function_privilege('anon', p.oid, 'execute'))),
  0, 'belső / szerveroldali függvényekhez a kliens szerepköröknek nincs joga');

-- ---- Adatok -------------------------------------------------------------------
select pg_temp.mk_user('anna@example.test') as anna \gset
select pg_temp.mk_user('bela@example.test') as bela \gset
select pg_temp.mk_user('admin@example.test') as admin \gset
update public.profiles set role = 'admin' where id = :'admin';

insert into public.events (id, kind, title, starts_at, registration_opens_at, capacity, members_only, price_external_huf, is_published)
values ('00000000-0000-0000-0000-00000000e101', 'nyilt_est', 'RLS-est', now() + interval '5 days', now() - interval '1 day',
        10, false, 3470, true);
insert into public.event_registrations (event_id, guest_name, guest_email, is_member_seat, status, seats)
values ('00000000-0000-0000-0000-00000000e101', 'Vendég Vera', 'vera@example.test', false, 'confirmed', 1);
insert into public.invoices (user_id, description, amount_huf, country, region, billing_entity)
values (:'bela', 'Meditációs Est', 3470, 'HU', 'HU', '{}');
insert into public.purchase_consents (user_id, email, terms_version) values (:'bela', 'bela@example.test', '2026-12');
insert into public.stripe_events (id, type, payload) values ('evt_rls_1', 'test', '{}');
insert into public.intro_subscribers (email, first_name, source, privacy_consent_at) values ('lista@example.test', 'Lili', '/ingyenes', now());

-- ---- anon ---------------------------------------------------------------------
set local role anon;
select is(pg_temp.err('select * from public.profiles'), '42501', 'anon: profiles nem olvasható');
select is(pg_temp.err('select * from public.intro_subscribers'), '42501', 'anon: a levelezőlista nem olvasható');
select is(pg_temp.err('select * from public.event_registrations'), '42501', 'anon: a jelentkezések nem olvashatók');
select ok((select count(*) from public.price_catalog) > 0, 'anon: az árlista nyilvános');
select ok((select count(*) from public.public_open_evenings() where id = '00000000-0000-0000-0000-00000000e101') = 1,
          'anon: a nyilvános Meditációs Est-lista a függvényen át elérhető');
reset role;

-- ---- Bejelentkezett, nem admin felhasználó ------------------------------------
set local role authenticated;
select pg_temp.act_as(:'anna');
select is((select count(*)::int from public.profiles), 1, 'Anna csak a saját profilját látja');
select is((select count(*)::int from public.events), 0, 'nem admin nem olvassa közvetlenül az eseménytáblát');
select is((select count(*)::int from public.event_registrations), 0, 'más jelentkezését nem látja');
select is((select count(*)::int from public.invoices), 0, 'más számláját nem látja');
select is((select count(*)::int from public.purchase_consents), 0, 'más hozzájárulását nem látja');
select is((select count(*)::int from public.stripe_events), 0, 'a Stripe-eseményeket nem látja');
select is(pg_temp.err('select count(*) from public.intro_subscribers'), 'NO_ERROR', 'a lista lekérdezése nem hibázik');
select is((select count(*)::int from public.intro_subscribers), 0, 'a levelezőlistát nem látja');
with u as (update public.profiles set display_name = 'Hack' where id = :'bela' returning 1)
select is((select count(*)::int from u), 0, 'más profilját nem módosíthatja');
select is(pg_temp.err($$update public.profiles set role = 'admin' where id = '$$ || :'anna' || $$'$$),
          '42501', 'a saját szerepkörét nem emelheti');
select is(pg_temp.err($$insert into public.invoices (user_id, description, amount_huf, country, region, billing_entity)
                        values (auth.uid(), 'x', 1, 'HU', 'HU', '{}')$$),
          '42501', 'számlát nem hozhat létre');
with u as (update public.app_settings set registration_open = false returning 1)
select is((select count(*)::int from u), 0, 'a beállításokat nem módosíthatja');
reset role;

-- ---- Admin --------------------------------------------------------------------
set local role authenticated;
select pg_temp.act_as(:'admin');
select is((select count(*)::int from public.events where id = '00000000-0000-0000-0000-00000000e101'), 1, 'az admin látja az eseményt');
select ok((select count(*) from public.event_registrations) >= 1, 'az admin látja a jelentkezéseket');
select ok((select count(*) from public.intro_subscribers) >= 1, 'az admin látja a levelezőlistát');
reset role;

select * from finish();
rollback;
