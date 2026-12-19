-- =============================================================================
-- Résztvevői visszajelzés a Meditációs Est és a Tréning után (2026. december 19., Bálint kérése)
-- =============================================================================
-- A másnapi köszönőlevélben egy egyedi, aláírt link a weboldal visszajelzési oldalára visz (/visszajelzes/<token>).
-- Három pontozós kérdés (1-10) és két szöveges; külön, nem kötelező hozzájárulás, hogy a válasz idézhető legyen
-- (névtelenül vagy keresztnévvel). Jelentkezésenként egy kitöltés, amely 90 napig módosítható.
-- A weboldal service role-lal, RPC-n át ír; az admin olvashat.
-- Előfeltétel: 20261219110000_arm_customer_journey.sql.

create table public.event_feedback (
  id              uuid primary key default gen_random_uuid(),
  registration_id uuid unique references public.event_registrations(id) on delete set null,
  event_id        uuid references public.events(id) on delete set null,
  event_kind      text not null check (event_kind in ('nyilt_est', 'kepzes')),
  overall         smallint not null check (overall between 1 and 10),
  practice        smallint not null check (practice between 1 and 10),
  recommend       smallint not null check (recommend between 1 and 10),
  liked           text check (liked is null or char_length(liked) <= 2000),
  improve         text check (improve is null or char_length(improve) <= 2000),
  -- Idézhető-e a válasz (a weboldalon és a levelekben): nem / névtelenül / a keresztnévvel.
  testimonial     text not null default 'nem' check (testimonial in ('nem', 'nevtelen', 'keresztnev')),
  testimonial_at  timestamptz,
  display_name    text check (display_name is null or char_length(display_name) <= 60),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index event_feedback_event_idx on public.event_feedback (event_id, created_at);

alter table public.event_feedback enable row level security;
alter table public.event_feedback force row level security;
create policy event_feedback_admin on public.event_feedback for select to authenticated using (public.is_admin());
grant select on public.event_feedback to authenticated;
grant all on public.event_feedback to service_role;

-- Az oldal adatai egy jelentkezéshez: az esemény, a keresztnév, és ha már kitöltötte, a válaszai.
-- Csak megerősített jelentkezésre, az esemény kezdete után, legfeljebb 90 napig (utána üres).
create or replace function public.event_feedback_context(p_registration uuid)
returns table (event_kind text, title text, starts_at timestamptz, first_name text, overall smallint, practice smallint,
               recommend smallint, liked text, improve text, testimonial text, submitted_at timestamptz)
language plpgsql stable security definer
set search_path = ''
as $$
begin
  perform public._require_service_role();
  return query
  select e.kind::text, e.title, e.starts_at,
         coalesce(nullif(btrim(r.guest_first_name), ''), split_part(btrim(coalesce(r.guest_name, '')), ' ', -1)),
         f.overall, f.practice, f.recommend, f.liked, f.improve, f.testimonial, f.updated_at
    from public.event_registrations r
    join public.events e on e.id = r.event_id
    left join public.event_feedback f on f.registration_id = r.id
   where r.id = p_registration
     and r.status = 'confirmed'
     and e.kind in ('nyilt_est', 'kepzes')
     and e.starts_at < now()
     and e.starts_at > now() - interval '90 days';
end;
$$;
revoke execute on function public.event_feedback_context(uuid) from public, anon, authenticated;
grant execute on function public.event_feedback_context(uuid) to service_role;

-- Beküldés vagy módosítás (service role). Visszaadja, sikerült-e (hamis: a link már nem érvényes).
create or replace function public.submit_event_feedback(
  p_registration uuid, p_overall integer, p_practice integer, p_recommend integer,
  p_liked text, p_improve text, p_testimonial text
)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  v_event uuid;
  v_kind text;
  v_name text;
  v_t text := coalesce(p_testimonial, 'nem');
begin
  perform public._require_service_role();
  if v_t not in ('nem', 'nevtelen', 'keresztnev') then
    raise exception 'Ismeretlen hozzájárulás.' using errcode = 'P0001';
  end if;
  select e.id, e.kind::text,
         coalesce(nullif(btrim(r.guest_first_name), ''), split_part(btrim(coalesce(r.guest_name, '')), ' ', -1))
    into v_event, v_kind, v_name
    from public.event_registrations r join public.events e on e.id = r.event_id
   where r.id = p_registration and r.status = 'confirmed' and e.kind in ('nyilt_est', 'kepzes')
     and e.starts_at < now() and e.starts_at > now() - interval '90 days';
  if v_event is null then return false; end if;
  insert into public.event_feedback (registration_id, event_id, event_kind, overall, practice, recommend, liked, improve,
                                     testimonial, testimonial_at, display_name)
  values (p_registration, v_event, v_kind, p_overall, p_practice, p_recommend,
          nullif(left(btrim(coalesce(p_liked, '')), 2000), ''), nullif(left(btrim(coalesce(p_improve, '')), 2000), ''),
          v_t, case when v_t <> 'nem' then now() end, case when v_t = 'keresztnev' then left(v_name, 60) end)
  on conflict (registration_id) do update
    set overall = excluded.overall, practice = excluded.practice, recommend = excluded.recommend,
        liked = excluded.liked, improve = excluded.improve, testimonial = excluded.testimonial,
        testimonial_at = case when excluded.testimonial = 'nem' then null
                              else coalesce(public.event_feedback.testimonial_at, now()) end,
        display_name = excluded.display_name, updated_at = now();
  return true;
end;
$$;
revoke execute on function public.submit_event_feedback(uuid, integer, integer, integer, text, text, text) from public, anon, authenticated;
grant execute on function public.submit_event_feedback(uuid, integer, integer, integer, text, text, text) to service_role;

-- Megőrzés: a pontszámok és a szövegek 2 évig; az idézhetőnek jelölt válasz a hozzájárulás visszavonásáig marad.
create or replace function public.purge_event_feedback()
returns void
language sql security definer
set search_path = ''
as $$
  delete from public.event_feedback where testimonial = 'nem' and created_at < now() - interval '2 years';
$$;
revoke execute on function public.purge_event_feedback() from public, anon, authenticated;

select cron.schedule('purge-event-feedback', '23 3 * * *', $$select public.purge_event_feedback()$$);
