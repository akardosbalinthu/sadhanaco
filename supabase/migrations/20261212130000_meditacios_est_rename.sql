-- A „Nyílt Meditációs Est” neve „Meditációs Est” (2026. december 12., Bálint döntése).
-- Csak a felhasználónak látható szövegek változnak; a technikai nevek (nyilt_est, /nyilt-estek) maradnak.
update public.price_catalog
   set label = replace(replace(label, 'Nyílt Meditációs Est', 'Meditációs Est'), 'Nyílt Est', 'Meditációs Est'),
       updated_at = now()
 where label like '%Nyílt Meditációs Est%' or label like '%Nyílt Est%';

update public.blog_posts
   set body    = replace(replace(body, 'Nyílt Meditációs Est', 'Meditációs Est'), 'Nyílt Est', 'Meditációs Est'),
       excerpt = replace(replace(excerpt, 'Nyílt Meditációs Est', 'Meditációs Est'), 'Nyílt Est', 'Meditációs Est')
 where body like '%Nyílt Meditációs Est%' or body like '%Nyílt Est%'
    or excerpt like '%Nyílt Meditációs Est%' or excerpt like '%Nyílt Est%';
