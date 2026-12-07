-- =============================================================================
-- 029 — Nyílt Est értesítési lista (2026. december 7.)
--   * A /nyilt-estek oldal űrlapja: keresztnév + e-mail-cím + hozzájárulás. Akkor
--     jelenik meg, amikor nincs meghirdetett alkalom (és a lista alatt akkor is, ha van).
--   * Amikor az admin közzétesz egy új Nyílt Estet, a listán szereplők egyszer
--     e-mailt kapnak róla (claim_open_evening_waitlist, eseményenként egyszer).
--   * Minden levélben leiratkozó link (unsubscribe_token).
--   * Megőrzés: a leiratkozott adat 30 nap után, minden más 2 év után törlődik.
--   A weboldal service role-lal, RPC-n át ír; admin olvashatja.
-- =============================================================================

create table public.open_evening_waitlist (
  id                  uuid primary key default gen_random_uuid(),
  created_at          timestamptz not null default now(),
  email               text not null unique check (email = lower(email) and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  first_name          text not null check (char_length(btrim(first_name)) between 1 and 60),
  source              text check (source is null or char_length(source) <= 120),
  privacy_consent_at  timestamptz not null,
  unsubscribe_token   uuid not null default gen_random_uuid() unique,
  unsubscribed_at     timestamptz,
  last_notified_at    timestamptz
);

alter table public.open_evening_waitlist enable row level security;
alter table public.open_evening_waitlist force row level security;
create policy open_evening_waitlist_admin on public.open_evening_waitlist
  for select to authenticated using (public.is_admin());
grant select on public.open_evening_waitlist to authenticated;
grant all on public.open_evening_waitlist to service_role;

-- Eseményenként egyszer megy ki az értesítés a listára.
alter table public.events add column waitlist_notified_at timestamptz;
-- A már közzétett alkalmakról nem küldünk utólag levelet.
update public.events set waitlist_notified_at = now() where is_published;

-- Feliratkozás. Állapot: new (új feliratkozó, üdvözlő levelet kell küldeni), already (már a listán van).
-- Korábban leiratkozott cím újra feliratkozhat (új leiratkozó tokennel), ez is new.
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
    insert into public.open_evening_waitlist (email, first_name, source, privacy_consent_at)
    values (v_email, v_name, left(p_source, 120), now())
    returning * into v_row;
    return jsonb_build_object('status', 'new', 'unsubscribe_token', v_row.unsubscribe_token, 'first_name', v_row.first_name);
  end if;

  if v_row.unsubscribed_at is null then
    return jsonb_build_object('status', 'already');
  end if;

  update public.open_evening_waitlist set
    first_name = v_name,
    source = left(p_source, 120),
    privacy_consent_at = now(),
    unsubscribe_token = gen_random_uuid(),
    unsubscribed_at = null
  where id = v_row.id
  returning * into v_row;
  return jsonb_build_object('status', 'new', 'unsubscribe_token', v_row.unsubscribe_token, 'first_name', v_row.first_name);
end;
$$;

-- Leiratkozás a levelekben kapott linkkel.
create or replace function public.unsubscribe_open_evening_waitlist(p_token uuid)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
begin
  perform public._require_service_role();
  update public.open_evening_waitlist set unsubscribed_at = now()
   where unsubscribe_token = p_token and unsubscribed_at is null;
  return found;
end;
$$;

-- Új Nyílt Est közzététele: eseményenként egyszer lefoglalja az értesítést, és visszaadja a címzetteket.
-- Ha az eseményről már ment értesítés (vagy nem közzétett Nyílt Est), üres listát ad.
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
     where w.unsubscribed_at is null
    returning w.email, w.first_name, w.unsubscribe_token;
end;
$$;

create or replace function public.purge_open_evening_waitlist()
returns void
language sql security definer
set search_path = ''
as $$
  delete from public.open_evening_waitlist
  where (unsubscribed_at is not null and unsubscribed_at < now() - interval '30 days')
     or created_at < now() - interval '2 years';
$$;

revoke execute on function public.subscribe_open_evening_waitlist(text, text, text, boolean) from public, anon, authenticated;
revoke execute on function public.unsubscribe_open_evening_waitlist(uuid) from public, anon, authenticated;
revoke execute on function public.claim_open_evening_waitlist(uuid) from public, anon, authenticated;
revoke execute on function public.purge_open_evening_waitlist() from public, anon, authenticated;
grant execute on function public.subscribe_open_evening_waitlist(text, text, text, boolean) to service_role;
grant execute on function public.unsubscribe_open_evening_waitlist(uuid) to service_role;
grant execute on function public.claim_open_evening_waitlist(uuid) to service_role;

select cron.schedule('purge-open-evening-waitlist', '27 4 * * *', $$select public.purge_open_evening_waitlist()$$);
