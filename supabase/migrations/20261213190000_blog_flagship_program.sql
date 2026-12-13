-- A fő program neve: Út a Belső Szabadságig (2026. december 13., Bálint döntése).
-- A légzőgyakorlatos cikk záró ajánlójában a Társaság programja néven szerepel.
update public.blog_posts
set body = replace(
  body,
  'az [Upāya Társaságban](/upaya-tarsasag) hétről hétre, három egymásra épülő modulban haladhatsz, heti élő közös meditációval.',
  'az [Upāya Társaságban](/upaya-tarsasag) hétről hétre haladhatsz a fő programommal, az Út a Belső Szabadságig három egymásra épülő moduljával, heti élő közös meditációval.'
)
where slug = 'legzogyakorlatok-stressz-szorongas-ellen';
