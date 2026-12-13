-- Az ingyenes bevezető (A Jelenlét Alapjai) reggeli kiküldése (2026. december 10., Bálint kérése):
-- az 1. levél a megerősítéskor azonnal megy, a további 14 levél minden reggel 4:30-kor, a feliratkozó helyi ideje szerint.
-- A helyi időzónát a megerősítő kattintás IP-címe alapján becsüljük (Vercel: x-vercel-ip-timezone); ha nem ismert,
-- Budapest szerint (a szolgáltatás ideje). A küldőt negyedóránként az adatbázis ütemezője hívja (pg_cron + pg_net).

alter table public.intro_subscribers add column if not exists time_zone text;

-- A következő reggel 4:30 (helyi idő), amely legalább 4 órával a megadott időpont után van
-- (éjfél után feliratkozónak még aznap reggel, a 4:30-as kiküldés után pedig másnap).
create or replace function public._intro_next_morning(p_tz text, p_after timestamptz)
returns timestamptz
language plpgsql stable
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
  v_at := (v_day + time '04:30') at time zone v_tz;
  if v_at < p_after + interval '4 hours' then
    v_at := ((v_day + 1) + time '04:30') at time zone v_tz;
  end if;
  return v_at;
end;
$$;

revoke execute on function public._intro_next_morning(text, timestamptz) from public, anon, authenticated;

-- A megerősítés rögzíti az időzónát (ha érvényes), és a 2. levelet a következő reggel 4:30-ra ütemezi.
drop function if exists public.confirm_intro(uuid);
create or replace function public.confirm_intro(p_token uuid, p_time_zone text default null)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_row public.intro_subscribers;
  v_tz text;
begin
  perform public._require_service_role();
  select name into v_tz from pg_catalog.pg_timezone_names where name = p_time_zone limit 1;
  select * into v_row from public.intro_subscribers where confirm_token = p_token for update;
  if not found or v_row.unsubscribed_at is not null then
    return jsonb_build_object('status', 'invalid');
  end if;
  if v_row.confirmed_at is not null then
    return jsonb_build_object('status', 'already', 'first_name', v_row.first_name);
  end if;
  update public.intro_subscribers
    set confirmed_at = now(), next_step = 2, last_sent_at = now(),
        time_zone = coalesce(v_tz, time_zone),
        next_send_at = public._intro_next_morning(coalesce(v_tz, time_zone), now())
  where id = v_row.id
  returning * into v_row;
  return jsonb_build_object(
    'status', 'confirmed',
    'id', v_row.id,
    'email', v_row.email,
    'first_name', v_row.first_name,
    'unsubscribe_token', v_row.unsubscribe_token
  );
end;
$$;

revoke execute on function public.confirm_intro(uuid, text) from public, anon, authenticated;
grant execute on function public.confirm_intro(uuid, text) to service_role;

-- Esedékes levelek: a következő levél mindig a következő reggel 4:30-ra kerül (naponta legfeljebb egy levél).
create or replace function public.claim_intro_due(p_limit integer, p_horizon interval)
returns table(id uuid, email text, first_name text, step integer, unsubscribe_token uuid)
language plpgsql security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  perform public._require_service_role();
  return query
  with due as (
    select s.id
    from public.intro_subscribers s
    where s.confirmed_at is not null and s.unsubscribed_at is null
      and s.next_step is not null and s.next_send_at <= now() + p_horizon
    order by s.next_send_at
    limit greatest(p_limit, 0)
    for update skip locked
  )
  update public.intro_subscribers s set
    next_step = case when s.next_step >= 15 then null else s.next_step + 1 end,
    next_send_at = case when s.next_step >= 15 then null else public._intro_next_morning(s.time_zone, now()) end,
    last_sent_at = now()
  from due
  where s.id = due.id
  returning s.id, s.email, s.first_name,
    coalesce(s.next_step - 1, 15), s.unsubscribe_token;
end;
$$;

-- A futó feliratkozók következő levele a következő reggel 4:30-kor (Budapest) megy.
update public.intro_subscribers
   set next_send_at = public._intro_next_morning(time_zone, now())
 where confirmed_at is not null and unsubscribed_at is null and next_step is not null and next_send_at is not null;

-- Negyedóránkénti hívás (a félórás és negyedórás időzónák miatt); a végpont csak az esedékes leveleket küldi.
select cron.schedule(
  'intro-morning-letters',
  '*/15 * * * *',
  $$select net.http_get(
      url := 'https://akardosbalint.hu/api/cron/reggeli-levelek',
      headers := jsonb_build_object(
        'Authorization',
        'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'intro_reminder_cron_token')
      ),
      timeout_milliseconds := 60000
    )$$
);
