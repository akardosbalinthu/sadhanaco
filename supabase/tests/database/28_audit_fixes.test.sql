-- =============================================================================
-- 28_audit_fixes.test.sql: a 2026. december 19-i rendszeraudit migrációja (20261219140000_audit_fixes.sql):
-- visszatérítés, lejárt helytartás, megőrzés, üzemeltetési jelentés, GDPR-törlés és -kikérés, admin kétlépcsős belépés.
-- =============================================================================
begin;
create extension if not exists pgtap with schema extensions;
select plan(20);

create function pg_temp.err(p_sql text) returns text language plpgsql as $f$
begin
  execute p_sql;
  return 'NO_ERROR';
exception when others then
  return sqlstate;
end $f$;
grant execute on all functions in schema pg_temp to anon, authenticated, service_role;

create function pg_temp.as_service() returns void language sql as $f$
  select set_config('request.jwt.claims', '{"role":"service_role"}', true);
$f$;
create function pg_temp.act_as(p_uid uuid, p_aal text default 'aal1') returns void language sql as $f$
  select set_config('request.jwt.claims', json_build_object('sub', p_uid, 'role', 'authenticated', 'aal', p_aal)::text, true);
$f$;

insert into auth.users (id, instance_id, aud, role, email, raw_user_meta_data, created_at, updated_at)
values ('00000000-0000-0000-0000-00000000b001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
        'admin28@example.test', '{}'::jsonb, now(), now()),
       ('00000000-0000-0000-0000-00000000b002', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
        'valaki28@example.test', '{}'::jsonb, now(), now());
update public.profiles set role = 'admin' where id = '00000000-0000-0000-0000-00000000b001';

insert into public.events (id, kind, title, starts_at, capacity, members_only, registration_opens_at,
                           price_external_huf, is_published)
values ('00000000-0000-0000-0000-0000000ee281', 'nyilt_est', 'Meditációs Est', now() + interval '10 days',
        10, false, now() - interval '3 days', 3470, true),
       ('00000000-0000-0000-0000-0000000ee282', 'nyilt_est', 'Régi est', now() - interval '400 days',
        10, false, now() - interval '500 days', 3470, true);

insert into public.event_registrations (id, event_id, guest_name, guest_email, status, hold_expires_at, price_huf, is_member_seat)
values ('00000000-0000-0000-0000-00000000c281', '00000000-0000-0000-0000-0000000ee281', 'Teszt Elek',
        'resztvevo28@example.test', 'confirmed', null, 3470, false),
       ('00000000-0000-0000-0000-00000000c282', '00000000-0000-0000-0000-0000000ee281', 'Lejárt Tartás',
        'lejart28@example.test', 'pending_payment', now() - interval '1 hour', 3470, false),
       ('00000000-0000-0000-0000-00000000c283', '00000000-0000-0000-0000-0000000ee282', 'Régi Résztvevő',
        'regi28@example.test', 'confirmed', null, 3470, false);

insert into public.intro_subscribers (id, email, first_name, source, privacy_consent_at, confirmed_at)
values ('00000000-0000-0000-0000-00000000d281', 'resztvevo28@example.test', 'Elek', 'teszt', now(), now());
insert into public.sequence_enrollments (subscriber_id, sequence, step, status, next_send_at)
values ('00000000-0000-0000-0000-00000000d281', 'utan:00000000-0000-0000-0000-0000000ee281', 1, 'active', now() + interval '1 day');

-- ---- 1. Jogosultságok ---------------------------------------------------------
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-00000000b002');
select is(pg_temp.err($$select public.registration_refunded('00000000-0000-0000-0000-00000000c281')$$), '42501',
          'bejelentkezett felhasználó nem jelölhet visszatérítést');
select is(pg_temp.err($$select public.ops_daily_report()$$), '42501', 'és nem kérheti le az üzemeltetési jelentést');
select is(pg_temp.err($$select public.admin_forget_person('resztvevo28@example.test')$$), '42501',
          'nem admin nem törölhet személyt');
select is(pg_temp.err($$select public.admin_export_person('resztvevo28@example.test')$$), '42501',
          'nem admin nem kérhet ki adatot');
reset role;

-- ---- 2. Visszatérítés -------------------------------------------------------------
select pg_temp.as_service();
select ok(public.registration_refunded('00000000-0000-0000-0000-00000000c281'), 'a visszatérítés rögzül');
select is((select status from public.event_registrations where id = '00000000-0000-0000-0000-00000000c281'), 'cancelled',
          'a jelentkezés lemondottá válik');
select is((select status from public.sequence_enrollments where subscriber_id = '00000000-0000-0000-0000-00000000d281'),
          'stopped', 'a továbblépő sorozat leáll');
select ok(not public.registration_refunded('00000000-0000-0000-0000-00000000ffff'), 'ismeretlen jelentkezésnél false');

-- ---- 3. Lejárt helytartás és megőrzés ------------------------------------------------
select is(public.expire_registration_holds(), 1, 'egy lejárt helytartás zárul le');
select is((select status from public.event_registrations where id = '00000000-0000-0000-0000-00000000c282'), 'cancelled',
          'a lejárt tartás lemondott');
select lives_ok($$select public.purge_audit_retention()$$, 'a megőrzési takarítás lefut');
select is((select count(*)::int from public.event_registrations where id = '00000000-0000-0000-0000-00000000c283'), 0,
          'az egy évnél régebbi esemény jelentkezése törlődik');
select is((select count(*)::int from public.event_registrations where id = '00000000-0000-0000-0000-00000000c281'), 1,
          'a közelgő esemény jelentkezése megmarad');

-- ---- 4. Üzemeltetési jelentés ------------------------------------------------------
select ok(public.ops_daily_report() ? 'unissued_invoices', 'a jelentés tartalmazza a kiállítatlan számlák számát');

-- ---- 5. GDPR ----------------------------------------------------------------------
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-00000000b001');
select is(jsonb_array_length(public.admin_export_person('Resztvevo28@example.test') -> 'jelentkezesek'), 1,
          'az adatkikérés megtalálja a jelentkezést (kis- és nagybetűtől függetlenül)');
select is(pg_temp.err($$select public.admin_forget_person('admin28@example.test')$$), 'P0001', 'admin fiók így nem törölhető');
select lives_ok($$select public.admin_forget_person('resztvevo28@example.test')$$, 'a törlés lefut');
reset role;
select is((select count(*)::int from public.intro_subscribers where email = 'resztvevo28@example.test'), 0,
          'a feliratkozás törlődik');
select ok((select guest_email like 'torolt-%@torolt.invalid' from public.event_registrations
            where id = '00000000-0000-0000-0000-00000000c281'), 'a jelentkezés álnevesül');

-- ---- 6. Kétlépcsős belépés -----------------------------------------------------------
insert into auth.mfa_factors (id, user_id, friendly_name, factor_type, status, created_at, updated_at)
values (gen_random_uuid(), '00000000-0000-0000-0000-00000000b001', 'teszt', 'totp', 'verified', now(), now());
set local role authenticated;
select pg_temp.act_as('00000000-0000-0000-0000-00000000b001', 'aal1');
select ok(not public.is_admin(), 'beállított hitelesítő alkalmazással aal1 munkamenetben nincs admin jog');
reset role;

select * from finish();
rollback;
