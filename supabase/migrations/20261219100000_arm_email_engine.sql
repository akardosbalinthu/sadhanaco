-- =============================================================================
-- E-mail marketing infrastruktúra az AutoResponder Madness (ARM 3.0) elvei szerint (2026. december 19., Bálint kérése).
--
--  1. Egyetlen lista: az `intro_subscribers` a központi névjegyzék (minden forrásból). Új oszlopok: van-e kért
--     bevezető (`intro_requested`), a fő sorozat változata (`sos_version`: 1 = a régi 16 levél, 2 = a Main SOS
--     14 levele), állapot (`status`: active / inactive) és az utolsó aktivitás (`last_engaged_at`).
--  2. Egységes hozzájárulás: a `marketing_consent_at` az egyetlen hozzájárulás a bevezető utáni levelekhez, minden
--     űrlapon ugyanazzal a szöveggel. A forrását a `marketing_consent_source` őrzi.
--  3. Viselkedésalapú tagek (`subscriber_tags`): forrás (src:), érdeklődés (int:), jelentkezés (hr:), aktivitás
--     (engaged:), állapot (status:).
--  4. Sorozatmotor (`sequence_enrollments`, `sequence_sends`): mellékszálak (sub-SOS), eseménybevezető triádok és az
--     újraaktiváló sorozat. A Main SOS a bevezető meglévő, bevált ütemezőjén megy (claim_intro_due), változattal.
--     Szabály: címzettenként naponta legfeljebb egy levél, és amíg a fő sorozat fut, más sorozat nem küld.
--  5. Link trigger (`link_clicks`): a saját, aláírt átirányító linkek kattintásai, gyanús (robot) jelöléssel.
--  6. A Meditációs Est értesítési listája beolvad a központi listába (int:est tag); a régi RPC-nevek megmaradnak,
--     de a központi listán dolgoznak, így a hívó kód és a régi linkek nem törnek el.
--  7. Lista-higiénia: 90 nap aktivitás nélkül kétleveles újraaktiválás, utána inaktív állapot (nem kap levelet).
-- A weboldal service role-lal, RPC-n át ír; az admin olvashat.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. Központi lista: új oszlopok
-- -----------------------------------------------------------------------------
alter table public.intro_subscribers
  add column if not exists intro_requested boolean not null default true,
  add column if not exists sos_version smallint not null default 1 check (sos_version in (1, 2)),
  add column if not exists status text not null default 'active' check (status in ('active', 'inactive')),
  add column if not exists inactive_at timestamptz,
  add column if not exists last_engaged_at timestamptz;

-- A forrás hosszabb is lehet (több űrlap azonosítója), a régi korlát marad.
create index if not exists intro_subscribers_engaged_idx on public.intro_subscribers (last_engaged_at);

-- Eddigi aktivitás a bevezető kiküldési naplójából (megnyitás, kattintás).
update public.intro_subscribers s
   set last_engaged_at = x.at
  from (
    select subscriber_id, max(greatest(coalesce(opened_at, '-infinity'), coalesce(clicked_at, '-infinity'))) as at
      from public.intro_sends
     where subscriber_id is not null and (opened_at is not null or clicked_at is not null)
     group by subscriber_id
  ) x
 where x.subscriber_id = s.id and s.last_engaged_at is null;

-- -----------------------------------------------------------------------------
-- 2. Tagek
-- -----------------------------------------------------------------------------
create table public.subscriber_tags (
  subscriber_id uuid not null references public.intro_subscribers(id) on delete cascade,
  tag           text not null check (tag ~ '^(src|int|hr|engaged|status):[a-z0-9_-]{1,60}$'),
  first_at      timestamptz not null default now(),
  last_at       timestamptz not null default now(),
  hits          integer not null default 1 check (hits >= 1),
  via           text check (via is null or char_length(via) <= 80),
  primary key (subscriber_id, tag)
);
create index subscriber_tags_tag_idx on public.subscriber_tags (tag);

alter table public.subscriber_tags enable row level security;
alter table public.subscriber_tags force row level security;
create policy subscriber_tags_admin on public.subscriber_tags for select to authenticated using (public.is_admin());
grant select on public.subscriber_tags to authenticated;
grant all on public.subscriber_tags to service_role;

-- Forrás-tag az űrlap útvonalából: az első útvonalszakasz, néhány ismert névvel.
create or replace function public._arm_source_tag(p_source text)
returns text
language sql immutable
set search_path = ''
as $$
  select 'src:' || case
    when p_source is null or btrim(p_source) = '' then 'ismeretlen'
    when p_source ~ '^/asanak/tervezo' then 'tervezo'
    when p_source ~ '^/eletmod-terkep' then 'terkep'
    when p_source ~ '^/(nyilt-estek|elo-esemenyek)' then 'esemenyek'
    when p_source ~ '^/(#|$|\?)' or p_source = '/' then 'fooldal'
    when p_source ~ '^/[a-z0-9-]+' then left(substring(p_source from '^/([a-z0-9-]+)'), 60)
    when p_source ~ '^[a-z0-9_-]{1,60}$' then p_source
    else 'egyeb'
  end;
$$;
revoke execute on function public._arm_source_tag(text) from public, anon, authenticated;

-- Tag hozzáadása (ismétlésnél a darabszám és az utolsó időpont nő). Az érdeklődés, a jelentkezés és az aktivitás
-- jelzése egyben aktivitásnak is számít (újra aktívvá teszi az inaktív címet).
create or replace function public.tag_subscriber(p_subscriber uuid, p_tag text, p_via text default null)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare v_new boolean;
begin
  perform public._require_service_role();
  insert into public.subscriber_tags (subscriber_id, tag, via)
  values (p_subscriber, p_tag, left(p_via, 80))
  on conflict (subscriber_id, tag) do update
    set last_at = now(), hits = public.subscriber_tags.hits + 1
  returning (xmax = 0) into v_new;
  if p_tag ~ '^(int|hr|engaged):' then
    update public.intro_subscribers
       set last_engaged_at = now(), status = 'active', inactive_at = null
     where id = p_subscriber;
  end if;
  return coalesce(v_new, false);
end;
$$;
revoke execute on function public.tag_subscriber(uuid, text, text) from public, anon, authenticated;
grant execute on function public.tag_subscriber(uuid, text, text) to service_role;

-- Tag e-mail-cím alapján (például a beérkező válaszlevél feladója). Ha a cím nincs a listán, nem történik semmi.
create or replace function public.tag_subscriber_by_email(p_email text, p_tag text, p_via text default null)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare v_id uuid;
begin
  perform public._require_service_role();
  select id into v_id from public.intro_subscribers where email = lower(btrim(coalesce(p_email, '')));
  if v_id is null then return false; end if;
  perform public.tag_subscriber(v_id, p_tag, p_via);
  return true;
end;
$$;
revoke execute on function public.tag_subscriber_by_email(text, text, text) from public, anon, authenticated;
grant execute on function public.tag_subscriber_by_email(text, text, text) to service_role;

-- A meglévő források visszatöltése tagként.
insert into public.subscriber_tags (subscriber_id, tag, first_at, last_at, via)
select id, public._arm_source_tag(source), created_at, created_at, 'visszatoltes'
  from public.intro_subscribers
on conflict do nothing;

-- -----------------------------------------------------------------------------
-- 3. Elérhetőség: ki kaphat a bevezetőn túli levelet
-- -----------------------------------------------------------------------------
-- Megerősített, nem leiratkozott, aktív, és hozzájárult (vagy a december 12-i jelölőnégyzet előtti feliratkozó).
create or replace function public._arm_reachable(s public.intro_subscribers)
returns boolean
language sql stable
set search_path = ''
as $$
  select s.confirmed_at is not null
     and s.unsubscribed_at is null
     and s.status = 'active'
     and (s.marketing_consent_at is not null or s.legacy_followup_at is not null);
$$;
revoke execute on function public._arm_reachable(public.intro_subscribers) from public, anon, authenticated;

-- A kézi levelek címzettjei: az inaktív címek kimaradnak.
create or replace function public._followup_eligible(p_only_finished boolean)
returns setof public.intro_subscribers
language sql stable security definer
set search_path = ''
as $$
  select s.* from public.intro_subscribers s
  where public._arm_reachable(s)
    and (not p_only_finished or s.next_step is null);
$$;
revoke all on function public._followup_eligible(boolean) from public, anon, authenticated;

-- Egységes hozzájárulás rögzítése (például egy „Igen, írj nekem” gomb után). A meglévőt nem írja felül.
create or replace function public.arm_grant_consent(p_subscriber uuid, p_source text)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
begin
  perform public._require_service_role();
  update public.intro_subscribers
     set marketing_consent_at = coalesce(marketing_consent_at, now()),
         marketing_consent_source = coalesce(marketing_consent_source, left(p_source, 120)),
         last_engaged_at = now(), status = 'active', inactive_at = null
   where id = p_subscriber and confirmed_at is not null and unsubscribed_at is null;
  return found;
end;
$$;
revoke execute on function public.arm_grant_consent(uuid, text) from public, anon, authenticated;
grant execute on function public.arm_grant_consent(uuid, text) to service_role;

-- A link- és gombtokenekhez: a feliratkozó adatai, ha még a listán van és nem iratkozott le.
create or replace function public.arm_subscriber(p_subscriber uuid)
returns table (id uuid, email text, first_name text, unsubscribe_token uuid, reachable boolean,
               consented boolean, in_main boolean, time_zone text)
language sql stable security definer
set search_path = ''
as $$
  select s.id, s.email, s.first_name, s.unsubscribe_token, public._arm_reachable(s),
         s.marketing_consent_at is not null or s.legacy_followup_at is not null,
         s.next_step is not null, s.time_zone
    from public.intro_subscribers s
   where s.id = p_subscriber and s.confirmed_at is not null and s.unsubscribed_at is null;
$$;
revoke execute on function public.arm_subscriber(uuid) from public, anon, authenticated;
grant execute on function public.arm_subscriber(uuid) to service_role;

-- -----------------------------------------------------------------------------
-- 4. Sorozatmotor
-- -----------------------------------------------------------------------------
create table public.sequence_enrollments (
  id            uuid primary key default gen_random_uuid(),
  subscriber_id uuid not null references public.intro_subscribers(id) on delete cascade,
  sequence      text not null check (sequence ~ '^[a-z0-9][a-z0-9:_-]{0,79}$'),
  step          integer not null default 1 check (step >= 1),
  status        text not null default 'active' check (status in ('active', 'completed', 'stopped')),
  next_send_at  timestamptz,
  locked_until  timestamptz,
  failures      smallint not null default 0,
  trigger_tag   text check (trigger_tag is null or char_length(trigger_tag) <= 80),
  context       jsonb not null default '{}'::jsonb,
  created_at    timestamptz not null default now(),
  completed_at  timestamptz,
  unique (subscriber_id, sequence)
);
create index sequence_enrollments_due_idx on public.sequence_enrollments (next_send_at) where status = 'active';

create table public.sequence_sends (
  id            bigint generated always as identity primary key,
  enrollment_id uuid references public.sequence_enrollments(id) on delete set null,
  subscriber_id uuid references public.intro_subscribers(id) on delete set null,
  sequence      text not null,
  step          integer not null,
  resend_id     text unique,
  sent_at       timestamptz not null default now()
);
create index sequence_sends_seq_idx on public.sequence_sends (sequence, step);

alter table public.sequence_enrollments enable row level security;
alter table public.sequence_enrollments force row level security;
create policy sequence_enrollments_admin on public.sequence_enrollments for select to authenticated using (public.is_admin());
grant select on public.sequence_enrollments to authenticated;
grant all on public.sequence_enrollments to service_role;

alter table public.sequence_sends enable row level security;
alter table public.sequence_sends force row level security;
create policy sequence_sends_admin on public.sequence_sends for select to authenticated using (public.is_admin());
grant select on public.sequence_sends to authenticated;
grant all on public.sequence_sends to service_role;

-- Beiratkozás egy sorozatba. Ha már volt benne, nem kezdi újra (egy sorozatot mindenki egyszer kap), kivéve az
-- újraaktiválót, amely 180 nap után megismételhető. Az első levél a következő reggel 6:00-kor (helyi idő), legalább
-- p_delay múlva. Elérhetőséget itt nem vizsgálunk: a kiküldés pillanatában számít.
create or replace function public.arm_enroll(
  p_subscriber uuid, p_sequence text, p_trigger text default null, p_context jsonb default '{}'::jsonb,
  p_delay interval default '0 seconds'
)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  v_tz text;
  v_at timestamptz;
begin
  perform public._require_service_role();
  select time_zone into v_tz from public.intro_subscribers
   where id = p_subscriber and confirmed_at is not null and unsubscribed_at is null;
  if not found then return false; end if;
  v_at := public._intro_next_morning(v_tz, now() + coalesce(p_delay, '0 seconds'));
  insert into public.sequence_enrollments (subscriber_id, sequence, trigger_tag, context, next_send_at)
  values (p_subscriber, p_sequence, left(p_trigger, 80), coalesce(p_context, '{}'::jsonb), v_at)
  on conflict (subscriber_id, sequence) do update
    set step = 1, status = 'active', next_send_at = v_at, failures = 0, locked_until = null,
        trigger_tag = excluded.trigger_tag, context = excluded.context, created_at = now(), completed_at = null
    where public.sequence_enrollments.sequence = 'reengage'
      and public.sequence_enrollments.status <> 'active'
      and public.sequence_enrollments.created_at < now() - interval '180 days';
  return found;
end;
$$;
revoke execute on function public.arm_enroll(uuid, text, text, jsonb, interval) from public, anon, authenticated;
grant execute on function public.arm_enroll(uuid, text, text, jsonb, interval) to service_role;

-- Leállítás (például ha a feliratkozó az újraaktiváló levélben jelez, vagy egy esemény elmarad).
create or replace function public.arm_stop(p_subscriber uuid, p_sequence text)
returns boolean
language sql security definer
set search_path = ''
as $$
  update public.sequence_enrollments
     set status = 'stopped', next_send_at = null, locked_until = null, completed_at = now()
   where subscriber_id = p_subscriber and sequence = p_sequence and status = 'active'
  returning true;
$$;
revoke execute on function public.arm_stop(uuid, text) from public, anon, authenticated;
grant execute on function public.arm_stop(uuid, text) to service_role;

-- Esedékes levelek lefoglalása (15 perces zárral). Címzettenként legfeljebb egy; csak elérhető címzettnek, akinek
-- nem fut a fő sorozata, és az elmúlt 18 órában nem kapott sorozatlevelet (napi egy levél szabálya).
create or replace function public.claim_sequence_due(p_limit integer)
returns table (enrollment_id uuid, subscriber_id uuid, sequence text, step integer, context jsonb,
               email text, first_name text, unsubscribe_token uuid)
language plpgsql security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  perform public._require_service_role();
  return query
  with candidates as (
    select distinct on (e.subscriber_id) e.id
      from public.sequence_enrollments e
      join public.intro_subscribers s on s.id = e.subscriber_id
     where e.status = 'active'
       and e.next_send_at <= now()
       and (e.locked_until is null or e.locked_until < now())
       and public._arm_reachable(s)
       and s.next_step is null
       and (s.last_sent_at is null or s.last_sent_at < now() - interval '18 hours')
     order by e.subscriber_id, e.next_send_at
  ), due as (
    select e.id from public.sequence_enrollments e
     where e.id in (select id from candidates)
     order by e.next_send_at
     limit greatest(p_limit, 0)
     for update skip locked
  )
  update public.sequence_enrollments e
     set locked_until = now() + interval '15 minutes'
    from due, public.intro_subscribers s
   where e.id = due.id and s.id = e.subscriber_id
  returning e.id, e.subscriber_id, e.sequence, e.step, e.context, s.email, s.first_name, s.unsubscribe_token;
end;
$$;
revoke execute on function public.claim_sequence_due(integer) from public, anon, authenticated;
grant execute on function public.claim_sequence_due(integer) to service_role;

-- Kiküldés után: napló, a következő lépés ideje (null: vége), a címzett napi számlálója. Hibánál újrapróbálás
-- 30, 60, 120, 240 perc múlva, az 5. hiba után leáll.
create or replace function public.arm_advance(
  p_enrollment uuid, p_sent boolean, p_resend_id text default null, p_next_delay interval default null
)
returns void
language plpgsql security definer
set search_path = ''
as $$
declare
  v_e public.sequence_enrollments;
  v_tz text;
begin
  perform public._require_service_role();
  select * into v_e from public.sequence_enrollments where id = p_enrollment for update;
  if not found then return; end if;
  if not coalesce(p_sent, false) then
    update public.sequence_enrollments
       set failures = failures + 1, locked_until = null,
           status = case when failures + 1 >= 5 then 'stopped' else status end,
           next_send_at = case when failures + 1 >= 5 then null
                               else now() + interval '30 minutes' * power(2, failures)::int end
     where id = p_enrollment;
    return;
  end if;
  insert into public.sequence_sends (enrollment_id, subscriber_id, sequence, step, resend_id)
  values (v_e.id, v_e.subscriber_id, v_e.sequence, v_e.step, nullif(p_resend_id, ''));
  update public.intro_subscribers set last_sent_at = now() where id = v_e.subscriber_id
  returning time_zone into v_tz;
  if p_next_delay is null then
    update public.sequence_enrollments
       set status = 'completed', step = v_e.step + 1, next_send_at = null, locked_until = null,
           failures = 0, completed_at = now()
     where id = p_enrollment;
  else
    update public.sequence_enrollments
       set step = v_e.step + 1, failures = 0, locked_until = null,
           next_send_at = public._intro_next_morning(v_tz, now() + p_next_delay - interval '4 hours')
     where id = p_enrollment;
  end if;
end;
$$;
revoke execute on function public.arm_advance(uuid, boolean, text, interval) from public, anon, authenticated;
grant execute on function public.arm_advance(uuid, boolean, text, interval) to service_role;

-- -----------------------------------------------------------------------------
-- 5. Link trigger: a saját átirányító linkek kattintásai
-- -----------------------------------------------------------------------------
create table public.link_clicks (
  id            bigint generated always as identity primary key,
  subscriber_id uuid references public.intro_subscribers(id) on delete cascade,
  link_key      text not null check (char_length(link_key) <= 60),
  letter        text check (letter is null or char_length(letter) <= 80),
  at            timestamptz not null default now(),
  suspect       boolean not null default false
);
create index link_clicks_sub_idx on public.link_clicks (subscriber_id, at);
create index link_clicks_letter_idx on public.link_clicks (letter, link_key);

alter table public.link_clicks enable row level security;
alter table public.link_clicks force row level security;
create policy link_clicks_admin on public.link_clicks for select to authenticated using (public.is_admin());
grant select on public.link_clicks to authenticated;
grant all on public.link_clicks to service_role;

-- Kattintás rögzítése. Robotgyanús (levelezőszerver biztonsági szkennere), ha ugyanaz a címzett az elmúlt 3
-- másodpercben ugyanabból a levélből már egy másik linkre kattintott. A gyanús kattintás nem ad taget.
create or replace function public.arm_record_click(p_subscriber uuid, p_link text, p_letter text, p_suspect boolean default false)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare v_suspect boolean := coalesce(p_suspect, false);
begin
  perform public._require_service_role();
  if not exists (select 1 from public.intro_subscribers where id = p_subscriber) then return false; end if;
  if not v_suspect then
    v_suspect := exists (
      select 1 from public.link_clicks
       where subscriber_id = p_subscriber and letter is not distinct from left(p_letter, 80)
         and link_key <> left(p_link, 60) and at > now() - interval '3 seconds'
    );
  end if;
  insert into public.link_clicks (subscriber_id, link_key, letter, suspect)
  values (p_subscriber, left(p_link, 60), left(p_letter, 80), v_suspect);
  if v_suspect then
    -- Az előző, gyors egymásutánban rögzített kattintások is gyanúsak.
    update public.link_clicks set suspect = true
     where subscriber_id = p_subscriber and letter is not distinct from left(p_letter, 80)
       and at > now() - interval '3 seconds';
  else
    update public.intro_subscribers set last_engaged_at = now(), status = 'active', inactive_at = null
     where id = p_subscriber;
  end if;
  return not v_suspect;
end;
$$;
revoke execute on function public.arm_record_click(uuid, text, text, boolean) from public, anon, authenticated;
grant execute on function public.arm_record_click(uuid, text, text, boolean) to service_role;

-- -----------------------------------------------------------------------------
-- 6. Fő sorozat (Main SOS): változat, beiratkozás nélküli névjegyek
-- -----------------------------------------------------------------------------
-- Az utolsó lépés változatonként: 1 = 16 levél (üdvözlő, 14 lecke, továbblépő), 2 = 14 levél (e01–e14).
create or replace function public._sos_last_step(p_version smallint)
returns integer
language sql immutable
set search_path = ''
as $$ select case when p_version = 2 then 14 else 16 end; $$;
revoke execute on function public._sos_last_step(smallint) from public, anon, authenticated;

drop function public.claim_intro_due(integer, interval);
create function public.claim_intro_due(p_limit integer, p_horizon interval)
returns table(id uuid, email text, first_name text, step integer, unsubscribe_token uuid, sos_version smallint)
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
  ), claimed as (
    select s.id, s.next_step as step, public._sos_last_step(s.sos_version) as last
      from public.intro_subscribers s join due on due.id = s.id
  )
  update public.intro_subscribers s set
    next_step = case when c.step >= c.last then null else c.step + 1 end,
    next_send_at = case when c.step >= c.last then null else public._intro_next_morning(s.time_zone, now()) end,
    last_sent_at = now()
  from claimed c
  where s.id = c.id
  returning s.id, s.email, s.first_name, c.step, s.unsubscribe_token, s.sos_version;
end;
$$;
revoke execute on function public.claim_intro_due(integer, interval) from public, anon, authenticated;
grant execute on function public.claim_intro_due(integer, interval) to service_role;

-- Feliratkozás: forrás-tag, kért bevezető (p_intro), egységes hozzájárulás (p_marketing).
drop function public.subscribe_intro(text, text, text, boolean, boolean);
create function public.subscribe_intro(
  p_email text, p_first_name text, p_source text, p_consent boolean,
  p_marketing boolean default false, p_intro boolean default true
)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_name text := btrim(coalesce(p_first_name, ''));
  v_mkt boolean := coalesce(p_marketing, false);
  v_intro boolean := coalesce(p_intro, true);
  v_row public.intro_subscribers;
  v_src text := left(coalesce(p_source, ''), 120);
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
    insert into public.intro_subscribers (email, first_name, source, privacy_consent_at, confirm_sent_at,
                                          marketing_consent_at, marketing_consent_source, intro_requested)
    values (v_email, v_name, v_src, now(), now(),
            case when v_mkt then now() end, case when v_mkt then left(coalesce(nullif(v_src, ''), 'urlap'), 120) end,
            v_intro)
    returning * into v_row;
    perform public.tag_subscriber(v_row.id, public._arm_source_tag(v_src), 'feliratkozas');
    return jsonb_build_object('status', 'pending', 'confirm_token', v_row.confirm_token, 'first_name', v_row.first_name);
  end if;

  perform public.tag_subscriber(v_row.id, public._arm_source_tag(v_src), 'feliratkozas');

  if v_row.confirmed_at is not null and v_row.unsubscribed_at is null then
    -- Már a listán: a hozzájárulást rögzítjük (a meglévőt nem vonjuk vissza). Ha most kéri a bevezetőt, és még nem
    -- kapta meg, a fő sorozat elindul (a következő reggel 6:00-kor).
    update public.intro_subscribers set
      marketing_consent_at = case when v_mkt then coalesce(marketing_consent_at, now()) else marketing_consent_at end,
      marketing_consent_source = case when v_mkt then coalesce(marketing_consent_source, left(coalesce(nullif(v_src, ''), 'urlap'), 120))
                                      else marketing_consent_source end,
      status = 'active', inactive_at = null,
      intro_requested = intro_requested or v_intro,
      next_step = case when v_intro and not intro_requested and next_step is null then 1 else next_step end,
      next_send_at = case when v_intro and not intro_requested and next_step is null
                          then public._intro_next_morning(time_zone, now()) else next_send_at end
    where id = v_row.id;
    return jsonb_build_object('status', 'already');
  end if;

  if v_row.unsubscribed_at is null and v_row.confirm_sent_at > now() - interval '2 minutes' then
    return jsonb_build_object('status', 'throttled');
  end if;

  update public.intro_subscribers set
    first_name = v_name,
    source = v_src,
    privacy_consent_at = now(),
    marketing_consent_at = case when v_mkt then now() end,
    marketing_consent_source = case when v_mkt then left(coalesce(nullif(v_src, ''), 'urlap'), 120) end,
    intro_requested = case when unsubscribed_at is not null then v_intro else intro_requested or v_intro end,
    confirm_token = case when unsubscribed_at is not null then gen_random_uuid() else confirm_token end,
    confirm_sent_at = now(),
    confirmed_at = null,
    unsubscribed_at = null,
    status = 'active',
    inactive_at = null,
    next_step = null,
    next_send_at = null,
    confirm_reminders = 0,
    last_reminder_at = null
  where id = v_row.id
  returning * into v_row;
  return jsonb_build_object('status', 'pending', 'confirm_token', v_row.confirm_token, 'first_name', v_row.first_name);
end;
$$;
revoke all on function public.subscribe_intro(text, text, text, boolean, boolean, boolean) from public, anon, authenticated;
grant execute on function public.subscribe_intro(text, text, text, boolean, boolean, boolean) to service_role;

-- Megerősítés: a fő sorozat változata (p_sos_version) a kódból jön; bevezető nélküli névjegynél nincs sorozat.
drop function public.confirm_intro(uuid, text);
create function public.confirm_intro(p_token uuid, p_time_zone text default null, p_sos_version smallint default 1)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_row public.intro_subscribers;
  v_tz text;
begin
  perform public._require_service_role();
  select name into v_tz from pg_catalog.pg_timezone_names where name = p_time_zone limit 1;
  select * into v_row from public.intro_subscribers where confirm_token = p_token for update;
  if not found or v_row.unsubscribed_at is not null then
    return jsonb_build_object('status', 'invalid');
  end if;
  if v_row.confirmed_at is not null then
    return jsonb_build_object('status', 'already', 'first_name', v_row.first_name, 'intro', v_row.intro_requested);
  end if;
  update public.intro_subscribers
    set confirmed_at = now(),
        sos_version = case when p_sos_version in (1, 2) then p_sos_version else 1 end,
        next_step = case when intro_requested then 2 end,
        last_sent_at = case when intro_requested then now() else last_sent_at end,
        time_zone = coalesce(v_tz, time_zone),
        next_send_at = case when intro_requested then public._intro_next_morning(coalesce(v_tz, time_zone), now()) end,
        last_engaged_at = now()
  where id = v_row.id
  returning * into v_row;
  return jsonb_build_object(
    'status', 'confirmed',
    'id', v_row.id,
    'email', v_row.email,
    'first_name', v_row.first_name,
    'unsubscribe_token', v_row.unsubscribe_token,
    'intro', v_row.intro_requested,
    'sos_version', v_row.sos_version
  );
end;
$$;
revoke execute on function public.confirm_intro(uuid, text, smallint) from public, anon, authenticated;
grant execute on function public.confirm_intro(uuid, text, smallint) to service_role;

-- A fő sorozat végén a névjegy marad, ha hozzájárult (vagy régi feliratkozó). Bevezető nélküli névjegy csak
-- hozzájárulással kerülhet a listára, ezért az ilyen sor sem törlődik. Az inaktív címek 12 hónap után törlődnek.
create or replace function public.purge_intro_subscribers()
returns void
language sql security definer
set search_path = ''
as $$
  delete from public.intro_subscribers
  where (confirmed_at is null and created_at < now() - interval '30 days')
     or (unsubscribed_at is not null and unsubscribed_at < now() - interval '30 days')
     or (confirmed_at is not null and next_step is null and marketing_consent_at is null
         and legacy_followup_at is null and last_sent_at < now() - interval '30 days')
     or (status = 'inactive' and inactive_at < now() - interval '12 months');
$$;

-- -----------------------------------------------------------------------------
-- 7. Lista-higiénia
-- -----------------------------------------------------------------------------
-- Újraaktiváló sorozat azoknak, akik 90 napja nem mutattak aktivitást (megnyitás, kattintás, válasz, gomb), nem
-- fut a fő sorozatuk és más sorozatuk sem. Visszaadja a beiratkozottak számát.
create or replace function public.arm_enroll_reengagement(p_limit integer default 200)
returns integer
language plpgsql security definer
set search_path = ''
as $$
declare
  v_n integer := 0;
  v_id uuid;
begin
  perform public._require_service_role();
  for v_id in
    select s.id from public.intro_subscribers s
     where public._arm_reachable(s)
       and s.next_step is null
       and coalesce(s.last_engaged_at, s.confirmed_at) < now() - interval '90 days'
       and not exists (select 1 from public.sequence_enrollments e where e.subscriber_id = s.id and e.status = 'active')
       and not exists (select 1 from public.sequence_enrollments e
                        where e.subscriber_id = s.id and e.sequence = 'reengage'
                          and e.created_at > now() - interval '180 days')
     order by coalesce(s.last_engaged_at, s.confirmed_at)
     limit greatest(p_limit, 0)
  loop
    if public.arm_enroll(v_id, 'reengage', 'status:inaktiv-90', '{}'::jsonb, '0 seconds') then
      v_n := v_n + 1;
    end if;
  end loop;
  return v_n;
end;
$$;
revoke execute on function public.arm_enroll_reengagement(integer) from public, anon, authenticated;
grant execute on function public.arm_enroll_reengagement(integer) to service_role;

-- Inaktív állapot: az újraaktiváló sorozat utolsó levele után 7 nappal, ha azóta sem volt aktivitás.
create or replace function public.arm_mark_inactive()
returns integer
language plpgsql security definer
set search_path = ''
as $$
declare v_n integer;
begin
  perform public._require_service_role();
  with gone as (
    update public.intro_subscribers s
       set status = 'inactive', inactive_at = now()
      from public.sequence_enrollments e
     where e.subscriber_id = s.id and e.sequence = 'reengage' and e.status = 'completed'
       and e.completed_at < now() - interval '7 days'
       and s.status = 'active'
       and coalesce(s.last_engaged_at, '-infinity') < e.created_at
    returning s.id
  )
  insert into public.subscriber_tags (subscriber_id, tag, via)
  select id, 'status:inaktiv', 'higienia' from gone
  on conflict (subscriber_id, tag) do update set last_at = now(), hits = public.subscriber_tags.hits + 1;
  get diagnostics v_n = row_count;
  return v_n;
end;
$$;
revoke execute on function public.arm_mark_inactive() from public, anon, authenticated;
grant execute on function public.arm_mark_inactive() to service_role;

-- -----------------------------------------------------------------------------
-- 8. Resend-események: aktivitás a megnyitásból és a kattintásból
-- -----------------------------------------------------------------------------
create or replace function public.record_resend_event(
  p_event_id  text,
  p_resend_id text,
  p_type      text,
  p_at        timestamptz,
  p_link      text,
  p_detail    text,
  p_to        text,
  p_subject   text,
  p_category  text,
  p_intro     boolean,
  p_stop      boolean
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare v_id bigint;
begin
  perform public._require_service_role();
  if coalesce(p_resend_id, '') = '' then return false; end if;

  if coalesce(p_event_id, '') <> '' then
    insert into public.resend_webhook_events (event_id) values (left(p_event_id, 200)) on conflict do nothing;
    if not found then return false; end if;
  end if;

  if coalesce(p_intro, false) then
    perform public.record_intro_email_event(p_resend_id, p_type, p_at, coalesce(p_link, ''), coalesce(p_stop, false));
  end if;

  -- A sorozatlevelek (sub-SOS, triád, újraaktiváló) is leállnak spamjelentésnél és tartós visszapattanásnál.
  if coalesce(p_stop, false) then
    update public.intro_subscribers sub
       set unsubscribed_at = coalesce(sub.unsubscribed_at, p_at), next_step = null, next_send_at = null
     where sub.id in (select q.subscriber_id from public.sequence_sends q where q.resend_id = p_resend_id);
  end if;

  -- Aktivitás: megnyitás vagy kattintás bármelyik levélben.
  if p_type in ('email.opened', 'email.clicked') and coalesce(p_to, '') <> '' then
    update public.intro_subscribers
       set last_engaged_at = greatest(coalesce(last_engaged_at, p_at), p_at), status = 'active', inactive_at = null
     where email = lower(btrim(p_to)) and unsubscribed_at is null;
  end if;

  insert into public.email_log (resend_id, category, to_email, subject, sent_at)
  values (p_resend_id, coalesce(nullif(p_category, ''), 'egyeb'), coalesce(p_to, ''), left(coalesce(p_subject, ''), 300),
          case when p_type = 'email.sent' then p_at else least(p_at, now()) end)
  on conflict (resend_id) do nothing;

  update public.email_log l set
    delivered_at  = case when p_type = 'email.delivered' then coalesce(l.delivered_at, p_at) else l.delivered_at end,
    delayed_at    = case when p_type = 'email.delivery_delayed' then coalesce(l.delayed_at, p_at) else l.delayed_at end,
    opened_at     = case when p_type = 'email.opened' then least(coalesce(l.opened_at, p_at), p_at) else l.opened_at end,
    open_count    = l.open_count + (p_type = 'email.opened')::int,
    clicked_at    = case when p_type = 'email.clicked' then least(coalesce(l.clicked_at, p_at), p_at) else l.clicked_at end,
    click_count   = l.click_count + (p_type = 'email.clicked')::int,
    bounced_at    = case when p_type = 'email.bounced' then coalesce(l.bounced_at, p_at) else l.bounced_at end,
    complained_at = case when p_type = 'email.complained' then coalesce(l.complained_at, p_at) else l.complained_at end,
    suppressed_at = case when p_type = 'email.suppressed' then coalesce(l.suppressed_at, p_at) else l.suppressed_at end,
    failed        = l.failed or p_type = 'email.failed',
    to_email      = case when l.to_email = '' then coalesce(p_to, '') else l.to_email end,
    subject       = case when l.subject = '' then left(coalesce(p_subject, ''), 300) else l.subject end,
    last_event_at = greatest(coalesce(l.last_event_at, p_at), p_at)
  where l.resend_id = p_resend_id
  returning l.id into v_id;

  if v_id is not null then
    insert into public.email_log_events (log_id, type, at, link, detail)
    values (v_id, p_type, p_at, nullif(left(coalesce(p_link, ''), 500), ''), nullif(left(coalesce(p_detail, ''), 500), ''));
  end if;
  return true;
end;
$$;

create or replace function public.purge_site_stats()
returns void
language sql security definer
set search_path = ''
as $$
  delete from public.site_views where at < now() - interval '25 months';
  delete from public.site_events where at < now() - interval '25 months';
  delete from public.email_log where sent_at < now() - interval '13 months';
  delete from public.resend_webhook_events where received_at < now() - interval '30 days';
  delete from public.link_clicks where at < now() - interval '13 months';
  delete from public.sequence_sends where sent_at < now() - interval '13 months';
$$;

-- -----------------------------------------------------------------------------
-- 9. A Meditációs Est értesítési listája a központi listán
-- -----------------------------------------------------------------------------
-- Átköltöztetés: a megerősített, nem leiratkozott sorok a központi listára, int:est taggel. Az értesítési lista
-- feliratkozása a Meditációs Estekről szóló levelekhez adott hozzájárulás volt; mostantól ez az egységes hozzájárulás.
insert into public.intro_subscribers (email, first_name, source, privacy_consent_at, confirm_sent_at, confirmed_at,
                                      intro_requested, marketing_consent_at, marketing_consent_source)
select w.email, w.first_name, coalesce(w.source, '/elo-esemenyek'), w.privacy_consent_at, w.created_at, w.confirmed_at,
       false, w.confirmed_at, 'meditacios_est_lista'
  from public.open_evening_waitlist w
 where w.confirmed_at is not null and w.unsubscribed_at is null
on conflict (email) do update
  set marketing_consent_at = coalesce(public.intro_subscribers.marketing_consent_at, excluded.marketing_consent_at),
      marketing_consent_source = coalesce(public.intro_subscribers.marketing_consent_source, excluded.marketing_consent_source);

insert into public.subscriber_tags (subscriber_id, tag, via)
select s.id, 'int:est', 'meditacios_est_lista'
  from public.open_evening_waitlist w join public.intro_subscribers s on s.email = w.email
 where w.confirmed_at is not null and w.unsubscribed_at is null
on conflict do nothing;

delete from public.open_evening_waitlist;

-- A régi nevű függvények a központi listán dolgoznak (a weboldal kódja is a központi listát használja).
create or replace function public.subscribe_open_evening_waitlist(p_email text, p_first_name text, p_source text, p_consent boolean)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_res jsonb;
begin
  perform public._require_service_role();
  -- Az értesítő listára jelentkezés maga a hozzájárulás: az űrlap ezt az egységes szöveggel kéri.
  v_res := public.subscribe_intro(p_email, p_first_name, coalesce(nullif(p_source, ''), '/elo-esemenyek'), p_consent, true, false);
  perform public.tag_subscriber_by_email(p_email, 'int:est', 'meditacios_est_urlap');
  return v_res;
end;
$$;
revoke execute on function public.subscribe_open_evening_waitlist(text, text, text, boolean) from public, anon, authenticated;
grant execute on function public.subscribe_open_evening_waitlist(text, text, text, boolean) to service_role;

create or replace function public.confirm_open_evening_waitlist(p_token uuid)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare v_res jsonb;
begin
  perform public._require_service_role();
  v_res := public.confirm_intro(p_token, null, 1::smallint);
  return v_res;
end;
$$;
revoke execute on function public.confirm_open_evening_waitlist(uuid) from public, anon, authenticated;
grant execute on function public.confirm_open_evening_waitlist(uuid) to service_role;

create or replace function public.unsubscribe_open_evening_waitlist(p_token uuid)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
begin
  perform public._require_service_role();
  return public.unsubscribe_intro(p_token);
end;
$$;
revoke execute on function public.unsubscribe_open_evening_waitlist(uuid) from public, anon, authenticated;
grant execute on function public.unsubscribe_open_evening_waitlist(uuid) to service_role;

-- Új Meditációs Est meghirdetése: eseményenként egyszer, minden elérhető címzettnek, akinek nem fut a fő sorozata
-- (a fő sorozat alatt napi egy levélnél több nem megy).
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
    update public.intro_subscribers s set last_sent_at = now()
     where public._arm_reachable(s) and s.next_step is null
    returning s.email, s.first_name, s.unsubscribe_token;
end;
$$;
revoke execute on function public.claim_open_evening_waitlist(uuid) from public, anon, authenticated;
grant execute on function public.claim_open_evening_waitlist(uuid) to service_role;

-- -----------------------------------------------------------------------------
-- 10. Eseményre jelentkezők: az egységes hozzájárulás a jelentkezéskor (alapból nincs bejelölve)
-- -----------------------------------------------------------------------------
alter table public.event_registrations add column if not exists marketing_opt_in boolean not null default false;

-- Sikeres fizetés után: ha a jelentkező kérte, a központi listára kerül (a fizetés igazolja az e-mail-címet).
create or replace function public.arm_add_customer(p_email text, p_first_name text, p_source text, p_tag text)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_name text := left(btrim(coalesce(nullif(p_first_name, ''), 'Barátom')), 60);
  v_id uuid;
begin
  perform public._require_service_role();
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then return false; end if;
  insert into public.intro_subscribers (email, first_name, source, privacy_consent_at, confirm_sent_at, confirmed_at,
                                        intro_requested, marketing_consent_at, marketing_consent_source, last_engaged_at)
  values (v_email, v_name, left(p_source, 120), now(), now(), now(), false, now(), left(p_source, 120), now())
  on conflict (email) do update
    set marketing_consent_at = coalesce(public.intro_subscribers.marketing_consent_at, now()),
        marketing_consent_source = coalesce(public.intro_subscribers.marketing_consent_source, left(p_source, 120)),
        confirmed_at = coalesce(public.intro_subscribers.confirmed_at, now()),
        unsubscribed_at = null, status = 'active', inactive_at = null, last_engaged_at = now()
  returning id into v_id;
  if v_id is null then return false; end if;
  perform public.tag_subscriber(v_id, public._arm_source_tag(p_source), 'jelentkezes');
  if p_tag ~ '^(src|int|hr|engaged|status):[a-z0-9_-]{1,60}$' then
    perform public.tag_subscriber(v_id, p_tag, 'jelentkezes');
  end if;
  return true;
end;
$$;
revoke execute on function public.arm_add_customer(text, text, text, text) from public, anon, authenticated;
grant execute on function public.arm_add_customer(text, text, text, text) to service_role;

-- Mellékszál (sub-SOS) a fő sorozat után: aki hozzájárult, nem fut a fő sorozata, és van érdeklődési tagje
-- (int:alvas, int:stressz, int:kezdo, int:abbamarad, int:halado), az a legelső érdeklődéséhez tartozó háromleveles mellékszálat kapja.
-- Mindenki legfeljebb egy mellékszálat kap. Visszaadja a beiratkozottak számát.
create or replace function public.arm_enroll_sub_sos(p_limit integer default 200)
returns integer
language plpgsql security definer
set search_path = ''
as $$
declare
  v_n integer := 0;
  v_row record;
begin
  perform public._require_service_role();
  for v_row in
    select distinct on (s.id) s.id, t.tag
      from public.intro_subscribers s
      join public.subscriber_tags t on t.subscriber_id = s.id and t.tag in ('int:alvas', 'int:stressz', 'int:kezdo', 'int:abbamarad', 'int:halado')
     where public._arm_reachable(s)
       and s.next_step is null
       and s.intro_requested
       and not exists (select 1 from public.sequence_enrollments e where e.subscriber_id = s.id and e.sequence like 'sub-%')
     order by s.id, t.first_at
     limit greatest(p_limit, 0)
  loop
    if public.arm_enroll(v_row.id, 'sub-' || substring(v_row.tag from 5), v_row.tag, '{}'::jsonb, '20 hours') then
      v_n := v_n + 1;
    end if;
  end loop;
  return v_n;
end;
$$;
revoke execute on function public.arm_enroll_sub_sos(integer) from public, anon, authenticated;
grant execute on function public.arm_enroll_sub_sos(integer) to service_role;

-- Eseménybevezető (hand-raise levél) beiratkoztatása: minden elérhető címzett, akinek nem fut a fő sorozata.
-- A levelet a motor küldi (napi egy levél szabálya szerint). Csak admin indíthatja.
create or replace function public.arm_start_event_invite(p_event uuid)
returns integer
language plpgsql security definer
set search_path = ''
as $$
declare
  v_n integer := 0;
  v_id uuid;
  v_kind text;
  v_hr text;
  v_waiting boolean;
begin
  if not public.is_admin() then
    raise exception 'Nincs jogosultság.' using errcode = '42501';
  end if;
  select kind into v_kind from public.events
   where id = p_event and is_published and cancelled_at is null and starts_at > now() + interval '4 days';
  if v_kind is null or v_kind not in ('nyilt_est', 'kepzes') then
    raise exception 'Az esemény nem található, vagy 4 napon belül kezdődik.' using errcode = 'P0001';
  end if;
  v_hr := case v_kind when 'kepzes' then 'hr:trening' else 'hr:est' end;
  -- Aki az elmúlt 12 hónapban gombbal jelezte, hogy érdekli ez az eseménytípus (például egy mellékszál végén, amikor
  -- éppen nem volt meghirdetett időpont), annak megígértük a részleteket: ő kérdező meghívó helyett rögtön a triádot
  -- kapja. A többiek a kérdező meghívót.
  for v_id, v_waiting in
    select s.id, exists (select 1 from public.subscriber_tags t
                          where t.subscriber_id = s.id and t.tag = v_hr and t.last_at > now() - interval '12 months')
      from public.intro_subscribers s where public._arm_reachable(s)
  loop
    if v_waiting then
      insert into public.sequence_enrollments (subscriber_id, sequence, trigger_tag, context, next_send_at)
      values (v_id, 'triad:' || p_event::text, v_hr, jsonb_build_object('event', p_event, 'kind', v_kind),
              public._intro_next_morning((select time_zone from public.intro_subscribers where id = v_id), now()))
      on conflict (subscriber_id, sequence) do nothing;
    else
      insert into public.sequence_enrollments (subscriber_id, sequence, trigger_tag, context, next_send_at)
      values (v_id, 'invite:' || p_event::text, 'admin', jsonb_build_object('event', p_event),
              public._intro_next_morning((select time_zone from public.intro_subscribers where id = v_id), now()))
      on conflict (subscriber_id, sequence) do nothing;
    end if;
    if found then v_n := v_n + 1; end if;
  end loop;
  return v_n;
end;
$$;
revoke execute on function public.arm_start_event_invite(uuid) from public, anon;
grant execute on function public.arm_start_event_invite(uuid) to authenticated;

-- -----------------------------------------------------------------------------
-- 11. Admin: összesítés a sorozatokról
-- -----------------------------------------------------------------------------
create or replace function public.arm_overview()
returns jsonb
language plpgsql stable security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Nincs jogosultság.' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'list', (select jsonb_build_object(
        'total', count(*) filter (where confirmed_at is not null and unsubscribed_at is null),
        'reachable', count(*) filter (where public._arm_reachable(s)),
        'in_main', count(*) filter (where next_step is not null and unsubscribed_at is null),
        'inactive', count(*) filter (where status = 'inactive' and unsubscribed_at is null),
        'pending', count(*) filter (where confirmed_at is null),
        'v2', count(*) filter (where sos_version = 2 and confirmed_at is not null))
      from public.intro_subscribers s),
    'tags', coalesce((select jsonb_agg(jsonb_build_object('tag', tag, 'n', n) order by tag)
      from (select t.tag, count(*) n from public.subscriber_tags t
              join public.intro_subscribers s on s.id = t.subscriber_id
             where s.unsubscribed_at is null group by t.tag) x), '[]'::jsonb),
    'sequences', coalesce((select jsonb_agg(jsonb_build_object('sequence', sequence, 'active', a, 'completed', c, 'stopped', st) order by sequence)
      from (select sequence, count(*) filter (where status = 'active') a, count(*) filter (where status = 'completed') c,
                   count(*) filter (where status = 'stopped') st
              from public.sequence_enrollments group by sequence) x), '[]'::jsonb),
    'sends', coalesce((select jsonb_agg(jsonb_build_object('sequence', q.sequence, 'step', q.step, 'sent', q.n,
                                                           'opened', q.o, 'clicked', q.c) order by q.sequence, q.step)
      from (select ss.sequence, ss.step, count(*) n, count(l.opened_at) o, count(l.clicked_at) c
              from public.sequence_sends ss left join public.email_log l on l.resend_id = ss.resend_id
             group by ss.sequence, ss.step) q), '[]'::jsonb),
    'clicks', coalesce((select jsonb_agg(jsonb_build_object('letter', letter, 'link', link_key, 'n', n, 'suspect', sus) order by letter, link_key)
      from (select letter, link_key, count(*) filter (where not suspect) n, count(*) filter (where suspect) sus
              from public.link_clicks group by letter, link_key) x), '[]'::jsonb)
  );
end;
$$;
revoke execute on function public.arm_overview() from public, anon;
grant execute on function public.arm_overview() to authenticated;

-- -----------------------------------------------------------------------------
-- 13. Megerősítési emlékeztető csak a bevezetőt kérőknek
-- -----------------------------------------------------------------------------
-- Az emlékeztetők szövege a bevezetőről szól, ezért bevezető nélküli névjegy (például csak a Meditációs Est
-- értesítőjére jelentkezett) nem kap emlékeztetőt; a meg nem erősített ilyen névjegy 7 nap után törlődik
-- (a korábbi értesítési lista szabálya szerint).
create or replace function public.claim_intro_confirm_reminders(p_limit integer)
returns table(id uuid, email text, first_name text, confirm_token uuid, unsubscribe_token uuid, reminder smallint)
language plpgsql
security definer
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
      and s.intro_requested
      and s.confirm_sent_at is not null
      and (s.last_reminder_at is null or s.last_reminder_at <= now() - interval '24 hours')
      and (
        (s.confirm_reminders = 0 and s.confirm_sent_at <= now() - interval '24 hours') or
        (s.confirm_reminders = 1 and s.confirm_sent_at <= now() - interval '72 hours')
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
revoke execute on function public.claim_intro_confirm_reminders(integer) from public, anon, authenticated;
grant execute on function public.claim_intro_confirm_reminders(integer) to service_role;

create or replace function public.purge_unconfirmed_intro()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_count integer;
begin
  delete from public.intro_subscribers
  where confirmed_at is null
    and unsubscribed_at is null
    and (
      (intro_requested and confirm_reminders >= 2 and last_reminder_at <= now() - interval '24 hours')
      or (not intro_requested and confirm_sent_at <= now() - interval '7 days')
    );
  get diagnostics v_count = row_count;
  return v_count;
end;
$$;
revoke execute on function public.purge_unconfirmed_intro() from public, anon, authenticated;
