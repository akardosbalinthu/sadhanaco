-- =============================================================================
-- 028 — Ingyenes, 14 napos e-mailes bevezető (2026. december 5.)
--   * A weboldal feliratkozási űrlapja: keresztnév + e-mail-cím + hozzájárulás.
--   * Kétlépcsős feliratkozás (double opt-in): a levelek csak a megerősítő link
--     megnyitása után indulnak.
--   * Ütemezés: az 1. levél a megerősítéskor, utána kétnaponta (2., 4., … 14. nap);
--     a kiküldést a weboldal napi ütemezett feladata végzi (/api/cron/bevezeto).
--   * Megőrzés: a meg nem erősített feliratkozás 30 nap, a leiratkozott adat a
--     leiratkozás után 30 nap múlva, a sorozat végén az utolsó levél után 30 nappal törlődik.
--   A weboldal service role-lal, RPC-n át ír; admin olvashatja.
-- =============================================================================

create table public.intro_subscribers (
  id                  uuid primary key default gen_random_uuid(),
  created_at          timestamptz not null default now(),
  email               text not null unique check (email = lower(email) and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  first_name          text not null check (char_length(btrim(first_name)) between 1 and 60),
  source              text check (source is null or char_length(source) <= 120),
  privacy_consent_at  timestamptz not null,
  confirm_token       uuid not null default gen_random_uuid() unique,
  confirm_sent_at     timestamptz,
  confirmed_at        timestamptz,
  unsubscribe_token   uuid not null default gen_random_uuid() unique,
  unsubscribed_at     timestamptz,
  -- a következő kiküldendő levél sorszáma (1–8) és ideje; null: nincs több levél
  next_step           integer check (next_step is null or next_step between 1 and 8),
  next_send_at        timestamptz,
  last_sent_at        timestamptz
);
create index intro_subscribers_due_idx on public.intro_subscribers (next_send_at)
  where confirmed_at is not null and unsubscribed_at is null and next_send_at is not null;

alter table public.intro_subscribers enable row level security;
alter table public.intro_subscribers force row level security;
create policy intro_subscribers_admin on public.intro_subscribers
  for select to authenticated using (public.is_admin());
grant select on public.intro_subscribers to authenticated;
grant all on public.intro_subscribers to service_role;

-- Feliratkozás. Állapot: pending (megerősítő levelet kell küldeni), already (már aktív
-- feliratkozó, nincs teendő), throttled (2 percen belül már ment megerősítő levél).
create or replace function public.subscribe_intro(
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
  v_row public.intro_subscribers;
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

  select * into v_row from public.intro_subscribers where email = v_email for update;

  if not found then
    insert into public.intro_subscribers (email, first_name, source, privacy_consent_at, confirm_sent_at)
    values (v_email, v_name, left(p_source, 120), now(), now())
    returning * into v_row;
    return jsonb_build_object('status', 'pending', 'confirm_token', v_row.confirm_token, 'first_name', v_row.first_name);
  end if;

  if v_row.confirmed_at is not null and v_row.unsubscribed_at is null then
    return jsonb_build_object('status', 'already');
  end if;

  if v_row.unsubscribed_at is null and v_row.confirm_sent_at > now() - interval '2 minutes' then
    return jsonb_build_object('status', 'throttled');
  end if;

  -- Meg nem erősített vagy korábban leiratkozott: újraindul, új megerősítő linkkel.
  update public.intro_subscribers set
    first_name = v_name,
    source = left(p_source, 120),
    privacy_consent_at = now(),
    confirm_token = case when unsubscribed_at is not null then gen_random_uuid() else confirm_token end,
    confirm_sent_at = now(),
    confirmed_at = null,
    unsubscribed_at = null,
    next_step = null,
    next_send_at = null
  where id = v_row.id
  returning * into v_row;
  return jsonb_build_object('status', 'pending', 'confirm_token', v_row.confirm_token, 'first_name', v_row.first_name);
end;
$$;

-- Megerősítés a levélben kapott linkkel: elindul a sorozat. Az 1. levelet a megerősítő oldal
-- azonnal elküldi, ezért itt rögtön le is foglaljuk (a következő a 2. levél, 2 nap múlva).
-- Ütemezés: az n. levél a megerősítés után (n-1)*2 nappal esedékes (1., 2., 4., … 14. nap).
create or replace function public.confirm_intro(p_token uuid)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_row public.intro_subscribers;
begin
  perform public._require_service_role();
  select * into v_row from public.intro_subscribers where confirm_token = p_token for update;
  if not found or v_row.unsubscribed_at is not null then
    return jsonb_build_object('status', 'invalid');
  end if;
  if v_row.confirmed_at is not null then
    return jsonb_build_object('status', 'already', 'first_name', v_row.first_name);
  end if;
  update public.intro_subscribers
    set confirmed_at = now(), next_step = 2, next_send_at = now() + interval '2 days', last_sent_at = now()
  where id = v_row.id
  returning * into v_row;
  return jsonb_build_object(
    'status', 'confirmed',
    'id', v_row.id,
    'email', v_row.email,
    'first_name', v_row.first_name,
    'unsubscribe_token', v_row.unsubscribe_token
  );
end;
$$;

-- A kiküldő (napi ütemezett feladat) lefoglalja az esedékes leveleket: a soron következő
-- lépés azonnal továbblép, így két párhuzamos futás sem küldi el kétszer ugyanazt.
-- p_horizon: ennyivel előbb is esedékesnek számít (napi futásnál ne csússzon egy teljes napot).
create or replace function public.claim_intro_due(p_limit integer, p_horizon interval)
returns table (id uuid, email text, first_name text, step integer, unsubscribe_token uuid)
language plpgsql security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  perform public._require_service_role();
  return query
  with due as (
    select s.id
    from public.intro_subscribers s
    where s.confirmed_at is not null and s.unsubscribed_at is null
      and s.next_step is not null and s.next_send_at <= now() + p_horizon
    order by s.next_send_at
    limit greatest(p_limit, 0)
    for update skip locked
  )
  update public.intro_subscribers s set
    next_step = case when s.next_step >= 8 then null else s.next_step + 1 end,
    next_send_at = case when s.next_step >= 8 then null else s.confirmed_at + make_interval(days => s.next_step * 2) end,
    last_sent_at = now()
  from due
  where s.id = due.id
  returning s.id, s.email, s.first_name,
    -- a most kiküldendő lépés (a frissítés előtti érték)
    coalesce(s.next_step - 1, 8), s.unsubscribe_token;
end;
$$;

-- Sikertelen küldés: a lépés visszaáll, és a következő futáskor újra próbálkozunk.
create or replace function public.intro_retry(p_id uuid, p_step integer)
returns void
language sql security definer
set search_path = ''
as $$
  update public.intro_subscribers
    set next_step = p_step, next_send_at = now()
  where id = p_id and unsubscribed_at is null and p_step between 1 and 8;
$$;

-- Leiratkozás a levelek alján lévő linkkel.
create or replace function public.unsubscribe_intro(p_token uuid)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
begin
  perform public._require_service_role();
  update public.intro_subscribers
    set unsubscribed_at = coalesce(unsubscribed_at, now()), next_step = null, next_send_at = null
  where unsubscribe_token = p_token;
  return found;
end;
$$;

-- Automatikus törlés: meg nem erősített feliratkozás 30 nap, leiratkozás után 30 nap,
-- a sorozat végén (az utolsó levél után) 30 nap.
create or replace function public.purge_intro_subscribers()
returns void
language sql security definer
set search_path = ''
as $$
  delete from public.intro_subscribers
  where (confirmed_at is null and created_at < now() - interval '30 days')
     or (unsubscribed_at is not null and unsubscribed_at < now() - interval '30 days')
     or (confirmed_at is not null and next_step is null and last_sent_at < now() - interval '30 days');
$$;

revoke execute on function public.subscribe_intro(text, text, text, boolean) from public, anon, authenticated;
revoke execute on function public.confirm_intro(uuid) from public, anon, authenticated;
revoke execute on function public.unsubscribe_intro(uuid) from public, anon, authenticated;
revoke execute on function public.purge_intro_subscribers() from public, anon, authenticated;
revoke execute on function public.claim_intro_due(integer, interval) from public, anon, authenticated;
revoke execute on function public.intro_retry(uuid, integer) from public, anon, authenticated;
grant execute on function public.subscribe_intro(text, text, text, boolean) to service_role;
grant execute on function public.confirm_intro(uuid) to service_role;
grant execute on function public.unsubscribe_intro(uuid) to service_role;
grant execute on function public.claim_intro_due(integer, interval) to service_role;
grant execute on function public.intro_retry(uuid, integer) to service_role;

select cron.schedule('purge-intro-subscribers', '17 4 * * *', $$select public.purge_intro_subscribers()$$);
