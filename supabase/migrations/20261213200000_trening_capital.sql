-- A Tréning nagy T-vel (2026. december 13., Bálint döntése): így hivatkozunk a Bevezetés a Jelenlétbe tréningre.
update public.blog_posts
set body = replace(body, 'gyere el az egynapos élő tréningre:', 'gyere el az egynapos élő Tréningre:')
where body like '%gyere el az egynapos élő tréningre:%';

update public.price_catalog
set label = 'Egynapos Tréning részvételi díja'
where code = 'kepzes' and label = 'Egynapos tréning részvételi díja';
