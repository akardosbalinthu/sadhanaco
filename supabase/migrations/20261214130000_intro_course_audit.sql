-- Az ingyenes e-mailes bevezető (A Jelenlét Alapjai) javításai a Resend-audit alapján (RESEND_COURSE_AUDIT.md, 2026. december 14.).
--
-- 1. Reggeli kiküldés 6:00-kor (helyi idő) a 4:30 helyett (3.8): a levél reggelre ott van, de éjszaka nem jelez a telefon.
--    A már ütemezett levelek 90 perccel később mennek (a helyi 4:30-ból helyi 6:00 lesz).
-- 2. Megerősítési emlékeztetők: kettő (24 és 72 óra után) a korábbi három helyett, a törlés a második után 24 órával (5.6).
-- 3. Spamjelentés, tartós visszapattanás és a Resend letiltása (suppressed) után a feliratkozó leiratkozottnak számít:
--    a bevezető és a bevezető utáni levelek is leállnak (5.2).
-- 4. Küldési hibánál fokozatosan növekvő várakozás, 5 egymást követő hiba után a sorozat leáll (5.4).

-- 1. Reggeli időpont: 6:00 helyi idő szerint, legalább 4 órával a megerősítés vagy az előző levél után.
create or replace function public._intro_next_morning(p_tz text, p_after timestamptz)
returns timestamptz
language plpgsql
stable
set search_path = ''
as $$
declare
  v_tz text := coalesce(nullif(p_tz, ''), 'Europe/Budapest');
  v_day date;
  v_at timestamptz;
begin
  begin
    v_day := (p_after at time zone v_tz)::date;
  exception when others then
    v_tz := 'Europe/Budapest';
    v_day := (p_after at time zone v_tz)::date;
  end;
  v_at := (v_day + time '06:00') at time zone v_tz;
  if v_at < p_after + interval '4 hours' then
    v_at := ((v_day + 1) + time '06:00') at time zone v_tz;
  end if;
  return v_at;
end;
$$;

revoke execute on function public._intro_next_morning(text, timestamptz) from public, anon, authenticated;

-- A már ütemezett, még ki nem küldött levelek: a régi 4:30-as időpontból 6:00 lesz (az újrapróbálásra váró,
-- azonnal esedékes leveleket nem toljuk el).
update public.intro_subscribers
   set next_send_at = next_send_at + interval '90 minutes'
 where next_step is not null
   and next_send_at > now()
   and to_char(next_send_at at time zone coalesce(nullif(time_zone, ''), 'Europe/Budapest'), 'HH24:MI') = '04:30';

-- 2. Megerősítési emlékeztetők: 24 és 72 óra után, utána 24 órával törlés.
create or replace function public.claim_intro_confirm_reminders(p_limit integer)
returns table(id uuid, email text, first_name text, confirm_token uuid, unsubscribe_token uuid, reminder smallint)
language plpgsql
security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  perform public._require_service_role();
  return query
  with due as (
    select s.id
    from public.intro_subscribers s
    where s.confirmed_at is null
      and s.unsubscribed_at is null
      and s.confirm_sent_at is not null
      and (s.last_reminder_at is null or s.last_reminder_at <= now() - interval '24 hours')
      and (
        (s.confirm_reminders = 0 and s.confirm_sent_at <= now() - interval '24 hours') or
        (s.confirm_reminders = 1 and s.confirm_sent_at <= now() - interval '72 hours')
      )
    order by s.confirm_sent_at
    limit greatest(p_limit, 0)
    for update skip locked
  )
  update public.intro_subscribers s
    set confirm_reminders = s.confirm_reminders + 1, last_reminder_at = now()
  from due
  where s.id = due.id
  returning s.id, s.email, s.first_name, s.confirm_token, s.unsubscribe_token, s.confirm_reminders;
end;
$$;

create or replace function public.purge_unconfirmed_intro()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_count integer;
begin
  delete from public.intro_subscribers
  where confirmed_at is null
    and unsubscribed_at is null
    and confirm_reminders >= 2
    and last_reminder_at <= now() - interval '24 hours';
  get diagnostics v_count = row_count;
  return v_count;
end;
$$;

revoke execute on function public.claim_intro_confirm_reminders(integer) from public, anon, authenticated;
grant execute on function public.claim_intro_confirm_reminders(integer) to service_role;
revoke execute on function public.purge_unconfirmed_intro() from public, anon, authenticated;

-- 3. A levélküldő eseményei: a statisztika mellett a leállítás. A p_stop jelzést a webhook adja: spamjelentés,
-- a Resend letiltása, vagy tartós (Permanent) visszapattanás. A levelet a bevezető vagy a bevezető utáni levelek
-- kiküldési naplójából azonosítjuk.
drop function if exists public.record_intro_email_event(text, text, timestamptz, text);

create or replace function public.record_intro_email_event(p_resend_id text, p_type text, p_at timestamptz, p_link text, p_stop boolean default false)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public._require_service_role();
  update public.intro_sends s set
    delivered_at     = case when p_type = 'email.delivered' then coalesce(s.delivered_at, p_at) else s.delivered_at end,
    opened_at        = case when p_type = 'email.opened' then coalesce(s.opened_at, p_at) else s.opened_at end,
    open_count       = s.open_count + (p_type = 'email.opened')::int,
    clicked_at       = case when p_type = 'email.clicked' then coalesce(s.clicked_at, p_at) else s.clicked_at end,
    click_count      = s.click_count + (p_type = 'email.clicked')::int,
    skool_clicked_at = case when p_type = 'email.clicked' and p_link ilike '%skool.com%' then coalesce(s.skool_clicked_at, p_at) else s.skool_clicked_at end,
    bounced_at       = case when p_type = 'email.bounced' then coalesce(s.bounced_at, p_at) else s.bounced_at end,
    complained_at    = case when p_type = 'email.complained' then coalesce(s.complained_at, p_at) else s.complained_at end
  where s.resend_id = p_resend_id;

  if coalesce(p_stop, false) then
    update public.intro_subscribers sub
       set unsubscribed_at = coalesce(sub.unsubscribed_at, p_at),
           next_step = null,
           next_send_at = null
     where sub.id in (
             select s.subscriber_id from public.intro_sends s where s.resend_id = p_resend_id
             union
             select f.subscriber_id from public.followup_sends f where f.resend_id = p_resend_id
           );
  end if;
end;
$$;

revoke execute on function public.record_intro_email_event(text, text, timestamptz, text, boolean) from public, anon, authenticated;
grant execute on function public.record_intro_email_event(text, text, timestamptz, text, boolean) to service_role;

-- 4. Küldési hibák: számláló, fokozatosan növekvő várakozás (15, 30, 60, 120 perc), az 5. egymást követő hiba után
-- a sorozat leáll. Sikeres küldéskor a kiküldő nullázza a számlálót.
alter table public.intro_subscribers add column if not exists send_failures smallint not null default 0;

create or replace function public.intro_retry(p_id uuid, p_step integer)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.intro_subscribers
    set send_failures = send_failures + 1,
        next_step = case when send_failures + 1 >= 5 then null else p_step end,
        next_send_at = case when send_failures + 1 >= 5 then null
                            else now() + interval '15 minutes' * power(2, send_failures)::int end
  where id = p_id and unsubscribed_at is null and p_step between 1 and 16;
$$;

revoke execute on function public.intro_retry(uuid, integer) from public, anon, authenticated;
grant execute on function public.intro_retry(uuid, integer) to service_role;
