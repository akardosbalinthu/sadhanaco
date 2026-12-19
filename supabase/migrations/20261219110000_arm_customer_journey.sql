-- =============================================================================
-- ARM 3.0, 2. rész (2026. december 19., Bálint kérése): a vásárlói út és a mérés
-- =============================================================================
-- 1. Hibajavítás: aki jelentkezett (fizetett) egy eseményre, annak az eseményhez tartozó bevezető és triád leáll.
-- 2. Résztvevői levelek: emlékeztető két nappal előtte, köszönőlevél másnap (tranzakciós, minden résztvevőnek);
--    a 6. napon továbblépő levél (utan:<esemény>, csak a hozzájárult, elérhető címzettnek).
-- 3. Kézi levél tag szerint (szegmentált kiküldés az admin Levelek oldalán).
-- 4. Upāya-triád (upaya): háromleveles sorozat azoknak, akik az Upāya Társaság linkjére kattintottak.
-- 5. Egyszeri érdeklődési kérdés (profil) a régi feliratkozóknak, akiknek még nincs érdeklődési tagjük.
-- 6. Konverzió: sorozatonként hányan jelentkeztek fizetősen egy eseményre a beiratkozás után.
-- Előfeltétel: 20261219100000_arm_email_engine.sql.

-- -----------------------------------------------------------------------------
-- 1. Hibajavítás: jelentkezés után nincs több levél ugyanarról az eseményről
-- -----------------------------------------------------------------------------
-- Van-e megerősített (kifizetett) jelentkezése az adott címnek az eseményre.
create or replace function public._arm_registered(p_email text, p_event uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.event_registrations r
     where r.event_id = p_event and r.status = 'confirmed'
       and lower(r.guest_email) = lower(btrim(coalesce(p_email, '')))
  );
$$;
revoke execute on function public._arm_registered(text, uuid) from public, anon, authenticated;

-- A sikeres fizetés után (open-evening-booking.ts) minden jelentkezőre: az eseményhez tartozó bevezető (invite:) és
-- triád (triad:) leáll. Akkor is, ha a jelentkező nem kérte a további leveleket. Visszaadja a leállított sorozatok számát.
create or replace function public.arm_customer_registered(p_email text, p_event uuid)
returns integer
language plpgsql security definer
set search_path = ''
as $$
declare
  v_n integer;
begin
  perform public._require_service_role();
  update public.sequence_enrollments e
     set status = 'stopped', next_send_at = null, locked_until = null, completed_at = now()
    from public.intro_subscribers s
   where s.id = e.subscriber_id
     and lower(s.email) = lower(btrim(coalesce(p_email, '')))
     and e.status = 'active'
     and e.sequence in ('invite:' || p_event::text, 'triad:' || p_event::text);
  get diagnostics v_n = row_count;
  return v_n;
end;
$$;
revoke execute on function public.arm_customer_registered(text, uuid) from public, anon, authenticated;
grant execute on function public.arm_customer_registered(text, uuid) to service_role;

-- Esedékes levelek lefoglalása (a 20261219100000-es változat, egy biztonsági lépéssel az elején): ami közben
-- okafogyottá vált, az leáll, mielőtt kimenne. Ilyen az esemény bevezetője és triádja, ha a címzett már jelentkezett
-- rá, és a Meditációs Est utáni továbblépő levél, ha a címzett már jelentkezett egy következő Tréningre.
create or replace function public.claim_sequence_due(p_limit integer)
returns table (enrollment_id uuid, subscriber_id uuid, sequence text, step integer, context jsonb,
               email text, first_name text, unsubscribe_token uuid)
language plpgsql security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  perform public._require_service_role();

  update public.sequence_enrollments e
     set status = 'stopped', next_send_at = null, locked_until = null, completed_at = now()
    from public.intro_subscribers s
   where s.id = e.subscriber_id
     and e.status = 'active'
     and e.next_send_at <= now()
     and (
       (e.sequence ~ '^(invite|triad):[0-9a-f-]{36}$'
        and public._arm_registered(s.email, split_part(e.sequence, ':', 2)::uuid))
       or
       (e.sequence like 'utan:%' and e.context ->> 'kind' = 'nyilt_est'
        and exists (select 1 from public.event_registrations r join public.events ev on ev.id = r.event_id
                     where r.status = 'confirmed' and lower(r.guest_email) = lower(s.email)
                       and ev.kind = 'kepzes' and ev.starts_at > now()))
     );

  return query
  with candidates as (
    select distinct on (e.subscriber_id) e.id
      from public.sequence_enrollments e
      join public.intro_subscribers s on s.id = e.subscriber_id
     where e.status = 'active'
       and e.next_send_at <= now()
       and (e.locked_until is null or e.locked_until < now())
       and public._arm_reachable(s)
       and s.next_step is null
       and (s.last_sent_at is null or s.last_sent_at < now() - interval '18 hours')
     order by e.subscriber_id, e.next_send_at
  ), due as (
    select e.id from public.sequence_enrollments e
     where e.id in (select id from candidates)
     order by e.next_send_at
     limit greatest(p_limit, 0)
     for update skip locked
  )
  update public.sequence_enrollments e
     set locked_until = now() + interval '15 minutes'
    from due, public.intro_subscribers s
   where e.id = due.id and s.id = e.subscriber_id
  returning e.id, e.subscriber_id, e.sequence, e.step, e.context, s.email, s.first_name, s.unsubscribe_token;
end;
$$;
revoke execute on function public.claim_sequence_due(integer) from public, anon, authenticated;
grant execute on function public.claim_sequence_due(integer) to service_role;

-- Eseménybevezető (a 20261219100000-es változat): aki már jelentkezett az eseményre, nem kap róla levelet.
create or replace function public.arm_start_event_invite(p_event uuid)
returns integer
language plpgsql security definer
set search_path = ''
as $$
declare
  v_n integer := 0;
  v_id uuid;
  v_kind text;
  v_hr text;
  v_waiting boolean;
begin
  if not public.is_admin() then
    raise exception 'Nincs jogosultság.' using errcode = '42501';
  end if;
  select kind into v_kind from public.events
   where id = p_event and is_published and cancelled_at is null and starts_at > now() + interval '4 days';
  if v_kind is null or v_kind not in ('nyilt_est', 'kepzes') then
    raise exception 'Az esemény nem található, vagy 4 napon belül kezdődik.' using errcode = 'P0001';
  end if;
  v_hr := case v_kind when 'kepzes' then 'hr:trening' else 'hr:est' end;
  -- Aki az elmúlt 12 hónapban gombbal jelezte, hogy érdekli ez az eseménytípus, annak megígértük a részleteket:
  -- ő kérdező meghívó helyett rögtön a triádot kapja. A többiek a kérdező meghívót.
  for v_id, v_waiting in
    select s.id, exists (select 1 from public.subscriber_tags t
                          where t.subscriber_id = s.id and t.tag = v_hr and t.last_at > now() - interval '12 months')
      from public.intro_subscribers s
     where public._arm_reachable(s)
       and not public._arm_registered(s.email, p_event)
  loop
    if v_waiting then
      insert into public.sequence_enrollments (subscriber_id, sequence, trigger_tag, context, next_send_at)
      values (v_id, 'triad:' || p_event::text, v_hr, jsonb_build_object('event', p_event, 'kind', v_kind),
              public._intro_next_morning((select time_zone from public.intro_subscribers where id = v_id), now()))
      on conflict (subscriber_id, sequence) do nothing;
    else
      insert into public.sequence_enrollments (subscriber_id, sequence, trigger_tag, context, next_send_at)
      values (v_id, 'invite:' || p_event::text, 'admin', jsonb_build_object('event', p_event),
              public._intro_next_morning((select time_zone from public.intro_subscribers where id = v_id), now()))
      on conflict (subscriber_id, sequence) do nothing;
    end if;
    if found then v_n := v_n + 1; end if;
  end loop;
  return v_n;
end;
$$;
revoke execute on function public.arm_start_event_invite(uuid) from public, anon;
grant execute on function public.arm_start_event_invite(uuid) to authenticated;

-- -----------------------------------------------------------------------------
-- 2. Résztvevői levelek
-- -----------------------------------------------------------------------------
alter table public.event_registrations
  add column if not exists reminder_sent_at timestamptz,
  add column if not exists thanks_sent_at timestamptz;

-- A már lezajlott eseményekre jelentkezők ne kapjanak utólag köszönőlevelet a bevezetéskor.
update public.event_registrations r
   set thanks_sent_at = now()
  from public.events e
 where e.id = r.event_id and r.thanks_sent_at is null
   and coalesce(e.ends_at, e.starts_at + interval '3 hours') < now();

-- Esedékes résztvevői levelek lefoglalása (service role). p_kind:
-- - 'reminder': emlékeztető, 48 órával a kezdés előtt (legkésőbb 3 órával előtte); aki 72 órán belül jelentkezett,
--   annak nem megy, mert a visszaigazolás még friss;
-- - 'thanks': köszönőlevél, legalább 12 órával a befejezés után, legfeljebb 7 napig.
-- Csak nappal megy (8 és 20 óra között, budapesti idő szerint). A lefoglalás egyben a „kiküldve” jel; sikertelen
-- küldés után a release_event_customer_letter oldja fel.
create or replace function public.claim_event_customer_letters(p_kind text, p_limit integer)
returns table (registration_id uuid, email text, first_name text, guest_name text, seats integer,
               event_id uuid, event_kind text, title text, description text, starts_at timestamptz,
               ends_at timestamptz, location text, is_online boolean)
language plpgsql security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  perform public._require_service_role();
  if p_kind is null or p_kind not in ('reminder', 'thanks') then
    raise exception 'Ismeretlen levéltípus.' using errcode = 'P0001';
  end if;
  if extract(hour from now() at time zone 'Europe/Budapest') not between 8 and 19 then
    return;
  end if;
  return query
  with due as (
    select r.id
      from public.event_registrations r
      join public.events e on e.id = r.event_id
     where r.status = 'confirmed'
       and r.guest_email is not null
       and r.confirmation_sent_at is not null
       and e.cancelled_at is null
       and e.kind in ('nyilt_est', 'kepzes')
       and case p_kind
             when 'reminder' then r.reminder_sent_at is null
                  and e.starts_at between now() + interval '3 hours' and now() + interval '48 hours'
                  and r.created_at < e.starts_at - interval '72 hours'
             else r.thanks_sent_at is null
                  and coalesce(e.ends_at, e.starts_at + interval '3 hours')
                      between now() - interval '7 days' and now() - interval '12 hours'
           end
     order by e.starts_at
     limit greatest(p_limit, 0)
     for update of r skip locked
  )
  update public.event_registrations r
     set reminder_sent_at = case when p_kind = 'reminder' then now() else r.reminder_sent_at end,
         thanks_sent_at   = case when p_kind = 'thanks' then now() else r.thanks_sent_at end
    from due, public.events e
   where r.id = due.id and e.id = r.event_id
  returning r.id, r.guest_email,
            coalesce(nullif(btrim(r.guest_first_name), ''), split_part(btrim(coalesce(r.guest_name, '')), ' ', -1)),
            r.guest_name, r.seats, e.id, e.kind::text, e.title, e.description, e.starts_at, e.ends_at, e.location,
            e.is_online;
end;
$$;
revoke execute on function public.claim_event_customer_letters(text, integer) from public, anon, authenticated;
grant execute on function public.claim_event_customer_letters(text, integer) to service_role;

create or replace function public.release_event_customer_letter(p_registration uuid, p_kind text)
returns void
language sql security definer
set search_path = ''
as $$
  update public.event_registrations
     set reminder_sent_at = case when p_kind = 'reminder' then null else reminder_sent_at end,
         thanks_sent_at   = case when p_kind = 'thanks' then null else thanks_sent_at end
   where id = p_registration;
$$;
revoke execute on function public.release_event_customer_letter(uuid, text) from public, anon, authenticated;
grant execute on function public.release_event_customer_letter(uuid, text) to service_role;

-- A köszönőlevél után: ha a résztvevő a központi listán van, öt nap múlva (a következő reggel 6:00-kor) a továbblépő
-- levelet kapja (utan:<esemény>). Hogy valóban megkapja-e, a kiküldéskor dől el (hozzájárulás, elérhetőség, napi egy levél).
create or replace function public.arm_enroll_after_event(p_email text, p_event uuid, p_kind text)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  v_id uuid;
begin
  perform public._require_service_role();
  if p_kind not in ('nyilt_est', 'kepzes') then return false; end if;
  select id into v_id from public.intro_subscribers
   where lower(email) = lower(btrim(coalesce(p_email, ''))) and confirmed_at is not null and unsubscribed_at is null;
  if v_id is null then return false; end if;
  return public.arm_enroll(v_id, 'utan:' || p_event::text, 'esemeny',
                           jsonb_build_object('event', p_event, 'kind', p_kind), '5 days');
end;
$$;
revoke execute on function public.arm_enroll_after_event(text, uuid, text) from public, anon, authenticated;
grant execute on function public.arm_enroll_after_event(text, uuid, text) to service_role;

-- -----------------------------------------------------------------------------
-- 3. Kézi levél tag szerint
-- -----------------------------------------------------------------------------
alter table public.followup_letters
  add column if not exists tag text check (tag is null or tag ~ '^(src|int|hr|engaged|status):[a-z0-9_-]{1,60}$');

drop function if exists public.followup_recipient_count(boolean);
drop function if exists public._followup_eligible(boolean);

-- A kézi levelek címzettjei: elérhető címzett, ha kell, csak a bevezetőt befejezők, és ha van megadva, csak a taggel.
create or replace function public._followup_eligible(p_only_finished boolean, p_tag text)
returns setof public.intro_subscribers
language sql stable security definer
set search_path = ''
as $$
  select s.* from public.intro_subscribers s
  where public._arm_reachable(s)
    and (not p_only_finished or s.next_step is null)
    and (p_tag is null or exists (select 1 from public.subscriber_tags t where t.subscriber_id = s.id and t.tag = p_tag));
$$;
revoke all on function public._followup_eligible(boolean, text) from public, anon, authenticated;

create or replace function public.followup_recipient_count(p_only_finished boolean, p_tag text default null)
returns integer
language plpgsql stable security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Nincs jogosultság.' using errcode = '42501';
  end if;
  return (select count(*) from public._followup_eligible(p_only_finished, nullif(p_tag, '')));
end;
$$;
revoke all on function public.followup_recipient_count(boolean, text) from public, anon;
grant execute on function public.followup_recipient_count(boolean, text) to authenticated;

create or replace function public.claim_followup_recipients(p_letter uuid, p_limit integer)
returns table(subscriber_id uuid, email text, first_name text, unsubscribe_token uuid)
language plpgsql security definer
set search_path = ''
as $$
#variable_conflict use_column
declare
  v_only boolean;
  v_tag text;
begin
  perform public._require_service_role();
  select only_finished, tag into v_only, v_tag from public.followup_letters where id = p_letter for update;
  if not found then
    raise exception 'Nincs ilyen levél.' using errcode = 'P0001';
  end if;
  return query
  with picked as (
    insert into public.followup_sends (letter_id, subscriber_id)
    select p_letter, e.id
    from public._followup_eligible(v_only, v_tag) e
    where not exists (select 1 from public.followup_sends f where f.letter_id = p_letter and f.subscriber_id = e.id)
    order by e.confirmed_at
    limit greatest(p_limit, 0)
    on conflict do nothing
    returning subscriber_id
  )
  select s.id, s.email, s.first_name, s.unsubscribe_token
  from picked p join public.intro_subscribers s on s.id = p.subscriber_id;
end;
$$;
revoke all on function public.claim_followup_recipients(uuid, integer) from public, anon, authenticated;
grant execute on function public.claim_followup_recipients(uuid, integer) to service_role;

-- -----------------------------------------------------------------------------
-- 4. Upāya-triád
-- -----------------------------------------------------------------------------
-- Napi karbantartás: aki az elmúlt 30 napban az Upāya Társaság linkjére kattintott (int:upaya), elérhető, nem fut a fő sorozata és más
-- sorozata sem, és még nem kapta meg, az két nap múlva megkapja a háromleveles Upāya-sorozatot.
create or replace function public.arm_enroll_upaya(p_limit integer default 200)
returns integer
language plpgsql security definer
set search_path = ''
as $$
declare
  v_n integer := 0;
  v_id uuid;
begin
  perform public._require_service_role();
  for v_id in
    select s.id
      from public.intro_subscribers s
     where public._arm_reachable(s)
       and s.next_step is null
       and exists (select 1 from public.subscriber_tags t where t.subscriber_id = s.id and t.tag = 'int:upaya'
                     and t.last_at > now() - interval '30 days')
       and not exists (select 1 from public.sequence_enrollments e
                        where e.subscriber_id = s.id and (e.sequence = 'upaya' or e.status = 'active'))
     limit greatest(p_limit, 0)
  loop
    if public.arm_enroll(v_id, 'upaya', 'int:upaya', '{}'::jsonb, '2 days') then
      v_n := v_n + 1;
    end if;
  end loop;
  return v_n;
end;
$$;
revoke execute on function public.arm_enroll_upaya(integer) from public, anon, authenticated;
grant execute on function public.arm_enroll_upaya(integer) to service_role;

-- -----------------------------------------------------------------------------
-- 5. Egyszeri érdeklődési kérdés (admin indítja)
-- -----------------------------------------------------------------------------
-- Azoknak, akik a bevezetőt kérték, elérhetők, és még nincs érdeklődési tagjük (például az 1. változatú, 16 leveles
-- bevezető feliratkozói, akiknél nem volt profilozó kérdés). A válasz (kattintás) tagje után a napi karbantartás
-- a hozzá illő mellékszálat indítja. Aki még a fő sorozatban jár, a sorozata után kapja. Visszaadja a beiratkozottak számát.
create or replace function public.arm_start_profiling()
returns integer
language plpgsql security definer
set search_path = ''
as $$
declare
  v_n integer;
begin
  if not public.is_admin() then
    raise exception 'Nincs jogosultság.' using errcode = '42501';
  end if;
  insert into public.sequence_enrollments (subscriber_id, sequence, trigger_tag, next_send_at)
  select s.id, 'profil', 'admin', public._intro_next_morning(s.time_zone, now())
    from public.intro_subscribers s
   where public._arm_reachable(s)
     and s.intro_requested
     and not exists (select 1 from public.subscriber_tags t where t.subscriber_id = s.id
                       and t.tag in ('int:alvas', 'int:stressz', 'int:kezdo', 'int:abbamarad', 'int:halado'))
     and not exists (select 1 from public.sequence_enrollments e where e.subscriber_id = s.id and e.sequence like 'sub-%')
  on conflict (subscriber_id, sequence) do nothing;
  get diagnostics v_n = row_count;
  return v_n;
end;
$$;
revoke execute on function public.arm_start_profiling() from public, anon;
grant execute on function public.arm_start_profiling() to authenticated;

-- Hányan kapnák most az érdeklődési kérdést (admin).
create or replace function public.arm_profiling_count()
returns integer
language plpgsql stable security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Nincs jogosultság.' using errcode = '42501';
  end if;
  return (select count(*) from public.intro_subscribers s
           where public._arm_reachable(s)
             and s.intro_requested
             and not exists (select 1 from public.subscriber_tags t where t.subscriber_id = s.id
                               and t.tag in ('int:alvas', 'int:stressz', 'int:kezdo', 'int:abbamarad', 'int:halado'))
             and not exists (select 1 from public.sequence_enrollments e where e.subscriber_id = s.id
                               and (e.sequence = 'profil' or e.sequence like 'sub-%')));
end;
$$;
revoke execute on function public.arm_profiling_count() from public, anon;
grant execute on function public.arm_profiling_count() to authenticated;

-- -----------------------------------------------------------------------------
-- 6. Admin összesítés konverzióval
-- -----------------------------------------------------------------------------
-- A 20261219100000-es változat, kiegészítve: a fő sorozatra (fo:1, fo:2) és sorozatonként hány beiratkozott jelentkezett fizetősen (megerősített
-- jelentkezés) Tréningre, illetve Meditációs Estre a beiratkozás után 60 napon belül. Az Upāya Társaság csatlakozásait
-- a Skool méri, ide nem jutnak el; arra a Skool-linkre kattintók száma utal.
create or replace function public.arm_overview()
returns jsonb
language plpgsql stable security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Nincs jogosultság.' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'list', (select jsonb_build_object(
        'total', count(*) filter (where confirmed_at is not null and unsubscribed_at is null),
        'reachable', count(*) filter (where public._arm_reachable(s)),
        'in_main', count(*) filter (where next_step is not null and unsubscribed_at is null),
        'inactive', count(*) filter (where status = 'inactive' and unsubscribed_at is null),
        'pending', count(*) filter (where confirmed_at is null),
        'v2', count(*) filter (where sos_version = 2 and confirmed_at is not null))
      from public.intro_subscribers s),
    'tags', coalesce((select jsonb_agg(jsonb_build_object('tag', tag, 'n', n) order by tag)
      from (select t.tag, count(*) n from public.subscriber_tags t
              join public.intro_subscribers s on s.id = t.subscriber_id
             where s.unsubscribed_at is null group by t.tag) x), '[]'::jsonb),
    'sequences', coalesce((select jsonb_agg(jsonb_build_object('sequence', sequence, 'active', a, 'completed', c, 'stopped', st) order by sequence)
      from (select sequence, count(*) filter (where status = 'active') a, count(*) filter (where status = 'completed') c,
                   count(*) filter (where status = 'stopped') st
              from public.sequence_enrollments group by sequence) x), '[]'::jsonb),
    'sends', coalesce((select jsonb_agg(jsonb_build_object('sequence', q.sequence, 'step', q.step, 'sent', q.n,
                                                           'opened', q.o, 'clicked', q.c) order by q.sequence, q.step)
      from (select ss.sequence, ss.step, count(*) n, count(l.opened_at) o, count(l.clicked_at) c
              from public.sequence_sends ss left join public.email_log l on l.resend_id = ss.resend_id
             group by ss.sequence, ss.step) q), '[]'::jsonb),
    'clicks', coalesce((select jsonb_agg(jsonb_build_object('letter', letter, 'link', link_key, 'n', n, 'suspect', sus) order by letter, link_key)
      from (select letter, link_key, count(*) filter (where not suspect) n, count(*) filter (where suspect) sus
              from public.link_clicks group by letter, link_key) x), '[]'::jsonb),
    'conversions', coalesce((select jsonb_agg(jsonb_build_object('sequence', sequence, 'enrolled', enrolled,
                                                                 'trening', trening, 'est', est) order by sequence)
      from (select e.sequence, count(*) enrolled,
                   count(*) filter (where exists (
                     select 1 from public.event_registrations r join public.events ev on ev.id = r.event_id
                      where r.status = 'confirmed' and lower(r.guest_email) = lower(s.email) and ev.kind = 'kepzes'
                        and r.created_at > e.created_at and r.created_at < e.created_at + interval '60 days')) trening,
                   count(*) filter (where exists (
                     select 1 from public.event_registrations r join public.events ev on ev.id = r.event_id
                      where r.status = 'confirmed' and lower(r.guest_email) = lower(s.email) and ev.kind = 'nyilt_est'
                        and r.created_at > e.created_at and r.created_at < e.created_at + interval '60 days')) est
              from public.sequence_enrollments e join public.intro_subscribers s on s.id = e.subscriber_id
             group by e.sequence
            union all
            -- A fő sorozat (bevezető): a megerősítéstől számítva.
            select 'fo:' || s.sos_version, count(*),
                   count(*) filter (where exists (
                     select 1 from public.event_registrations r join public.events ev on ev.id = r.event_id
                      where r.status = 'confirmed' and lower(r.guest_email) = lower(s.email) and ev.kind = 'kepzes'
                        and r.created_at > s.confirmed_at and r.created_at < s.confirmed_at + interval '60 days')),
                   count(*) filter (where exists (
                     select 1 from public.event_registrations r join public.events ev on ev.id = r.event_id
                      where r.status = 'confirmed' and lower(r.guest_email) = lower(s.email) and ev.kind = 'nyilt_est'
                        and r.created_at > s.confirmed_at and r.created_at < s.confirmed_at + interval '60 days'))
              from public.intro_subscribers s
             where s.intro_requested and s.confirmed_at is not null
             group by s.sos_version) x), '[]'::jsonb)
  );
end;
$$;
revoke execute on function public.arm_overview() from public, anon;
grant execute on function public.arm_overview() to authenticated;
