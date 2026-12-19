/**
 * Idővonal (Tudástár, 2026. december 13.): a meditáció, a légzésgyakorlatok és kutatásuk története, a meglévő adatlapok,
 * a Klasszikus szövegek és a Kutatástár adataiból. Minden esemény egy Tudástár-lapra mutat; az évszámoknak az adatlappal
 * egyezniük kell. Ellenőrzés: npx tsx scripts/check-timeline.ts
 */
export type TimelineTradition = "indiai" | "buddhista" | "kinai" | "abrahami" | "tudomany";

export type TimelineRef = { kind: "legzes" | "meditacio" | "fogalom" | "szoveg" | "kutatas"; slug: string };

export type TimelineEvent = {
  /** Rendezéshez: év (negatív: időszámításunk előtt), évszázadnál a közepe. */
  year: number;
  /** Megjelenített időpont, ha nem pontos év (például „Kr. e. 5. század”). Szövegnél és kutatásnál üres: azokét a forrás adja. */
  label?: string;
  title: string;
  body: string;
  tradition: TimelineTradition;
  /** A hagyományok kalauzában: ha az állomás nem a hagyomány fő családjához tartozik (például dzsain, szikh). */
  family?: "dzsain-szikh";
  ref: TimelineRef;
};

export const TIMELINE_TRADITIONS: Record<TimelineTradition, { label: string; short: string }> = {
  indiai: { label: "Indiai hagyományok: jóga, hindu, dzsain és szikh", short: "Indiai" },
  buddhista: { label: "Buddhizmus", short: "Buddhista" },
  kinai: { label: "Kínai hagyományok: taoizmus és csikung", short: "Kínai" },
  abrahami: { label: "Zsidó, keresztény és szúfi hagyomány", short: "Zsidó, keresztény, szúfi" },
  tudomany: { label: "Modern módszerek és kutatás", short: "Kutatás és modern módszerek" },
};

export const TIMELINE_TRADITION_ORDER: TimelineTradition[] = ["indiai", "buddhista", "kinai", "abrahami", "tudomany"];

export const TIMELINE_ERAS: { from: number; label: string }[] = [
  { from: -5000, label: "Az időszámításunk előtti évszázadok" },
  { from: 1, label: "Az első évezred" },
  { from: 1000, label: "1000-1800" },
  { from: 1800, label: "1800-1950" },
  { from: 1950, label: "1950-től napjainkig" },
];

const EVENTS: TimelineEvent[] = [
  // Indiai hagyományok
  { year: -1500, label: "Kr. e. 2. évezred", tradition: "indiai", title: "Védikus himnuszok és szent szótagok", body: "A védikus kultúrában kialakul a szent szövegek pontos, ismételt recitálása, a mantrázás és a dzsapa gyökere.", ref: { kind: "meditacio", slug: "japa" } },
  { year: -700, label: "Kr. e. 8-6. század", tradition: "indiai", title: "Az upanisadok: Óm és a légzés", body: "A korai upanisadok az Óm szótagot és a légzést a befelé forduló szemlélődés tárgyaként írják le.", ref: { kind: "legzes", slug: "udgith-pranajama" } },
  { year: -650, label: "Kr. e. 7-6. század", tradition: "indiai", title: "„Nem ez, nem ez”", body: "A Brhadáranjaka-upanisad tagadó módszere (néti néti), amely később a védánta önvizsgálatának alapja lesz.", ref: { kind: "meditacio", slug: "neti-neti" } },
  { year: -550, label: "Kr. e. 6-5. század", tradition: "indiai", family: "dzsain-szikh", title: "Mahávíra és a dzsain kiegyensúlyozottság", body: "A dzsain hagyomány a lelki kiegyensúlyozottság rendszeres gyakorlását (számájika) a laikusok fogadalmai közé emeli.", ref: { kind: "meditacio", slug: "szamajika" } },
  { year: 0, tradition: "indiai", title: "Bhagavad-gítá", body: "A Mahábhárata részeként megfogalmazódik a cselekvés, a tudás és az odaadás jógája; a hatodik fejezet a meditációs ülést írja le.", ref: { kind: "szoveg", slug: "bhagavad-gita" } },
  { year: 400, tradition: "indiai", title: "Patandzsali Jóga-szútrái", body: "A klasszikus jóga alapszövege; itt jelenik meg a nyolc ág és a jóga mint az elme hullámzásainak megfékezése.", ref: { kind: "szoveg", slug: "joga-szutrak" } },
  { year: 800, label: "7-9. század", tradition: "indiai", title: "Vigjána-bhairava-tantra", body: "A kasmíri tantrikus szöveg 112 rövid figyelemgyakorlatot ír le, köztük a légzés fordulópontjainak észlelését.", ref: { kind: "meditacio", slug: "vigyana-bhairava" } },
  { year: 750, label: "8. század", tradition: "indiai", title: "Sankara és az advaita védánta", body: "Sankara rendszerezi a nem-kettősség tanítását, amelyben a „nem ez, nem ez” vizsgálódás központi szerepet kap.", ref: { kind: "meditacio", slug: "neti-neti" } },
  { year: 1450, tradition: "indiai", title: "Hatha-jóga-pradípiká", body: "Szvátmárama összefoglalja a hatha-jóga ászanáit, kumbhakáit, mudráit és bandháit; a mai légzőgyakorlatok jó része innen ered.", ref: { kind: "szoveg", slug: "hatha-joga-pradipika" } },
  { year: 1469, tradition: "indiai", family: "dzsain-szikh", title: "Guru Nának születése", body: "A szikh hagyomány alapítója; tanításában az Isten nevére való folyamatos emlékezés (nám szimran) a fő gyakorlat.", ref: { kind: "meditacio", slug: "nam-szimran" } },
  { year: 1577, tradition: "indiai", title: "Satcsakra-nirúpana", body: "A hat csakra részletes leírása, amely a későbbi nyugati csakraelképzelések fő forrása lett.", ref: { kind: "meditacio", slug: "csakra-kundalini" } },
  { year: 1690, tradition: "indiai", title: "Ghéranda-szamhitá", body: "A hatha-jóga hét lépésbe rendezett kézikönyve, 32 ászanával és 25 mudrával.", ref: { kind: "szoveg", slug: "gheranda-szamhita" } },
  { year: 1861, tradition: "indiai", title: "A krija-jóga újjáéledése", body: "Láhiri Mahásaja beavatásával indul a krija-jóga modern vonala, amely 1920-tól nyugaton is ismert lesz.", ref: { kind: "meditacio", slug: "krija-joga" } },
  { year: 1896, tradition: "indiai", title: "Vivékánanda: Rádzsa-jóga", body: "A könyv a Jóga-szútrákat a nyugati olvasó számára a jóga központi művévé teszi.", ref: { kind: "meditacio", slug: "dharana-dhyana-szamadhi" } },
  { year: 1919, tradition: "indiai", title: "A csakrák nyugaton", body: "Arthur Avalon (John Woodroffe) angol fordításban kiadja a csakrákról szóló tantrikus szövegeket.", ref: { kind: "meditacio", slug: "csakra-kundalini" } },
  { year: 1910, label: "20. század eleje", tradition: "indiai", title: "Rámana Mahársi önvizsgálata", body: "Tiruvannámalaiban a „Ki vagyok én?” kérdésre épülő önvizsgálat (átma-vicsára) tanítása.", ref: { kind: "meditacio", slug: "atma-vicsara" } },
  { year: 1955, tradition: "indiai", title: "A transzcendentális meditáció", body: "Mahárisi Mahes Jógi 1955-től Indiában, 1959-től nemzetközileg tanítja a mantraalapú módszert.", ref: { kind: "meditacio", slug: "transzcendentalis-meditacio" } },
  { year: 1965, label: "1960-70-es évek", tradition: "indiai", title: "A jóga nidrá mai formája", body: "Szvámí Szatjánanda a Bihari Jógaiskolában kidolgozza a vezetett mélyrelaxáció máig használt szerkezetét.", ref: { kind: "meditacio", slug: "joga-nidra" } },
  { year: 1969, tradition: "indiai", title: "A kundaliní-jóga nyugaton", body: "Yogi Bhajan 1969-től tanítja az Egyesült Államokban a gyors ritmusú légzést is használó kundaliní-jógát.", ref: { kind: "legzes", slug: "tuzlegzes" } },

  // Buddhizmus
  { year: -450, tradition: "buddhista", title: "A légzésfigyelés tanítása", body: "Az Ánápánaszati-szutta tizenhat lépése: a légzés figyelése a testtől a belátásig.", ref: { kind: "szoveg", slug: "anapanaszati-szutta" } },
  { year: -449, tradition: "buddhista", title: "A figyelem négy alapja", body: "A Szatipatthána-szutta a test, az érzések, az elme és a jelenségek figyelését írja le; a mai mindfulness legfontosabb történeti forrása.", ref: { kind: "szoveg", slug: "szatipatthana-szutta" } },
  { year: -50, label: "Kr. e. 1. század", tradition: "buddhista", title: "A páli kánon írásba foglalása", body: "Srí Lankán leírják az addig szóban hagyományozott tanításokat.", ref: { kind: "meditacio", slug: "anapanaszati" } },
  { year: 150, label: "2. század", tradition: "buddhista", title: "Nágárdzsuna és a középút filozófiája", body: "A madhjamaka iskola, amelynek ürességtana a tibeti belátásmeditáció alapja lesz.", ref: { kind: "meditacio", slug: "lhaktong" } },
  { year: 380, label: "4. század", tradition: "buddhista", title: "Aszanga és a nyugalom kilenc foka", body: "Az indiai jógácsára iskola leírja a nyugalmi meditáció (samatha) fokozatait, amelyeket a tibeti hagyomány átvett.", ref: { kind: "meditacio", slug: "sine" } },
  { year: 430, tradition: "buddhista", title: "Viszuddhimagga", body: "Buddhaghósza Srí Lankán megírja a théraváda nagy meditációs kézikönyvét, 40 meditációs tárggyal.", ref: { kind: "szoveg", slug: "viszuddhimagga" } },
  { year: 550, label: "6. század", tradition: "buddhista", title: "A tientaj nyugalom és belátás", body: "Kínában rendszerezik a nyugalom és a belátás (zhiguan) együttes gyakorlását.", ref: { kind: "meditacio", slug: "zhiguan" } },
  { year: 600, label: "4-7. század", tradition: "buddhista", title: "A Buddha nevének felidézése", body: "Kínában kialakul a Tiszta Föld hagyomány nevén szólító gyakorlata (nienfo).", ref: { kind: "meditacio", slug: "nienfo-nembutsu" } },
  { year: 770, label: "8. század", tradition: "buddhista", title: "A dzogcsen Tibetben", body: "Padmaszambhava és Vimalamitra idején megjelenik Tibetben a természetes tudatosság tanítása.", ref: { kind: "meditacio", slug: "trekcso" } },
  { year: 1050, label: "11. század", tradition: "buddhista", title: "Marpa, Milarepa és a belső hő", body: "Indiai forrásokból Tibetbe kerül a tummo, a belső hő jógája.", ref: { kind: "meditacio", slug: "tummo" } },
  { year: 1100, label: "11-12. század", tradition: "buddhista", title: "Az elmeképzés és a tonglen", body: "Atísa tanításából a kadam szerzetesek rendszerezik az együttérzés fejlesztésének gyakorlatait.", ref: { kind: "meditacio", slug: "tonglen" } },
  { year: 1150, label: "12. század", tradition: "buddhista", title: "Csendes megvilágítás", body: "Kínában Hongzhi Zhengjue a tárgy nélküli, „csak ülés” jellegű meditációt tanítja.", ref: { kind: "meditacio", slug: "sikantaza" } },
  { year: 1160, label: "12. század", tradition: "buddhista", title: "Gampopa és a mahámudrá", body: "Gampopa összekapcsolja a kadam tanítást a mahásziddhák mahámudrá-hagyományával.", ref: { kind: "meditacio", slug: "mahamudra" } },
  { year: 1230, label: "13. század", tradition: "buddhista", title: "Dógen és a japán zen", body: "Dógen Japánba viszi a „csak ülés” (sikantaza) gyakorlatát.", ref: { kind: "meditacio", slug: "sikantaza" } },
  { year: 1200, label: "12-13. század", tradition: "buddhista", title: "A nembucu Japánban", body: "Hónen és Sinran a Buddha nevének felidézését a japán buddhizmus egyik legnépszerűbb gyakorlatává teszi.", ref: { kind: "meditacio", slug: "nienfo-nembutsu" } },
  { year: 1402, tradition: "buddhista", title: "Congkhapa: A megvilágosodás útjának fokozatai", body: "A tibeti fokozatos út (lamrim) nagy összefoglalása.", ref: { kind: "meditacio", slug: "lamrim" } },
  { year: 1750, label: "18. század", tradition: "buddhista", title: "Hakuin kóanreformja", body: "Hakuin Ekaku megújítja a japán rinzai zen kóangyakorlatát.", ref: { kind: "meditacio", slug: "koan" } },
  { year: 1890, label: "19. század vége", tradition: "buddhista", title: "Lédi szajadó és a laikus vipasszaná", body: "Burmában a meditációt a szerzeteseken túl a világi gyakorlók számára is elérhetővé teszik.", ref: { kind: "meditacio", slug: "goenka-vipasszana" } },
  { year: 1950, label: "20. század közepe", tradition: "buddhista", title: "Mahászi szajadó módszere", body: "A mentális jegyzetelésre épülő vipasszaná-módszer, amely a nyugati belátásmeditáció egyik fő forrása lett.", ref: { kind: "meditacio", slug: "mahaszi-modszer" } },
  { year: 1969, tradition: "buddhista", title: "Goenka tízes elvonulásai", body: "S. N. Goenka 1969-től tanítja világszerte a tíznapos vipasszaná-elvonulásokat.", ref: { kind: "meditacio", slug: "goenka-vipasszana" } },
  { year: 1995, label: "1990-es évek", tradition: "buddhista", title: "Plum Village", body: "Thich Nhat Hanh franciaországi közössége a hagyományos gyakorlatokat egyszerű, hétköznapi formában tanítja.", ref: { kind: "meditacio", slug: "fold-megerintese" } },

  // Kínai hagyományok
  { year: -350, tradition: "kinai", title: "Tao Te King", body: "Az Út és Erény könyve a nem-erőltetésről és az ürességről; a csecsemő lágy légzése mint eszmény.", ref: { kind: "szoveg", slug: "tao-te-king" } },
  { year: -320, label: "Kr. e. 4. század", tradition: "kinai", title: "Zsuang-ce: leülés és felejtés", body: "Zsuang-ce könyvében megjelenik a „leülés és felejtés” (zuowang) és a „szív böjtje”.", ref: { kind: "meditacio", slug: "zuowang" } },
  { year: -150, label: "Kr. e. 2. század", tradition: "kinai", title: "Han-kori egészségmegőrző légzés", body: "A Han-kori szövegek a has mélyére irányuló, lassú légzést az egészségmegőrzés eszközeként írják le.", ref: { kind: "legzes", slug: "dantien-legzes" } },
  { year: 500, label: "456-536", tradition: "kinai", title: "Tao Hongjing és a hat hang", body: "A hat kilégzési hang legkorábbi leírása Tao Hongjing művében.", ref: { kind: "meditacio", slug: "hat-gyogyito-hang" } },
  { year: 720, label: "8. század", tradition: "kinai", title: "Sima Chengzhen: Értekezés az ülésről és felejtésről", body: "A Tang-korban rendszerezik a taoista „leülés és felejtés” gyakorlatát.", ref: { kind: "meditacio", slug: "zuowang" } },
  { year: 1140, label: "12. század", tradition: "kinai", title: "A nyolc brokát első említése", body: "A Szung-korban írják le először a ma is népszerű nyolc mozdulatos csikung-sort.", ref: { kind: "meditacio", slug: "baduanjin" } },
  { year: 1170, label: "12. század", tradition: "kinai", title: "A Quanzhen iskola és a belső alkímia", body: "A taoista belső alkímia (nejdan) kolostori hagyománya.", ref: { kind: "meditacio", slug: "neidan" } },
  { year: 1650, label: "17. század", tradition: "kinai", title: "A tajcsi születése", body: "A Csen faluban kialakul a lassú, folyamatos mozgásra épülő belső harcművészet.", ref: { kind: "meditacio", slug: "tajcsi" } },
  { year: 1920, label: "20. század eleje", tradition: "kinai", title: "Az álló oszlop gyakorlata", body: "Wang Xiangzhai a régi harcművészeti álló gyakorlatokból önálló rendszert alakít.", ref: { kind: "meditacio", slug: "zhan-zhuang" } },
  { year: 1956, tradition: "kinai", title: "Az egyszerűsített tajcsi", body: "Népegészségügyi célra összeállítják a 24 mozdulatos pekingi formát.", ref: { kind: "meditacio", slug: "tajcsi" } },
  { year: 2003, tradition: "kinai", title: "Szabványosított csikung", body: "A Kínai Egészségügyi Csikung Szövetség szabványosítja a nyolc brokátot és a hat hangot.", ref: { kind: "meditacio", slug: "baduanjin" } },

  // Zsidó, keresztény, szúfi
  { year: 250, label: "3-4. század", tradition: "abrahami", title: "A szent olvasás kezdetei", body: "Az ókeresztény atyák lassú, imádságos szentírásolvasása, a lectio divina gyökere.", ref: { kind: "meditacio", slug: "lectio-divina" } },
  { year: 420, label: "4-5. század", tradition: "abrahami", title: "A sivatagi atyák", body: "Az egyiptomi és szíriai remeték rövid, folyamatosan ismételt imája, a Jézus-ima előzménye.", ref: { kind: "meditacio", slug: "jezus-ima" } },
  { year: 530, label: "6. század", tradition: "abrahami", title: "Szent Benedek regulája", body: "A regula a napirend részévé teszi a szent olvasást.", ref: { kind: "meditacio", slug: "lectio-divina" } },
  { year: 630, label: "7. század", tradition: "abrahami", title: "A Korán és az emlékezés", body: "A Korán Isten megemlékezésére (dzikr) szólít; ebből nő ki a szúfi gyakorlat.", ref: { kind: "meditacio", slug: "zikr" } },
  { year: 1250, label: "13. század", tradition: "abrahami", title: "A mevlevi szamá", body: "Konyában kialakul a zenére és forgásra épülő szúfi szertartás.", ref: { kind: "meditacio", slug: "sama" } },
  { year: 1270, label: "13. század", tradition: "abrahami", title: "A héber betűk kombinálása", body: "A kabbalista Ábrahám Abulafia a héber betűk kombinálására épülő szemlélődést tanít.", ref: { kind: "meditacio", slug: "tzeruf" } },
  { year: 1330, label: "13-14. század", tradition: "abrahami", title: "Athosz és a hészükhazmus", body: "Az athoszi szerzetesek a Jézus-imát a légzéssel kapcsolják össze; Palamasz Szent Gergely megvédi a gyakorlatot.", ref: { kind: "meditacio", slug: "jezus-ima" } },
  { year: 1375, label: "14. század második fele", tradition: "abrahami", title: "A nemtudás felhője", body: "Ismeretlen angol szerző kézikönyve az egyszerű, egyetlen szóra épülő szemlélődő imáról.", ref: { kind: "meditacio", slug: "nemtudas-felhoje" } },
  { year: 1548, tradition: "abrahami", title: "Loyolai Szent Ignác: Lelkigyakorlatok", body: "A képzeletet használó szemlélődés kézikönyve.", ref: { kind: "meditacio", slug: "ignaci-szemlelodes" } },
  { year: 1800, label: "18-19. század fordulója", tradition: "abrahami", title: "A magányos beszélgetés Istennel", body: "Breszlovi Nachman rabbi a spontán, szabad szavú elvonult imát (hitbodedut) tanítja.", ref: { kind: "meditacio", slug: "hitbodedut" } },
  { year: 1975, label: "1970-es évek", tradition: "abrahami", title: "A központosító ima", body: "Trappista szerzetesek az Egyesült Államokban a régi szemlélődő hagyományt mai formában újítják meg.", ref: { kind: "meditacio", slug: "kozpontosito-ima" } },
  { year: 1976, label: "1970-es évek", tradition: "abrahami", title: "John Main és a keresztény meditáció", body: "Londonban és Montréalban a sivatagi atyák egyszavas imájára épülő meditációs közösségek indulnak.", ref: { kind: "meditacio", slug: "kereszteny-meditacio-john-main" } },

  // Modern módszerek és kutatás
  { year: 1908, tradition: "tudomany", title: "A progresszív izomrelaxáció kezdetei", body: "Edmund Jacobson Chicagóban kezdi kidolgozni az izomcsoportok megfeszítésére és elengedésére épülő módszert.", ref: { kind: "meditacio", slug: "progressziv-izomrelaxacio" } },
  { year: 1932, tradition: "tudomany", title: "Autogén tréning", body: "Johannes Heinrich Schultz könyve az önszuggesztióra épülő relaxációs módszerről.", ref: { kind: "meditacio", slug: "autogen-trening" } },
  { year: 1955, label: "1950-es évek", tradition: "tudomany", title: "Buteyko-módszer", body: "A Szovjetunióban kidolgozzák a légzés visszafogására épülő módszert asztmára.", ref: { kind: "legzes", slug: "buteyko" } },
  { year: 1961, tradition: "tudomany", title: "Jógik agyhullámai", body: "Az első EEG-vizsgálatok egyike meditáló jógikon.", ref: { kind: "kutatas", slug: "anand-1961" } },
  { year: 1966, tradition: "tudomany", title: "Zen szerzetesek EEG-je", body: "Japán kutatók a zazen alatti agyi aktivitást vizsgálják tapasztalt szerzeteseken.", ref: { kind: "kutatas", slug: "kasamatsu-1966" } },
  { year: 1970, tradition: "tudomany", title: "A meditáció élettana a Science-ben", body: "A transzcendentális meditáció alatti élettani változások első nagy hatású közleménye.", ref: { kind: "kutatas", slug: "wallace-1970" } },
  { year: 1974, tradition: "tudomany", title: "A relaxációs válasz", body: "Herbert Benson leírja a stresszválasz ellentétét, amelyet egyszerű, ismétlésre épülő gyakorlattal bárki kiválthat.", ref: { kind: "kutatas", slug: "benson-1974" } },
  { year: 1979, tradition: "tudomany", title: "Az MBSR születése", body: "Jon Kabat-Zinn Worcesterben elindítja a nyolchetes, mindfulness-alapú stresszcsökkentő programot.", ref: { kind: "meditacio", slug: "mbsr" } },
  { year: 1982, tradition: "tudomany", title: "A tummo a laboratóriumban", body: "Benson munkatársaival tibeti szerzetesek testhőmérsékletét méri a belső hő gyakorlata alatt.", ref: { kind: "kutatas", slug: "benson-1982" } },
  { year: 1982, tradition: "tudomany", title: "Az erdőfürdő", body: "Japánban népegészségügyi programként indul a lassú, érzékekre figyelő erdei séta.", ref: { kind: "meditacio", slug: "erdofurdo" } },
  { year: 1991, tradition: "tudomany", title: "A szívkoherencia-módszer", body: "Kaliforniában megalakul a HeartMath Institute, amely a lassú légzést és a szívritmus-változékonyság mérését népszerűsíti.", ref: { kind: "legzes", slug: "heartmath" } },
  { year: 1995, label: "1990-es évek", tradition: "tudomany", title: "MBCT", body: "Az MBSR és a kognitív terápia ötvözete a depresszió visszaesésének megelőzésére.", ref: { kind: "meditacio", slug: "mbct" } },
  { year: 2004, tradition: "tudomany", title: "Gamma-hullámok tapasztalt meditálóknál", body: "Hosszú ideje gyakorló tibeti buddhistáknál együttérzés-meditáció közben nagy amplitúdójú, szinkronizált gamma-aktivitást mérnek.", ref: { kind: "kutatas", slug: "lutz-2004" } },
  { year: 2010, tradition: "tudomany", title: "Tudatos önegyüttérzés", body: "Kristin Neff és Christopher Germer nyolchetes önegyüttérzés-programja.", ref: { kind: "meditacio", slug: "msc" } },
  { year: 2011, tradition: "tudomany", title: "Agyi szürkeállomány az MBSR után", body: "Kis, nem randomizált vizsgálat: nyolchetes MBSR után több agyterületen nőtt a szürkeállomány sűrűsége; a változás klinikai jelentősége nem ismert.", ref: { kind: "kutatas", slug: "holzel-2011" } },
  { year: 2014, tradition: "tudomany", title: "A meditációs programok metaanalízise", body: "A JAMA Internal Medicine metaanalízise mérsékelt bizonyítékot talál a szorongás, a depresszió és a fájdalom csökkenésére.", ref: { kind: "kutatas", slug: "goyal-2014" } },
  { year: 2014, tradition: "tudomany", title: "Légzés és immunválasz", body: "Kis kísérlet: a Wim Hof-módszert tanult önkénteseknél enyhébb volt a gyulladásos válasz a kísérleti endotoxin-adás után.", ref: { kind: "kutatas", slug: "kox-2014" } },
  { year: 2014, tradition: "tudomany", title: "A szívritmus-biofeedback működése", body: "Áttekintés arról, hogyan hat a percenként kb. 6 légvételes lassú légzés a baroreflexre.", ref: { kind: "kutatas", slug: "lehrer-2014" } },
  { year: 2016, tradition: "tudomany", title: "Az MBCT és a depresszió visszaesése", body: "Egyéni adatokon alapuló metaanalízis: az MBCT csökkenti a visszaesés kockázatát.", ref: { kind: "kutatas", slug: "kuyken-2016" } },
  { year: 2018, tradition: "tudomany", title: "A lassú légzés áttekintése", body: "Szisztematikus áttekintés a lassú légzés élettani és lélektani hatásairól.", ref: { kind: "kutatas", slug: "zaccaro-2018" } },
  { year: 2023, tradition: "tudomany", title: "Napi öt perc légzés", body: "Napi öt perc ciklikus sóhajtás egy hónap alatt jobban javította a hangulatot, mint ugyanennyi mindfulness-meditáció.", ref: { kind: "kutatas", slug: "balban-2023" } },
];

export const TIMELINE: TimelineEvent[] = [...EVENTS].sort((a, b) => a.year - b.year);
