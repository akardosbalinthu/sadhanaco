-- =============================================================================
-- Életmód-iránytű: a részletes eredményt kérők listája (2026. december 10.)
--   * Bálint kérése: az iránytűt kitöltők közül azok címét is gyűjtjük, akik a
--     részletes eredményt e-mailben kérik.
--   * Tárolt adat: keresztnév, e-mail-cím, a kérések száma és ideje, a
--     hozzájárulás ideje, és hogy kérte-e a bevezetőt. A válaszokat és a
--     pontszámokat (életmódbeli, részben egészségi adat) NEM tároljuk.
--   * Egy címhez egy sor: az újabb kérés frissíti.
--   * Négyhetes emlékeztető (nem kötelező, külön jelöléssel): csak ekkor tároljuk a
--     válaszok 14 jegyű kódját (kifejezett hozzájárulással), és csak az emlékeztető
--     elküldéséig; a kiküldéskor a kód törlődik (claim_compass_reminders).
--   * Megőrzés: az utolsó kérés után 2 évig, utána napi ütemezett törlés.
--   A weboldal service role-lal, RPC-n át ír; admin olvashatja.
-- =============================================================================

create table public.compass_requests (
  id                  uuid primary key default gen_random_uuid(),
  created_at          timestamptz not null default now(),
  email               text not null unique check (email = lower(email) and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  first_name          text not null check (char_length(btrim(first_name)) between 1 and 60),
  intro_requested     boolean not null default false,
  privacy_consent_at  timestamptz not null,
  request_count       integer not null default 1 check (request_count >= 1),
  last_requested_at   timestamptz not null default now(),
  -- négyhetes emlékeztető: a kód csak a kiküldésig van meg
  remind_at           timestamptz,
  remind_code         text check (remind_code is null or remind_code ~ '^\d{14}$'),
  reminder_sent_at    timestamptz
);
create index compass_requests_remind_idx on public.compass_requests (remind_at) where remind_code is not null;
create index compass_requests_last_idx on public.compass_requests (last_requested_at desc);

alter table public.compass_requests enable row level security;
alter table public.compass_requests force row level security;
create policy compass_requests_admin on public.compass_requests
  for select to authenticated using (public.is_admin());
grant select on public.compass_requests to authenticated;
grant all on public.compass_requests to service_role;

create or replace function public.record_compass_request(
  p_email text,
  p_first_name text,
  p_intro boolean,
  p_consent boolean,
  p_remind_code text default null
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

  if p_remind_code is not null and p_remind_code !~ '^\d{14}$' then
    raise exception 'Érvénytelen kód.' using errcode = 'P0001', hint = 'CODE_INVALID';
  end if;

  -- új kérésnél az emlékeztető újraindul (vagy megszűnik, ha most nem kérte)
  insert into public.compass_requests (email, first_name, intro_requested, privacy_consent_at, remind_at, remind_code)
  values (v_email, v_name, coalesce(p_intro, false), now(),
          case when p_remind_code is not null then now() + interval '28 days' end, p_remind_code)
  on conflict (email) do update set
    first_name = excluded.first_name,
    intro_requested = public.compass_requests.intro_requested or excluded.intro_requested,
    privacy_consent_at = now(),
    request_count = public.compass_requests.request_count + 1,
    last_requested_at = now(),
    remind_at = excluded.remind_at,
    remind_code = excluded.remind_code,
    reminder_sent_at = null;
end;
$$;

-- A kiküldő (napi ütemezett feladat) lefoglalja az esedékes emlékeztetőket: a kódot visszaadja és
-- ugyanabban a lépésben törli, így két párhuzamos futás sem küldi el kétszer, és a kód nem marad meg.
create or replace function public.claim_compass_reminders(p_limit integer)
returns table (email text, first_name text, code text)
language plpgsql security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  perform public._require_service_role();
  return query
  with due as (
    select r.id, r.remind_code
    from public.compass_requests r
    where r.remind_code is not null and r.remind_at <= now()
    order by r.remind_at
    limit greatest(1, least(coalesce(p_limit, 100), 1000))
    for update skip locked
  ), upd as (
    update public.compass_requests r
      set reminder_sent_at = now(), remind_code = null
    from due
    where r.id = due.id
    returning r.email, r.first_name, due.remind_code
  )
  select upd.email, upd.first_name, upd.remind_code from upd;
end;
$$;

create or replace function public.purge_compass_requests()
returns void
language sql security definer
set search_path = ''
as $$
  delete from public.compass_requests where last_requested_at < now() - interval '2 years';
  -- biztonsági háló: ha egy emlékeztető valamiért nem ment ki, a kód akkor se maradjon meg sokáig
  update public.compass_requests set remind_code = null where remind_code is not null and remind_at < now() - interval '7 days';
$$;

revoke execute on function public.record_compass_request(text, text, boolean, boolean, text) from public, anon, authenticated;
revoke execute on function public.claim_compass_reminders(integer) from public, anon, authenticated;
revoke execute on function public.purge_compass_requests() from public, anon, authenticated;
grant execute on function public.record_compass_request(text, text, boolean, boolean, text) to service_role;
grant execute on function public.claim_compass_reminders(integer) to service_role;

select cron.schedule('purge-compass-requests', '29 4 * * *', $$select public.purge_compass_requests()$$);
