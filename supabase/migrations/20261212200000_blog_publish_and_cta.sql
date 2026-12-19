-- Blog: a két piszkozat közzététele (Bálint jóváhagyása, 2026. december 12.), a helyőrzők nélkül;
-- mindhárom cikk zárása az ajánlási sorrend szerint (tréning, Meditációs Est, Upāya Társaság, ingyenes bevezető).
do $$
declare v text;
begin
  select body into v from public.blog_posts where slug = 'legzogyakorlatok-stressz-szorongas-ellen';
  if v is null then raise notice 'A cikk nincs az adatbázisban (például üres teszt-adatbázis), a javítás kimarad.'; return; end if;
  v := regexp_replace(v, E'\\n\\n\\[SAJÁT TAPASZTALAT:[^\\]]*\\]', '', 'g');
  if position('[SAJÁT TAPASZTALAT' in v) > 0 then raise exception 'Maradt helyőrző: legzogyakorlatok-stressz-szorongas-ellen'; end if;
  if (length(v) - length(replace(v, $q$fiziológiai sóhaj$q$, ''))) / length($q$fiziológiai sóhaj$q$) <> 4 then raise exception 'Hiányzó szöveg: legzogyakorlatok-stressz-szorongas-ellen 0'; end if;
  v := replace(v, $q$fiziológiai sóhaj$q$, $q$fiziológiás sóhaj$q$);
  if (length(v) - length(replace(v, $q$Az alábbi technikák egészséges felnőtteknek biztonságosak$q$, ''))) / length($q$Az alábbi technikák egészséges felnőtteknek biztonságosak$q$) <> 1 then raise exception 'Hiányzó szöveg: legzogyakorlatok-stressz-szorongas-ellen 1'; end if;
  v := replace(v, $q$Az alábbi technikák egészséges felnőtteknek biztonságosak$q$, $q$Az alábbi technikák a legtöbb egészséges felnőtt számára biztonságosak$q$);
  if (length(v) - length(replace(v, $q$A lassú, nyugodt légzőgyakorlatok egészséges felnőtteknek biztonságosak.$q$, ''))) / length($q$A lassú, nyugodt légzőgyakorlatok egészséges felnőtteknek biztonságosak.$q$) <> 1 then raise exception 'Hiányzó szöveg: legzogyakorlatok-stressz-szorongas-ellen 2'; end if;
  v := replace(v, $q$A lassú, nyugodt légzőgyakorlatok egészséges felnőtteknek biztonságosak.$q$, $q$A lassú, nyugodt légzőgyakorlatok a legtöbb egészséges felnőtt számára biztonságosak.$q$);
  if (length(v) - length(replace(v, $q$kiválasztod az időt (1, 3, 5 vagy 10 perc), és egy kör vezet:$q$, ''))) / length($q$kiválasztod az időt (1, 3, 5 vagy 10 perc), és egy kör vezet:$q$) <> 1 then raise exception 'Hiányzó szöveg: legzogyakorlatok-stressz-szorongas-ellen 3'; end if;
  v := replace(v, $q$kiválasztod az időt (1, 3, 5 vagy 10 perc), és egy kör vezet:$q$, $q$kiválasztod, hány percig vagy hány körön át gyakorolsz (az ütemező csak a kezdőknek ajánlott mennyiséget kínálja fel), és egy kör vezet:$q$);
  if (length(v) - length(replace(v, $q$Ha szeretnéd lépésről lépésre elkezdeni, iratkozz fel az ingyenes, 14 napos bevezetőre: [A Jelenlét Alapjai](/ingyenes). Két héten át naponta küldök egy rövid levelet egy pár perces feladattal. Mozgás, légzés, meditáció, eszköz és előképzettség nélkül.

Ha utána társaságban folytatnád, az [Upāya Társaság](/upaya-tarsasag) online közösségében bármikor csatlakozhatsz. Ott a légzés és a meditáció rendszerezett, egymásra épülő szakaszokban folytatódik, hetente élő közös meditációval. Ha Budapesten élsz, személyesen is gyakorolhatunk együtt egy [Meditációs Esten](/nyilt-estek).$q$, ''))) / length($q$Ha szeretnéd lépésről lépésre elkezdeni, iratkozz fel az ingyenes, 14 napos bevezetőre: [A Jelenlét Alapjai](/ingyenes). Két héten át naponta küldök egy rövid levelet egy pár perces feladattal. Mozgás, légzés, meditáció, eszköz és előképzettség nélkül.

Ha utána társaságban folytatnád, az [Upāya Társaság](/upaya-tarsasag) online közösségében bármikor csatlakozhatsz. Ott a légzés és a meditáció rendszerezett, egymásra épülő szakaszokban folytatódik, hetente élő közös meditációval. Ha Budapesten élsz, személyesen is gyakorolhatunk együtt egy [Meditációs Esten](/nyilt-estek).$q$) <> 1 then raise exception 'Hiányzó szöveg: legzogyakorlatok-stressz-szorongas-ellen 4'; end if;
  v := replace(v, $q$Ha szeretnéd lépésről lépésre elkezdeni, iratkozz fel az ingyenes, 14 napos bevezetőre: [A Jelenlét Alapjai](/ingyenes). Két héten át naponta küldök egy rövid levelet egy pár perces feladattal. Mozgás, légzés, meditáció, eszköz és előképzettség nélkül.

Ha utána társaságban folytatnád, az [Upāya Társaság](/upaya-tarsasag) online közösségében bármikor csatlakozhatsz. Ott a légzés és a meditáció rendszerezett, egymásra épülő szakaszokban folytatódik, hetente élő közös meditációval. Ha Budapesten élsz, személyesen is gyakorolhatunk együtt egy [Meditációs Esten](/nyilt-estek).$q$, $q$Ha személyesen tanulnád meg az alapokat, gyere el az egynapos élő tréningre: [Bevezetés a Jelenlétbe](/elo-esemenyek). Egy nap alatt megtanulsz egy biztonságos, stresszes helyzetekben is jól használható légzést és egy kezdőbarát meditációt, személyes visszajelzéssel.

Ha előbb csak egy estére jönnél, egy [Meditációs Esten](/elo-esemenyek#nyilt-estek) kis csoportban gyakorolhatunk együtt Budapesten. Ha pedig rendszeresen folytatnád, az [Upāya Társaságban](/upaya-tarsasag) hétről hétre, három egymásra épülő modulban haladhatsz, heti élő közös meditációval.

Otthon, a saját tempódban is elkezdheted: az ingyenes, 14 napos bevezetőben ([A Jelenlét Alapjai](/ingyenes)) naponta küldök egy rövid levelet egy pár perces feladattal, eszköz és előképzettség nélkül.$q$);
  update public.blog_posts set body = v, updated_at = now(), status = 'published', published_at = now() where slug = 'legzogyakorlatok-stressz-szorongas-ellen';
  select body into v from public.blog_posts where slug = 'kronikus-stressz-tunetei';
  if v is null then raise notice 'A cikk nincs az adatbázisban (például üres teszt-adatbázis), a javítás kimarad.'; return; end if;
  v := regexp_replace(v, E'\\n\\n\\[SAJÁT TAPASZTALAT:[^\\]]*\\]', '', 'g');
  if position('[SAJÁT TAPASZTALAT' in v) > 0 then raise exception 'Maradt helyőrző: kronikus-stressz-tunetei'; end if;
  if (length(v) - length(replace(v, $q$Ha szeretnéd lépésről lépésre, a saját tempódban elkezdeni, iratkozz fel az ingyenes, 14 napos bevezetőre: [A Jelenlét Alapjai](/ingyenes). Két héten át naponta küldök egy rövid levelet egy pár perces feladattal (mozgás, légzés, meditáció), amellyel megtanulod észrevenni a feszültséget a testedben, és visszatalálni a nyugalomhoz.

Ha nem szeretnéd egyedül csinálni, az [Upāya Társaság](/upaya-tarsasag) online közösségében bármikor csatlakozhatsz. Mindenki helyett helytállsz. Ott valaki rád is figyel.$q$, ''))) / length($q$Ha szeretnéd lépésről lépésre, a saját tempódban elkezdeni, iratkozz fel az ingyenes, 14 napos bevezetőre: [A Jelenlét Alapjai](/ingyenes). Két héten át naponta küldök egy rövid levelet egy pár perces feladattal (mozgás, légzés, meditáció), amellyel megtanulod észrevenni a feszültséget a testedben, és visszatalálni a nyugalomhoz.

Ha nem szeretnéd egyedül csinálni, az [Upāya Társaság](/upaya-tarsasag) online közösségében bármikor csatlakozhatsz. Mindenki helyett helytállsz. Ott valaki rád is figyel.$q$) <> 1 then raise exception 'Hiányzó szöveg: kronikus-stressz-tunetei 0'; end if;
  v := replace(v, $q$Ha szeretnéd lépésről lépésre, a saját tempódban elkezdeni, iratkozz fel az ingyenes, 14 napos bevezetőre: [A Jelenlét Alapjai](/ingyenes). Két héten át naponta küldök egy rövid levelet egy pár perces feladattal (mozgás, légzés, meditáció), amellyel megtanulod észrevenni a feszültséget a testedben, és visszatalálni a nyugalomhoz.

Ha nem szeretnéd egyedül csinálni, az [Upāya Társaság](/upaya-tarsasag) online közösségében bármikor csatlakozhatsz. Mindenki helyett helytállsz. Ott valaki rád is figyel.$q$, $q$Ha személyesen tanulnád meg, hogyan hozd vissza magad nyugalomba, gyere el az egynapos élő tréningre: [Bevezetés a Jelenlétbe](/elo-esemenyek). Egy nap alatt kapsz egy stresszes helyzetekben is jól használható légzést és egy kezdőbarát meditációt, személyes visszajelzéssel.

Ha előbb csak egy estére jönnél, egy [Meditációs Esten](/elo-esemenyek#nyilt-estek) kis csoportban gyakorolhatunk együtt Budapesten. Ha nem szeretnéd egyedül csinálni, az [Upāya Társaságban](/upaya-tarsasag) hétről hétre, közösségben folytathatod. Mindenki helyett helytállsz. Ott valaki rád is figyel.

Otthon, a saját tempódban is elkezdheted: az ingyenes, 14 napos bevezetőben ([A Jelenlét Alapjai](/ingyenes)) naponta küldök egy rövid levelet egy pár perces feladattal, amellyel megtanulod észrevenni a feszültséget a testedben.$q$);
  update public.blog_posts set body = v, updated_at = now(), status = 'published', published_at = now() where slug = 'kronikus-stressz-tunetei';
  select body into v from public.blog_posts where slug = 'hogyan-kezdj-el-meditalni';
  if v is null then raise notice 'A cikk nincs az adatbázisban (például üres teszt-adatbázis), a javítás kimarad.'; return; end if;
  if (length(v) - length(replace(v, $q$[Meditációs Esteket](/nyilt-estek)$q$, ''))) / length($q$[Meditációs Esteket](/nyilt-estek)$q$) <> 1 then raise exception 'Hiányzó szöveg: hogyan-kezdj-el-meditalni 0'; end if;
  v := replace(v, $q$[Meditációs Esteket](/nyilt-estek)$q$, $q$[Meditációs Esteket](/elo-esemenyek#nyilt-estek)$q$);
  if (length(v) - length(replace(v, $q$Ha lépésről lépésre szeretnéd elkezdeni, iratkozz fel az ingyenes, 14 napos bevezetőre: [A Jelenlét Alapjai](/ingyenes). Két héten át naponta küldök egy rövid levelet egy pár perces feladattal: mozgás, légzés, meditáció. Megtanulod észrevenni a feszültséget a testedben, megtalálod, hol és hogyan ülj, és gyakorlod, hogyan tartsd a figyelmed egy dolgon.

Ha a két hét után is folytatnád, az [Upāya Társaságban](/upaya-tarsasag) bármikor csatlakozhatsz, és együtt gyakorolhatunk tovább.$q$, ''))) / length($q$Ha lépésről lépésre szeretnéd elkezdeni, iratkozz fel az ingyenes, 14 napos bevezetőre: [A Jelenlét Alapjai](/ingyenes). Két héten át naponta küldök egy rövid levelet egy pár perces feladattal: mozgás, légzés, meditáció. Megtanulod észrevenni a feszültséget a testedben, megtalálod, hol és hogyan ülj, és gyakorlod, hogyan tartsd a figyelmed egy dolgon.

Ha a két hét után is folytatnád, az [Upāya Társaságban](/upaya-tarsasag) bármikor csatlakozhatsz, és együtt gyakorolhatunk tovább.$q$) <> 1 then raise exception 'Hiányzó szöveg: hogyan-kezdj-el-meditalni 1'; end if;
  v := replace(v, $q$Ha lépésről lépésre szeretnéd elkezdeni, iratkozz fel az ingyenes, 14 napos bevezetőre: [A Jelenlét Alapjai](/ingyenes). Két héten át naponta küldök egy rövid levelet egy pár perces feladattal: mozgás, légzés, meditáció. Megtanulod észrevenni a feszültséget a testedben, megtalálod, hol és hogyan ülj, és gyakorlod, hogyan tartsd a figyelmed egy dolgon.

Ha a két hét után is folytatnád, az [Upāya Társaságban](/upaya-tarsasag) bármikor csatlakozhatsz, és együtt gyakorolhatunk tovább.$q$, $q$Ha személyesen tanulnád meg az alapokat, gyere el az egynapos élő tréningre: [Bevezetés a Jelenlétbe](/elo-esemenyek). Egy nap alatt megtanulsz egy kezdőbarát meditációt és egy stresszes helyzetekben is jól használható légzést, személyes visszajelzéssel arról, hogyan ülsz és hogyan lélegzel.

Ha előbb csak egy estére jönnél, egy [Meditációs Esten](/elo-esemenyek#nyilt-estek) kis csoportban meditálhatunk együtt Budapesten. Ha rendszeresen folytatnád, az [Upāya Társaságban](/upaya-tarsasag) bármikor csatlakozhatsz, és együtt gyakorolhatunk tovább.

Otthon is elkezdheted: az ingyenes, 14 napos bevezetőben ([A Jelenlét Alapjai](/ingyenes)) naponta küldök egy rövid levelet egy pár perces feladattal: mozgás, légzés, meditáció.$q$);
  update public.blog_posts set body = v, updated_at = now() where slug = 'hogyan-kezdj-el-meditalni';
end $$;
