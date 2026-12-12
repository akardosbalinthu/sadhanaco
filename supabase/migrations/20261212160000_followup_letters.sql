-- Levelek a bevezető után (2026. december 12., Bálint kérése): az adminban megírt, egyszer kiküldött levelek
-- (új Meditációs Estek, tréningek, szakmai cikkek, ingyenes anyagok, az Upāya Társaság).
-- Címzett: megerősített, le nem iratkozott feliratkozó, aki a külön jelölőnégyzettel hozzájárult
-- (marketing_consent_at), vagy a jelölőnégyzet előtti feliratkozó (legacy_followup_at, Bálint döntése).
-- Alapból csak az kapja, aki a bevezetőt már befejezte; ez levelenként kikapcsolható.

create table public.followup_letters (
  id             uuid primary key default gen_random_uuid(),
  subject        text not null check (char_length(subject) between 1 and 200),
  body           text not null check (char_length(body) between 1 and 20000),
  button_label   text check (char_length(button_label) <= 80),
  button_href    text check (char_length(button_href) <= 1000 and button_href ~ '^https://'),
  only_finished  boolean not null default true,
  created_by     uuid references public.profiles(id) on delete set null,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  sending_at     timestamptz,
  sent_at        timestamptz,
  recipients     integer not null default 0,
  sent_count     integer not null default 0,
  failed_count   integer not null default 0,
  constraint followup_letters_button check ((button_label is null) = (button_href is null))
);

alter table public.followup_letters enable row level security;
alter table public.followup_letters force row level security;
create policy followup_letters_admin_all on public.followup_letters
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.followup_letters to authenticated;
grant all on public.followup_letters to service_role;

-- Ki kapta meg (levelenként egyszer); a statisztika a levélnaplóból (email_log) jön a Resend azonosítóval.
create table public.followup_sends (
  letter_id      uuid not null references public.followup_letters(id) on delete cascade,
  subscriber_id  uuid not null references public.intro_subscribers(id) on delete cascade,
  claimed_at     timestamptz not null default now(),
  sent_at        timestamptz,
  resend_id      text,
  failed         boolean not null default false,
  primary key (letter_id, subscriber_id)
);

alter table public.followup_sends enable row level security;
alter table public.followup_sends force row level security;
create policy followup_sends_admin_select on public.followup_sends
  for select to authenticated using (public.is_admin());
grant select on public.followup_sends to authenticated;
grant all on public.followup_sends to service_role;

-- A címzettek köre (a számláláshoz és a kiküldéshez ugyanaz a feltétel).
create or replace function public._followup_eligible(p_only_finished boolean)
returns setof public.intro_subscribers
language sql stable security definer
set search_path = ''
as $$
  select s.* from public.intro_subscribers s
  where s.confirmed_at is not null
    and s.unsubscribed_at is null
    and (s.marketing_consent_at is not null or s.legacy_followup_at is not null)
    and (not p_only_finished or s.next_step is null);
$$;
revoke all on function public._followup_eligible(boolean) from public, anon, authenticated;

-- Hány címzett kapná most (admin).
create or replace function public.followup_recipient_count(p_only_finished boolean)
returns integer
language plpgsql stable security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Nincs jogosultság.' using errcode = '42501';
  end if;
  return (select count(*) from public._followup_eligible(p_only_finished));
end;
$$;
revoke all on function public.followup_recipient_count(boolean) from public, anon;
grant execute on function public.followup_recipient_count(boolean) to authenticated;

-- A még meg nem kapott címzettek lefoglalása (service role; egyszerre legfeljebb p_limit). Egy címzett levelenként
-- csak egyszer kerülhet sorra, így az ismételt futás nem küld duplán.
create or replace function public.claim_followup_recipients(p_letter uuid, p_limit integer)
returns table(subscriber_id uuid, email text, first_name text, unsubscribe_token uuid)
language plpgsql security definer
set search_path = ''
as $$
#variable_conflict use_column
declare
  v_only boolean;
begin
  perform public._require_service_role();
  select only_finished into v_only from public.followup_letters where id = p_letter for update;
  if not found then
    raise exception 'Nincs ilyen levél.' using errcode = 'P0001';
  end if;
  return query
  with picked as (
    insert into public.followup_sends (letter_id, subscriber_id)
    select p_letter, e.id
    from public._followup_eligible(v_only) e
    where not exists (select 1 from public.followup_sends f where f.letter_id = p_letter and f.subscriber_id = e.id)
    order by e.confirmed_at
    limit greatest(p_limit, 0)
    on conflict do nothing
    returning subscriber_id
  )
  select s.id, s.email, s.first_name, s.unsubscribe_token
  from picked p join public.intro_subscribers s on s.id = p.subscriber_id;
end;
$$;
revoke all on function public.claim_followup_recipients(uuid, integer) from public, anon, authenticated;
grant execute on function public.claim_followup_recipients(uuid, integer) to service_role;
