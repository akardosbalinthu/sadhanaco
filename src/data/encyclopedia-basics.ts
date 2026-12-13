import type { BasicsItem } from "@/components/encyclopedia-basics";
import { SEATING_TEXT, SEATING_TITLE } from "@/data/seating";

type Basics = { title: string; lead: string[]; items: BasicsItem[] };

export const BREATH_BASICS: Basics = {
  title: "Mi a légzéstechnika, és miért hat?",
  lead: [
    "A légzés kettős irányítású életfolyamat: magától is működik, és akaratlagosan is alakíthatjuk. Percenként 12-20 alkalommal lélegzünk, többnyire észrevétlenül. A légzéstechnika ennek a folyamatnak a tudatos alakítása: a légzés ütemének, mélységének, útjának (orr vagy száj), a be- és kilégzés arányának és a légzésszünetek hosszának szándékos változtatása.",
    "Mivel a légzés kétirányú kapcsolatban áll az idegrendszerrel, a légzés megváltoztatásával a test állapotára is hatni tudunk. Ezért szerepel a légzés tudatos szabályozása szinte minden szemlélődő hagyományban, és ezért használja ma a klinikai gyakorlat és a sport is.",
  ],
  items: [
    {
      title: "Mi történik a testben?",
      text: [
        "A lassú, hosszabb kilégzéses légzés az idegrendszer nyugalmi (paraszimpatikus) ágát, ezen belül a bolygóideg (vagus) közvetítette szívszabályozást erősíti: a szívverés lassul, a szívritmus-változékonyság (HRV) nő. A gyors, erőteljes légzés ezzel szemben élénkít, a készenléti (szimpatikus) ágat aktiválja.",
        "A légzés a vér szén-dioxid-szintjét is módosítja. A túl gyors légzés (hiperventiláció) csökkenti, ettől szűkülnek az agy erei, ezért okozhat szédülést és zsibbadást. A lassú légzés ezt az egyensúlyt tartja meg.",
      ],
    },
    {
      title: "Honnan erednek a technikák?",
      text: [
        "A legrégebbi írásos források az indiai jóga pránájáma-hagyományából valók; a szanszkrit pránájáma szó jelentése nagyjából „az életerő kiterjesztése, szabályozása”. Önálló légzésgyakorlatai vannak a tibeti és a taoista hagyománynak is.",
        "A 20. században ehhez csatlakozott a klinikai légzésterápia (például asztmában vagy szorongásban), a szomatikus pszichológia, a katarzis-alapú irányzatok és a sport, a szabadtüdős merüléstől a tüdőizom-edzésig.",
      ],
    },
    {
      title: "Mire lehet jó?",
      text: [
        "A kutatások szerint a lassú, szabályozott légzés csökkentheti a szorongást és a stressz élettani jeleit, segítheti az elalvást és a figyelem összpontosítását. Más technikák élénkítenek, vagy a légzőizmok erejét és a szén-dioxid-tűrést fejlesztik.",
        "A hatás technikánként nagyon eltér, és a bizonyítékok erőssége is. Az adatlapokon ezt külön jelölöm: a jól kutatott technikák mellett szerepelnek olyanok is, amelyekről inkább csak tapasztalati beszámolók vannak.",
      ],
    },
    {
      title: "Mit érdemes tudni kezdés előtt?",
      text: [
        "Kezdőként a lassú, kényelmes, orron át végzett légzés a legjobb kiindulópont, erőltetés nélkül. Ha szédülsz, zsibbadsz vagy kellemetlen érzésed támad, térj vissza a természetes légzéshez.",
        "A légzésvisszatartásos és a gyors légzésű technikák tapasztalt oktatót igényelnek. Szív- és érrendszeri, légúti vagy neurológiai betegség, pánikbetegség és várandósság esetén előbb egyeztess orvosoddal.",
        "Azonnal hagyd abba, ha szédülést, látászavart, fülzúgást, zsibbadást a kezedben vagy a szád körül, izomgörcsöt, mellkasi szorítást, rendetlen szívverést, légszomjat vagy pánikot érzel. Légzőgyakorlatot soha ne végezz vízben, kádban, járművezetés vagy gépkezelés közben, a gyors és a tartásos technikákat pedig ne végezd állva.",
      ],
    },
    { title: SEATING_TITLE, text: SEATING_TEXT },
  ],
};

export const MEDITATION_BASICS: Basics = {
  title: "Mi a meditáció?",
  lead: [
    "A meditáció gyűjtőnév: a figyelem és a tudatosság szándékos, rendszeres gyakorlását jelenti. A szó a latin meditatio (elmélkedés, gyakorlás) szóból ered. A szanszkrit dhjána szó elmélyülést jelent, a páli bhávaná pedig „kifejlesztést, művelést”. Ez utóbbi jól mutatja a lényeget: a meditáció egy képesség fokozatos fejlesztése, hasonlóan egy hangszer gyakorlásához.",
    "Gyakori tévhit, hogy meditáció közben ki kell kapcsolni a gondolatokat. A legtöbb hagyományban a gyakorlat éppen az, hogy észreveszed, amikor a figyelmed elkalandozott, és szelíden visszahozod. Minden ilyen visszatérés egy ismétlés, ahogy egy edzésen.",
  ],
  items: [
    {
      title: "Milyen fajtái vannak?",
      text: [
        "A kutatók többnyire négy nagy csoportot különböztetnek meg. Az összpontosító meditációban a figyelem egy tárgyon nyugszik (légzés, hang, kép, mantra). A nyitott figyelmű meditációban mindazt megfigyeled, ami éppen megjelenik, ítélkezés nélkül.",
        "A szívből fakadó gyakorlatok a jóindulatot és az együttérzést fejlesztik, az önkutató, szemlélődő gyakorlatok pedig a tapasztalat természetére kérdeznek rá. Ezek mellett sok hagyományban van mozgásos meditáció is, például a sétáló meditáció.",
      ],
    },
    {
      title: "Mit mutatnak a kutatások?",
      text: [
        "Rendszeres gyakorlás mellett a vizsgálatok a figyelem és az érzelmek szabályozásában, valamint a stresszválaszban mutattak kedvező változásokat. Gyakorlás közben csökken az agy alapállapotú hálózatának (Default Mode Network) aktivitása, amely a kalandozó, önmagunkon rágódó gondolatokhoz kapcsolódik.",
        "A legjobban a szekuláris programok (például az MBSR és az MBCT) vannak kutatva. A kutatások minősége technikánként eltér, ezért az adatlapokon a bizonyítékok erősségét is jelölöm.",
      ],
    },
    {
      title: "Honnan ered?",
      text: [
        "Meditációs gyakorlatok a világ szinte minden kultúrájában kialakultak: az indiai jógában, a buddhizmus különböző ágaiban, a taoizmusban, a szúfizmusban, a keresztény és a zsidó misztikában is. Ezek mindegyikének saját célja, nyelve és világképe van.",
        "A 20. század második felétől a meditáció vallási kereten kívül is elterjedt, és ma az egészségügyben, az oktatásban és a munkahelyeken is alkalmazzák.",
      ],
    },
    {
      title: "Mit érdemes tudni kezdés előtt?",
      text: [
        "Napi 5-10 perc rendszeres gyakorlás többet ér egy alkalmi hosszú ülésnél. Kényelmes, egyenes testtartás elég hozzá: nem kell lótuszülésben ülni.",
        "Kezdésnek jók a rövid, a hétköznapokba is beilleszthető gyakorlatok: a háromperces légzőtér, a STOP gyakorlat, a hangok meditációja vagy a talpak a földön. Mindegyik adatlapján megtalálod a kutatási hátteret és a biztonsági tudnivalókat.",
        "A meditáció a legtöbb ember számára biztonságos, de nem mindig könnyű. Feldolgozatlan trauma, súlyos depresszió vagy pszichotikus élmény esetén az intenzív vagy hosszú gyakorlás felerősíthet nehéz élményeket; ilyenkor képzett szakemberrel együtt érdemes kezdeni.",
        "Kutatások szerint a rendszeresen meditálók egy része (vizsgálattól függően nagyjából 6-25 százalék) tapasztal átmeneti nehéz élményt: szorongást, régi emlékek felbukkanását, a test vagy a környezet idegenné válását. Ilyenkor rövidítsd az ülést, gyakorolj nyitott szemmel, mozdulj meg, figyelj a talpadra és a körülötted lévő hangokra. Ha az élmény napok múlva sem múlik, fordulj szakemberhez.",
        "A gyakorlás akkor jó, ha közben elég nyugodt maradsz ahhoz, hogy figyelni tudj. Ha elsodor a feszültség, vagy épp kiürülsz és elszakadsz a testedtől, válts nyitott szemű, mozgásos vagy külső horgonyú gyakorlásra (hangok, a talp érzése), és ha kell, hagyd abba. Ez nem kudarc, hanem jó önszabályozás.",
      ],
    },
    { title: SEATING_TITLE, text: SEATING_TEXT },
  ],
};

export const MANTRA_BASICS: Basics = {
  title: "Mi a mantra?",
  lead: [
    "A mantra szanszkrit szó. A man (gondolkodni) igegyökből és a -tra (eszköz) képzőből áll, szó szerint tehát „a gondolkodás eszköze”, az elme eszköze. A hagyományos indiai magyarázat szerint az, „ami megóvja az elmét”. A mantra olyan szótag, szó vagy szöveg, amelyet ismételve a figyelem egy hangon, ritmuson és jelentésen nyugszik meg.",
    "A mantra lehet egyetlen szótag, mint az Óm, lehet egy név, egy rövid fohász vagy egy hosszabb, versszerű szöveg. Közös bennük, hogy nem hétköznapi közlésre szolgálnak: a hang, az ismétlés és a jelentés együtt adja a hatásukat.",
  ],
  items: [
    {
      title: "Honnan erednek?",
      text: [
        "A legrégebbi ismert mantrák az indiai Védák himnuszai, amelyeket több ezer éve hagyományoznak szájhagyomány útján. Innen terjedt tovább a hindu, a dzsain és a szikh hagyományba, a buddhizmussal pedig Tibetbe, Kínába és Japánba.",
        "Más vallásokban is van hasonló gyakorlat: a keresztény Jézus-ima vagy a szúfi zikr ugyanígy egy rövid szöveg ismétlésére épül, ezek a Meditációk Gyűjteményében szerepelnek.",
      ],
    },
    {
      title: "Hogyan gyakorolják?",
      text: [
        "A hagyomány több módot ismer: hangosan, suttogva, vagy némán, csak gondolatban mondva. A mantrát lehet egyedül ismételni, gyakran egy 108 szemes füzéren (mála) számolva, vagy közösen énekelni, ahogy a kírtanokon és a buddhista recitációkon.",
        "A hagyományok szerint a figyelem és a szándék fontosabb a tökéletes kiejtésnél. Az adatlapokon a szöveget magyar kiejtés szerint is megadom.",
      ],
    },
    {
      title: "Mit mond a kutatás?",
      text: [
        "A ritmikus, hangos recitáció magától lelassítja a légzést, és meghosszabbítja a kilégzést, ami a nyugalmi idegrendszeri állapotot támogatja. A csendes ismétlés a vizsgálatok szerint csökkentheti a kalandozó gondolatokat.",
        "A kutatások szerint a hatás nagy része a figyelemből, a ritmusból és a légzésből fakad. Ez azt is jelenti, hogy egy mantra hatásához nem kell osztanod a hagyomány világképét.",
      ],
    },
    {
      title: "Tisztelet és nyílt mantrák",
      text: [
        "A mantrák élő vallási hagyományok részei. Sok hagyományban a mantrát a tanító adja át a tanítványnak, beavatás keretében; ezeket tiszteletből nem közlöm.",
        "A gyűjteménybe csak nyílt mantrák kerültek, amelyeket a saját hagyományuk mindenkinek tanít. Érdemes megismerni a jelentésüket, mielőtt használod őket: minden adatlapon megtalálod a szavankénti fordítást és a kulturális hátteret.",
      ],
    },
  ],
};

export const ASANA_BASICS: Basics = {
  title: "Mi az ászana?",
  lead: [
    "Az ászana szanszkrit szó, jelentése „ülés, ülőhely”. Patandzsali Jóga-szútrái (2.46) mindössze annyit mondanak róla, hogy legyen stabil és kellemes (sztira-szukham). A klasszikus jógában az ászana elsősorban a hosszú, nyugodt meditációs üléshez szükséges testtartás volt, a jóga nyolc ága közül a harmadik, a légzés szabályozása (pránájáma) és a meditáció előtt.",
    "A ma ismert testhelyzetek nagy része ennél jóval újabb. A 15. századi Hatha-jóga-pradípiká 15 ászanát ír le, a 17. századi Ghéranda-szamhitá 32-t; az állóhelyzetek, a napüdvözlet és a dinamikus sorozatok többsége a 20. században, főleg T. Krisnamácsárja és tanítványai, B. K. S. Iyengar és K. Pattabhi Jois révén alakult ki.",
  ],
  items: [
    {
      title: "Mi történik a testben?",
      text: [
        "Az ászanák az ízületek mozgásterét, az izmok erejét és nyújthatóságát, valamint az egyensúlyérzéket dolgoztatják. Minden helyzetben vannak dolgozó és nyúló izmok; a lassú, tudatos kitartás közben a testérzékelés (propriocepció) is finomodik.",
        "A lassú, nyugodt légzéssel végzett gyakorlás az idegrendszer nyugalmi ágát is erősíti. Ezért kerül a jógagyakorlás végére a pihenés, és ezért ajánlott az ászanák után a légzőgyakorlat és a meditáció.",
      ],
    },
    {
      title: "Mit mond az életmódorvoslás?",
      text: [
        "A mozgás az életmódorvoslás hat pillérének egyike. A WHO 2020-as ajánlása felnőtteknek hetente legalább 150-300 perc közepes intenzitású mozgást, legalább két napon izomerősítést, 65 év felett pedig heti háromszor egyensúlyfejlesztést javasol, és kevesebb ülést.",
        "A jóga ebből az izomerősítést, a mozgékonyságot és az egyensúlyt fedi le jól; a szív- és érrendszeri állóképességhez kiegészítő mozgás (séta, kerékpár, úszás) kell mellé.",
      ],
    },
    {
      title: "Mire lehet jó?",
      text: [
        "A legerősebb bizonyíték a krónikus, nem specifikus derékfájásról szól: a Cochrane-áttekintés szerint a jóga mérsékelten javítja a fájdalmat és a mozgásfunkciót. Metaanalízisek szerint javítja az egyensúlyt és a mozgékonyságot, és csökkentheti a stressz élettani jeleit.",
        "Az egyes testhelyzetekről külön szinte nincs kutatás: a hatások jógaprogramokra vonatkoznak. Az adatlapokon ezt őszintén jelölöm, és ott, ahol mérések vannak (például a fordított helyzetekben a szemnyomás emelkedése), azokat is leírom.",
      ],
    },
    {
      title: "Mit érdemes tudni kezdés előtt?",
      text: [
        "Az ászana nem teljesítmény: a jó helyzet az, amelyben a légzés nyugodt marad, és nincs éles vagy szúró fájdalom. Kellékekkel (takaró, jógatégla, heveder, fal, szék) szinte minden helyzet elérhetővé tehető.",
        "Az adatlapok bemutatják a testhelyzetek anatómiáját és biztonsági kereteit, de nem vezetett gyakorlások. Sérülés, gerinc- vagy ízületi betegség, magas vérnyomás, zöldhályog és várandósság esetén előbb egyeztess orvosoddal, és tanulj képzett oktatótól.",
      ],
    },
  ],
};
