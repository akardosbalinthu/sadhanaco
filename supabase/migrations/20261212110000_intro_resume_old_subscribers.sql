-- Visszavonás (2026. december 12., Bálint kérése): a régi feliratkozók nem kezdik elölről, hanem az új, 15 leveles
-- bevezetőt ott folytatják, ahol tartanak (az első három levél a két sorozatban azonos). A következő lépés a
-- legutóbb kiküldött levél utáni (intro_sends napló); a következő kiküldés ideje változatlan.
update public.intro_subscribers s
   set next_step = least(x.last_step + 1, 15)
  from (select subscriber_id, max(step) as last_step from public.intro_sends group by subscriber_id) x
 where x.subscriber_id = s.id
   and s.next_step = 1
   and s.confirmed_at < timestamptz '2026-12-10 07:00:00+00'
   and s.unsubscribed_at is null;
