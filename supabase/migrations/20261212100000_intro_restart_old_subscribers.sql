-- A régi bevezetőre feliratkozottak is az új, 15 leveles (14 napos) A Jelenlét Alapjait kapják
-- (2026. december 12., Bálint kérése). Akik a 2026. december 10-i váltás előtt erősítettek meg, és az új
-- 1. levelet még nem kapták meg, az 1. levéltől kezdik újra; a következő levél a szokásos reggeli időpontban megy.
update public.intro_subscribers s
   set next_step = 1,
       next_send_at = public._intro_next_morning(s.time_zone, now())
 where s.confirmed_at is not null
   and s.unsubscribed_at is null
   and s.confirmed_at < timestamptz '2026-12-10 07:00:00+00'
   and not exists (select 1 from public.intro_sends i where i.subscriber_id = s.id and i.step = 1);
