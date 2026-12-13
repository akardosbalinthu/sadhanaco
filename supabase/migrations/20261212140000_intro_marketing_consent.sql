-- Hozzájárulás a bevezető utáni levelekhez (2026. december 12., Bálint kérése).
-- A feliratkozó űrlapon külön, alapból be nem jelölt jelölőnégyzet: új Meditációs Estek, tréningek, szakmai cikkek,
-- egyéb ingyenes anyagok és az Upāya Társaság. A bevezető enélkül is jár. A hozzájárulás időpontja és forrása
-- rögzítve; aki hozzájárult, annak az adatai a bevezető után is megmaradnak (leiratkozásig).

alter table public.intro_subscribers
  add column marketing_consent_at timestamptz,
  add column marketing_consent_source text check (char_length(marketing_consent_source) <= 120);

drop function public.subscribe_intro(text, text, text, boolean);

create function public.subscribe_intro(p_email text, p_first_name text, p_source text, p_consent boolean, p_marketing boolean default false)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_name text := btrim(coalesce(p_first_name, ''));
  v_mkt boolean := coalesce(p_marketing, false);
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
    insert into public.intro_subscribers (email, first_name, source, privacy_consent_at, confirm_sent_at,
                                          marketing_consent_at, marketing_consent_source)
    values (v_email, v_name, left(p_source, 120), now(), now(),
            case when v_mkt then now() end, case when v_mkt then 'feliratkozo_urlap' end)
    returning * into v_row;
    return jsonb_build_object('status', 'pending', 'confirm_token', v_row.confirm_token, 'first_name', v_row.first_name);
  end if;

  if v_row.confirmed_at is not null and v_row.unsubscribed_at is null then
    -- Már futó feliratkozó: ha most bejelöli, rögzítjük a hozzájárulást (a meglévőt nem vonjuk vissza).
    if v_mkt and v_row.marketing_consent_at is null then
      update public.intro_subscribers
        set marketing_consent_at = now(), marketing_consent_source = 'feliratkozo_urlap'
      where id = v_row.id;
    end if;
    return jsonb_build_object('status', 'already');
  end if;

  if v_row.unsubscribed_at is null and v_row.confirm_sent_at > now() - interval '2 minutes' then
    return jsonb_build_object('status', 'throttled');
  end if;

  update public.intro_subscribers set
    first_name = v_name,
    source = left(p_source, 120),
    privacy_consent_at = now(),
    marketing_consent_at = case when v_mkt then now() end,
    marketing_consent_source = case when v_mkt then 'feliratkozo_urlap' end,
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

revoke all on function public.subscribe_intro(text, text, text, boolean, boolean) from public, anon, authenticated;
grant execute on function public.subscribe_intro(text, text, text, boolean, boolean) to service_role;

-- A bevezető végén csak az törlődik 30 nap után, aki nem kért további leveleket.
create or replace function public.purge_intro_subscribers()
returns void
language sql security definer
set search_path = ''
as $$
  delete from public.intro_subscribers
  where (confirmed_at is null and created_at < now() - interval '30 days')
     or (unsubscribed_at is not null and unsubscribed_at < now() - interval '30 days')
     or (confirmed_at is not null and next_step is null and marketing_consent_at is null
         and last_sent_at < now() - interval '30 days');
$$;
