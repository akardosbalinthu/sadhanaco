-- 2026. december 13.: a blogcikkek darabszámai a bővített gyűjteményekhez igazodnak,
-- és a cikkek az új, kezdőknek való meditációs adatlapokra is hivatkoznak.
update public.blog_posts
set body = replace(replace(replace(replace(
      body,
      '(118 technikát, 13 hagyományból)', '(136 technikát, 13 hagyományból)'),
      '(77 nyílt mantrát,', '(90 nyílt mantrát,'),
      'a 443 adatlap mindegyikét', 'a 485 adatlap mindegyikét'),
      'kezdj inkább külső horgonnyal (a hangokkal vagy a talpad érzésével).',
      'kezdj inkább külső horgonnyal: a [hangok meditációjával](/meditaciok/hangok-meditacioja) vagy a [talpad érzésével](/meditaciok/talpak-a-foldon).')
where slug = 'hogyan-kezdj-el-meditalni';

update public.blog_posts
set body = replace(
      body,
      'Már napi 10 perc is érezhető különbséget hozhat néhány hét alatt.',
      'Már napi 10 perc is érezhető különbséget hozhat néhány hét alatt. Ha napközben, egy feszült pillanatban lépnél ki a pörgésből, a [háromperces légzőtér](/meditaciok/haromperces-legzoter) vagy a [STOP gyakorlat](/meditaciok/stop-gyakorlat) néhány perc alatt elvégezhető.')
where slug = 'kronikus-stressz-tunetei';
