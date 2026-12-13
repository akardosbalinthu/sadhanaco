-- A Skoolon megszűnt a 7 napos próbaidő (2026. december 12., Bálint közlése): a blogcikkekből is kikerül.
update public.blog_posts
   set body = replace(body, '7 napos próbaidővel csatlakozhatsz', 'bármikor csatlakozhatsz'),
       updated_at = now()
 where body like '%7 napos próbaidővel csatlakozhatsz%';
