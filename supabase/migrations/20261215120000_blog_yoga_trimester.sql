-- Blog: „Jóga otthon kezdőknek”: „második harmadtól” helyett a hivatalos „második trimesztertől” (Bálint kérése, 2026. december 15.).
update public.blog_posts
   set body = replace(body, 'a második harmadtól a hosszú hanyatt fekvés', 'a második trimesztertől a hosszú hanyatt fekvés')
 where slug = 'joga-otthon-kezdoknek';
