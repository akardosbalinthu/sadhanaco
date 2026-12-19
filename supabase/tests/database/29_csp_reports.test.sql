-- =============================================================================
-- 29_csp_reports.test.sql: a CSP-jelentések összevont naplója (20261219160000_csp_reports.sql).
-- =============================================================================
begin;
create extension if not exists pgtap with schema extensions;
select plan(11);

create function pg_temp.err(p_sql text) returns text language plpgsql as $f$
begin
  execute p_sql;
  return 'NO_ERROR';
exception when others then
  return sqlstate;
end $f$;
grant execute on all functions in schema pg_temp to anon, authenticated, service_role;

set local role anon;
select isnt(pg_temp.err($$select public.record_csp_report('script-src', 'evil.example', '/', 'report')$$), 'NO_ERROR',
            'névtelen hívó nem írhat a CSP-naplóba');
reset role;

select set_config('request.jwt.claims', '{"role":"service_role"}', true);
select public.record_csp_report('script-src-elem', 'cdn.example', '/blog', 'report');
select public.record_csp_report('script-src-elem', 'cdn.example', '/blog', 'report');
select is((select hits from public.csp_reports where blocked = 'cdn.example'), 2, 'az azonos jelzés összevonódik');
select is((select count(*)::int from public.csp_reports where blocked = 'cdn.example'), 1, 'egy sor jön létre');

select public.record_csp_report(repeat('x', 100), repeat('y', 200), repeat('z', 300), 'report');
select ok((select length(directive) <= 40 and length(blocked) <= 80 and length(page) <= 120 from public.csp_reports where blocked like 'y%'),
          'a mezők hossza korlátozott');

update public.csp_reports set last_at = now() - interval '61 days' where blocked = 'cdn.example';
select public.purge_app_errors();
select is((select count(*)::int from public.csp_reports where blocked = 'cdn.example'), 0, '60 nap után törlődik');

set local role authenticated;
select is((select count(*)::int from public.csp_reports), 0, 'nem admin felhasználó nem látja a naplót');
reset role;

-- Az admin oldalak táblái olvashatók a bejelentkezett szerepkörnek (a sorokat az RLS szűri).
select ok(has_table_privilege('authenticated', 'public.app_errors', 'select'), 'app_errors: olvasási jog');
select ok(has_table_privilege('authenticated', 'public.ops_heartbeats', 'select'), 'ops_heartbeats: olvasási jog');
select ok(has_table_privilege('authenticated', 'public.ops_http_failures', 'select'), 'ops_http_failures: olvasási jog');
select ok(has_table_privilege('authenticated', 'public.gdpr_requests', 'select'), 'gdpr_requests: olvasási jog');
select ok(not has_table_privilege('anon', 'public.csp_reports', 'select'), 'névtelen látogató nem olvashatja');

select * from finish();
rollback;
