-- =============================================================================
-- 30_legacy_cleanup.test.sql: a megszűnt tagsági rendszer kivezetése (20261219170000_legacy_cleanup.sql).
-- =============================================================================
begin;
create extension if not exists pgtap with schema extensions;
select plan(12);

create function pg_temp.err(p_sql text) returns text language plpgsql as $f$
begin
  execute p_sql;
  return 'NO_ERROR';
exception when others then
  return sqlstate;
end $f$;
grant execute on all functions in schema pg_temp to anon, authenticated;

select is((select count(*)::int from pg_tables where schemaname = 'public'
            and tablename in ('posts', 'applications', 'kind_messages', 'xp_events', 'program_enrollments',
                              'open_evening_waitlist', 'trial_usage', 'consultations', 'lessons', 'modules')),
          0, 'a régi táblák nincsenek a public sémában');
select is((select count(*)::int from pg_tables where schemaname = 'legacy_archive'), 26, 'a 26 régi tábla az archívumban van');
select is((select count(*)::int from pg_constraint c join pg_class k on k.oid = c.conrelid
            where c.contype = 'f' and k.relnamespace = 'legacy_archive'::regnamespace
              and c.confrelid in (select oid from pg_class where relnamespace = 'public'::regnamespace)),
          0, 'archív sor nem akaszthat meg élő törlést (nincs élő táblára mutató idegen kulcs)');
select ok(not has_schema_privilege('anon', 'legacy_archive', 'usage')
          and not has_schema_privilege('authenticated', 'legacy_archive', 'usage'),
          'az archívumhoz a kliens szerepköröknek nincs hozzáférése');
select is((select count(*)::int from pg_proc where pronamespace = 'public'::regnamespace
            and proname in ('has_member_access', 'can_access_stage', 'book_event', 'reserve_guest_seat', '_award_xp',
                            'xp_on_attendance', 'membership_ended', 'submit_application_v4', 'leaderboard')),
          0, 'a régi függvények törölve');
select is((select count(*)::int from pg_trigger t join pg_class c on c.oid = t.tgrelid
            where c.relname = 'event_registrations' and t.tgname = 'event_registrations_xp'),
          0, 'az élő jelentkezéstáblán nincs XP-trigger');
select is((select count(*)::int from cron.job where jobname in ('purge-kind-message-phones', 'purge-unpaid-kind-messages',
            'purge-unpaid-consultations', 'purge-old-applications', 'purge-open-evening-waitlist')),
          0, 'a régi ütemezett feladatok leálltak');
select is((select schedule from cron.job where jobname = 'drop-legacy-archive'), '41 4 19 1 *',
          'az archívum végleges törlése ütemezve');
select is((select count(*)::int from pg_policies where schemaname = 'public' and tablename = 'events'
            and policyname = 'events_select'), 0, 'a régi tagi eseményolvasási szabály megszűnt');

-- Az óránkénti feladat már csak a bevételi figyelmeztetést kezeli, közösségi bejegyzést nem ír.
select set_config('request.jwt.claims', '{"role":"service_role"}', true);
select is(pg_temp.err($$select public.run_scheduled_tasks('2026-12-18 08:00+01')$$), 'NO_ERROR',
          'a pénteki futás hiba nélkül lefut');
select ok(public.run_scheduled_tasks() ? 'revenue_warning', 'a válasz a bevételi figyelmeztetésről szól');
select is(pg_temp.err('select public.purge_audit_retention()'), 'NO_ERROR', 'a megőrzési takarítás régi táblák nélkül fut');

select * from finish();
rollback;
