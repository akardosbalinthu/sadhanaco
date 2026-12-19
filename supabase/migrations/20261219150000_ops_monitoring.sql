-- Üzemeltetési figyelés, 1. kör (2026. december 19., Bálint kérése: minden szempont legalább 9-es szintre):
--   1. Saját hibagyűjtés: a szerveroldali hibák (Next.js onRequestError) összevonva, személyes adat nélkül (app_errors).
--   2. Életjelek: a Vercel ütemezett futásai jelzik, hogy lefutottak (ops_heartbeats).
--   3. Gyors riasztás: negyedóránként egy levél, ha új hiba, kiesés vagy kimaradt futás van (claim_ops_alerts).
--   4. Keretfigyelés a napi jelentésben: adatbázis-méret, kiküldött levelek (ingyenes csomagok korlátai).

-- -----------------------------------------------------------------------------
-- 1. Hibagyűjtés
-- -----------------------------------------------------------------------------
create table if not exists public.app_errors (
  fingerprint text primary key,
  route       text not null,
  message     text not null,
  kind        text not null default 'request',
  hits        integer not null default 1,
  first_at    timestamptz not null default now(),
  last_at     timestamptz not null default now()
);
alter table public.app_errors enable row level security;
alter table public.app_errors force row level security;
create policy app_errors_admin on public.app_errors for select to authenticated using (public.is_admin());

-- Egy hiba rögzítése. Az üzenetből az e-mail-címek és a hosszú számsorok (tokenek, azonosítók) kikerülnek.
create or replace function public.record_app_error(p_route text, p_message text, p_kind text default 'request')
returns void
language plpgsql security definer
set search_path = ''
as $$
declare
  v_route text := left(coalesce(nullif(btrim(p_route), ''), '-'), 200);
  v_msg   text := left(regexp_replace(regexp_replace(coalesce(p_message, '-'),
                    '[^\s@<>"'']+@[^\s@<>"'']+', '[e-mail]', 'g'), '[A-Za-z0-9_-]{24,}', '[azonosító]', 'g'), 400);
  v_kind  text := left(coalesce(nullif(btrim(p_kind), ''), 'request'), 40);
begin
  perform public._require_service_role();
  insert into public.app_errors (fingerprint, route, message, kind)
  values (encode(extensions.digest(v_kind || '|' || v_route || '|' || v_msg, 'sha256'), 'hex'), v_route, v_msg, v_kind)
  on conflict (fingerprint) do update set hits = public.app_errors.hits + 1, last_at = now();
end;
$$;
revoke execute on function public.record_app_error(text, text, text) from public, anon, authenticated;
grant execute on function public.record_app_error(text, text, text) to service_role;

-- -----------------------------------------------------------------------------
-- 2. Életjelek
-- -----------------------------------------------------------------------------
create table if not exists public.ops_heartbeats (
  name        text primary key,
  last_at     timestamptz not null default now(),
  -- Ennyi idő után számít kimaradásnak (a napi futásnál 26 óra, a negyedóránkéntinél 1 óra).
  max_gap     interval not null,
  alerted_at  timestamptz
);
alter table public.ops_heartbeats enable row level security;
alter table public.ops_heartbeats force row level security;
create policy ops_heartbeats_admin on public.ops_heartbeats for select to authenticated using (public.is_admin());

create or replace function public.ops_heartbeat(p_name text, p_max_gap interval)
returns void
language plpgsql security definer
set search_path = ''
as $$
begin
  perform public._require_service_role();
  insert into public.ops_heartbeats (name, last_at, max_gap) values (left(p_name, 60), now(), p_max_gap)
  on conflict (name) do update set last_at = now(), max_gap = excluded.max_gap, alerted_at = null;
end;
$$;
revoke execute on function public.ops_heartbeat(text, interval) from public, anon, authenticated;
grant execute on function public.ops_heartbeat(text, interval) to service_role;

-- -----------------------------------------------------------------------------
-- 3. Gyors riasztás: minden tétel egyszer kerül levélbe
-- -----------------------------------------------------------------------------
create table if not exists public.ops_alert_state (
  id              smallint primary key default 1 check (id = 1),
  last_at         timestamptz not null default now(),
  -- A napi levélkeret figyelmeztetése naponta (UTC) egyszer megy ki
  quota_alert_day date
);
alter table public.ops_alert_state enable row level security;
alter table public.ops_alert_state force row level security;
insert into public.ops_alert_state (id, last_at) values (1, now()) on conflict do nothing;
-- Minden táblán legyen házirend (a 01_rls teszt is ezt ellenőrzi): az admin olvashatja, írni csak a szerver tud.
create policy ops_alert_state_admin on public.ops_alert_state for select to authenticated using (public.is_admin());
create policy resend_webhook_events_admin on public.resend_webhook_events for select to authenticated using (public.is_admin());

create or replace function public.claim_ops_alerts(p_email_daily_limit integer default 100)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_since timestamptz;
  v_quota_day date;
  v_today date := (now() at time zone 'utc')::date;
  v_sent integer;
  v jsonb;
begin
  perform public._require_service_role();
  perform public.capture_http_failures();
  select last_at, quota_alert_day into v_since, v_quota_day from public.ops_alert_state where id = 1 for update;
  select count(*) into v_sent from public.email_log
   where sent_at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc';
  select jsonb_build_object(
    'since', v_since,
    -- Új (első alkalommal látott) szerveroldali hibák
    'errors', (select coalesce(jsonb_agg(jsonb_build_object('route', e.route, 'message', e.message, 'hits', e.hits,
                 'kind', e.kind) order by e.first_at), '[]'::jsonb)
                 from public.app_errors e where e.first_at > v_since),
    -- Sikertelen ütemezett hívások (például a weboldal nem válaszol)
    'http', (select coalesce(jsonb_agg(jsonb_build_object('at', f.created_at, 'status', f.status_code,
               'error', left(f.error, 160)) order by f.created_at), '[]'::jsonb)
               from public.ops_http_failures f where f.created_at > v_since),
    -- Sikertelen adatbázis-feladatok
    'cron', (select coalesce(jsonb_agg(jsonb_build_object('job', j.jobname, 'at', d.start_time,
               'message', left(d.return_message, 160)) order by d.start_time), '[]'::jsonb)
               from cron.job_run_details d join cron.job j using (jobid)
              where d.status = 'failed' and d.end_time > v_since),
    -- Kimaradt futások (életjel)
    'stale', (select coalesce(jsonb_agg(jsonb_build_object('name', h.name, 'last_at', h.last_at)), '[]'::jsonb)
                from public.ops_heartbeats h where h.last_at < now() - h.max_gap and h.alerted_at is null),
    -- A napi levélkeret 80%-a (a Resend ingyenes csomagja: napi 100 levél)
    'email_quota', case when p_email_daily_limit > 0 and v_sent >= ceil(p_email_daily_limit * 0.8)
                         and v_quota_day is distinct from v_today
                        then jsonb_build_object('sent', v_sent, 'limit', p_email_daily_limit) end
  ) into v;
  update public.ops_heartbeats set alerted_at = now() where last_at < now() - max_gap and alerted_at is null;
  update public.ops_alert_state
     set last_at = now(),
         quota_alert_day = case when v ? 'email_quota' and v -> 'email_quota' <> 'null'::jsonb then v_today else quota_alert_day end
   where id = 1;
  return v;
end;
$$;
revoke execute on function public.claim_ops_alerts(integer) from public, anon, authenticated;
grant execute on function public.claim_ops_alerts(integer) to service_role;

-- -----------------------------------------------------------------------------
-- 4. A napi jelentés bővítése: hibák, életjelek, keretek
-- -----------------------------------------------------------------------------
create or replace function public.ops_usage()
returns jsonb
language sql stable security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'db_bytes', pg_database_size(current_database()),
    -- A Resend napi kerete UTC szerint nullázódik
    'emails_today', (select count(*) from public.email_log where sent_at >= date_trunc('day', now() at time zone 'utc') at time zone 'utc'),
    'emails_30d', (select count(*) from public.email_log where sent_at > now() - interval '30 days'),
    'errors_24h', (select coalesce(sum(hits), 0) from public.app_errors where last_at > now() - interval '1 day'),
    'error_samples', (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
        select route, message, hits from public.app_errors where last_at > now() - interval '1 day'
         order by hits desc limit 5) x),
    'stale', (select coalesce(jsonb_agg(jsonb_build_object('name', name, 'last_at', last_at)), '[]'::jsonb)
                from public.ops_heartbeats where last_at < now() - max_gap)
  )
$$;
revoke execute on function public.ops_usage() from public, anon, authenticated;
grant execute on function public.ops_usage() to service_role;

-- Megőrzés: a hibák 30 nap után törlődnek (a meglévő napi takarítás mellé).
create or replace function public.purge_app_errors()
returns void
language sql security definer
set search_path = ''
as $$
  delete from public.app_errors where last_at < now() - interval '30 days';
$$;
revoke execute on function public.purge_app_errors() from public, anon, authenticated;
select cron.schedule('purge-app-errors', '19 4 * * *', $$select public.purge_app_errors()$$);

-- -----------------------------------------------------------------------------
-- 5. Javítás: a visszatérítés rögzíthető a számlatételen (a 2026. december 19-i webhookteszt találta meg).
--    A számlatétel továbbra sem írható át; csak a sorszám és a visszatérítés adatai változhatnak, a visszatérített
--    összeg csak nőhet, és nem lehet több a tétel összegénél.
-- -----------------------------------------------------------------------------
create or replace function public.guard_invoice_update()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if (to_jsonb(new) - array['provider_invoice_id', 'provider_invoice_number', 'refunded_huf', 'refunded_at'])
     is distinct from (to_jsonb(old) - array['provider_invoice_id', 'provider_invoice_number', 'refunded_huf', 'refunded_at']) then
    raise exception 'Rögzített számlatétel nem módosítható; csak a számla sorszáma írható be.' using errcode = '42501';
  end if;
  if new.refunded_huf < old.refunded_huf or new.refunded_huf > new.amount_huf then
    raise exception 'A visszatérített összeg csak nőhet, és nem lehet több a tétel összegénél.' using errcode = '23514';
  end if;
  return new;
end;
$$;
