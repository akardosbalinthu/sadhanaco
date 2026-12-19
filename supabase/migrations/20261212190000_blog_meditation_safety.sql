-- Szakmai lektori audit (2026. december 12.): a „Hogyan kezdj el meditálni” cikk biztonsági kerete.
-- Tolerancia-ablak, „Mikor állj meg?” szakasz, a testpásztázás nem ajánlott szorongásra kezdésnek,
-- a „biztonságos eszköz” általánosítás és a „hadúr” metafora javítása. Csak akkor módosít, ha minden szöveg pontosan megvan.
do $$
declare v text;
begin
  select body into v from public.blog_posts where slug = 'hogyan-kezdj-el-meditalni';
  if v is null then raise notice 'A cikk nincs az adatbázisban (például üres teszt-adatbázis), a javítás kimarad.'; return; end if;
  if position($q$Ez egy jól alátámasztott, biztonságos eszköz a figyelem és a stressz kezeléséhez.$q$ in v) = 0 then raise exception 'Hiányzó szöveg: %', left($q$Ez egy jól alátámasztott, biztonságos eszköz a figyelem és a stressz kezeléséhez.$q$, 40); end if;
  v := replace(v, $q$Ez egy jól alátámasztott, biztonságos eszköz a figyelem és a stressz kezeléséhez.$q$, $q$A legtöbb ember számára jól alátámasztott, biztonságos eszköz a figyelem és a stressz kezeléséhez.$q$);
  if position($q$Jó, ha a gondolataid nagyon pörögnek, mert a testérzetek kapaszkodót adnak. Az adatlap:$q$ in v) = 0 then raise exception 'Hiányzó szöveg: %', left($q$Jó, ha a gondolataid nagyon pörögnek, mert a testérzetek kapaszkodót adnak. Az adatlap:$q$, 40); end if;
  v := replace(v, $q$Jó, ha a gondolataid nagyon pörögnek, mert a testérzetek kapaszkodót adnak. Az adatlap:$q$, $q$Jó, ha a gondolataid nagyon pörögnek, mert a testérzetek kapaszkodót adnak. Ha egészségszorongással vagy feldolgozatlan traumával élsz, a testérzetek figyelése felkavaró lehet: ilyenkor kezdj inkább külső horgonnyal (a hangokkal vagy a talpad érzésével). Az adatlap:$q$);
  if position($q$Ilyenkor az ego első hadurával állsz szemben: a gondolatok és a felismerések urával.$q$ in v) = 0 then raise exception 'Hiányzó szöveg: %', left($q$Ilyenkor az ego első hadurával állsz szemben: a gondolatok és a felismerések urával.$q$, 40); end if;
  v := replace(v, $q$Ilyenkor az ego első hadurával állsz szemben: a gondolatok és a felismerések urával.$q$, $q$Ez az első nagy próba: a sürgetőnek tűnő gondolat.$q$);
  if position($q$Ilyenkor rövidebb, nyitott szemű gyakorlás vagy a testpásztázás jobb kezdés.$q$ in v) = 0 then raise exception 'Hiányzó szöveg: %', left($q$Ilyenkor rövidebb, nyitott szemű gyakorlás vagy a testpásztázás jobb kezdés.$q$, 40); end if;
  v := replace(v, $q$Ilyenkor rövidebb, nyitott szemű gyakorlás vagy a testpásztázás jobb kezdés.$q$, $q$Ilyenkor rövidebb, nyitott szemű gyakorlás jobb kezdés, külső horgonnyal: figyeld a hangokat vagy a talpad érzését.$q$);
  if position($q$

## Gyakori kérdések$q$ in v) = 0 then raise exception 'Hiányzó szöveg: %', left($q$

## Gyakori kérdések$q$, 40); end if;
  v := replace(v, $q$

## Gyakori kérdések$q$, $q$

## Mikor állj meg?

A sürgető ötlet megvárhat, az erős szorongás viszont nem kitartásra való. Ha meditáció közben erős félelem, pánik, régi emlékek vagy a testedtől való elszakadás érzése jön, nyisd ki a szemed, érezd a talpadat a földön, nézz körül, és nevezz meg magadban öt tárgyat. Ha nem múlik, hagyd abba, és sétálj egyet. Ez nem kudarc, hanem jó önszabályozás. Ha rendszeresen előfordul, kérj segítséget szakembertől.

## Gyakori kérdések$q$);
  update public.blog_posts set body = v, updated_at = now() where slug = 'hogyan-kezdj-el-meditalni';
end $$;
