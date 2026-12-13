-- Statisztika (2026. december 11., Bálint kérése): minden kiküldött levél naplója és a weboldal sütimentes mérése.
--
-- 1. email_log: minden levél, amit a rendszer a Resenddel küld (kategória, címzett, tárgy, kiküldés), és a Resend
--    webhookjából a kézbesítés, megnyitás, kattintás, visszapattanás, spamjelentés. email_log_events: eseménynapló
--    levelenként (a kattintott linkkel). Megőrzés: 13 hónap.
-- 2. site_views / site_events: oldalmegtekintések és események süti és helyi tárolás nélkül. A látogató azonosítója
--    naponta változó, egyirányú kivonat (a szerver számolja IP-címből és böngészőből, titkos kulccsal és a dátummal;
--    az IP-cím és a teljes böngészőazonosító nem kerül tárolásra). Munkamenet: ugyanattól a látogatótól 30 percen
--    belüli megtekintések. Megőrzés: 25 hónap.
-- Írni csak a szerver (service role) tud; olvasni és összesíteni csak admin.

-- ───────────────────────── Levélnapló ─────────────────────────

create table public.email_log (
  id             bigint generated always as identity primary key,
  resend_id      text unique,
  category       text not null default 'egyeb',
  to_email       text not null,
  subject        text not null default '',
  sent_at        timestamptz not null default now(),
  failed         boolean not null default false,
  error          text,
  delivered_at   timestamptz,
  delayed_at     timestamptz,
  opened_at      timestamptz,
  open_count     integer not null default 0,
  clicked_at     timestamptz,
  click_count    integer not null default 0,
  bounced_at     timestamptz,
  complained_at  timestamptz,
  suppressed_at  timestamptz,
  last_event_at  timestamptz
);
create index email_log_sent_idx on public.email_log (sent_at desc);
create index email_log_category_idx on public.email_log (category, sent_at desc);
create index email_log_to_idx on public.email_log (lower(to_email));

create table public.email_log_events (
  id      bigint generated always as identity primary key,
  log_id  bigint not null references public.email_log(id) on delete cascade,
  type    text not null,
  at      timestamptz not null,
  link    text
);
create index email_log_events_log_idx on public.email_log_events (log_id, at);

alter table public.email_log enable row level security;
alter table public.email_log force row level security;
alter table public.email_log_events enable row level security;
alter table public.email_log_events force row level security;
create policy email_log_admin on public.email_log for select to authenticated using (public.is_admin());
create policy email_log_events_admin on public.email_log_events for select to authenticated using (public.is_admin());
grant select on public.email_log, public.email_log_events to authenticated;
grant all on public.email_log, public.email_log_events to service_role;

-- Kiküldéskor (service role): egy vagy több levél naplózása. p_rows: [{resend_id, category, to, subject, failed, error}]
-- Ha a webhook már előbb létrehozta a sort, a kategóriát és a tárgyat a kiküldő adja meg.
create or replace function public.log_emails(p_rows jsonb)
returns void
language plpgsql security definer
set search_path = ''
as $$
declare r jsonb;
begin
  perform public._require_service_role();
  for r in select * from jsonb_array_elements(coalesce(p_rows, '[]'::jsonb)) loop
    if nullif(r->>'resend_id', '') is null then
      insert into public.email_log (category, to_email, subject, failed, error)
      values (coalesce(r->>'category', 'egyeb'), coalesce(r->>'to', ''), left(coalesce(r->>'subject', ''), 300),
              coalesce((r->>'failed')::boolean, false), left(r->>'error', 500));
    else
      insert into public.email_log (resend_id, category, to_email, subject)
      values (r->>'resend_id', coalesce(r->>'category', 'egyeb'), coalesce(r->>'to', ''), left(coalesce(r->>'subject', ''), 300))
      on conflict (resend_id) do update set
        category = excluded.category,
        to_email = case when public.email_log.to_email = '' then excluded.to_email else public.email_log.to_email end,
        subject  = case when public.email_log.subject = '' then excluded.subject else public.email_log.subject end;
    end if;
  end loop;
end;
$$;

-- A Resend webhook eseménye (service role). Ha a levél nincs a naplóban (például a webhook előbb ér ide, vagy a
-- levelet nem ez a rendszer küldte), létrehozza a megadott címzettel és tárggyal.
create or replace function public.record_email_event(
  p_resend_id text, p_type text, p_at timestamptz, p_link text, p_to text, p_subject text, p_category text
)
returns void
language plpgsql security definer
set search_path = ''
as $$
declare v_id bigint;
begin
  perform public._require_service_role();
  if coalesce(p_resend_id, '') = '' then return; end if;
  insert into public.email_log (resend_id, category, to_email, subject, sent_at)
  values (p_resend_id, coalesce(nullif(p_category, ''), 'egyeb'), coalesce(p_to, ''), left(coalesce(p_subject, ''), 300),
          case when p_type = 'email.sent' then p_at else least(p_at, now()) end)
  on conflict (resend_id) do nothing;

  update public.email_log l set
    delivered_at  = case when p_type = 'email.delivered' then coalesce(l.delivered_at, p_at) else l.delivered_at end,
    delayed_at    = case when p_type = 'email.delivery_delayed' then coalesce(l.delayed_at, p_at) else l.delayed_at end,
    opened_at     = case when p_type = 'email.opened' then coalesce(l.opened_at, p_at) else l.opened_at end,
    open_count    = l.open_count + (p_type = 'email.opened')::int,
    clicked_at    = case when p_type = 'email.clicked' then coalesce(l.clicked_at, p_at) else l.clicked_at end,
    click_count   = l.click_count + (p_type = 'email.clicked')::int,
    bounced_at    = case when p_type = 'email.bounced' then coalesce(l.bounced_at, p_at) else l.bounced_at end,
    complained_at = case when p_type = 'email.complained' then coalesce(l.complained_at, p_at) else l.complained_at end,
    suppressed_at = case when p_type = 'email.suppressed' then coalesce(l.suppressed_at, p_at) else l.suppressed_at end,
    failed        = l.failed or p_type = 'email.failed',
    to_email      = case when l.to_email = '' then coalesce(p_to, '') else l.to_email end,
    subject       = case when l.subject = '' then left(coalesce(p_subject, ''), 300) else l.subject end,
    last_event_at = greatest(coalesce(l.last_event_at, p_at), p_at)
  where l.resend_id = p_resend_id
  returning l.id into v_id;

  if v_id is not null then
    insert into public.email_log_events (log_id, type, at, link) values (v_id, p_type, p_at, nullif(left(p_link, 500), ''));
  end if;
end;
$$;

-- ───────────────────────── Weboldal-mérés ─────────────────────────

create table public.site_views (
  id            uuid primary key,
  at            timestamptz not null default now(),
  visitor       text not null,
  session       uuid not null,
  is_entry      boolean not null default false,
  path          text not null,
  title         text,
  ref_host      text,
  ref_path      text,
  utm_source    text,
  utm_medium    text,
  utm_campaign  text,
  country       text,
  device        text,
  browser       text,
  os            text,
  duration_ms   integer not null default 0,
  scroll_pct    smallint not null default 0
);
create index site_views_at_idx on public.site_views (at);
create index site_views_visitor_idx on public.site_views (visitor, at desc);
create index site_views_path_idx on public.site_views (path, at);
create index site_views_session_idx on public.site_views (session);

create table public.site_events (
  id       bigint generated always as identity primary key,
  at       timestamptz not null default now(),
  visitor  text not null,
  session  uuid,
  path     text not null,
  name     text not null,
  label    text,
  value    double precision
);
create index site_events_at_idx on public.site_events (at);
create index site_events_name_idx on public.site_events (name, at);

alter table public.site_views enable row level security;
alter table public.site_views force row level security;
alter table public.site_events enable row level security;
alter table public.site_events force row level security;
create policy site_views_admin on public.site_views for select to authenticated using (public.is_admin());
create policy site_events_admin on public.site_events for select to authenticated using (public.is_admin());
grant select on public.site_views, public.site_events to authenticated;
grant all on public.site_views, public.site_events to service_role;

-- Oldalmegtekintés rögzítése (service role). A munkamenet a látogató 30 percen belüli előző megtekintéséé, különben új.
create or replace function public.record_page_view(
  p_id uuid, p_visitor text, p_path text, p_title text, p_ref_host text, p_ref_path text,
  p_utm_source text, p_utm_medium text, p_utm_campaign text, p_country text, p_device text, p_browser text, p_os text
)
returns void
language plpgsql security definer
set search_path = ''
as $$
declare v_session uuid;
begin
  perform public._require_service_role();
  select v.session into v_session from public.site_views v
   where v.visitor = p_visitor and v.at > now() - interval '30 minutes'
   order by v.at desc limit 1;
  insert into public.site_views (id, visitor, session, is_entry, path, title, ref_host, ref_path,
                                 utm_source, utm_medium, utm_campaign, country, device, browser, os)
  values (p_id, p_visitor, coalesce(v_session, gen_random_uuid()), v_session is null, left(p_path, 300), left(p_title, 200),
          left(p_ref_host, 200), left(p_ref_path, 300), left(p_utm_source, 100), left(p_utm_medium, 100), left(p_utm_campaign, 100),
          left(p_country, 2), p_device, p_browser, p_os)
  on conflict (id) do nothing;
end;
$$;

-- Az oldalon töltött idő és a görgetés mélysége (service role; csak ugyanattól a látogatótól, csak növelheti).
create or replace function public.record_page_engagement(p_id uuid, p_visitor text, p_duration_ms integer, p_scroll integer)
returns void
language plpgsql security definer
set search_path = ''
as $$
begin
  perform public._require_service_role();
  update public.site_views set
    duration_ms = greatest(duration_ms, least(greatest(coalesce(p_duration_ms, 0), 0), 3600000)),
    scroll_pct  = greatest(scroll_pct, least(greatest(coalesce(p_scroll, 0), 0), 100))
  where id = p_id and visitor = p_visitor and at > now() - interval '6 hours';
end;
$$;

-- Esemény (service role): kattintás, űrlapküldés, keresés, kimenő link, 404, oldalbetöltési mutató.
create or replace function public.record_site_event(p_visitor text, p_path text, p_name text, p_label text, p_value double precision)
returns void
language plpgsql security definer
set search_path = ''
as $$
declare v_session uuid;
begin
  perform public._require_service_role();
  select v.session into v_session from public.site_views v
   where v.visitor = p_visitor and v.at > now() - interval '30 minutes'
   order by v.at desc limit 1;
  insert into public.site_events (visitor, session, path, name, label, value)
  values (p_visitor, v_session, left(p_path, 300), left(p_name, 80), left(p_label, 300), p_value);
end;
$$;

-- ───────────────────────── Összesítők (csak admin) ─────────────────────────

-- A weboldal statisztikája egy időszakra. p_path: pontos útvonal (egy oldal), p_prefix: útvonal-előtag (pl. „/blog/”).
-- A „látogatók” a napi egyedi látogatók összege (az azonosító naponta változik, így napokon át nem követhető).
create or replace function public.admin_site_stats(p_from timestamptz, p_to timestamptz, p_path text default null, p_prefix text default null)
returns jsonb
language plpgsql stable security definer
set search_path = ''
as $$
declare v jsonb;
begin
  if not public.is_admin() then
    raise exception 'Csak admin.' using errcode = '42501';
  end if;

  with v as (
    select s.*, (s.at at time zone 'Europe/Budapest') as local_at
      from public.site_views s
     where s.at >= p_from and s.at < p_to
       and (p_path is null or s.path = p_path)
       and (p_prefix is null or s.path like p_prefix || '%')
  ),
  sess as (
    -- munkamenetenként: hány oldalt nézett meg az adott szűrésen belül, és honnan érkezett
    select session, count(*) as n, min(at) as first_at
      from v group by session
  ),
  entry as (
    select distinct on (v.session) v.session, v.path, v.ref_host, v.utm_source, v.utm_medium, v.utm_campaign,
           v.country, v.device, v.browser, v.os
      from v order by v.session, v.at
  ),
  exits as (
    select distinct on (v.session) v.session, v.path from v order by v.session, v.at desc
  ),
  ev as (
    select e.* from public.site_events e
     where e.at >= p_from and e.at < p_to
       and (p_path is null or e.path = p_path)
       and (p_prefix is null or e.path like p_prefix || '%')
  )
  select jsonb_build_object(
    'totals', (
      select jsonb_build_object(
        'views', (select count(*) from v),
        'visitors', (select coalesce(sum(c), 0) from (select count(distinct visitor) c from v group by local_at::date) d),
        'sessions', (select count(*) from sess),
        'bounce', (select case when count(*) = 0 then null else round(100.0 * count(*) filter (where n = 1) / count(*), 1) end from sess),
        'avg_s', (select round(avg(duration_ms) / 1000.0, 1) from v where duration_ms > 0),
        'avg_scroll', (select round(avg(scroll_pct), 0) from v where scroll_pct > 0),
        'pages_per_session', (select round(avg(n), 2) from sess)
      )
    ),
    'daily', coalesce((
      select jsonb_agg(jsonb_build_object('d', d, 'views', views, 'visitors', visitors, 'sessions', sessions) order by d)
        from (select local_at::date d, count(*) views, count(distinct visitor) visitors, count(distinct session) sessions
                from v group by 1) x
    ), '[]'::jsonb),
    'pages', coalesce((
      select jsonb_agg(x order by x.views desc)
        from (select v.path, max(v.title) title, count(*) views, count(distinct (v.visitor, v.local_at::date)) visitors,
                     round(avg(nullif(v.duration_ms, 0)) / 1000.0, 1) avg_s, round(avg(nullif(v.scroll_pct, 0)), 0) avg_scroll,
                     count(*) filter (where v.is_entry) entries
                from v group by v.path order by count(*) desc limit 200) x
    ), '[]'::jsonb),
    'entries', coalesce((select jsonb_agg(x order by x.n desc) from (select path k, count(*) n from entry group by 1 order by 2 desc limit 30) x), '[]'::jsonb),
    'exits', coalesce((select jsonb_agg(x order by x.n desc) from (select path k, count(*) n from exits group by 1 order by 2 desc limit 30) x), '[]'::jsonb),
    'referrers', coalesce((select jsonb_agg(x order by x.n desc) from (select coalesce(ref_host, '') k, count(*) n from entry group by 1 order by 2 desc limit 50) x), '[]'::jsonb),
    'ref_pages', coalesce((
      select jsonb_agg(x order by x.n desc)
        from (select v.ref_host || coalesce(v.ref_path, '') k, count(*) n from v where v.is_entry and v.ref_host is not null
               group by 1 order by 2 desc limit 50) x
    ), '[]'::jsonb),
    'campaigns', coalesce((
      select jsonb_agg(x order by x.n desc)
        from (select coalesce(utm_source, '') source, coalesce(utm_medium, '') medium, coalesce(utm_campaign, '') campaign, count(*) n
                from entry where utm_source is not null or utm_medium is not null or utm_campaign is not null
               group by 1, 2, 3 order by 4 desc limit 50) x
    ), '[]'::jsonb),
    'countries', coalesce((select jsonb_agg(x order by x.n desc) from (select coalesce(country, '') k, count(*) n from entry group by 1 order by 2 desc limit 30) x), '[]'::jsonb),
    'devices', coalesce((select jsonb_agg(x order by x.n desc) from (select coalesce(device, '') k, count(*) n from entry group by 1 order by 2 desc) x), '[]'::jsonb),
    'browsers', coalesce((select jsonb_agg(x order by x.n desc) from (select coalesce(browser, '') k, count(*) n from entry group by 1 order by 2 desc limit 15) x), '[]'::jsonb),
    'os', coalesce((select jsonb_agg(x order by x.n desc) from (select coalesce(os, '') k, count(*) n from entry group by 1 order by 2 desc limit 15) x), '[]'::jsonb),
    'heat', coalesce((
      select jsonb_agg(jsonb_build_object('dow', dow, 'h', h, 'n', n))
        from (select extract(isodow from local_at)::int dow, extract(hour from local_at)::int h, count(*) n from v group by 1, 2) x
    ), '[]'::jsonb),
    'scroll', (
      select jsonb_build_object(
        'n', count(*),
        'p25', count(*) filter (where scroll_pct >= 25),
        'p50', count(*) filter (where scroll_pct >= 50),
        'p75', count(*) filter (where scroll_pct >= 75),
        'p100', count(*) filter (where scroll_pct >= 95)
      ) from v
    ),
    'events', coalesce((
      select jsonb_agg(x order by x.n desc)
        from (select name, count(*) n, count(distinct (visitor, (at at time zone 'Europe/Budapest')::date)) visitors
                from ev where name not like 'vital:%' group by name order by 2 desc limit 100) x
    ), '[]'::jsonb),
    'event_labels', coalesce((
      select jsonb_agg(x order by x.n desc)
        from (select name, label, count(*) n from ev where name not like 'vital:%' and label is not null
               group by 1, 2 order by 3 desc limit 300) x
    ), '[]'::jsonb),
    'not_found', coalesce((
      select jsonb_agg(x order by x.n desc)
        from (select path k, count(*) n from ev where name = '404' group by 1 order by 2 desc limit 50) x
    ), '[]'::jsonb),
    'vitals', coalesce((
      select jsonb_agg(x)
        from (select substr(name, 7) k, count(*) n,
                     percentile_cont(0.75) within group (order by value) p75
                from ev where name like 'vital:%' and value is not null group by 1) x
    ), '[]'::jsonb)
  ) into v;
  return v;
end;
$$;

-- Az élő pillanatkép: az utolsó 30 percben aktív látogatók és oldalaik.
create or replace function public.admin_site_live()
returns jsonb
language plpgsql stable security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Csak admin.' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'visitors', (select count(distinct visitor) from public.site_views where at > now() - interval '30 minutes'),
    'pages', coalesce((
      select jsonb_agg(x order by x.n desc)
        from (select path k, count(distinct visitor) n from public.site_views where at > now() - interval '30 minutes'
               group by 1 order by 2 desc limit 10) x
    ), '[]'::jsonb)
  );
end;
$$;

-- ───────────────────────── Megőrzés ─────────────────────────

create or replace function public.purge_site_stats()
returns void
language sql security definer
set search_path = ''
as $$
  delete from public.site_views where at < now() - interval '25 months';
  delete from public.site_events where at < now() - interval '25 months';
  delete from public.email_log where sent_at < now() - interval '13 months';
$$;

revoke execute on function public.log_emails(jsonb) from public, anon, authenticated;
revoke execute on function public.record_email_event(text, text, timestamptz, text, text, text, text) from public, anon, authenticated;
revoke execute on function public.record_page_view(uuid, text, text, text, text, text, text, text, text, text, text, text, text) from public, anon, authenticated;
revoke execute on function public.record_page_engagement(uuid, text, integer, integer) from public, anon, authenticated;
revoke execute on function public.record_site_event(text, text, text, text, double precision) from public, anon, authenticated;
revoke execute on function public.purge_site_stats() from public, anon, authenticated;
revoke execute on function public.admin_site_stats(timestamptz, timestamptz, text, text) from public, anon;
revoke execute on function public.admin_site_live() from public, anon;
grant execute on function public.log_emails(jsonb) to service_role;
grant execute on function public.record_email_event(text, text, timestamptz, text, text, text, text) to service_role;
grant execute on function public.record_page_view(uuid, text, text, text, text, text, text, text, text, text, text, text, text) to service_role;
grant execute on function public.record_page_engagement(uuid, text, integer, integer) to service_role;
grant execute on function public.record_site_event(text, text, text, text, double precision) to service_role;
grant execute on function public.admin_site_stats(timestamptz, timestamptz, text, text) to authenticated;
grant execute on function public.admin_site_live() to authenticated;

-- A bevezető eddigi kiküldései a közös naplóba is (azonosítóval; címzett és tárgy a feliratkozóból és a lépésből).
insert into public.email_log (resend_id, category, to_email, subject, sent_at, delivered_at, opened_at, open_count, clicked_at, click_count, bounced_at, complained_at)
select s.resend_id, 'bevezeto', coalesce(sub.email, ''), 'A Jelenlét Alapjai, ' || s.step || '. levél', s.sent_at, s.delivered_at, s.opened_at,
       s.open_count, s.clicked_at, s.click_count, s.bounced_at, s.complained_at
  from public.intro_sends s
  left join public.intro_subscribers sub on sub.id = s.subscriber_id
 where s.resend_id is not null
on conflict (resend_id) do nothing;

select cron.schedule('purge-site-stats', '41 4 * * *', $$select public.purge_site_stats()$$);
