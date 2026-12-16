-- =============================================================================
-- Biztonsági megerősítés (2026. december 15., SECURITY_AUDIT_REPORT.md, P1–P2)
--
--   H-1  Fizetős helyek lefoglalva tartása ellen: egy eseményen a vendégek függő (fizetésre váró) foglalásai együtt
--        legfeljebb a kapacitás felét tarthatják (guard_pending_guest_holds, TOO_MANY_PENDING).
--   H-2  Meditációs Est értesítési lista: dupla megerősítés (double opt-in). Értesítést csak megerősített cím kap.
--   H-1, H-2, H-4, M-4, M-5  Közös, adatbázisban tárolt kéréskorlát (rate_limit_hit): minden Vercel-példányra
--        egyszerre érvényes, a kulcs a szerveren képzett kivonat (nyers IP-címet és e-mail-címet nem tárolunk).
--   M-2  Stripe: atomi eseményzár (claim_stripe_event), egyedi kulcs a fizetési szándékra (invoices).
--   M-6  A megszűnt tagi funkciók függvényeiről visszavonjuk az `authenticated` futtatási jogát.
--   M-7  Az app_settings csak adminnak olvasható.
--
-- Élesítés: előbb ez a migráció, utána a kód (a kód a rate_limit_hit és a claim_stripe_event függvényt hívja).
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. Közös kéréskorlát
-- -----------------------------------------------------------------------------
create table public.rate_limit_hits (
  bucket        text        not null check (char_length(bucket) between 1 and 60),
  key           text        not null check (char_length(key) between 1 and 128),
  window_start  timestamptz not null,
  hits          integer     not null default 0,
  primary key (bucket, key, window_start)
);
alter table public.rate_limit_hits enable row level security;
alter table public.rate_limit_hits force row level security;
-- Kliens szerepkör semmit nem lát és nem ír (kifejezett tiltó policy); csak a service role és a SECURITY DEFINER függvény éri el.
create policy rate_limit_hits_none on public.rate_limit_hits
  for all to anon, authenticated using (false) with check (false);
revoke all on public.rate_limit_hits from anon, authenticated;
grant all on public.rate_limit_hits to service_role;

-- Rögzít egy találatot, és megmondja, belefér-e a keretbe (true: mehet, false: túllépés).
-- Rögzített időablak (p_window_seconds), atomi növelés; a túllépő kérések is számítanak (a próbálkozás nem nullázza a keretet).
create or replace function public.rate_limit_hit(
  p_bucket text,
  p_key text,
  p_limit integer,
  p_window_seconds integer
)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  v_start timestamptz;
  v_hits  integer;
begin
  perform public._require_service_role();
  if p_limit < 1 or p_window_seconds < 1 or p_window_seconds > 7 * 86400 then
    raise exception 'Érvénytelen korlát.' using errcode = 'P0001', hint = 'INVALID_LIMIT';
  end if;
  v_start := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);
  insert into public.rate_limit_hits as r (bucket, key, window_start, hits)
  values (left(p_bucket, 60), left(p_key, 128), v_start, 1)
  on conflict (bucket, key, window_start) do update set hits = r.hits + 1
  returning hits into v_hits;
  return v_hits <= p_limit;
end;
$$;

create or replace function public.purge_rate_limit_hits()
returns void
language sql security definer
set search_path = ''
as $$
  delete from public.rate_limit_hits where window_start < now() - interval '8 days';
$$;

revoke execute on function public.rate_limit_hit(text, text, integer, integer) from public, anon, authenticated;
revoke execute on function public.purge_rate_limit_hits() from public, anon, authenticated;
grant execute on function public.rate_limit_hit(text, text, integer, integer) to service_role;

select cron.schedule('purge-rate-limit-hits', '37 * * * *', $$select public.purge_rate_limit_hits()$$);

-- -----------------------------------------------------------------------------
-- 2. H-1: a vendégek függő foglalásai együtt legfeljebb a kapacitás felét tarthatják
--    A reserve_open_evening az esemény sorát FOR UPDATE zárolja a beszúrás előtt, így ez az ellenőrzés sorba rendezett.
-- -----------------------------------------------------------------------------
create or replace function public.guard_pending_guest_holds()
returns trigger
language plpgsql security definer
set search_path = ''
as $$
declare
  v_capacity integer;
  v_pending  integer;
begin
  if new.status <> 'pending_payment' or new.user_id is not null then
    return new;
  end if;
  select e.capacity into v_capacity from public.events e where e.id = new.event_id;
  if v_capacity is null then
    return new;
  end if;
  select coalesce(sum(r.seats), 0) into v_pending
    from public.event_registrations r
   where r.event_id = new.event_id
     and r.user_id is null
     and r.status = 'pending_payment'
     and r.hold_expires_at > now()
     and r.id <> new.id;
  if v_pending + coalesce(new.seats, 1) > greatest(2, ceil(v_capacity * 0.5)::integer) then
    raise exception 'Most sokan fizetnek egyszerre erre az alkalomra.' using errcode = 'P0001', hint = 'TOO_MANY_PENDING';
  end if;
  return new;
end;
$$;
revoke execute on function public.guard_pending_guest_holds() from public, anon, authenticated;

create trigger event_registrations_pending_guard
  before insert on public.event_registrations
  for each row execute function public.guard_pending_guest_holds();

-- Lejárt Stripe Checkout (checkout.session.expired): a tartott hely azonnali felszabadítása.
create or replace function public.release_registration_hold(p_registration_id uuid)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
begin
  perform public._require_service_role();
  update public.event_registrations
     set status = 'cancelled', cancelled_at = now(), hold_expires_at = null
   where id = p_registration_id and status = 'pending_payment';
  return found;
end;
$$;
revoke execute on function public.release_registration_hold(uuid) from public, anon, authenticated;
grant execute on function public.release_registration_hold(uuid) to service_role;

-- -----------------------------------------------------------------------------
-- 3. H-2: a Meditációs Est értesítési listája dupla megerősítéssel
-- -----------------------------------------------------------------------------
alter table public.open_evening_waitlist
  add column confirm_token   uuid not null default gen_random_uuid(),
  add column confirm_sent_at timestamptz,
  add column confirmed_at    timestamptz;
alter table public.open_evening_waitlist add constraint open_evening_waitlist_confirm_token_key unique (confirm_token);

-- A korábbi feliratkozók egy üdvözlő levelet kaptak leiratkozó linkkel; Bálint döntéséig megerősítettnek számítanak
-- (a 2026. december 15. előtti állapot változatlan marad, új cím csak megerősítéssel kerül a listára).
update public.open_evening_waitlist set confirmed_at = created_at where confirmed_at is null;

-- Állapot: pending (megerősítő levelet kell küldeni: confirm_token), already (megerősített, aktív),
-- throttled (10 percen belül már ment megerősítő levél erre a címre; nem küldünk újat).
create or replace function public.subscribe_open_evening_waitlist(
  p_email text,
  p_first_name text,
  p_source text,
  p_consent boolean
)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_name text := btrim(coalesce(p_first_name, ''));
  v_row public.open_evening_waitlist;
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

  select * into v_row from public.open_evening_waitlist where email = v_email for update;

  if not found then
    insert into public.open_evening_waitlist (email, first_name, source, privacy_consent_at, confirm_sent_at)
    values (v_email, v_name, left(p_source, 120), now(), now())
    returning * into v_row;
    return jsonb_build_object('status', 'pending', 'confirm_token', v_row.confirm_token, 'first_name', v_row.first_name);
  end if;

  if v_row.unsubscribed_at is null and v_row.confirmed_at is not null then
    return jsonb_build_object('status', 'already');
  end if;

  if v_row.confirm_sent_at is not null and v_row.confirm_sent_at > now() - interval '10 minutes' then
    return jsonb_build_object('status', 'throttled');
  end if;

  -- Meg nem erősített vagy korábban leiratkozott cím: új megerősítő token; a név és a forrás csak a megerősítéskor
  -- számít véglegesnek (a korábbi feliratkozó adatait idegen nem írhatja felül megerősítés nélkül).
  update public.open_evening_waitlist set
    first_name = case when confirmed_at is null then v_name else first_name end,
    source = case when confirmed_at is null then left(p_source, 120) else source end,
    privacy_consent_at = now(),
    confirm_token = gen_random_uuid(),
    confirm_sent_at = now(),
    confirmed_at = null,
    unsubscribe_token = gen_random_uuid(),
    unsubscribed_at = null
  where id = v_row.id
  returning * into v_row;
  return jsonb_build_object('status', 'pending', 'confirm_token', v_row.confirm_token, 'first_name', v_row.first_name);
end;
$$;

-- Megerősítés a levélben kapott linkről (gombnyomással, POST). Állapot: confirmed, already, invalid.
create or replace function public.confirm_open_evening_waitlist(p_token uuid)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_row public.open_evening_waitlist;
begin
  perform public._require_service_role();
  select * into v_row from public.open_evening_waitlist where confirm_token = p_token for update;
  if not found or v_row.unsubscribed_at is not null then
    return jsonb_build_object('status', 'invalid');
  end if;
  if v_row.confirmed_at is not null then
    return jsonb_build_object('status', 'already', 'first_name', v_row.first_name);
  end if;
  if v_row.confirm_sent_at < now() - interval '7 days' then
    return jsonb_build_object('status', 'invalid');
  end if;
  update public.open_evening_waitlist set confirmed_at = now() where id = v_row.id returning * into v_row;
  return jsonb_build_object('status', 'confirmed', 'email', v_row.email, 'first_name', v_row.first_name,
                            'unsubscribe_token', v_row.unsubscribe_token);
end;
$$;

-- Új Meditációs Est: csak megerősített, nem leiratkozott címzettek.
create or replace function public.claim_open_evening_waitlist(p_event uuid)
returns table (email text, first_name text, unsubscribe_token uuid)
language plpgsql security definer
set search_path = ''
as $$
begin
  perform public._require_service_role();
  update public.events set waitlist_notified_at = now()
   where id = p_event and waitlist_notified_at is null and kind = 'nyilt_est'
     and is_published and cancelled_at is null;
  if not found then
    return;
  end if;
  return query
    update public.open_evening_waitlist w set last_notified_at = now()
     where w.unsubscribed_at is null and w.confirmed_at is not null
    returning w.email, w.first_name, w.unsubscribe_token;
end;
$$;

-- Megőrzés: a meg nem erősített feliratkozás 7 nap után törlődik.
create or replace function public.purge_open_evening_waitlist()
returns void
language sql security definer
set search_path = ''
as $$
  delete from public.open_evening_waitlist
  where (unsubscribed_at is not null and unsubscribed_at < now() - interval '30 days')
     or (confirmed_at is null and coalesce(confirm_sent_at, created_at) < now() - interval '7 days')
     or created_at < now() - interval '2 years';
$$;

revoke execute on function public.confirm_open_evening_waitlist(uuid) from public, anon, authenticated;
grant execute on function public.confirm_open_evening_waitlist(uuid) to service_role;
revoke execute on function public.subscribe_open_evening_waitlist(text, text, text, boolean) from public, anon, authenticated;
grant execute on function public.subscribe_open_evening_waitlist(text, text, text, boolean) to service_role;
revoke execute on function public.claim_open_evening_waitlist(uuid) from public, anon, authenticated;
grant execute on function public.claim_open_evening_waitlist(uuid) to service_role;
revoke execute on function public.purge_open_evening_waitlist() from public, anon, authenticated;

-- -----------------------------------------------------------------------------
-- 4. M-2: Stripe-események atomi zárolása és egyedi fizetési szándék a számlatételeken
-- -----------------------------------------------------------------------------
alter table public.stripe_events add column locked_at timestamptz;

-- Állapot: claimed (ez a kérés dolgozza fel), duplicate (már feldolgozva), busy (egy másik kérés épp dolgozik rajta;
-- a webhook ilyenkor nem 2xx választ ad, a Stripe később újrapróbálja). Az 5 percnél régebbi zár elavultnak számít.
create or replace function public.claim_stripe_event(p_id text, p_type text, p_payload jsonb)
returns text
language plpgsql security definer
set search_path = ''
as $$
declare
  v_row public.stripe_events;
begin
  perform public._require_service_role();
  insert into public.stripe_events (id, type, payload) values (p_id, p_type, p_payload)
  on conflict (id) do nothing;
  select * into v_row from public.stripe_events where id = p_id for update;
  if v_row.processed_at is not null then
    return 'duplicate';
  end if;
  if v_row.locked_at is not null and v_row.locked_at > now() - interval '5 minutes' then
    return 'busy';
  end if;
  update public.stripe_events set locked_at = now() where id = p_id;
  return 'claimed';
end;
$$;

create or replace function public.finish_stripe_event(p_id text, p_error text)
returns void
language plpgsql security definer
set search_path = ''
as $$
begin
  perform public._require_service_role();
  if p_error is null then
    update public.stripe_events set processed_at = now(), error = null, locked_at = null where id = p_id;
  else
    update public.stripe_events set error = left(p_error, 2000), locked_at = null where id = p_id;
  end if;
end;
$$;

revoke execute on function public.claim_stripe_event(text, text, jsonb) from public, anon, authenticated;
revoke execute on function public.finish_stripe_event(text, text) from public, anon, authenticated;
grant execute on function public.claim_stripe_event(text, text, jsonb) to service_role;
grant execute on function public.finish_stripe_event(text, text) to service_role;

-- Ugyanarra a fizetési szándékra (payment intent) csak egy számlatétel lehet. Ha már van ismétlődés, a migráció
-- megáll (kézi tisztázás kell, számlasort automatikusan nem törlünk).
do $$
begin
  if exists (
    select 1 from public.invoices where stripe_payment_intent_id is not null
     group by stripe_payment_intent_id having count(*) > 1
  ) then
    raise exception 'Az invoices táblában ismétlődő stripe_payment_intent_id van; előbb kézzel tisztázandó.';
  end if;
end $$;
-- Teljes (nem részleges) egyedi megszorítás, hogy a PostgREST `on_conflict=stripe_payment_intent_id` upsertje
-- használhassa; a NULL értékek nem ütköznek egymással, így a payment intent nélküli tételekre nincs hatása.
alter table public.invoices add constraint invoices_payment_intent_uniq unique (stripe_payment_intent_id);

-- -----------------------------------------------------------------------------
-- 5. M-7: az app_settings csak adminnak olvasható
-- -----------------------------------------------------------------------------
drop policy app_settings_select on public.app_settings;
create policy app_settings_select on public.app_settings
  for select to authenticated using (public.is_admin());

-- -----------------------------------------------------------------------------
-- 6. M-6: a megszűnt tagi funkciók (közösség, tananyag, egyéni program, Kedves Üzenet, túrák, ranglista) függvényeit
--    bejelentkezett felhasználó sem hívhatja. Megmaradnak: az RLS-policykban használt segédfüggvények
--    (is_admin, is_superadmin, has_member_access, can_access_lesson, can_access_stage), a nyilvános esemény-listák
--    és az admin felület által hívott függvények (admin_site_stats, admin_site_live, followup_recipient_count).
-- -----------------------------------------------------------------------------
do $$
declare
  v_keep constant text[] := array[
    'is_admin', 'is_superadmin', 'has_member_access', 'can_access_lesson', 'can_access_stage',
    'public_open_evenings', 'public_trainings',
    'admin_site_stats', 'admin_site_live', 'followup_recipient_count'
  ];
  v_fn regprocedure;
begin
  for v_fn in
    select p.oid::regprocedure
      from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'public'
       and p.prokind = 'f'
       and not (p.proname = any (v_keep))
       and has_function_privilege('authenticated', p.oid, 'execute')
  loop
    execute format('revoke execute on function %s from public, anon, authenticated', v_fn);
    -- A szerveroldal (service role) változatlanul hívhatja (például revenue_region_for a Stripe webhookban).
    execute format('grant execute on function %s to service_role', v_fn);
  end loop;
end $$;
