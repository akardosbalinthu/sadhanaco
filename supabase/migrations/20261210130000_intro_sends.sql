-- Az ingyenes bevezető kiküldési naplója és statisztikája (2026. december 10., Bálint kérése):
-- levelenként a kiküldés, a kézbesítés, a megnyitás és a kattintás ideje a Resend webhookjából.
-- A feliratkozó törlésekor (30 napos takarítás) a sor megmarad névtelenül, hogy az összesítő ne torzuljon.

create table public.intro_sends (
  id               bigint generated always as identity primary key,
  subscriber_id    uuid references public.intro_subscribers(id) on delete set null,
  step             integer not null check (step between 1 and 15),
  resend_id        text unique,
  sent_at          timestamptz not null default now(),
  delivered_at     timestamptz,
  opened_at        timestamptz,
  open_count       integer not null default 0,
  clicked_at       timestamptz,
  click_count      integer not null default 0,
  skool_clicked_at timestamptz,
  bounced_at       timestamptz,
  complained_at    timestamptz
);
create index intro_sends_subscriber_idx on public.intro_sends (subscriber_id);
create index intro_sends_step_idx on public.intro_sends (step);

alter table public.intro_sends enable row level security;
alter table public.intro_sends force row level security;
create policy intro_sends_admin on public.intro_sends
  for select to authenticated using (public.is_admin());
grant select on public.intro_sends to authenticated;
grant all on public.intro_sends to service_role;

-- A Resend webhook eseménye (csak service role): a levél azonosítója alapján frissíti a sort.
create or replace function public.record_intro_email_event(p_resend_id text, p_type text, p_at timestamptz, p_link text)
returns void
language plpgsql security definer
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
end;
$$;
revoke execute on function public.record_intro_email_event(text, text, timestamptz, text) from public, anon, authenticated;
grant execute on function public.record_intro_email_event(text, text, timestamptz, text) to service_role;
