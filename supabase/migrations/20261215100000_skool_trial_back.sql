-- A Skoolon visszakapcsolt a 7 napos próbaidő (2026. december 15., Bálint közlése): a blogcikkben is visszakerül.
update public.blog_posts
   set body = replace(body, 'az [Upāya Társaságban](/upaya-tarsasag) bármikor csatlakozhatsz', 'az [Upāya Társaságban](/upaya-tarsasag) 7 napos próbaidővel csatlakozhatsz'),
       updated_at = now()
 where body like '%az [Upāya Társaságban](/upaya-tarsasag) bármikor csatlakozhatsz%';
