-- =============================================================================
-- 030 — Fizetős Nyílt Estek (2026. december 7.; januártól érvényes)
--   * A részvétel díja egyszeri 3 470 Ft / fő, online, Stripe-on fizetve.
--   * Egy fizetéssel legfeljebb két jegy (a jelentkező + egy kísérő): event_registrations.seats.
--     Minden helyszámítás a seats összegével dolgozik (sum(seats)), nem a sorok számával.
--   * reserve_open_evening: egyetlen atomi lépésben tartja a helyet (fizetésig, payment_hold_minutes),
--     és rögzíti a Google-űrlapba szánt adatokat (telefonszám, kísérő, egészségi megjegyzés).
--     Bálint Google-űrlapjába csak a sikeresen fizetett jelentkezés kerül (a Stripe webhook után):
--     form_forwarded_at és confirmation_sent_at jelzi, hogy a továbbítás és a visszaigazolás megtörtént.
--   * Az adatok az esemény után 30 nappal törlődnek (purge_registration_details, kísérő neve is).
--   * Elállási jog: szabadidős szolgáltatás meghatározott időpontban (45/2014. Korm. rendelet
--     29. § (1) l)), ezért nincs; a jegy átadható. A tudomásulvétel a purchase_consents táblában.
-- =============================================================================

alter table public.event_registrations
  add column seats                smallint not null default 1 check (seats between 1 and 2),
  add column companion_name       text check (companion_name is null or char_length(companion_name) between 2 and 120),
  add column form_forwarded_at    timestamptz,
  add column confirmation_sent_at timestamptz;

alter table public.purchase_consents drop constraint purchase_consents_consent_kind_check;
alter table public.purchase_consents add constraint purchase_consents_consent_kind_check
  check (consent_kind in ('immediate_performance_withdrawal_waiver', 'program_early_start', 'date_bound_event_no_withdrawal'));

update public.price_catalog
   set amount_huf = 3470, label = 'Nyílt Meditációs Est részvételi díja', updated_at = now()
 where code = 'nyilt_est_kulsos';

-- -----------------------------------------------------------------------------
-- Helyfoglalás fizetésig (csak service_role)
-- -----------------------------------------------------------------------------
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
  if not found or not v_event.is_published or v_event.cancelled_at is not null or v_event.kind <> 'nyilt_est' then
    raise exception 'Ez az esemény nem érhető el.' using errcode = 'P0001', hint = 'EVENT_NOT_FOUND';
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

-- A régi (egyhelyes) vendégfoglalás is a helyek összegével számol.
create or replace function public.reserve_guest_seat(
  p_event_id    uuid,
  p_guest_name  text,
  p_guest_email text
)
returns public.event_registrations
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_settings public.app_settings;
  v_event    public.events;
  v_email    text := lower(btrim(p_guest_email));
  v_taken    integer;
  v_reg      public.event_registrations;
  v_price    integer;
begin
  if coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'Csak szerveroldalról hívható.' using errcode = '42501', hint = 'FORBIDDEN';
  end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or nullif(btrim(p_guest_name), '') is null then
    raise exception 'Adj meg nevet és érvényes e-mail-címet.' using errcode = 'P0001', hint = 'INVALID_GUEST';
  end if;

  select * into strict v_settings from public.app_settings where id;

  select * into v_event from public.events where id = p_event_id for update;
  if not found or not v_event.is_published or v_event.cancelled_at is not null then
    raise exception 'Ez az esemény nem érhető el.' using errcode = 'P0001', hint = 'EVENT_NOT_FOUND';
  end if;
  if v_event.members_only or v_event.price_external_huf is null then
    raise exception 'Erre az alkalomra csak tagok jelentkezhetnek.' using errcode = 'P0001', hint = 'NOT_PUBLIC_EVENT';
  end if;
  if now() < v_event.registration_opens_at then
    raise exception 'A jelentkezés még nem nyílt meg.' using errcode = 'P0001', hint = 'REGISTRATION_NOT_OPEN';
  end if;
  if now() >= v_event.starts_at
     or (v_event.registration_closes_at is not null and now() >= v_event.registration_closes_at) then
    raise exception 'A jelentkezés erre az alkalomra lezárult.' using errcode = 'P0001', hint = 'REGISTRATION_CLOSED';
  end if;

  update public.event_registrations
     set status = 'cancelled', cancelled_at = now()
   where event_id = v_event.id and status = 'pending_payment' and hold_expires_at <= now();

  if exists (
    select 1 from public.event_registrations r
     where r.event_id = v_event.id and r.user_id is null
       and lower(r.guest_email) = v_email and r.status <> 'cancelled'
  ) then
    raise exception 'Ezzel az e-mail-címmel már van jelentkezés erre az alkalomra.'
      using errcode = 'P0001', hint = 'ALREADY_REGISTERED';
  end if;

  if v_event.capacity is not null then
    select coalesce(sum(r.seats), 0) into v_taken from public.event_registrations r
     where r.event_id = v_event.id and r.status <> 'cancelled';
    if v_taken >= v_event.capacity then
      raise exception 'Erre az alkalomra minden hely betelt.' using errcode = 'P0001', hint = 'EVENT_FULL';
    end if;
  end if;

  v_price := v_event.price_external_huf;

  insert into public.event_registrations (
    event_id, user_id, guest_name, guest_email, is_member_seat, price_huf, status, hold_expires_at
  ) values (
    v_event.id, null, btrim(p_guest_name), v_email, false, v_price,
    case when v_price = 0 then 'confirmed' else 'pending_payment' end::public.registration_status,
    case when v_price = 0 then null
         else now() + make_interval(mins => v_settings.payment_hold_minutes) end
  )
  returning * into v_reg;

  return v_reg;
end;
$$;

-- Sikeres fizetés után (Stripe webhook): idempotens; túlfoglalásnál admin-értesítés.
create or replace function public.confirm_registration_payment(p_registration_id uuid)
returns public.event_registrations
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_reg   public.event_registrations;
  v_event public.events;
  v_taken integer;
begin
  if coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'Csak szerveroldalról hívható.' using errcode = '42501', hint = 'FORBIDDEN';
  end if;

  select r.* into v_reg from public.event_registrations r where r.id = p_registration_id;
  if not found then
    raise exception 'A foglalás nem található.' using errcode = 'P0001', hint = 'REGISTRATION_NOT_FOUND';
  end if;
  select * into v_event from public.events where id = v_reg.event_id for update;
  select * into v_reg from public.event_registrations where id = p_registration_id for update;

  if v_reg.status = 'confirmed' then
    return v_reg;
  end if;

  update public.event_registrations
     set status = 'confirmed', hold_expires_at = null, cancelled_at = null
   where id = v_reg.id
  returning * into v_reg;

  if v_event.capacity is not null then
    select coalesce(sum(r.seats), 0) into v_taken from public.event_registrations r
     where r.event_id = v_event.id and r.status <> 'cancelled';
    if v_taken > v_event.capacity then
      insert into public.admin_notifications (kind, payload)
      values ('overbooking', jsonb_build_object('event_id', v_event.id, 'registration_id', v_reg.id,
        'capacity', v_event.capacity, 'taken', v_taken));
    end if;
  end if;

  return v_reg;
end;
$$;

-- A nyilvános lista szabad helyei is a helyek összegéből.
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
   order by e.starts_at
$$;

-- Az esemény után 30 nappal a kísérő neve is törlődik.
create or replace function public.purge_registration_details()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_count integer;
begin
  update public.event_registrations r
     set phone = null, safety_note = null, companion_name = null, details_purged_at = now()
    from public.events e
   where e.id = r.event_id
     and e.starts_at < now() - interval '30 days'
     and (r.phone is not null or r.safety_note is not null or r.companion_name is not null);
  get diagnostics v_count = row_count;
  return v_count;
end;
$$;

revoke execute on function public.reserve_open_evening(uuid, text, text, integer, text, text, text, boolean) from public, anon, authenticated;
grant execute on function public.reserve_open_evening(uuid, text, text, integer, text, text, text, boolean) to service_role;
update public.app_settings set terms_version = '2026-12-07', updated_at = now() where id;
