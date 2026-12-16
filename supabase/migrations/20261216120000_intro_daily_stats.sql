-- =============================================================================
-- Az ingyenes bevezető név nélküli napi összesítője (2026. december 16.)
--   * A feliratkozók adatai a megőrzési szabály szerint 30 nap után törlődnek
--     (purge_intro_subscribers). Az admin statisztikáinak viszont hosszú távon is
--     tudniuk kell, naponta és forrásoldalanként hányan iratkoztak fel, erősítették
--     meg a címüket és iratkoztak le.
--   * Ez a tábla csak darabszámokat tárol (nap, forrás, darabszámok): személyes
--     adatot nem, ezért a törlés után is megmaradhat.
--   * A számlálást trigger végzi az intro_subscribers változásaiból, így a weboldal
--     kódja változatlan; a meglévő feliratkozók visszamenőleg bekerülnek
--     (élesítéskor még egyetlen feliratkozó sem törlődött, a múlt tehát hiánytalan).
--   * Csak admin olvashatja; írni csak a trigger tud.
-- =============================================================================

create table public.intro_daily_stats (
  day            date not null,
  source         text not null default '' check (char_length(source) <= 120),
  signups        integer not null default 0 check (signups >= 0),
  confirmations  integer not null default 0 check (confirmations >= 0),
  unsubscribes   integer not null default 0 check (unsubscribes >= 0),
  primary key (day, source)
);
comment on table public.intro_daily_stats is
  'Az ingyenes bevezető név nélküli napi összesítője (Budapest-idő szerinti nap, forrásoldal). Személyes adatot nem tartalmaz.';

alter table public.intro_daily_stats enable row level security;
alter table public.intro_daily_stats force row level security;
create policy intro_daily_stats_admin on public.intro_daily_stats
  for select to authenticated using (public.is_admin());
revoke all on public.intro_daily_stats from anon, authenticated;
grant select on public.intro_daily_stats to authenticated;
grant all on public.intro_daily_stats to service_role;

-- Egy esemény hozzáadása a napi összesítőhöz (Budapest-idő szerinti nap).
create or replace function public._intro_stats_bump(
  p_at timestamptz,
  p_source text,
  p_signups integer,
  p_confirmations integer,
  p_unsubscribes integer
)
returns void
language sql security definer
set search_path = ''
as $$
  insert into public.intro_daily_stats as s (day, source, signups, confirmations, unsubscribes)
  values (
    (coalesce(p_at, now()) at time zone 'Europe/Budapest')::date,
    left(coalesce(p_source, ''), 120),
    p_signups, p_confirmations, p_unsubscribes
  )
  on conflict (day, source) do update set
    signups       = s.signups + excluded.signups,
    confirmations = s.confirmations + excluded.confirmations,
    unsubscribes  = s.unsubscribes + excluded.unsubscribes;
$$;
revoke execute on function public._intro_stats_bump(timestamptz, text, integer, integer, integer) from public, anon, authenticated;

-- Trigger: új feliratkozás, megerősítés, leiratkozás, és a leiratkozás utáni újrafeliratkozás
-- (ez új feliratkozásnak számít). Az ismételt megerősítő levél kérése nem számít újnak.
create or replace function public.intro_subscribers_stats()
returns trigger
language plpgsql security definer
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    perform public._intro_stats_bump(new.created_at, new.source, 1, 0, 0);
    if new.confirmed_at is not null then
      perform public._intro_stats_bump(new.confirmed_at, new.source, 0, 1, 0);
    end if;
    return null;
  end if;

  if old.unsubscribed_at is not null and new.unsubscribed_at is null then
    perform public._intro_stats_bump(now(), new.source, 1, 0, 0);
  end if;
  if old.confirmed_at is null and new.confirmed_at is not null then
    perform public._intro_stats_bump(new.confirmed_at, new.source, 0, 1, 0);
  end if;
  if old.unsubscribed_at is null and new.unsubscribed_at is not null then
    perform public._intro_stats_bump(new.unsubscribed_at, new.source, 0, 0, 1);
  end if;
  return null;
end;
$$;
revoke execute on function public.intro_subscribers_stats() from public, anon, authenticated;

create trigger intro_subscribers_daily_stats
  after insert or update of confirmed_at, unsubscribed_at on public.intro_subscribers
  for each row execute function public.intro_subscribers_stats();

-- Visszamenőleges feltöltés a meglévő feliratkozókból.
insert into public.intro_daily_stats (day, source, signups, confirmations, unsubscribes)
select day, source, sum(signups)::int, sum(confirmations)::int, sum(unsubscribes)::int
from (
  select (created_at at time zone 'Europe/Budapest')::date as day, left(coalesce(source, ''), 120) as source,
         1 as signups, 0 as confirmations, 0 as unsubscribes
    from public.intro_subscribers
  union all
  select (confirmed_at at time zone 'Europe/Budapest')::date, left(coalesce(source, ''), 120), 0, 1, 0
    from public.intro_subscribers where confirmed_at is not null
  union all
  select (unsubscribed_at at time zone 'Europe/Budapest')::date, left(coalesce(source, ''), 120), 0, 0, 1
    from public.intro_subscribers where unsubscribed_at is not null
) e
group by day, source
on conflict (day, source) do nothing;
