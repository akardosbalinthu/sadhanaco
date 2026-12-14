-- Szakmai lektori audit, 4. kör (2026. december 14.): egységes szakkifejezések a közzétett cikkekben.
-- „hiperventilláció” helyett „hiperventiláció”, „jóga nidra” helyett „jóga nidrá”
-- (a linkek útvonala, /meditaciok/joga-nidra, ékezet nélküli, ezért nem változik).
update public.blog_posts
set body = replace(body, 'hiperventilláció', 'hiperventiláció')
where body like '%hiperventilláció%';

update public.blog_posts
set body = replace(body, 'óga nidra', 'óga nidrá')
where body like '%óga nidra%';
