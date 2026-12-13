-- A korábbi feliratkozók a bevezető után is kapnak leveleket (2026. december 12., Bálint döntése).
-- Ők a külön jelölőnégyzetet nem látták, ezért hozzájárulást nem rögzítünk nekik (marketing_consent_at üres marad):
-- külön mező jelöli, hogy Bálint döntése alapján kapnak további leveleket. A bevezető vége után sem törlődnek.

alter table public.intro_subscribers
  add column legacy_followup_at timestamptz;

comment on column public.intro_subscribers.legacy_followup_at is
  'A jelölőnégyzet bevezetése előtt feliratkozottak: Bálint 2026-12-12-i döntése alapján kapnak a bevezető után is leveleket; nem hozzájárulás.';

update public.intro_subscribers
   set legacy_followup_at = now()
 where confirmed_at is not null
   and unsubscribed_at is null
   and marketing_consent_at is null
   and created_at < timestamptz '2026-12-12 08:17:34+00'; -- a jelölőnégyzet élesítése

create or replace function public.purge_intro_subscribers()
returns void
language sql security definer
set search_path = ''
as $$
  delete from public.intro_subscribers
  where (confirmed_at is null and created_at < now() - interval '30 days')
     or (unsubscribed_at is not null and unsubscribed_at < now() - interval '30 days')
     or (confirmed_at is not null and next_step is null and marketing_consent_at is null
         and legacy_followup_at is null and last_sent_at < now() - interval '30 days');
$$;
