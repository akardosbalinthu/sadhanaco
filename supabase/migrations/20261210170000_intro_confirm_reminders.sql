-- =============================================================================
-- Megerősítési emlékeztetők az ingyenes feliratkozásokhoz (2026. december 10., Bálint kérése)
--   * Aki egy ingyenes programra vagy szolgáltatásra feliratkozott (bevezető, illetve a
--     gyakorlástervezőből vagy az Életmód-térképről a bevezetőre), de a címét nem erősítette
--     meg, összesen 3 emlékeztetőt kap: a feliratkozás után 24, 72 és 168 órával.
--   * Két emlékeztető között legalább 24 óra telik el (a régebbi, függő feliratkozások se
--     kapjanak egymás után több levelet).
--   * Ha a harmadik emlékeztető után 24 órával sincs megerősítve, a feliratkozás törlődik.
--   * Az emlékeztetőket a weboldal küldi (/api/cron/megerosites); óránként az adatbázis
--     ütemezője hívja meg (pg_cron + pg_net), mert a Vercel ingyenes csomagja csak napi
--     ütemezett feladatot enged. A hívás titkos kulcsa a Vaultban keletkezik, és soha nem
--     hagyja el az adatbázist; a végpont az intro_cron_token_ok() függvénnyel ellenőrzi.
-- =============================================================================

alter table public.intro_subscribers
  add column confirm_reminders smallint not null default 0 check (confirm_reminders between 0 and 3),
  add column last_reminder_at timestamptz;

create index intro_subscribers_pending_idx on public.intro_subscribers (confirm_sent_at)
  where confirmed_at is null and unsubscribed_at is null;

-- Újrafeliratkozáskor az emlékeztetők száma is nullázódik (az óra a feliratkozástól indul újra).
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

  update public.intro_subscribers set
    first_name = v_name,
    source = left(p_source, 120),
    privacy_consent_at = now(),
    confirm_token = case when unsubscribed_at is not null then gen_random_uuid() else confirm_token end,
    confirm_sent_at = now(),
    confirmed_at = null,
    unsubscribed_at = null,
    next_step = null,
    next_send_at = null,
    confirm_reminders = 0,
    last_reminder_at = null
  where id = v_row.id
  returning * into v_row;
  return jsonb_build_object('status', 'pending', 'confirm_token', v_row.confirm_token, 'first_name', v_row.first_name);
end;
$$;

-- Az esedékes emlékeztetők lefoglalása: a számláló azonnal nő, így két párhuzamos futás sem
-- küldi el kétszer ugyanazt. Sikertelen küldésnél a weboldal visszaadja (unclaim).
create or replace function public.claim_intro_confirm_reminders(p_limit integer)
returns table (id uuid, email text, first_name text, confirm_token uuid, unsubscribe_token uuid, reminder smallint)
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
    where s.confirmed_at is null
      and s.unsubscribed_at is null
      and s.confirm_sent_at is not null
      and (s.last_reminder_at is null or s.last_reminder_at <= now() - interval '24 hours')
      and (
        (s.confirm_reminders = 0 and s.confirm_sent_at <= now() - interval '24 hours') or
        (s.confirm_reminders = 1 and s.confirm_sent_at <= now() - interval '72 hours') or
        (s.confirm_reminders = 2 and s.confirm_sent_at <= now() - interval '168 hours')
      )
    order by s.confirm_sent_at
    limit greatest(p_limit, 0)
    for update skip locked
  )
  update public.intro_subscribers s
    set confirm_reminders = s.confirm_reminders + 1, last_reminder_at = now()
  from due
  where s.id = due.id
  returning s.id, s.email, s.first_name, s.confirm_token, s.unsubscribe_token, s.confirm_reminders;
end;
$$;

create or replace function public.unclaim_intro_confirm_reminder(p_id uuid, p_reminder smallint)
returns void
language plpgsql security definer
set search_path = ''
as $$
begin
  perform public._require_service_role();
  update public.intro_subscribers
    set confirm_reminders = p_reminder - 1, last_reminder_at = null
  where id = p_id and confirm_reminders = p_reminder and confirmed_at is null;
end;
$$;

-- Törlés: a harmadik emlékeztető után 24 órával sem megerősített feliratkozás.
create or replace function public.purge_unconfirmed_intro()
returns integer
language plpgsql security definer
set search_path = ''
as $$
declare
  v_count integer;
begin
  delete from public.intro_subscribers
  where confirmed_at is null
    and unsubscribed_at is null
    and confirm_reminders >= 3
    and last_reminder_at <= now() - interval '24 hours';
  get diagnostics v_count = row_count;
  return v_count;
end;
$$;

-- Az óránkénti hívás titkos kulcsa: a Vaultban keletkezik, soha nem kerül ki az adatbázisból.
create extension if not exists pg_net with schema extensions;

do $$
begin
  if not exists (select 1 from vault.secrets where name = 'intro_reminder_cron_token') then
    perform vault.create_secret(encode(extensions.gen_random_bytes(32), 'hex'), 'intro_reminder_cron_token',
      'Az óránkénti megerősítési emlékeztető hívásának kulcsa (pg_cron -> /api/cron/megerosites).');
  end if;
end;
$$;

create or replace function public.intro_cron_token_ok(p_token text)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  v_secret text;
begin
  perform public._require_service_role();
  select decrypted_secret into v_secret from vault.decrypted_secrets where name = 'intro_reminder_cron_token';
  return v_secret is not null and p_token is not null and v_secret = p_token;
end;
$$;

revoke execute on function public.claim_intro_confirm_reminders(integer) from public, anon, authenticated;
revoke execute on function public.unclaim_intro_confirm_reminder(uuid, smallint) from public, anon, authenticated;
revoke execute on function public.purge_unconfirmed_intro() from public, anon, authenticated;
revoke execute on function public.intro_cron_token_ok(text) from public, anon, authenticated;
grant execute on function public.claim_intro_confirm_reminders(integer) to service_role;
grant execute on function public.unclaim_intro_confirm_reminder(uuid, smallint) to service_role;
grant execute on function public.intro_cron_token_ok(text) to service_role;

-- Óránként: törlés (az adatbázisban), majd a weboldal kiküldi az esedékes emlékeztetőket.
select cron.schedule('purge-unconfirmed-intro', '9 * * * *', $$select public.purge_unconfirmed_intro()$$);
select cron.schedule(
  'intro-confirm-reminders',
  '11 * * * *',
  $$select net.http_get(
      url := 'https://akardosbalint.hu/api/cron/megerosites',
      headers := jsonb_build_object(
        'Authorization',
        'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'intro_reminder_cron_token')
      ),
      timeout_milliseconds := 60000
    )$$
);
