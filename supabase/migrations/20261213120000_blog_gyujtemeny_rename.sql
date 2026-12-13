-- 2026. december 13. (Bálint döntése): az „Enciklopédia” elnevezés helyett „Gyűjtemény”
-- (például „A Légzéstechnikák Gyűjteménye”). A közzétett blogcikkekben csak az „Enciklopédiájában” alak fordul elő.
update public.blog_posts
set title = replace(title, 'Enciklopédiájában', 'Gyűjteményében'),
    excerpt = replace(excerpt, 'Enciklopédiájában', 'Gyűjteményében'),
    body = replace(body, 'Enciklopédiájában', 'Gyűjteményében')
where coalesce(title, '') || coalesce(excerpt, '') || coalesce(body, '') like '%Enciklopédiájában%';
