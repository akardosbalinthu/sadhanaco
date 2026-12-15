-- Blog: az 5. cikk („Jóga otthon kezdőknek”) közzététele, Bálint jóváhagyásával (2026. december 15.).
-- A szöveg a piszkozatként feltöltött változat (forrás: docs/blog-piszkozatok/05-joga-otthon-kezdoknek.md), borítókép nélkül.
update public.blog_posts
   set status = 'published',
       published_at = coalesce(published_at, now())
 where slug = 'joga-otthon-kezdoknek';
