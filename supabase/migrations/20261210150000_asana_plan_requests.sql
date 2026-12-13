-- =============================================================================
-- Ászana-gyakorlástervező: a teljes tervet kérők listája (2026. december 10.)
--   * Bálint kérése: azok címét is gyűjtjük, akik csak a tervet kérik (a bevezetőre
--     nem iratkoznak fel).
--   * Tárolt adat: keresztnév, e-mail-cím, a terv kódjának egészségi adat nélküli
--     része (szint, idő, cél, testtáj, napszak, tempó, gyakoriság), a kérések száma
--     és ideje, a hozzájárulás ideje, és hogy kérte-e a bevezetőt. A megjelölt
--     panaszokat (egészségi adat) NEM tároljuk.
--   * Egy címhez egy sor: az újabb kérés frissíti.
--   * Megőrzés: az utolsó kérés után 2 évig, utána napi ütemezett törlés.
--   A weboldal service role-lal, RPC-n át ír; admin olvashatja.
-- =============================================================================

create table public.asana_plan_requests (
  id                  uuid primary key default gen_random_uuid(),
  created_at          timestamptz not null default now(),
  email               text not null unique check (email = lower(email) and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  first_name          text not null check (char_length(btrim(first_name)) between 1 and 60),
  -- csak a 7 jegyű, egészségi adatot nem tartalmazó rész (a panaszok jelzője nélkül)
  plan_code           text not null check (plan_code ~ '^\d{7}$'),
  intro_requested     boolean not null default false,
  privacy_consent_at  timestamptz not null,
  request_count       integer not null default 1 check (request_count >= 1),
  last_requested_at   timestamptz not null default now()
);
create index asana_plan_requests_last_idx on public.asana_plan_requests (last_requested_at desc);

alter table public.asana_plan_requests enable row level security;
alter table public.asana_plan_requests force row level security;
create policy asana_plan_requests_admin on public.asana_plan_requests
  for select to authenticated using (public.is_admin());
grant select on public.asana_plan_requests to authenticated;
grant all on public.asana_plan_requests to service_role;

create or replace function public.record_asana_plan_request(
  p_email text,
  p_first_name text,
  p_plan_code text,
  p_intro boolean,
  p_consent boolean
)
returns void
language plpgsql security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_name text := btrim(coalesce(p_first_name, ''));
begin
  perform public._require_service_role();
  if not coalesce(p_consent, false) then
    raise exception 'Az adatkezelési hozzájárulás kötelező.' using errcode = 'P0001', hint = 'CONSENT_REQUIRED';
  end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'Érvénytelen e-mail-cím.' using errcode = 'P0001', hint = 'EMAIL_INVALID';
  end if;
  if char_length(v_name) not between 1 and 60 then
    raise exception 'Add meg a keresztneved.' using errcode = 'P0001', hint = 'NAME_REQUIRED';
  end if;
  if coalesce(p_plan_code, '') !~ '^\d{7}$' then
    raise exception 'Érvénytelen tervkód.' using errcode = 'P0001', hint = 'CODE_INVALID';
  end if;

  insert into public.asana_plan_requests (email, first_name, plan_code, intro_requested, privacy_consent_at)
  values (v_email, v_name, p_plan_code, coalesce(p_intro, false), now())
  on conflict (email) do update set
    first_name = excluded.first_name,
    plan_code = excluded.plan_code,
    intro_requested = public.asana_plan_requests.intro_requested or excluded.intro_requested,
    privacy_consent_at = now(),
    request_count = public.asana_plan_requests.request_count + 1,
    last_requested_at = now();
end;
$$;

create or replace function public.purge_asana_plan_requests()
returns void
language sql security definer
set search_path = ''
as $$
  delete from public.asana_plan_requests where last_requested_at < now() - interval '2 years';
$$;

revoke execute on function public.record_asana_plan_request(text, text, text, boolean, boolean) from public, anon, authenticated;
revoke execute on function public.purge_asana_plan_requests() from public, anon, authenticated;
grant execute on function public.record_asana_plan_request(text, text, text, boolean, boolean) to service_role;

select cron.schedule('purge-asana-plan-requests', '23 4 * * *', $$select public.purge_asana_plan_requests()$$);
