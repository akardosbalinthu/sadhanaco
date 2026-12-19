-- =============================================================================
-- 20261219170000_legacy_cleanup.sql: a megszűnt tagsági rendszer adatbázis-maradványainak kivezetése (2026. december 19.)
--
-- A régi résztvevői felület, tagság, program, konzultáció, Kedves Üzenet, túra-szavazás, XP és közösségi tér táblái
-- és függvényei. A kódban 2026. december 8. óta nincs rájuk hivatkozás.
--
-- Lépések:
--   1. a régi ütemezett feladatok leállítása;
--   2. a négy élő függvény (adatkikérés, adattörlés, megőrzés, óránkénti feladatok) újradefiniálása régi táblák nélkül;
--   3. a régi táblák átkerülnek a legacy_archive sémába (az API nem éri el, kliens szerepkörnek nincs joga), az élő
--      táblákra mutató idegen kulcsaik és a régi szabályaik (policy) megszűnnek, így semmilyen élő műveletet nem
--      akaszthatnak meg; a régi nézet és a régi függvények törlődnek;
--   4. a legacy_archive séma 2027. január 19-én magától törlődik (egyszeri pg_cron feladat). Addig visszaállítható.
-- =============================================================================

-- ---- 1. Régi ütemezett feladatok -------------------------------------------------------------------------------
do $$
declare j text;
begin
  foreach j in array array['purge-kind-message-phones', 'purge-unpaid-kind-messages', 'purge-unpaid-consultations',
                           'purge-old-applications', 'purge-open-evening-waitlist'] loop
    if exists (select 1 from cron.job where jobname = j) then
      perform cron.unschedule(j);
    end if;
  end loop;
end $$;

-- ---- 2. Élő függvények régi táblák nélkül ----------------------------------------------------------------------

-- Óránkénti feladatok: a havi üzenetkeret-visszaállítás és a pénteki közösségi bejegyzés megszűnt, csak a bevételi
-- figyelmeztetés marad.
create or replace function public.run_scheduled_tasks(p_now timestamptz default now())
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_local   timestamp := p_now at time zone 'Europe/Budapest';
  v_revenue jsonb;
  v_warned  boolean := false;
begin
  v_revenue := public._revenue_status_internal(extract(year from v_local)::integer);
  if (v_revenue ->> 'warning')::boolean and not exists (
    select 1 from public.admin_notifications n
     where n.kind = 'revenue_warning' and n.payload ->> 'year' = v_revenue ->> 'year'
  ) then
    insert into public.admin_notifications (kind, payload) values ('revenue_warning', v_revenue);
    v_warned := true;
  end if;
  return jsonb_build_object('revenue_warning', v_warned);
end;
$$;
revoke all on function public.run_scheduled_tasks(timestamptz) from public, anon, authenticated;

create or replace function public.purge_audit_retention()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.stripe_events set payload = null
   where payload is not null and received_at < now() - interval '90 days';
  delete from public.purchase_consents where consented_at < now() - interval '1 year';
  delete from public.event_registrations r
   using public.events e
   where r.event_id = e.id and e.starts_at < now() - interval '1 year';
  delete from public.ops_http_failures where created_at < now() - interval '30 days';
  delete from public.gdpr_requests where created_at < now() - interval '5 years';
end;
$$;
revoke all on function public.purge_audit_retention() from public, anon, authenticated;

create or replace function public.admin_export_person(p_email text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v jsonb;
  v_subs uuid[];
begin
  if not public.is_admin() then
    raise exception 'Csak admin.' using errcode = '42501';
  end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'Érvénytelen e-mail-cím.' using errcode = 'P0001';
  end if;
  select coalesce(array_agg(id), '{}') into v_subs from public.intro_subscribers where lower(email) = v_email;
  select jsonb_build_object(
    'email', v_email,
    'keszult', now(),
    'feliratkozas', (select coalesce(jsonb_agg(to_jsonb(s) - 'unsubscribe_token' - 'confirm_token'), '[]'::jsonb)
                       from public.intro_subscribers s where s.id = any (v_subs)),
    'cimkek', (select coalesce(jsonb_agg(jsonb_build_object('tag', t.tag, 'elso', t.first_at, 'utolso', t.last_at, 'alkalom', t.hits)), '[]'::jsonb)
                 from public.subscriber_tags t where t.subscriber_id = any (v_subs)),
    'sorozatok', (select coalesce(jsonb_agg(jsonb_build_object('sequence', e.sequence, 'step', e.step, 'status', e.status,
                    'created_at', e.created_at)), '[]'::jsonb)
                    from public.sequence_enrollments e where e.subscriber_id = any (v_subs)),
    'jelentkezesek', (select coalesce(jsonb_agg(jsonb_build_object(
                        'esemeny', ev.title, 'kezdes', ev.starts_at, 'allapot', r.status, 'nev', r.guest_name,
                        'keresztnev', r.guest_first_name, 'telefon', r.phone, 'kisero', r.companion_name, 'helyek', r.seats,
                        'egeszsegi_megjegyzes', r.safety_note, 'jelentkezett', r.created_at)), '[]'::jsonb)
                        from public.event_registrations r join public.events ev on ev.id = r.event_id
                       where lower(r.guest_email) = v_email),
    'visszajelzesek', (select coalesce(jsonb_agg(to_jsonb(f) - 'registration_id'), '[]'::jsonb)
                         from public.event_feedback f join public.event_registrations r on r.id = f.registration_id
                        where lower(r.guest_email) = v_email),
    'eletmod_terkep', (select coalesce(jsonb_agg(to_jsonb(c)), '[]'::jsonb) from public.compass_requests c
                        where lower(c.email) = v_email),
    'aszanaterv', (select coalesce(jsonb_agg(to_jsonb(a)), '[]'::jsonb) from public.asana_plan_requests a
                    where lower(a.email) = v_email),
    'fizetesi_nyilatkozatok', (select coalesce(jsonb_agg(to_jsonb(p)), '[]'::jsonb) from public.purchase_consents p
                                where lower(p.email) = v_email),
    'levelnaplo', (select coalesce(jsonb_agg(jsonb_build_object('targy', l.subject, 'tipus', l.category,
                     'kuldve', l.sent_at, 'kezbesitve', l.delivered_at) order by l.sent_at), '[]'::jsonb)
                     from public.email_log l where lower(l.to_email) = v_email),
    'profil', (select to_jsonb(p) - 'email_token' from public.profiles p where lower(p.email) = v_email)
  ) into v;
  insert into public.gdpr_requests (kind, email_sha256, done_by, summary)
  values ('kikeres', encode(extensions.digest(v_email, 'sha256'), 'hex'), auth.uid(), '{}'::jsonb);
  return v;
end;
$$;

create or replace function public.admin_forget_person(p_email text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_hash text;
  v_anon text;
  v_subs uuid[];
  v_regs uuid[];
  v_n integer;
  v_sum jsonb := '{}'::jsonb;
  v_profile public.profiles;
begin
  if not public.is_admin() then
    raise exception 'Csak admin.' using errcode = '42501';
  end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'Érvénytelen e-mail-cím.' using errcode = 'P0001';
  end if;
  select * into v_profile from public.profiles where lower(email) = v_email;
  if found and v_profile.role in ('admin', 'superadmin') then
    raise exception 'Admin fiók így nem törölhető.' using errcode = 'P0001';
  end if;
  v_hash := encode(extensions.digest(v_email, 'sha256'), 'hex');
  v_anon := 'torolt-' || left(v_hash, 16) || '@torolt.invalid';

  select coalesce(array_agg(id), '{}') into v_subs from public.intro_subscribers where lower(email) = v_email;
  delete from public.intro_sends where subscriber_id = any (v_subs);
  delete from public.sequence_sends where subscriber_id = any (v_subs);
  delete from public.intro_subscribers where id = any (v_subs);
  get diagnostics v_n = row_count; v_sum := v_sum || jsonb_build_object('feliratkozas', v_n);

  delete from public.compass_requests where lower(email) = v_email;
  get diagnostics v_n = row_count; v_sum := v_sum || jsonb_build_object('eletmod_terkep', v_n);
  delete from public.asana_plan_requests where lower(email) = v_email;
  get diagnostics v_n = row_count; v_sum := v_sum || jsonb_build_object('aszanaterv', v_n);
  delete from public.business_inquiries where lower(email) = v_email;

  select coalesce(array_agg(id), '{}') into v_regs from public.event_registrations where lower(guest_email) = v_email;
  delete from public.event_feedback where registration_id = any (v_regs);
  update public.event_registrations
     set guest_email = v_anon, guest_name = 'Törölt résztvevő', guest_first_name = null, phone = null,
         safety_note = null, health_consent_at = null, companion_name = null
   where id = any (v_regs);
  get diagnostics v_n = row_count; v_sum := v_sum || jsonb_build_object('jelentkezes', v_n);

  update public.purchase_consents set email = v_anon, ip_address = null, user_agent = null where lower(email) = v_email;
  get diagnostics v_n = row_count; v_sum := v_sum || jsonb_build_object('nyilatkozat', v_n);

  update public.email_log set to_email = v_anon where lower(to_email) = v_email;
  get diagnostics v_n = row_count; v_sum := v_sum || jsonb_build_object('levelnaplo', v_n);

  update public.stripe_events set payload = null where payload is not null and lower(payload::text) like '%' || v_email || '%';
  get diagnostics v_n = row_count; v_sum := v_sum || jsonb_build_object('stripe_esemeny', v_n);

  if v_profile.id is not null then
    delete from auth.users where id = v_profile.id;
    v_sum := v_sum || jsonb_build_object('fiok', 1);
  end if;

  insert into public.gdpr_requests (kind, email_sha256, done_by, summary) values ('torles', v_hash, auth.uid(), v_sum);
  return v_sum;
end;
$$;

-- ---- 3. Régi táblák archívumba, régi függvények törlése --------------------------------------------------------
create schema if not exists legacy_archive;
revoke all on schema legacy_archive from public, anon, authenticated;
comment on schema legacy_archive is
  'A megszűnt tagsági rendszer táblái (2026. december 19.). 2027. január 19-én a drop-legacy-archive feladat törli.';

-- Az élő eseménylista régi, tagságra épülő olvasási szabálya (az admin olvasását az events_admin_all adja).
drop policy if exists events_select on public.events;

-- A régi közösségi hírfolyam nézete.
drop view if exists public.post_feed;

do $$
declare
  v_tables constant text[] := array[
    'applications', 'comments', 'compass_questions', 'consultation_slots', 'consultations', 'destination_options',
    'destination_polls', 'destination_votes', 'event_invitations', 'event_live_links', 'journal_entries',
    'kind_message_attempts', 'kind_messages', 'lesson_completions', 'lessons', 'modules', 'open_evening_waitlist',
    'post_reactions', 'posts', 'program_enrollments', 'program_payment_offers', 'program_sessions',
    'progression_requests', 'trial_usage', 'weekly_reports', 'xp_events'];
  v_functions constant text[] := array[
    '_award_xp', '_leaderboard_scores', '_member_week', '_stage_label', '_enrollment_open', 'accept_hike_invitation',
    'admin_close_destination_poll', 'admin_close_kind_message', 'admin_decide_progression', 'admin_enrollment_notes',
    'admin_kind_message_queue', 'admin_quarter_top10', 'admin_record_kind_message_attempt', 'announcement_recipients',
    'application_booking_info', 'award_external_xp', 'book_consultation_slot', 'book_event', 'book_free_consultation',
    'can_access_lesson', 'can_access_stage', 'cancel_hike_invitation', 'cancel_my_registration',
    'cast_destination_vote', 'claim_announcement', 'community_authors', 'compass_questionnaire',
    'confirm_kind_message', 'confirm_paid_consultation', 'confirm_paid_kind_message', 'create_paid_consultation',
    'create_paid_kind_message', 'current_week', 'destination_poll_results', 'guard_content_update',
    'guard_destination_option_limit', 'guard_kind_message_amount', 'has_member_access', 'invite_hike_guest',
    'is_paying_member', 'is_program_participant', 'join_live_event', 'leaderboard', 'membership_ended',
    'membership_payment_failed', 'membership_payment_succeeded', 'membership_stage_purchased',
    'membership_trial_started', 'my_character_card', 'my_program', 'participation_score', 'payment_offer_info',
    'program_installment_failed', 'program_installment_paid', 'program_payment_completed', 'progression_status',
    'purge_kind_message_phones', 'purge_old_applications', 'purge_open_evening_waitlist',
    'purge_unpaid_consultations', 'purge_unpaid_kind_messages', 'request_progression', 'reserve_guest_seat',
    'send_free_kind_message', 'set_kind_message_anonymous', 'set_registration_details', 'stage_progress',
    'submit_application', 'submit_application_v2', 'submit_application_v4', 'submit_business_inquiry',
    'submit_compass', 'submit_consultation_request', 'submit_kind_message', 'submit_weekly_report',
    'superadmin_set_order', 'xp_on_attendance', 'xp_on_comment', 'xp_on_journal_entry', 'xp_on_kind_message',
    'xp_on_lesson_completion', 'xp_on_post', 'xp_on_progression', 'xp_on_reaction'];
  r record;
  v_t text;
begin
  -- Régi szabályok a régi táblákon (a régi függvényekre hivatkoznak).
  for r in select tablename, policyname from pg_policies
            where schemaname = 'public' and tablename = any (v_tables) loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;

  -- A régi függvényeket hívó triggerek, bármelyik táblán (az élő event_registrations XP-triggere is).
  for r in select c.relname, t.tgname from pg_trigger t
             join pg_class c on c.oid = t.tgrelid
             join pg_proc p on p.oid = t.tgfoid
            where not t.tgisinternal and p.pronamespace = 'public'::regnamespace and p.proname = any (v_functions) loop
    execute format('drop trigger %I on public.%I', r.tgname, r.relname);
  end loop;

  -- A régi táblákból az élő táblákra mutató idegen kulcsok (különben egy archív sor megakaszthatna egy élő törlést).
  for r in select c.conrelid::regclass::text as tbl, c.conname from pg_constraint c
            where c.contype = 'f' and c.conrelid::regclass::text = any (v_tables)
              and not (c.confrelid::regclass::text = any (v_tables)) loop
    execute format('alter table public.%I drop constraint %I', r.tbl, r.conname);
  end loop;

  -- Régi függvények (minden túlterhelt változat). CASCADE nincs: ha valami élő még függne tőlük, a migráció megáll.
  for r in select p.oid::regprocedure as sig from pg_proc p
            where p.pronamespace = 'public'::regnamespace and p.proname = any (v_functions) loop
    execute format('drop function %s', r.sig);
  end loop;

  -- Táblák az archív sémába; kliens szerepkörnek semmilyen joga nem marad.
  foreach v_t in array v_tables loop
    if to_regclass('public.' || v_t) is not null then
      execute format('alter table public.%I set schema legacy_archive', v_t);
      execute format('revoke all on legacy_archive.%I from public, anon, authenticated', v_t);
    end if;
  end loop;
end $$;

-- ---- 4. Az archívum végleges törlése 30 nap múlva --------------------------------------------------------------
do $$
begin
  if exists (select 1 from cron.job where jobname = 'drop-legacy-archive') then
    perform cron.unschedule('drop-legacy-archive');
  end if;
  perform cron.schedule('drop-legacy-archive', '41 4 19 1 *', $job$
    drop schema if exists legacy_archive cascade;
    select cron.unschedule('drop-legacy-archive');
  $job$);
end $$;
