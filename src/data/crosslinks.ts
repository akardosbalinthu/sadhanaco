/**
 * Kapcsolatok a három enciklopédia között (légzéstechnika, meditáció, mantra).
 * Kézzel összeállított párok, mindegyikhez egy rövid, mindkét irányból olvasható indoklással.
 * A visszafelé mutató linkek ebből automatikusan keletkeznek.
 *
 * Szabályok (ellenőrzés: npx tsx scripts/check-crosslinks.ts):
 * - elsősorban hagyományvonalon belüli, egymással összeillő gyakorlatok;
 * - felügyeletet igénylő (magas kockázatú) légzéstechnika meditáció- és mantraoldalon soha nem jelenik meg ajánlásként
 *   (az ilyen pár csak a légzéstechnika adatlapján látszik, egy irányban);
 * - kezdő szintű tétel (1-2) mellé nem kerül haladó (4-5) tétel.
 */

export type CrossKind = "b" | "m" | "t";
export type CrossRef = `${CrossKind}:${string}`;

export const CROSSLINKS: [CrossRef, CrossRef, string][] = [
  // Jóga, hatha, rádzsa-jóga
  ["m:dharana-dhyana-szamadhi", "b:anuloma-viloma", "Patandzsali sorrendjében a légzés szabályozása (pránájáma) előzi meg a koncentrációt."],
  ["m:dharana-dhyana-szamadhi", "b:nadi-sodhana", "Patandzsali sorrendjében a légzés szabályozása (pránájáma) előzi meg a koncentrációt."],
  ["m:dharana-dhyana-szamadhi", "b:kevala-kumbhaka", "A hatha-jóga szerint a magától beálló légzésszünet (kévala kumbhaka) vezet a mély koncentrációba."],
  ["m:dharana-dhyana-szamadhi", "t:patandzsali-invokacio", "A Patandzsalinak szóló hódolat a rádzsa-jóga gyakorlásának hagyományos nyitánya."],
  ["m:dharana-dhyana-szamadhi", "t:om", "A Jóga-szútra (1.27-28) az Óm ismétlését és jelentésének szemlélését ajánlja."],
  ["m:japa", "b:dirgha", "A nyugodt, teljes jógikus légzés jó előkészítése a mantraismétlésnek."],
  ["m:japa", "t:om", "A legrégebbi és legegyszerűbb mantra, a dzsapa klasszikus tárgya."],
  ["m:japa", "t:om-namah-sivaja", "A saiva hagyomány öt szótagú mantráját dzsapaként, málán ismétlik."],
  ["m:japa", "t:hare-krisna", "A vaisnava hagyományban a mahámantra málán ismételt dzsapája napi gyakorlat."],
  ["m:japa", "t:ram-nam", "Ráma neve az egyik legrövidebb, napközben is ismételhető dzsapa-mantra."],
  ["m:japa", "t:sri-ram-dzsaj-ram", "Pápa Rámdász ezt a névmantrát ismételtette dzsapaként, számolás nélkül is."],
  ["m:japa", "t:vahiguru", "A szikh nám szimran ugyanaz a névismétlés, amit a jóga dzsapának nevez."],
  ["m:japa", "t:navkar", "A dzsainok málán, 108 ismétléssel mondják, a dzsapa szerkezetében."],
  ["m:ajapa-japa", "b:uddzsaji", "Az adzsapa dzsapa hagyományosan uddzsájí légzéssel kíséri a légzés hangját."],
  ["m:ajapa-japa", "t:szoham", "Az adzsapa dzsapa mantrája maga a Szóham, a légzés hangja."],
  ["m:nadanuszandhana", "b:bhramari", "A zümmögő légzés a belső hang hallgatásának hagyományos előkészítője."],
  ["m:nadanuszandhana", "t:om", "A hangjóga szerint az Óm a belső hang legfinomabb rétegére vezet."],
  ["m:joga-nidra", "b:dirgha", "A jóga nidra a nyugodt, teljes légzés tudatosításával mélyül el."],
  ["m:joga-nidra", "t:om-santi", "A jóga nidra hagyományosan a hármas béke fohászával zárul."],
  ["m:csakra-kundalini", "b:maha-bandha", "Mindkettő a haladó hatha- és kundalini-gyakorlat része, tapasztalt tanár mellett."],
  ["m:csakra-kundalini", "b:nadi-sodhana", "A csatornatisztító légzés a hagyomány szerint a csakra-meditáció előfeltétele."],
  ["m:nadi-shodhana", "b:anuloma-viloma", "A meditáció alapja a váltott orrlyukas légzés, visszatartás nélkül."],
  ["m:nadi-shodhana", "b:nadi-sodhana", "Ugyanaz a csatornatisztító légzés, visszatartással kiegészítve."],
  ["m:nadi-shodhana", "b:csandra-bhedana", "A bal orrlyukas, nyugtató légzés ugyanennek a családnak a része."],
  ["m:kirtan-kriya", "b:szegmentalt-legzes", "Mindkettő a kundalini jóga (3HO) gyakorlatrendjéből való."],
  ["m:kirtan-kriya", "t:sza-ta-na-ma", "A kírtan krija mantrája maga a Szá Tá Ná Má."],
  ["m:kirtan-kriya", "t:szat-nam", "A Szá Tá Ná Má a Szat Nám szavak hangjaira bontásából született."],
  ["m:vigyana-bhairava", "b:kevala-kumbhaka", "A Vigjána-bhairava első technikái a két légzés közti természetes szünetre figyelnek."],
  ["m:vigyana-bhairava", "t:szoham", "A Vigjána-bhairava a légzés hamsza-hangját is a figyelem tárgyává teszi."],
  ["m:vigyana-bhairava", "t:om-namah-sivaja", "A Vigjána-bhairava saiva tantra; a saivák legfőbb mantrája a pancsáksara."],
  ["m:neti-neti", "t:sivoham", "A Nirvána-satkam versszakai pontosan a „nem ez, nem ez” módszerét követik."],
  ["m:atma-vicsara", "t:sivoham", "Mindkettő az advaita önkutatás kérdését teszi fel, hogy ki vagyok én."],
  ["m:en-vagyok", "t:szoham", "A Szóham jelentése „Az vagyok én”: az „én vagyok” érzés hagyományos mantrája."],

  // Théraváda
  ["m:anapanaszati", "b:rekeszlegzes", "A nyugodt hasi légzés után könnyebb a légzést beavatkozás nélkül figyelni."],
  ["m:anapanaszati", "t:buddho", "A thai erdei hagyomány a légzés figyelését a buddhó szóval köti össze."],
  ["m:csankama", "t:buddho", "A thai erdei kolostorokban a sétáló meditációt is lépésenkénti buddhóval gyakorolják."],
  ["m:metta", "t:szabbe-szatta", "A mettá-meditáció klasszikus páli jókívánság-formulája."],
  ["m:metta", "t:karanija-metta", "A jóindulat szútrája a mettá-gyakorlás hagyományos szövege."],
  ["m:metta", "t:khamemi", "A dzsain megbocsátó fohász ugyanazt a minden lény iránti barátságot fejezi ki."],
  ["m:karuna", "t:szabbe-szatta", "A jókívánság-formula „legyen szenvedéstől mentes” sora maga az együttérzés."],
  ["m:msc", "t:szabbe-szatta", "Az önegyüttérzés program jókívánság-mondatai a páli mettá-formulákból erednek."],
  ["m:marananuszati", "t:aniccsa-vata", "A múlandóság verse a halál tudatosításának hagyományos szövege."],

  // Zen, Tiszta Föld és kelet-ázsiai buddhizmus
  ["m:zazen-szuszokukan", "b:dantien-legzes", "A zen a has (hara) középpontú, természetes légzésre épít, ahogy a taoista dantien-légzés is."],
  ["m:zazen-szuszokukan", "t:gate-gate", "A zen kolostorokban az ülés előtt vagy után a Szívszútrát recitálják."],
  ["m:zazen-szuszokukan", "t:enmei-dzsukku", "A rinzai zen közösségek napi recitációja."],
  ["m:sikantaza", "t:gate-gate", "A szótó zen napi recitációja a Szívszútra, a „csak ülés” kerete."],
  ["m:nienfo-nembutsu", "t:nembucu", "A meditáció tárgya maga Amida Buddha neve."],
  ["m:nienfo-nembutsu", "t:kuanjin", "A Tiszta Föld templomaiban Amida neve mellett Kuan-jin nevét is recitálják."],

  // Tibeti buddhizmus és bön
  ["m:sine", "b:kilenc-tisztito-legzes", "A tibeti hagyományban a nyugalmi meditációt a kilenc tisztító légzés vezeti be."],
  ["m:sine", "t:om-a-hum", "A három szótag légzéshez kötött recitációja a tibeti nyugalmi meditáció egyik horgonya."],
  ["m:tsa-lung", "b:kilenc-tisztito-legzes", "A bön szél- és csatornagyakorlatokat is a kilenc tisztító légzés készíti elő."],
  ["m:tsa-lung", "b:vazalegzes", "A vázalégzés a tibeti és bön szélgyakorlatok alapja."],
  ["m:bon-thigle", "b:kilenc-tisztito-legzes", "A bön ülések hagyományosan a kilenc tisztító légzéssel kezdődnek."],
  ["m:tummo", "b:tummo-legzes", "A belső tűz jógájának légzéstechnikai része; mindkettő tapasztalt tanárt igényel."],
  ["m:tummo", "b:vazalegzes", "A tummo a vázalégzésre épül; mindkettő tapasztalt tanárt igényel."],
  ["m:tummo", "b:wim-hof", "A Wim Hof-módszer a tibeti belső tűz gyakorlatából merít; csak felügyelettel ajánlott."],
  ["m:tummo", "b:hideg-adaptacios-legzes", "A hidegtűrés légzéstechnikái a tummo hagyományából merítenek; csak felügyelettel ajánlottak."],
  ["m:tonglen", "t:om-mani-padme-hum", "Mindkettő az együttérzés tibeti gyakorlata, Avalókitésvara jegyében."],

  // Taoista hagyomány
  ["m:belso-mosoly", "b:dantien-legzes", "Mindkettő taoista alapgyakorlat, a has középpontú, természetes légzéssel."],
  ["m:zhan-zhuang", "b:dantien-legzes", "Az állómeditáció légzése a természetes, hasi dantien-légzés."],
  ["m:mikrokozmikus-palya", "b:forditott-hasi-legzes", "A taoista belső körforgás gyakorlásában hagyományosan a fordított hasi légzést használják."],
  ["m:neidan", "b:embrionalis-legzes", "A belső alkímia célja a hagyomány szerint az embrionális légzés."],
  ["m:neidan", "b:teknoslegzes", "A lassú, alig érzékelhető teknőslégzés a taoista belső alkímia része."],
  ["m:zuowang", "b:embrionalis-legzes", "A taoista csendmeditáció elmélyülésében a légzés az embrionális légzéshez finomodik."],
  ["m:hat-gyogyito-hang", "b:megnyujtott-kilegzes", "Mindkettő a hosszan nyújtott, csendesítő kilégzésre épít."],

  // Szekuláris, klinikai és szomatikus
  ["m:koherens-legzes", "b:koherens-legzes", "Ugyanaz a percenként kb. 6 légvételes ritmus, a légzéstechnika felől nézve."],
  ["m:koherens-legzes", "b:heartmath", "A szívfókuszú légzés a koherens ritmust érzelmi ráhangolódással egészíti ki."],
  ["m:nsdr", "b:legzes-4-7-8", "Mindkettő esti elcsendesedésre és az alvás előkészítésére való."],
  ["m:nsdr", "b:megnyujtott-kilegzes", "A hosszabb kilégzés a mély pihenés élettani alapja."],
  ["m:mbsr", "b:rekeszlegzes", "A program a nyugodt hasi légzés tudatosításával kezdődik."],
  ["m:somatic-experiencing", "b:voo-hanglegzes", "A „Voo” hanglégzést Peter Levine, a módszer megalkotója dolgozta ki."],
  ["m:osho-nadabrahma", "b:bhramari", "Mindkettő a zümmögés rezgésével csendesít."],
  ["m:osho-csakra-hangok", "b:voo-hanglegzes", "Mindkettő a hangadás testi rezgésével dolgozik."],
  ["m:osho-dinamikus", "b:bhasztrika", "A dinamikus meditáció első szakaszának gyors orrlégzése a fújtató légzés rokona."],

  // Légzéstechnika és mantra
  ["b:bhramari", "t:om", "Mindkettő zümmögő „m” hanggal, hosszú kilégzéssel csendesít."],
  ["b:bhramari", "t:hari-om", "A Hari Om elnyújtott, zümmögő zárása a zümmögő légzés hatására épít."],
  ["b:megnyujtott-kilegzes", "t:om", "Az Óm hosszan zengő hangja magától meghosszabbítja a kilégzést."],
  ["b:voo-hanglegzes", "t:om", "Mindkettő mély, zengő hangadás hosszú kilégzéssel."],
  ["b:uddzsaji", "t:szoham", "A Szóham szótagjait a hagyomány szerint az uddzsájí légzés hangja kíséri."],
  ["b:koherens-legzes", "t:om-mani-padme-hum", "A lassú mantrarecitáció a kutatások szerint percenként kb. 6 légvételre lassítja a légzést."],
  ["b:kilenc-tisztito-legzes", "t:om-a-hum", "Mindkettő a tibeti ülés légzéshez kötött nyitánya."],
  ["b:szegmentalt-legzes", "t:szat-nam", "A kundalini jógában a szegmentált légzést gyakran a Szat Nám kíséri."],
  // További párok
  ["m:neti-neti", "t:aszato-ma", "Mindkettő a Brihadáranjaka-upanisadból való, az advaita szemlélődés forrásából."],
  ["b:uddzsaji", "t:vande-gurunam", "Az astanga vinyásza óra ezzel a fohásszal kezdődik, és uddzsájí légzéssel folyik."],
  ["m:kirtan-kriya", "t:ong-namo-guru-dev-namo", "A kundalini jógában minden gyakorlás ezzel a hangoló mantrával kezdődik."],
  ["b:szegmentalt-legzes", "t:ong-namo-guru-dev-namo", "A kundalini jógában a légzőgyakorlatok előtt ezzel a mantrával hangolódnak rá."],
  ["m:anapanaszati", "t:namo-tassza", "A théraváda ülés hagyományosan a Buddhának szóló hódolattal kezdődik."],
  ["m:anapanaszati", "t:tiszarana", "A théraváda ülést a hódolat után a hármas menedék recitálása vezeti be."],
  ["m:zazen-szuszokukan", "t:nagy-egyutterzes-dharani", "A zen kolostorok napi recitációja, gyakran közvetlenül az ülés előtt."],
  ["m:lhaktong", "b:kilenc-tisztito-legzes", "A tibeti hagyományban a belátás meditációját is a kilenc tisztító légzés vezeti be."],
  ["m:body-scan", "b:rekeszlegzes", "A testpásztázás a nyugodt hasi légzés tudatosításával indul."],
  ["m:mbct", "b:rekeszlegzes", "A program rövid légzőgyakorlatai a nyugodt hasi légzésre épülnek."],
  ["m:dharana-dhyana-szamadhi", "b:szama-vritti", "A hatha-jóga egyenletes ritmusú légzése a koncentráció hagyományos előkészítője."],
  ["m:joga-nidra", "b:legzes-4-7-8", "Mindkettő esti elcsendesedésre és az alvás előkészítésére való."],
  ["m:metta", "b:heartmath", "Mindkettő a jóindulat és a hála érzésének felidézésével dolgozik."],
  ["m:metta", "t:szarvesam-szvasztir-bhavatu", "Mindkettő mindenkire kiterjedő, senkit ki nem záró jókívánságot fogalmaz meg."],
  ["m:karuna", "t:negy-mertekhetetlen", "A tibeti ima második sora az együttérzés (karuná) kívánsága."],
  ["m:mudita", "t:negy-mertekhetetlen", "A tibeti ima harmadik sora az örömteliség (muditá) kívánsága."],
  ["m:upekkha", "t:negy-mertekhetetlen", "A tibeti ima negyedik sora a kiegyensúlyozottság (upekkhá) kívánsága."],
  ["m:tonglen", "t:menedek-es-bodhicsitta", "A tonglen a bódhicsittára épül, amelyet ez a tibeti ima mond ki."],
  ["m:zazen-szuszokukan", "t:negy-nagy-fogadalom", "A zen közösségekben az ülés a négy nagy fogadalommal zárul."],
  ["m:sikantaza", "t:negy-nagy-fogadalom", "A szótó zen közösségekben az ülés a négy nagy fogadalommal zárul."],
  // Bővítés: új meditációk és légzéstechnikák (2026. december 7.)
  ["b:inayat-khan-elemi-legzesek", "m:zikr", "Az inájati szúfi közösségekben az elemi légzések a dzikr előtti ráhangolódást szolgálják."],
  ["b:eszkozvezerelt-lassu-legzes", "m:relaxacios-valasz", "Mindkettő a lassú légzés és a passzív figyelem vérnyomás- és stresszcsökkentő hatására épül."],
  ["b:middendorf-atelt-legzes", "m:body-scan", "A légzésmozgás finom érzékelése a test végigpásztázásának természetes kiegészítője."],
  ["b:feldenkrais-legzes", "m:body-scan", "A Feldenkrais-leckék a légzés és a mozgás finom érzékelésével a testtudatot fejlesztik."],
  ["b:udgith-pranajama", "t:om", "Az udgíth pránájáma a hosszan zengetett Óm hangra épül."],
  ["m:anusszati", "t:itipiszo", "Az Itipiszó a Buddha kilenc tulajdonságát sorolja: ez a buddhánusszati szövege."],
  ["m:anusszati", "t:buddho", "A thai erdei hagyomány buddhó mantrája a Buddha felidézéséből (buddhánusszati) ered."],
  ["m:nam-szimran", "t:vahiguru", "A nám szimran leggyakoribb tárgya a Váhiguru név ismétlése."],
  ["m:nam-szimran", "t:mul-mantar", "A Múl Mantar, a Guru Granth Száhib nyitó sora, a hajnali szimran része."],
  ["m:szamajika", "t:navkar", "A számájika idején a dzsainok gyakran a Navkár mantrát ismétlik málán."],
  ["m:szamajika", "t:khamemi", "A számájika a megbocsátás és a bocsánatkérés szándékával zárul, ahogy a Khámémi is."],
  ["m:preksa-dhjana", "b:dirgha", "A prékszá dhjána légzésészlelése a hosszú, lassú, teljes légzésre épül."],
  ["m:lodzsong", "t:negy-mertekhetetlen", "A négy mértékhetetlen fohásza a lodzsong együttérző szándékát fogalmazza meg."],
  ["m:lodzsong", "t:menedek-es-bodhicsitta", "A bódhicsitta felkeltése a lodzsong fő gyakorlatának középpontja."],
  ["m:lamrim", "t:menedek-es-bodhicsitta", "A lamrim ülései hagyományosan menedékvétellel és a bódhicsitta felidézésével kezdődnek."],
  ["m:tajcsi", "b:dantien-legzes", "A tajcsi lassú mozdulatait a csendes, alsó hasi (dantien) légzés kíséri."],
  ["m:baduanjin", "b:dantien-legzes", "A Nyolc brokát mozdulatai a csendes alhasi légzéssel összehangolva végzendők."],
  ["m:autogen-trening", "b:rekeszlegzes", "Az autogén tréning légzésgyakorlata a magától történő, nyugodt hasi légzést figyeli."],
  ["m:progressziv-izomrelaxacio", "b:megnyujtott-kilegzes", "Az izmok elengedése a hosszabb kilégzéssel összekapcsolva mélyebb ellazulást ad."],
  ["m:kavicsmeditacio", "b:rekeszlegzes", "A kavicsmeditáció képeit nyugodt, hasi légzés kíséri, gyerekeknél is."],
];
