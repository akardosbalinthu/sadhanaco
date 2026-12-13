-- =============================================================================
-- Egynapos képzések online jelentkezéssel és Stripe-fizetéssel (2026. december 10., Bálint döntése)
--   * Az első: Bevezetés a Jelenlétbe, 2027. január 30., szombat, 9:00–17:00, Udgama ECO Központ, Budapest,
--     29 960 Ft / fő, 15 fő. Önálló bevezető nap, nem a Skool Jelenlét-tananyaga.
--     Az esemény a meglévő events táblába kerül, kind = 'kepzes'.
--   * A foglalás ugyanaz, mint a Nyílt Estnél (reserve_open_evening, hely tartása a fizetésig,
--     confirm_registration_payment a webhookban), de jelentkezésenként csak egy hely.
--   * A Nyílt Estek nyilvános listája csak a Nyílt Esteket adja (public_open_evenings),
--     a képzéseké külön függvény (public_trainings).
--   * Elállási jog: meghatározott időpontra szóló szolgáltatás, a jegy átadható (mint a Nyílt Estnél);
--     a tudomásulvétel a purchase_consents táblában (date_bound_event_no_withdrawal).
-- =============================================================================

insert into public.price_catalog (code, label, amount_huf, is_active)
values ('kepzes', 'Egynapos tréning részvételi díja', 29960, true)
on conflict (code) do update set label = excluded.label, amount_huf = excluded.amount_huf, updated_at = now();

create or replace function public.reserve_open_evening(
  p_event_id   uuid,
  p_name       text,
  p_email      text,
  p_seats      integer,
  p_companion  text,
  p_phone      text,
  p_health     text,
  p_consent    boolean
)
returns public.event_registrations
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_settings  public.app_settings;
  v_event     public.events;
  v_email     text := lower(btrim(coalesce(p_email, '')));
  v_name      text := btrim(coalesce(p_name, ''));
  v_companion text := nullif(btrim(coalesce(p_companion, '')), '');
  v_phone     text := nullif(btrim(coalesce(p_phone, '')), '');
  v_health    text := nullif(btrim(coalesce(p_health, '')), '');
  v_taken     integer;
  v_reg       public.event_registrations;
begin
  perform public._require_service_role();
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or char_length(v_name) not between 2 and 120 then
    raise exception 'Adj meg nevet és érvényes e-mail-címet.' using errcode = 'P0001', hint = 'INVALID_GUEST';
  end if;
  if p_seats is null or p_seats not between 1 and 2 then
    raise exception 'Egy jelentkezéssel 1 vagy 2 hely foglalható.' using errcode = 'P0001', hint = 'INVALID_SEATS';
  end if;
  if p_seats = 2 and (v_companion is null or char_length(v_companion) not between 2 and 120) then
    raise exception 'Add meg a kísérőd nevét.' using errcode = 'P0001', hint = 'COMPANION_REQUIRED';
  end if;
  if v_phone is not null and v_phone !~ '^\+?[0-9 ()/-]{6,30}$' then
    raise exception 'Adj meg egy érvényes telefonszámot.' using errcode = 'P0001', hint = 'INVALID_PHONE';
  end if;
  if v_health is null then
    raise exception 'Kérlek, válaszolj a biztonsági kérdésre (a „Nincs” is jó válasz).' using errcode = 'P0001', hint = 'NOTE_REQUIRED';
  end if;
  if not coalesce(p_consent, false) then
    raise exception 'A biztonsági információ kezeléséhez hozzájárulás szükséges.' using errcode = 'P0001', hint = 'CONSENT_REQUIRED';
  end if;

  select * into strict v_settings from public.app_settings where id;

  select * into v_event from public.events where id = p_event_id for update;
  if not found or not v_event.is_published or v_event.cancelled_at is not null
     or v_event.kind not in ('nyilt_est', 'kepzes') then
    raise exception 'Ez az esemény nem érhető el.' using errcode = 'P0001', hint = 'EVENT_NOT_FOUND';
  end if;
  -- Az egynapos képzésre jelentkezésenként egy hely foglalható.
  if v_event.kind = 'kepzes' and p_seats <> 1 then
    raise exception 'A tréningre jelentkezésenként egy hely foglalható.' using errcode = 'P0001', hint = 'INVALID_SEATS';
  end if;
  if v_event.members_only or v_event.price_external_huf is null or v_event.price_external_huf <= 0 then
    raise exception 'Erre az alkalomra online nem lehet jelentkezni.' using errcode = 'P0001', hint = 'NOT_PUBLIC_EVENT';
  end if;
  if now() < v_event.registration_opens_at then
    raise exception 'A jelentkezés még nem nyílt meg.' using errcode = 'P0001', hint = 'REGISTRATION_NOT_OPEN';
  end if;
  if now() >= v_event.starts_at
     or (v_event.registration_closes_at is not null and now() >= v_event.registration_closes_at) then
    raise exception 'A jelentkezés erre az alkalomra lezárult.' using errcode = 'P0001', hint = 'REGISTRATION_CLOSED';
  end if;

  -- Lejárt (ki nem fizetett) foglalások felszabadítása.
  update public.event_registrations
     set status = 'cancelled', cancelled_at = now()
   where event_id = v_event.id and status = 'pending_payment' and hold_expires_at <= now();

  -- Ugyanarról a címről csak egy fizetett jelentkezés lehet; egy félbehagyott fizetés
  -- (még tartott hely) helyett újat lehet indítani: a régit felszabadítjuk.
  if exists (
    select 1 from public.event_registrations r
     where r.event_id = v_event.id and r.user_id is null
       and lower(r.guest_email) = v_email and r.status = 'confirmed'
  ) then
    raise exception 'Ezzel az e-mail-címmel már van jelentkezés erre az alkalomra.'
      using errcode = 'P0001', hint = 'ALREADY_REGISTERED';
  end if;
  update public.event_registrations
     set status = 'cancelled', cancelled_at = now(), hold_expires_at = null
   where event_id = v_event.id and user_id is null and lower(guest_email) = v_email and status = 'pending_payment';

  if v_event.capacity is not null then
    select coalesce(sum(r.seats), 0) into v_taken from public.event_registrations r
     where r.event_id = v_event.id and r.status <> 'cancelled';
    if v_taken >= v_event.capacity then
      raise exception 'Erre az alkalomra minden hely betelt.' using errcode = 'P0001', hint = 'EVENT_FULL';
    end if;
    if v_taken + p_seats > v_event.capacity then
      raise exception 'Erre az alkalomra már csak egy hely maradt.' using errcode = 'P0001', hint = 'ONE_SEAT_LEFT';
    end if;
  end if;

  insert into public.event_registrations (
    event_id, user_id, guest_name, guest_email, is_member_seat, price_huf, status, hold_expires_at,
    seats, companion_name, phone, safety_note, health_consent_at
  ) values (
    v_event.id, null, v_name, v_email, false, v_event.price_external_huf * p_seats, 'pending_payment',
    now() + make_interval(mins => v_settings.payment_hold_minutes),
    p_seats, case when p_seats = 2 then v_companion end, v_phone, left(v_health, 1000), now()
  )
  returning * into v_reg;

  return v_reg;
end;
$$;

-- A Nyílt Estek nyilvános listája csak a Nyílt Esteket adja.
create or replace function public.public_open_evenings()
returns table (
  id                  uuid,
  title               text,
  description         text,
  location            text,
  is_online           boolean,
  starts_at           timestamptz,
  ends_at             timestamptz,
  price_external_huf  integer,
  registration_open   boolean,
  seats_left          integer,
  donation_based      boolean
)
language sql
stable
security definer
set search_path = ''
as $$
  select e.id, e.title, e.description, e.location, e.is_online, e.starts_at, e.ends_at,
         e.price_external_huf,
         now() >= e.registration_opens_at
           and (e.registration_closes_at is null or now() < e.registration_closes_at),
         case when e.capacity is null then null
              else greatest(e.capacity - (
                select coalesce(sum(r.seats), 0) from public.event_registrations r
                 where r.event_id = e.id
                   and (r.status = 'confirmed' or (r.status = 'pending_payment' and r.hold_expires_at > now()))
              ), 0)::integer
         end,
         e.donation_based
    from public.events e
   where e.is_published and e.cancelled_at is null
     and not e.members_only and e.price_external_huf is not null
     and e.starts_at > now()
     and e.kind = 'nyilt_est'
   order by e.starts_at
$$;

-- Az egynapos képzések nyilvános listája.
create or replace function public.public_trainings()
returns table (
  id                  uuid,
  title               text,
  description         text,
  location            text,
  is_online           boolean,
  starts_at           timestamptz,
  ends_at             timestamptz,
  price_external_huf  integer,
  registration_open   boolean,
  seats_left          integer,
  donation_based      boolean
)
language sql
stable
security definer
set search_path = ''
as $$
  select e.id, e.title, e.description, e.location, e.is_online, e.starts_at, e.ends_at,
         e.price_external_huf,
         now() >= e.registration_opens_at
           and (e.registration_closes_at is null or now() < e.registration_closes_at),
         case when e.capacity is null then null
              else greatest(e.capacity - (
                select coalesce(sum(r.seats), 0) from public.event_registrations r
                 where r.event_id = e.id
                   and (r.status = 'confirmed' or (r.status = 'pending_payment' and r.hold_expires_at > now()))
              ), 0)::integer
         end,
         e.donation_based
    from public.events e
   where e.is_published and e.cancelled_at is null
     and not e.members_only and e.price_external_huf is not null
     and e.starts_at > now()
     and e.kind = 'kepzes'
   order by e.starts_at
$$;

revoke execute on function public.public_trainings() from public;
grant execute on function public.public_trainings() to anon, authenticated, service_role;

-- Az első képzés (ha még nincs kiírva).
insert into public.events (
  kind, title, description, location, is_online, starts_at, ends_at, capacity, members_only,
  allowed_tiers, requires_retreat_unlock, registration_opens_at, registration_closes_at,
  price_tarsasagi_huf, price_belso_kor_huf, price_external_huf, donation_based, is_published
)
select 'kepzes', 'Bevezetés a Jelenlétbe',
       'Mit hozz magaddal?' || chr(10) || 'Kényelmes ruhát, amelyben nyugodtan tudsz ülni és szabadon lélegezni, jegyzetfüzetet, tollat és vizet.',
       'Udgama ECO Központ, Budapest', false,
       '2027-01-30 09:00:00+01', '2027-01-30 17:00:00+01', 15, false,
       array['tarsasagi', 'belso_kor']::public.membership_tier[], false, now(), '2027-01-29 12:00:00+01',
       29960, 29960, 29960, false, true
 where not exists (select 1 from public.events where kind = 'kepzes' and starts_at::date = date '2027-01-30');

update public.app_settings set terms_version = '2026-12-10', updated_at = now() where id;
