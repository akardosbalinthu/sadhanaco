-- =============================================================================
-- 27_intro_daily_stats.test.sql — a bevezető név nélküli napi összesítője (2026. december 16.):
-- a trigger számol (feliratkozás, megerősítés, leiratkozás, újrafeliratkozás), a törlés után
-- is megmarad, és csak admin olvashatja.
-- =============================================================================
begin;
create extension if not exists pgtap with schema extensions;
select plan(9);

create function pg_temp.day_row(p_source text)
returns table (signups int, confirmations int, unsubscribes int) language sql as $f$
  select signups, confirmations, unsubscribes from public.intro_daily_stats
  where source = p_source and day = (now() at time zone 'Europe/Budapest')::date;
$f$;

insert into public.intro_subscribers (id, email, first_name, source, privacy_consent_at)
values ('00000000-0000-0000-0000-0000000d0001', 'stat-teszt@example.com', 'Teszt', '/teszt#fent', now());
select results_eq($$ select * from pg_temp.day_row('/teszt#fent') $$, $$ values (1, 0, 0) $$, 'a feliratkozás számít');

update public.intro_subscribers set confirm_sent_at = now() where id = '00000000-0000-0000-0000-0000000d0001';
select results_eq($$ select * from pg_temp.day_row('/teszt#fent') $$, $$ values (1, 0, 0) $$, 'az ismételt megerősítő levél nem új feliratkozás');

update public.intro_subscribers set confirmed_at = now() where id = '00000000-0000-0000-0000-0000000d0001';
select results_eq($$ select * from pg_temp.day_row('/teszt#fent') $$, $$ values (1, 1, 0) $$, 'a megerősítés számít');

update public.intro_subscribers set confirmed_at = now() + interval '1 minute' where id = '00000000-0000-0000-0000-0000000d0001';
select results_eq($$ select * from pg_temp.day_row('/teszt#fent') $$, $$ values (1, 1, 0) $$, 'a már megerősített cím nem számít kétszer');

update public.intro_subscribers set unsubscribed_at = now() where id = '00000000-0000-0000-0000-0000000d0001';
select results_eq($$ select * from pg_temp.day_row('/teszt#fent') $$, $$ values (1, 1, 1) $$, 'a leiratkozás számít');

update public.intro_subscribers set unsubscribed_at = null, confirmed_at = null where id = '00000000-0000-0000-0000-0000000d0001';
select results_eq($$ select * from pg_temp.day_row('/teszt#fent') $$, $$ values (2, 1, 1) $$, 'a leiratkozás utáni újrafeliratkozás új feliratkozás');

delete from public.intro_subscribers where id = '00000000-0000-0000-0000-0000000d0001';
select results_eq($$ select * from pg_temp.day_row('/teszt#fent') $$, $$ values (2, 1, 1) $$, 'a feliratkozó törlése után az összesítő megmarad');

-- Jogosultság: nem admin bejelentkezett fiók nem lát semmit, névtelen nem is olvashat.
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000d0999","role":"authenticated"}', true);
set local role authenticated;
select is((select count(*)::int from public.intro_daily_stats), 0, 'nem admin nem látja az összesítőt');
reset role;
set local role anon;
select throws_ok($$ select * from public.intro_daily_stats $$, '42501', null, 'névtelen látogató nem olvashatja');
reset role;

select * from finish();
rollback;
