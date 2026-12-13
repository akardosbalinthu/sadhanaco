-- A mudrá- és bandha-adatlapok törlése után (2026. december 13.): frissített darabszámok a blogcikkekben.
update public.blog_posts set body = replace(body, '(95 technika)', '(92 technika)'), updated_at = now()
where slug = 'legzogyakorlatok-stressz-szorongas-ellen' and position('(95 technika)' in body) > 0;

update public.blog_posts set body = replace(replace(body, '136 technikát', '135 technikát'), '485 adatlap', '481 adatlap'), updated_at = now()
where slug = 'hogyan-kezdj-el-meditalni' and (position('136 technikát' in body) > 0 or position('485 adatlap' in body) > 0);
