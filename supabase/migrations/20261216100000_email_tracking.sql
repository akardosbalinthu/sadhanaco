-- Levélkövetés (2026. december 16.): a Resend domainjén bekapcsolt megnyitás- és kattintáskövetés pontos rögzítése.
--
-- 1. Ismételt webhook-kézbesítés kiszűrése: a Resend (Svix) hibánál vagy időtúllépésnél ugyanazt az eseményt újra
--    elküldi, ugyanazzal a `svix-id` azonosítóval. Eddig ilyenkor a megnyitás- és kattintásszám kétszer nőtt.
--    Mostantól az eseményazonosítót egyszer rögzítjük, és a második kézbesítés nem módosít semmit.
-- 2. A bevezető kiküldési naplója (intro_sends) és a közös levélnapló (email_log) egy tranzakcióban frissül, így
--    részleges hiba után sem számol duplán egyik sem.
-- 3. Az esemény részletei: visszapattanásnál a levelezőszerver üzenete, hibánál az ok, letiltásnál a Resend indoklása
--    (email_log_events.detail; IP-címet és böngészőazonosítót nem tárolunk).
-- 4. Megőrzés: az eseményazonosítók 30 napig (az újrapróbálkozások legfeljebb néhány napig tartanak).

create table if not exists public.resend_webhook_events (
  event_id    text primary key,
  received_at timestamptz not null default now()
);
create index if not exists resend_webhook_events_received_idx on public.resend_webhook_events (received_at);
alter table public.resend_webhook_events enable row level security;
alter table public.resend_webhook_events force row level security;
revoke all on public.resend_webhook_events from public, anon, authenticated;
grant all on public.resend_webhook_events to service_role;

alter table public.email_log_events add column if not exists detail text;

-- Egy Resend-esemény feldolgozása. Visszatérés: true, ha feldolgoztuk; false, ha ez az esemény már korábban megérkezett.
create or replace function public.record_resend_event(
  p_event_id  text,
  p_resend_id text,
  p_type      text,
  p_at        timestamptz,
  p_link      text,
  p_detail    text,
  p_to        text,
  p_subject   text,
  p_category  text,
  p_intro     boolean,
  p_stop      boolean
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare v_id bigint;
begin
  perform public._require_service_role();
  if coalesce(p_resend_id, '') = '' then return false; end if;

  if coalesce(p_event_id, '') <> '' then
    insert into public.resend_webhook_events (event_id) values (left(p_event_id, 200)) on conflict do nothing;
    if not found then return false; end if;
  end if;

  if coalesce(p_intro, false) then
    perform public.record_intro_email_event(p_resend_id, p_type, p_at, coalesce(p_link, ''), coalesce(p_stop, false));
  end if;

  insert into public.email_log (resend_id, category, to_email, subject, sent_at)
  values (p_resend_id, coalesce(nullif(p_category, ''), 'egyeb'), coalesce(p_to, ''), left(coalesce(p_subject, ''), 300),
          case when p_type = 'email.sent' then p_at else least(p_at, now()) end)
  on conflict (resend_id) do nothing;

  update public.email_log l set
    delivered_at  = case when p_type = 'email.delivered' then coalesce(l.delivered_at, p_at) else l.delivered_at end,
    delayed_at    = case when p_type = 'email.delivery_delayed' then coalesce(l.delayed_at, p_at) else l.delayed_at end,
    opened_at     = case when p_type = 'email.opened' then least(coalesce(l.opened_at, p_at), p_at) else l.opened_at end,
    open_count    = l.open_count + (p_type = 'email.opened')::int,
    clicked_at    = case when p_type = 'email.clicked' then least(coalesce(l.clicked_at, p_at), p_at) else l.clicked_at end,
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
    insert into public.email_log_events (log_id, type, at, link, detail)
    values (v_id, p_type, p_at, nullif(left(coalesce(p_link, ''), 500), ''), nullif(left(coalesce(p_detail, ''), 500), ''));
  end if;
  return true;
end;
$$;

revoke execute on function public.record_resend_event(text, text, text, timestamptz, text, text, text, text, text, boolean, boolean)
  from public, anon, authenticated;
grant execute on function public.record_resend_event(text, text, text, timestamptz, text, text, text, text, text, boolean, boolean)
  to service_role;

create or replace function public.purge_site_stats()
returns void
language sql security definer
set search_path = ''
as $$
  delete from public.site_views where at < now() - interval '25 months';
  delete from public.site_events where at < now() - interval '25 months';
  delete from public.email_log where sent_at < now() - interval '13 months';
  delete from public.resend_webhook_events where received_at < now() - interval '30 days';
$$;
