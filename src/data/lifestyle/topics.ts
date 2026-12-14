import type { LifestyleTopic } from "@/types/lifestyle";

/**
 * Az életmódorvoslás témalapjai (2026. december 13.), pillérenként 4-5 téma.
 * Minden témánál legalább egy forrás a Kutatástárból; a szöveges hivatkozás automatikusan linkelődik.
 */
export const LIFESTYLE_TOPICS: LifestyleTopic[] = [
  // Táplálkozás
  {
    slug: "zoldseg-es-gyumolcs",
    pillar: "taplalkozas",
    title: "Zöldség és gyümölcs: mennyi az elég?",
    short:
      "A WHO naponta legalább 400 gramm zöldséget és gyümölcsöt ajánl. A kutatásokban a kockázat napi kb. 800 grammig csökkent tovább, de már egy-két adag többlet is számít.",
    body:
      "Egy 95 vizsgálatot összesítő metaanalízisben a több zöldség és gyümölcs kisebb szív- és érrendszeri, daganatos és összhalálozási kockázattal járt együtt (Aune és mtsai, 2017). A szív- és érrendszeri kockázat napi kb. 800 grammig csökkent, a daganatos kockázat kb. 600 grammig.\n\nA leginkább kedvező összefüggést a leveles zöldségeknél, a keresztesvirágúaknál (például brokkoli, káposzta), az almánál, a körténél és a citrusféléknél találták. A vizsgálatok megfigyelésesek: aki több zöldséget eszik, az másban is egészségesebben élhet. Az irány azonban évtizedek óta következetes.\n\nEgy adag nagyjából 80 gramm: egy közepes alma, egy marék bogyós gyümölcs vagy egy kisebb tányér párolt zöldség.",
    steps: [
      "Minden főétkezéshez tegyél egy adag zöldséget, nyersen, párolva vagy levesben.",
      "A nasit cseréld egy darab gyümölcsre.",
      "A fagyasztott zöldség és gyümölcs ugyanolyan jó választás, és mindig kéznél van.",
      "Hetente próbálj ki egy új zöldséget, hogy változatos maradjon.",
    ],
    research: ["aune-2017"],
    evidence: "mersekelt",
  },
  {
    slug: "rost-es-teljes-erteku-gabona",
    pillar: "taplalkozas",
    title: "Rost és teljes értékű gabona",
    short:
      "A napi legalább 25 gramm élelmi rost és a finomított gabona teljes értékűre cserélése kisebb szív- és érrendszeri, cukorbetegség- és vastagbélrák-kockázattal járt együtt.",
    body:
      "A WHO megbízásából készült összefoglaló elemzés szerint a magasabb rostbevitel és a teljes értékű gabona kisebb szív- és érrendszeri, 2-es típusú cukorbetegség- és vastagbélrák-kockázattal járt együtt, egyértelmű dózis-hatás összefüggéssel (Reynolds és mtsai, 2019). A legnagyobb kockázatcsökkenés napi 25-29 gramm rostnál mutatkozott, és a több rost további haszonnal járt.\n\nA magyar étrendben a rost legfontosabb forrásai a teljes kiőrlésű kenyér, a zab, a hüvelyesek (bab, lencse, csicseriborsó), a zöldség és a gyümölcs. A rostbevitelt érdemes fokozatosan növelni, és mellé elegendő folyadékot inni, mert a hirtelen váltás puffadást okozhat.",
    steps: [
      "A fehér kenyér helyett válassz teljes kiőrlésűt.",
      "Hetente kétszer-háromszor egyél hüvelyest, akár levesben vagy főzelékben.",
      "A reggelihez tegyél zabpelyhet vagy magvakat.",
      "Növeld a rostot fokozatosan, és igyál mellé elegendő vizet.",
    ],
    help: "Gyulladásos bélbetegségben vagy irritábilis bél szindrómában a rost típusát és mennyiségét érdemes dietetikussal egyeztetni.",
    research: ["reynolds-2019"],
    evidence: "mersekelt",
  },
  {
    slug: "erosen-feldolgozott-etelek",
    pillar: "taplalkozas",
    title: "Erősen feldolgozott ételek",
    short:
      "Az ipari összetevőkből készült, kész vagy félkész ételek nagy aránya sok kedvezőtlen egészségi kimenettel járt együtt, és egy kórházi kísérletben ugyanannyi kínált kalória mellett is többet ettek belőlük.",
    body:
      "Erősen feldolgozott étel az, amely nagyrészt ipari összetevőkből (adalékanyagok, módosított keményítők, ízfokozók) készül, és otthoni konyhában így nem állítanánk elő: például a legtöbb csomagolt édesség, rágcsálnivaló, cukros üdítő, felvágott és kész étel.\n\nEgy ernyő-áttekintés 45 összesített elemzésből sokféle kedvezőtlen kimenettel talált összefüggést, főként a szív- és anyagcsere-betegségekkel, a gyakori lelki zavarokkal és a halálozással (Lane és mtsai, 2024). A bizonyítékok többsége alacsony minőségű, mert megfigyeléses vizsgálatokból származik.\n\nEgy kórházi kísérlet azonban ok-okozati irányba is mutat: az erősen feldolgozott étrenden, azonos kínált kalória és tápanyag mellett a résztvevők naponta kb. 500 kalóriával többet ettek, és két hét alatt híztak (Hall és mtsai, 2019).",
    steps: [
      "Nem kell mindent elhagyni: azt a napszakot keresd meg, amikor a legtöbb feldolgozott étel becsúszik.",
      "Tarts kéznél egyszerű alternatívát: gyümölcsöt, magvakat, főtt hüvelyest.",
      "Vásárláskor nézd meg az összetevők listáját: minél rövidebb és érthetőbb, annál jobb.",
      "A cukros üdítőt cseréld vízre vagy cukrozatlan teára.",
    ],
    research: ["lane-2024", "hall-2019"],
    evidence: "mersekelt",
  },
  {
    slug: "novenyi-alapu-etrend",
    pillar: "taplalkozas",
    title: "Növényi alapú és mediterrán étrend",
    short:
      "A növényi alapú, kevéssé feldolgozott étkezési minták, például a mediterrán étrend, a legjobban kutatott egészséges étrendek közé tartoznak. Nem kell teljesen lemondani az állati eredetű ételekről ahhoz, hogy a tányér nagyobb része növény legyen.",
    body:
      "A PREDIMED vizsgálatban magas szív- és érrendszeri kockázatú felnőtteknél az olívaolajjal vagy diófélékkel kiegészített mediterrán étrend mellett kevesebb súlyos szív- és érrendszeri esemény fordult elő, mint a zsírszegény kontrollétrendnél (Estruch és mtsai, 2018). Az eredeti közleményt módszertani hibák miatt visszavonták, és újraelemezve, a hibák kezelésével közölték; az eredmény lényegében megmaradt.\n\nA mediterrán és a növényi alapú étkezés közös elemei: sok zöldség, gyümölcs, hüvelyes, teljes értékű gabona, mag és olívaolaj, kevés vörös és feldolgozott hús, kevés cukor. A teljesen növényi (vegán) étrend is lehet kiegyensúlyozott, de a B12-vitamint pótolni kell, és érdemes figyelni a jód, a vas, a kalcium és az omega-3 zsírsavak bevitelére.",
    steps: [
      "Hetente egy-két nap legyen hús nélküli, hüvelyesekkel.",
      "A sütéshez és a salátákhoz használj olívaolajat.",
      "Egyél naponta egy marék diófélét vagy magot, ha nem vagy rá allergiás.",
      "Ha teljesen növényi étrendre váltasz, pótold a B12-vitamint, és beszélj dietetikussal.",
    ],
    help: "Várandósság, gyermekkor és krónikus betegség esetén az étrendváltást dietetikussal érdemes megtervezni.",
    research: ["estruch-2018"],
    evidence: "mersekelt",
  },
  {
    slug: "figyelmes-eves",
    pillar: "taplalkozas",
    title: "Figyelmes evés",
    short:
      "A lassabb, figyelmesebb evés segíthet észrevenni az éhség és a jóllakottság jeleit. Falászavarban a mindfulness-alapú programok kutatásai ígéretesek.",
    body:
      "A figyelmes evés lényege, hogy evés közben a figyelem az ételen és a test jelzésein marad, képernyő és kapkodás nélkül. Nem diéta, és nem tilt semmit.\n\nFalászavarban a mindfulness-alapú evéstudatossági program (MB-EAT) csökkentette a falásrohamok gyakoriságát a kontrollcsoporthoz képest (Kristeller és mtsai, 2014). Testsúlycsökkentő hatása önmagában nem bizonyított.\n\nA módszer a hétköznapokban is hasznos lehet: a lassabb evés több időt ad arra, hogy a jóllakottság jelzése megérkezzen.",
    steps: [
      "Naponta egy étkezést egyél képernyő nélkül.",
      "Tedd le az evőeszközt két falat között.",
      "Az első három falatnál figyeld meg az ízt, az illatot és az állagot.",
      "Evés előtt egy pillanatra kérdezd meg magadtól: mennyire vagyok éhes?",
    ],
    help: "Evészavar gyanújakor előbb szakemberrel beszélj; a figyelmes evés a kezelést nem helyettesíti.",
    research: ["kristeller-2014"],
    evidence: "elozetes",
    practices: [{ kind: "meditacio", slug: "tudatos-eves", why: "A figyelmes evés gyakorlatának háttere és kizáró okai." }],
  },

  // Mozgás
  {
    slug: "heti-mozgasajanlas",
    pillar: "mozgas",
    title: "Mennyi mozgás kell hetente?",
    short:
      "A WHO felnőtteknek heti 150-300 perc közepes vagy 75-150 perc erős intenzitású mozgást és két nap izomerősítést ajánl. Minden perc számít, a rövid mozgások is összeadódnak.",
    body:
      "A WHO 2020-as irányelve szerint felnőtteknek hetente 150-300 perc közepes intenzitású mozgás ajánlott, vagy 75-150 perc erős intenzitású, illetve a kettő kombinációja (Bull és mtsai, 2020). Közepes intenzitás az, amikor beszélni még tudsz, énekelni már nem: például tempós séta, kerékpározás, kertészkedés.\n\nAz irányelv legfontosabb üzenete, hogy minden mozgás többet ér a semminél. A korábbi „legalább 10 perc egyben” feltétel kikerült: a lépcsőzés, a séta a megállóig és a rövid szünetek is beszámítanak.\n\nAki most kezd, annak érdemes kis lépésekkel indulni, és fokozatosan közelíteni az ajánláshoz.",
    steps: [
      "Kezdd napi 10 perc tempós sétával, és hetente toldd meg néhány perccel.",
      "Írd be a mozgást a naptáradba, ahogy egy megbeszélést is.",
      "Válassz olyan mozgást, amit élvezel: ez a rendszeresség kulcsa.",
      "A közlekedést használd ki: szállj le egy megállóval korábban, vagy menj gyalog a boltba.",
    ],
    help: "Szív- és érrendszeri betegség, cukorbetegség vagy friss műtét után a terhelés növelését beszéld meg orvosoddal.",
    research: ["bull-2020"],
    evidence: "eros",
    practices: [{ kind: "tervezo", query: "cel=2", title: "Ászana-gyakorlástervező", why: "Egyéni átmozgató sorozat az erő és a stabilitás céljával." }],
  },
  {
    slug: "ulomunka-es-mozgasszunetek",
    pillar: "mozgas",
    title: "Ülőmunka és mozgásszünetek",
    short:
      "A sok ülés önálló kockázati tényező, de napi kb. egy óra közepes intenzitású mozgás ellensúlyozta. A hosszú ülést érdemes óránként néhány perc mozgással megtörni.",
    body:
      "Egy több mint egymillió résztvevőt összesítő metaanalízisben a napi 8 óránál több ülés nagyobb halálozási kockázattal járt, ha mellette kevés volt a mozgás. A napi kb. 60-75 perc közepes intenzitású mozgás ezt a többletkockázatot eltüntette (Ekelund és mtsai, 2016).\n\nA tévénézésnél a mozgás csak mérsékelte, de nem szüntette meg a kockázatot. Ennek oka lehet, hogy a tévé előtt töltött idő más szokásokkal (nassolás, késői lefekvés) is együtt jár.\n\nA WHO irányelve is azt ajánlja, hogy az ülés idejét csökkentsük, és könnyű mozgással szakítsuk meg (Bull és mtsai, 2020).",
    steps: [
      "Óránként állj fel 2-3 percre: nyújtózz, sétálj egyet, igyál egy pohár vizet.",
      "A telefonhívásokat bonyolítsd állva vagy sétálva.",
      "Ha lehet, válts néha álló munkavégzésre.",
      "Ebéd után sétálj 10 percet.",
    ],
    research: ["ekelund-2016", "bull-2020"],
    evidence: "mersekelt",
    practices: [
      { kind: "aszana", slug: "tadasana", why: "Egyszerű álló helyzet a testtartás figyeléséhez egy ülésszünetben." },
      { kind: "aszana", slug: "marjaryasana-bitilasana", why: "Kíméletes gerincmozgatás hosszú ülés után." },
    ],
  },
  {
    slug: "izomerosites",
    pillar: "mozgas",
    title: "Izomerősítés minden életkorban",
    short:
      "Heti 30-60 perc izomerősítés önmagában is kisebb halálozási és betegségkockázattal járt, az aerob mozgással együtt pedig a legkedvezőbb volt.",
    body:
      "Egy összefoglaló elemzésben a heti kb. 30-60 perc izomerősítő mozgás 10-20 százalékkal kisebb összhalálozási, szív- és érrendszeri és daganatos kockázattal járt együtt; a cukorbetegség kockázata is kisebb volt (Momma és mtsai, 2022). A legkedvezőbb az izomerősítés és az aerob mozgás együttese volt.\n\nAz izomerősítéshez a súlyzós edzés mellett a saját testsúlyos gyakorlatok (guggolás, fekvőtámasz falnál, híd), a gumiszalag és az erőt igénylő jógahelyzetek is is hozzátartoznak. A WHO hetente legalább két nap izomerősítést ajánl, amely minden nagy izomcsoportot megdolgoztat (Bull és mtsai, 2020).\n\nIdősebb korban az izomerő megőrzése az önálló életvitel egyik feltétele.",
    steps: [
      "Kezdd heti két alkalom 15-20 perccel, saját testsúllyal.",
      "Egyszerű alapgyakorlatok: guggolás székre ülve és felállva, fekvőtámasz falnál, híd fekve.",
      "Lassú, kontrollált mozdulatokkal dolgozz, és figyelj a légzésre: ne tartsd vissza.",
      "Ha könnyűvé vált, növeld fokozatosan az ismétlésszámot vagy a terhelést.",
    ],
    help: "Magas vérnyomásban, szívbetegségben és csontritkulásban a terhelést és a gyakorlatokat egyeztesd orvosoddal vagy gyógytornásszal.",
    research: ["momma-2022", "bull-2020"],
    evidence: "mersekelt",
    practices: [
      { kind: "aszana", slug: "utkatasana", why: "A szék helyzet a comb- és farizmokat erősíti." },
      { kind: "aszana", slug: "setu-bandha-sarvangasana", why: "A híd a far- és a hátizmokat dolgoztatja meg." },
    ],
  },
  {
    slug: "napi-lepesszam",
    pillar: "mozgas",
    title: "Kell-e napi 10 000 lépés?",
    short:
      "A 10 000 lépés nem tudományos határ. A kockázat a lépésszámmal fokozatosan csökkent: 60 év felett kb. 6000-8000, fiatalabbaknál kb. 8000-10 000 lépésig.",
    body:
      "A 10 000 lépés eredetileg egy japán lépésszámláló reklámjából ered. Egy 15 nemzetközi kohorszot összesítő metaanalízis szerint a több napi lépés fokozatosan kisebb halálozási kockázattal járt, de nem egy határértéknél: 60 év felett kb. 6000-8000, fiatalabbaknál kb. 8000-10 000 lépésig csökkent tovább (Paluch és mtsai, 2022).\n\nA lépések tempója a lépésszám mellett kevésbé számított. A legfontosabb üzenet: aki most keveset mozog, annak már néhány ezer lépés többlet is sokat érhet.",
    steps: [
      "Nézd meg, átlagosan hány lépést teszel naponta, és tűzz ki 1000-2000 lépéssel többet.",
      "Iktass be napi egy sétát, például ebéd után vagy este.",
      "A rövid utakat tedd meg gyalog.",
    ],
    research: ["paluch-2022"],
    evidence: "mersekelt",
    practices: [{ kind: "meditacio", slug: "erdofurdo", why: "Lassú, figyelmes séta a természetben." }],
  },
  {
    slug: "mozgas-es-hangulat",
    pillar: "mozgas",
    title: "Mozgás és lelki egészség",
    short:
      "A rendszeres mozgás közepes mértékben csökkentette a depresszió, a szorongás és a lelki megterhelés tüneteit, sokféle felnőtt csoportban. Kezelést nem helyettesít, de fontos része lehet.",
    body:
      "Egy 97 áttekintést összesítő ernyő-áttekintés szerint a fizikai aktivitás közepes mértékben csökkentette a depresszió, a szorongás és a lelki megterhelés tüneteit a szokásos ellátáshoz képest (Singh és mtsai, 2023). A nagyobb intenzitású mozgás nagyobb javulással járt, és a hatás az egészséges felnőtteknél és a diagnosztizált depresszióban élőknél is megjelent.\n\nA beválogatott áttekintések módszertani minősége gyakran gyenge volt, ezért a pontos hatásnagyság bizonytalan. Az irány azonban következetes, és a brit NICE irányelve is választható kezelésként említi a csoportos mozgásprogramot kevésbé súlyos depresszióban.",
    steps: [
      "Válassz olyan mozgást, amit élvezel, és amit társasággal is végezhetsz.",
      "Rossz napon is elég 10 perc séta: a cél a folyamatosság.",
      "Figyeld meg, hogyan érzed magad mozgás előtt és után.",
    ],
    help: "Ha tartósan levert vagy szorongó vagy, vagy önártó gondolataid vannak, fordulj orvoshoz vagy pszichológushoz. Krízishelyzetben hívd a 116-123-as lelki elsősegély-vonalat, vagy a 112-t.",
    research: ["singh-2023"],
    evidence: "mersekelt",
  },

  // Alvás
  {
    slug: "mennyi-alvas-kell",
    pillar: "alvas",
    title: "Mennyi alvás kell?",
    short:
      "Felnőtteknek rendszeresen legalább 7 óra alvás ajánlott. A tartósan rövid és a nagyon hosszú alvás is nagyobb egészségi kockázattal járt együtt.",
    body:
      "Az amerikai alvásorvosi (AASM) és alváskutató (SRS) társaságok közös konszenzusa szerint felnőtteknek rendszeresen legalább 7 óra alvás ajánlott éjszakánként az optimális egészséghez (Watson és mtsai, 2015). Az egyéni igény eltérhet, és fiatal felnőtteknél vagy betegségből lábadozóknál több is lehet.\n\nEgy 1,3 millió résztvevőt összesítő metaanalízisben a rövid alvás 12, a hosszú alvás 30 százalékkal nagyobb halálozási kockázattal járt együtt (Cappuccio és mtsai, 2010). A hosszú alvás azonban gyakran inkább egy háttérbetegség jele, mint az oka.\n\nA jó alvás jele, hogy reggel ébredés után nagyjából kipihentnek érzed magad, és napközben nem küzdesz erős álmossággal.",
    steps: [
      "Számolj vissza a felkelési idődtől 7,5-8 órát: ez legyen a lefekvési időd.",
      "Egy hétig jegyezd fel, mikor fekszel le, mikor kelsz, és hogyan érzed magad reggel.",
      "Ha napközben erősen álmos vagy, előbb az alvásidőt növeld.",
    ],
    help: "Hangos horkolás, légzéskimaradás alvás közben vagy erős nappali álmosság esetén fordulj orvoshoz: alvási apnoé is állhat a háttérben.",
    research: ["watson-2015", "cappuccio-2010"],
    evidence: "mersekelt",
  },
  {
    slug: "alvasritmus",
    pillar: "alvas",
    title: "Alvásritmus és belső óra",
    short:
      "A belső óra a rendszerességet szereti: a hasonló időben történő lefekvés és felkelés, a reggeli fény és az esti sötét segít abban, hogy könnyebben aludj el és ébredj fel.",
    body:
      "A szervezet napi ritmusát (cirkadián ritmus) az agy belső órája szabályozza, amelyet főként a fény állít be. A reggeli természetes fény előre, az esti erős fény későbbre tolja a belső órát.\n\nAz esti fénykibocsátó képernyő csökkentette a melatonin elválasztását és későbbre tolta a belső órát (Chang és mtsai, 2015). A rendszertelen alvásidő, például a hétvégi sokáig alvás, hasonlóan elállíthatja a ritmust.\n\nAz alvásorvosi ajánlások ezért a rendszeres lefekvési és felkelési időt tartják az egyik legfontosabb alvásszokásnak.",
    steps: [
      "Kelj fel mindennap nagyjából ugyanakkor, hétvégén is (legfeljebb egy óra eltéréssel).",
      "Reggel ébredés után 10-20 percet tölts természetes fényben, például egy rövid sétával.",
      "Este tompítsd a lakás fényeit.",
      "Lefekvés előtt alakíts ki egy rövid, ismétlődő levezető rutint.",
    ],
    research: ["chang-2015"],
    evidence: "mersekelt",
    practices: [{ kind: "legzes", slug: "megnyujtott-kilegzes", why: "Néhány perc hosszabb kilégzés lefekvés előtt a levezető rutin része lehet." }],
  },
  {
    slug: "esti-kepernyo",
    pillar: "alvas",
    title: "Esti képernyőhasználat",
    short:
      "A lefekvés előtti képernyőhasználat a fény és a tartalom miatt is késleltetheti az elalvást. Egy kísérletben az e-könyv-olvasó a nyomtatott könyvhöz képest lassabb elalvással és kevesebb melatoninnal járt.",
    body:
      "Egy kontrollált kísérletben a résztvevők öt estén át lefekvés előtt fénykibocsátó e-könyv-olvasón, másik öt estén nyomtatott könyvből olvastak. Az e-könyv után lassabban aludtak el, kevesebb volt a melatonin, később tolódott a belső órájuk, és másnap reggel kevésbé voltak éberek (Chang és mtsai, 2015).\n\nA fény mellett a tartalom is számít: az izgalmas, érzelmileg felkavaró vagy munkával kapcsolatos tartalom ébren tartja az agyat. Az éjszakai értesítések pedig megszakíthatják az alvást.",
    steps: [
      "Lefekvés előtt egy órával tedd le a telefont, és ne a hálószobában töltsd.",
      "Használj hagyományos ébresztőórát, hogy a telefon ne kerüljön az ágy mellé.",
      "Este papírkönyvet olvass, vagy hallgass nyugodt zenét.",
      "Ha használsz képernyőt, kapcsold be az esti, meleg fényű módot, és tompítsd a fényerőt.",
    ],
    research: ["chang-2015"],
    evidence: "elozetes",
  },
  {
    slug: "koffein-es-alvas",
    pillar: "alvas",
    title: "Koffein és alvás",
    short:
      "A koffein hatása órákig tart: egy kísérletben a lefekvés előtt 6 órával bevett nagy adag (400 mg) koffein is kb. egy órával rövidítette az alvást. Az alvásorvosi ajánlás legalább 6 óra szünetet javasol lefekvés előtt.",
    body:
      "A koffein a fáradtságérzetet jelző adenozin hatását gátolja, és a felezési ideje felnőtteknél többnyire 3-7 óra. Egy kísérletben nagy adag (400 mg, kb. 3-4 csésze kávényi) koffein lefekvéskor, 3 vagy 6 órával előtte is mérhetően rontotta az alvást; 6 órával előtte bevéve is kb. egy órával rövidebb lett az alvásidő (Drake és mtsai, 2013).\n\nKoffein a kávé mellett a fekete és a zöld teában, a kólában, az energiaitalokban és a csokoládéban is van. Az érzékenység egyénenként nagyon eltérő, és a rendszeres fogyasztó nem mindig érzi, hogy a délutáni koffein rontja az alvását.",
    steps: [
      "Az utolsó koffeintartalmú italt legkésőbb 6 órával lefekvés előtt fogyaszd.",
      "Délután válassz koffeinmentes italt, például gyógyteát vagy vizet.",
      "Ha rosszul alszol, próbáld ki két hétig koffein nélkül a délutánokat, és figyeld meg a különbséget.",
    ],
    help: "Várandósság és szoptatás alatt az Európai Élelmiszerbiztonsági Hatóság (EFSA) napi legfeljebb 200 mg koffeint tart biztonságosnak, ez nagyjából két csésze kávé. Szívritmuszavarban beszélj orvosoddal a koffeinről.",
    research: ["drake-2013"],
    evidence: "elozetes",
  },
  {
    slug: "almatlansag",
    pillar: "alvas",
    title: "Álmatlanság: mi segít valójában?",
    short:
      "Tartós álmatlanságban az első választandó kezelés a kognitív viselkedésterápia (CBT-I), amely klinikailag érdemben rövidítette az elalvást és az éjszakai ébrenlétet. A relaxáció ennek egyik eleme lehet.",
    body:
      "Krónikus álmatlanságról akkor beszélünk, ha az elalvás vagy az átalvás legalább három hónapja, hetente legalább háromszor nehéz, és ez napközben is gondot okoz.\n\nEgy metaanalízis szerint az álmatlanság kognitív viselkedésterápiája (CBT-I) kb. 19 perccel rövidítette az elalvást, kb. 26 perccel az éjszakai ébrenlétet, és javította az alvás hatékonyságát; a javulás tartósnak tűnt (Trauer és mtsai, 2015). Az amerikai belgyógyász kollégium ezért első választandó kezelésként ajánlja, a gyógyszer elé.\n\nA CBT-I több elemből áll: az alvással kapcsolatos gondolatok átkeretezése, az ágy csak alvásra használata, az ágyban töltött idő szabályozása, alvási szokások és relaxáció. A légzőgyakorlatok és a relaxáció ennek egy részét adhatják, önmagukban azonban tartós álmatlanságban ritkán elegendők.",
    steps: [
      "Ha 20 perc után sem alszol el, kelj fel, és csak álmosan feküdj vissza.",
      "Az ágyat csak alvásra használd, ne munkára vagy képernyőzésre.",
      "Kelj fel mindennap ugyanakkor, a rossz éjszakák után is.",
      "Ne nézd az órát éjszaka: ez fokozza a feszültséget.",
    ],
    help: "Ha az álmatlanság három hónapnál tovább tart, vagy napközben erősen rontja a működésedet, fordulj orvoshoz vagy alvásszakértőhöz. A CBT-I-t képzett szakember vezeti.",
    research: ["trauer-2015"],
    evidence: "eros",
    practices: [
      { kind: "meditacio", slug: "joga-nidra", why: "Fekve végzett, vezetett mély pihenés lefekvés előtt." },
      { kind: "meditacio", slug: "body-scan", why: "A testérzetek lassú végigpásztázása a levezető rutin része lehet." },
    ],
  },

  // Stresszkezelés
  {
    slug: "kronikus-stressz",
    pillar: "stressz",
    title: "Mi a krónikus stressz?",
    short:
      "A stresszválasz rövid távon hasznos, tartós vagy gyakran ismétlődő aktiválódása viszont terheli a szervezetet. A kulcs a megterhelés utáni visszarendeződés.",
    body:
      "Stressz idején a szervezet mozgósítja az energiáit: nő a szívfrekvencia és a vérnyomás, emelkedik a kortizol- és az adrenalinszint, élesedik a figyelem. Ez rövid távon védelmet ad.\n\nAz allosztatikus terhelés modellje szerint a gond akkor kezdődik, ha a stresszválasz túl gyakran kapcsol be, nem kapcsol ki rendesen, vagy a szervezet nem tud alkalmazkodni hozzá. Ilyenkor a terhelés a szív- és érrendszerben, az anyagcserében, az immunrendszerben és az agyban is lerakódhat (McEwen, 1998).\n\nA krónikus stressz gyakori jelei: tartós fáradtság, alvászavar, ingerlékenység, koncentrációs nehézség, izomfeszülés, fejfájás. Ezeknek más okai is lehetnek, ezért tartós panasznál érdemes orvoshoz fordulni.",
    steps: [
      "Figyeld meg egy héten át, mely helyzetekben feszülsz meg a leginkább.",
      "A nap folyamán tarts rövid, néhány perces visszarendeződési szüneteket.",
      "Ami a terhelésből csökkenthető, azt csökkentsd; ami nem, ahhoz építs fel ellensúlyt.",
      "Az alvás, a mozgás és a kapcsolatok mind a visszarendeződést segítik.",
    ],
    help: "Ha a stressz tartósan rontja az alvásodat, a munkádat vagy a kapcsolataidat, vagy kiégés jeleit érzed, fordulj orvoshoz vagy pszichológushoz.",
    research: ["mcewen-1998"],
    evidence: "mersekelt",
  },
  {
    slug: "lassu-legzes",
    pillar: "stressz",
    title: "Lassú légzés mint stresszkezelő eszköz",
    short:
      "A percenként kb. 6 légvételes lassú légzés növeli a szívritmus-változékonyságot (HRV) és a vagális aktivitást. Egyszerű, bárhol végezhető, és kevés mellékhatással jár.",
    body:
      "Egy 223 vizsgálatot összesítő metaanalízis szerint a szándékos lassú légzés a vagális aktivitást tükröző HRV-mutatókat gyakorlás közben, közvetlenül utána és többhetes gyakorlás után is növelte (Laborde és mtsai, 2022). A percenként 10-nél lassabb légzés egy rendszerezett áttekintésben kedvezőbb érzelmi állapottal és kevesebb szorongással járt (Zaccaro és mtsai, 2018).\n\nA hatás nagy része a légzési szinusz-aritmiából és a baroreflex erősödéséből fakad: kilégzéskor a szívritmus lassul. A hosszabb kilégzés ezért különösen nyugtató hatású lehet.\n\nA lassú légzés kezdőknek is biztonságos, ha nem jár erőltetéssel. Szédülésnél vagy kellemetlen érzésnél érdemes visszatérni a természetes légzéshez.",
    steps: [
      "Napi 5 perc: lélegezz be kb. 4 másodpercig, ki kb. 6 másodpercig, orron át.",
      "Feszült pillanatban elég egy-két mély sóhaj, hosszú kilégzéssel.",
      "Kösd a gyakorlást egy meglévő szokáshoz, például a reggeli fogmosás utáni percekhez.",
    ],
    research: ["laborde-2022", "zaccaro-2018"],
    evidence: "mersekelt",
    practices: [
      { kind: "legzes", slug: "koherens-legzes", why: "Percenként kb. hat légzés: a legjobban kutatott lassú légzési forma." },
      { kind: "legzes", slug: "fiziologias-sohaj", why: "Egy-két sóhaj feszült pillanatban, bárhol." },
      { kind: "legzes", slug: "megnyujtott-kilegzes", why: "A hosszabb kilégzés nyugtató hatására épül." },
    ],
  },
  {
    slug: "meditacios-programok",
    pillar: "stressz",
    title: "Meditációs programok és stressz",
    short:
      "A meditációs programok kis és mérsékelt mértékben csökkentették a szorongást, a depressziót és a stresszt. A hatás hasonló más aktív módszerekéhez, és a rendszeres gyakorlással jár együtt.",
    body:
      "Egy 47 randomizált vizsgálatot összesítő metaanalízis szerint a meditációs programok kis és mérsékelt mértékben csökkentették a szorongást, a depressziót és a fájdalmat (Goyal és mtsai, 2014). A hatás hasonló volt más aktív kezelésekéhez, és azoknál nem volt jobb.\n\nEgészséges felnőtteknél a nyolchetes mindfulness-alapú stresszcsökkentő program (MBSR) mérsékelten csökkentette a stresszt, a szorongást és a depressziót, és javította az életminőséget (Khoury és mtsai, 2015).\n\nA meditáció nem mindenkinek és nem minden helyzetben kellemes: intenzív gyakorlás közben nehéz élmények is felszínre jöhetnek (Lindahl és mtsai, 2017). Kezdőként érdemes rövid, vezetett gyakorlásokkal indulni.",
    steps: [
      "Kezdd napi 5-10 perccel, inkább rendszeresen, mint hosszan.",
      "Válassz egy egyszerű figyelmi horgonyt, például a légzést.",
      "Ha a gondolataid elkalandoznak, ez a gyakorlás része: egyszerűen térj vissza.",
      "Ha a gyakorlás felkavaró, nyisd ki a szemed, és fordítsd a figyelmed a környezetre.",
    ],
    help: "Poszttraumás stresszben, súlyos depresszióban vagy pszichózis után a meditációt szakemberrel egyeztetve kezdd.",
    research: ["goyal-2014", "khoury-2015", "lindahl-2017"],
    evidence: "mersekelt",
    practices: [
      { kind: "meditacio", slug: "mbsr", why: "A legtöbbet kutatott nyolchetes program." },
      { kind: "meditacio", slug: "body-scan", why: "Kezdőbarát, vezetett testpásztázás." },
    ],
  },
  {
    slug: "termeszetben-toltott-ido",
    pillar: "stressz",
    title: "Természetben töltött idő",
    short:
      "Az erdőben töltött idő a kutatásokban alacsonyabb kortizolszinttel és jobb hangulattal járt, mint a városi környezet. A vizsgálatok kicsik, de az irány következetes.",
    body:
      "Egy metaanalízis szerint az erdőfürdő (lassú, figyelmes időtöltés az erdőben) után a nyálkortizol szintje alacsonyabb volt, mint városi környezetben (Antonelli és mtsai, 2019). Egy rendszerezett áttekintés a vérnyomásra, a hangulatra és a szorongásra is kedvező hatásokat írt le (Wen és mtsai, 2019).\n\nA vizsgálatok többsége kicsi, és a résztvevők várakozásai is szerepet játszhatnak. A természetben töltött idő ugyanakkor olcsó, biztonságos, és gyakran mozgással és társasággal is együtt jár.",
    steps: [
      "Hetente legalább egyszer tölts egy órát parkban, erdőben vagy vízparton.",
      "Séta közben tedd el a telefont, és figyeld meg a hangokat, az illatokat, a színeket.",
      "Ha nincs a közelben erdő, egy fasor vagy egy kert is jó kiindulópont.",
    ],
    research: ["antonelli-2019", "wen-2019"],
    evidence: "elozetes",
    practices: [{ kind: "meditacio", slug: "erdofurdo", why: "Az erdőfürdő hagyománya és kutatásai." }],
  },

  {
    slug: "relaxacio-es-pihenes",
    pillar: "stressz",
    title: "Relaxáció: a stresszválasz ellenpárja",
    short:
      "A különféle relaxációs és meditációs módszereknek közös élettani mintázata van: lassul a légzés és a szívverés, csökken az anyagcsere. A relaxációs tréningek közepes mértékben csökkentették a szorongást.",
    body:
      "Herbert Benson kardiológus a hetvenes években írta le a relaxációs választ: többféle meditációs és relaxációs módszer közös élettani mintázatát, amelyben csökken az anyagcsere, a szívfrekvencia és a légzésszám (Benson és mtsai, 1974). Ez a stresszválasz ellenpárja, és szándékosan előhívható.\n\nEgy 27 vizsgálatot összesítő metaanalízis szerint a relaxációs tréningek, köztük a progresszív izomrelaxáció és a meditáció, következetesen és közepes mértékben csökkentették a szorongást (Manzoni és mtsai, 2008). A hosszabb programoknál és a meditációs vizsgálatoknál nagyobb volt a hatás.\n\nA relaxáció készség: rendszeres gyakorlással egyre könnyebben és gyorsabban jön létre, és a nehezebb helyzetekben is elérhetőbbé válik.",
    steps: [
      "Válassz egy módszert, és gyakorold két hétig naponta 10-15 percig, lehetőleg ugyanabban a napszakban.",
      "Kényelmes, csendes helyen, fekve vagy ülve gyakorolj.",
      "Ne erőltesd az ellazulást: elég, ha megengeded, hogy jöjjön.",
      "Ha valamelyik módszer kellemetlen, próbálj ki egy másikat.",
    ],
    help: "Ha a szorongás tartós, rohamszerű, vagy akadályoz a mindennapokban, fordulj orvoshoz vagy pszichológushoz.",
    research: ["benson-1974", "manzoni-2008"],
    evidence: "mersekelt",
    practices: [
      { kind: "meditacio", slug: "progressziv-izomrelaxacio", why: "Az izmok feszítése és elengedése, lépésről lépésre." },
      { kind: "meditacio", slug: "relaxacios-valasz", why: "Benson egyszerű módszere a relaxációs válasz előhívására." },
      { kind: "meditacio", slug: "nsdr", why: "Rövid, fekve végzett, vezetett mély pihenés." },
    ],
  },

  // Kapcsolatok
  {
    slug: "magany-mint-egeszsegtenyezo",
    pillar: "kapcsolatok",
    title: "A magány mint egészségtényező",
    short:
      "A magány és a társas elszigeteltség a kutatásokban 26-32 százalékkal nagyobb halálozási valószínűséggel, valamint nagyobb szívbetegség- és stroke-kockázattal járt együtt.",
    body:
      "Egy metaanalízis szerint a társas elszigeteltség, a magányosság és az egyedül élés 26-32 százalékkal nagyobb halálozási valószínűséggel járt; a hatás a 65 év alattiaknál erősebb volt (Holt-Lunstad és mtsai, 2015). A gyenge társas kapcsolatok 29 százalékkal nagyobb koszorúér-betegség- és 32 százalékkal nagyobb stroke-kockázattal jártak (Valtorta és mtsai, 2016).\n\nA magány (a kapcsolatok hiányának megélése) és a társas elszigeteltség (a kevés kapcsolat) nem ugyanaz, de mindkettő kockázati tényező volt. A vizsgálatok megfigyelésesek, és a betegség is vezethet elszigetelődéshez.\n\nA WHO 2025-ös jelentése a magányt népegészségügyi kérdésként kezeli.",
    steps: [
      "Gondold végig, kivel beszéltél utoljára igazán. Keresd meg ezen a héten.",
      "Csatlakozz egy rendszeres közösségi programhoz: egy csoporthoz, klubhoz, önkéntes munkához.",
      "A rövid, napi kapcsolódások (a szomszéddal, a boltban) is számítanak.",
    ],
    help: "Ha a magány tartós levertséggel vagy reménytelenséggel jár, fordulj orvoshoz vagy pszichológushoz. Lelki elsősegély: 116-123.",
    research: ["holt-lunstad-2015", "valtorta-2016"],
    evidence: "mersekelt",
  },
  {
    slug: "tarsas-kapcsolatok-es-egeszseg",
    pillar: "kapcsolatok",
    title: "Társas kapcsolatok és egészség",
    short:
      "Egy 148 vizsgálatot összesítő metaanalízisben az erősebb társas kapcsolatokkal élők túlélési esélye 50 százalékkal nagyobb volt, és a változatosabb kapcsolatokkal élők egy kísérletben ritkábban lettek náthásak.",
    body:
      "Holt-Lunstad és munkatársai 148 vizsgálat több mint 300 ezer résztvevőjének adatait összesítették: az erősebb társas kapcsolatokkal élők túlélési esélye 50 százalékkal nagyobb volt a követés alatt (Holt-Lunstad és mtsai, 2010). A hatás az összetett, a társas beágyazottságot több oldalról mérő vizsgálatokban volt a legerősebb.\n\nEgy kísérletben a résztvevők szándékosan náthavírust kaptak. A változatosabb kapcsolatokkal élők (család, barátok, munkatársak, közösségek) kevésbé lettek náthásak, és ezt a dohányzás, az alvás és más tényezők csak részben magyarázták (Cohen és mtsai, 1997).\n\nA kapcsolatok változatossága és minősége is számít: nem a kapcsolatok száma a cél, hanem hogy legyenek, akikre számíthatsz.",
    steps: [
      "Legyen hetente legalább egy személyes, nem munkával kapcsolatos találkozód.",
      "Ápold a különböző köreidet: család, barátok, munkatársak, közösség.",
      "Kérj és adj segítséget: a kölcsönösség erősíti a kapcsolatot.",
    ],
    research: ["holt-lunstad-2010", "cohen-1997"],
    evidence: "mersekelt",
  },
  {
    slug: "kedvesseg-es-egyutterzes",
    pillar: "kapcsolatok",
    title: "Kedvesség és együttérzés gyakorlása",
    short:
      "A szerető kedvesség meditációja a kutatásokban növelte a pozitív érzelmeket, és az együttérzés tréningje a mások szenvedésére adott válaszokat is kedvezően változtatta.",
    body:
      "Egy metaanalízis szerint a szerető kedvesség meditációja közepes mértékben növelte a napi pozitív érzelmeket (Zeng és mtsai, 2015). Egy vizsgálatban a gyakorlás a megélt társas kapcsolódáson keresztül a vagális tónus javulásával is járt (Kok és mtsai, 2013), bár ezt az eredményt később nem sikerült egyértelműen megismételni.\n\nAz együttérzés tréningje a mások szenvedésének látványára a pozitív érzelmekhez kötődő agyi hálózatok aktivációját növelte (Klimecki és mtsai, 2013), és egy játékban önzetlenebb viselkedéssel járt (Weng és mtsai, 2013).\n\nA gyakorlás a kapcsolatokat nem helyettesíti, de segíthet nyitottabban és jóindulatúbban fordulni mások felé, és csökkentheti az önkritikát.",
    steps: [
      "Naponta néhány percig ismételj magadban jókívánságokat: először magadnak, aztán egy szerettednek.",
      "Ha nehéz magadnak jót kívánni, kezdd valakivel, akit könnyű szeretni.",
      "Napközben tegyél egy apró, kedves gesztust valakiért.",
    ],
    research: ["zeng-2015", "kok-2013", "klimecki-2013", "weng-2013"],
    evidence: "elozetes",
    practices: [
      { kind: "meditacio", slug: "metta", why: "A szerető kedvesség meditációja." },
      { kind: "meditacio", slug: "msc", why: "Az önegyüttérzés programja." },
    ],
  },
  {
    slug: "egyutterzes-es-kimerules",
    pillar: "kapcsolatok",
    title: "Együttérzés és empátiás kimerülés",
    short:
      "Aki sokat segít másoknak, kimerülhet a mások szenvedésével való együttérzésben. A kutatások szerint az empátia és az együttérzés két különböző folyamat, és az utóbbi kevésbé kimerítő.",
    body:
      "Az empátia azt jelenti, hogy átérezzük a másik fájdalmát. Ez fontos, de tartósan kimerítő lehet, különösen a segítő foglalkozásokban és a hozzátartozót gondozóknál.\n\nEgy vizsgálatban az empátia-tréning a negatív érzelmeket erősítette, az utána következő együttérzés-tréning viszont ezt visszafordította, és a pozitív érzelmekhez és a gondoskodáshoz kötődő agyterületek aktivációját növelte (Klimecki és mtsai, 2014). Az együttérzés a másik iránti jóindulatot és a segítő szándékot jelenti, a fájdalom teljes átvétele nélkül.\n\nKórházi dolgozóknál a mantraismétlésre épülő program után csökkent a stressz és a szorongás; ez kontrollcsoport nélküli, kis vizsgálat volt (Bormann és mtsai, 2006, Journal of Continuing Education in Nursing). A gondozók saját feltöltődése is része az együttérzésnek.",
    steps: [
      "Segítés után tarts egy rövid szünetet, és figyelj a saját légzésedre.",
      "Az átérzés helyett fordítsd a figyelmed arra, hogyan tudsz segíteni.",
      "Legyen olyan tevékenységed, amely feltölt, és vedd komolyan.",
    ],
    help: "Kiégés, tartós kimerültség vagy együttérzési fáradtság esetén kérj szupervíziót vagy pszichológiai támogatást.",
    research: ["klimecki-2014", "bormann-2006b"],
    evidence: "elozetes",
    practices: [{ kind: "meditacio", slug: "karuna", why: "Az együttérzés meditációja." }],
  },

  {
    slug: "hala-es-oromok-megosztasa",
    pillar: "kapcsolatok",
    title: "Hála és az örömök megosztása",
    short:
      "A hála rendszeres feljegyzése a kísérletekben javította a hangulatot, és a jó hírek megosztása, illetve a másik lelkes válasza erősebb kapcsolatokkal járt együtt.",
    body:
      "Három kísérletben azok, akik rendszeresen feljegyezték, amiért hálásak voltak, több mutatóban jobb jóllétről számoltak be, leginkább a pozitív hangulatban, a kontrollcsoportokhoz képest (Emmons és McCullough, 2003). A hatások mérsékeltek voltak, és nem minden mutatóban jelentkeztek.\n\nA kapcsolatokban a nehéz pillanatok mellett az örömök kezelése is számít. A kérdőíves és naplós vizsgálatokban a jó hírek megosztása és a partner lelkes, érdeklődő válasza magasabb jólléttel és jobb párkapcsolati elégedettséggel járt (Gable és mtsai, 2004).\n\nA hála nem a nehézségek tagadása, és nem kötelező jókedv: inkább a figyelem szándékos odafordítása arra, ami jól működik.",
    steps: [
      "Este írj le három dolgot, amiért aznap hálás vagy, akár apróságokat is.",
      "Ha valaki jó hírt oszt meg veled, kérdezz rá, és örülj vele együtt.",
      "Hetente egyszer köszönd meg valakinek személyesen, mit jelent neked.",
    ],
    research: ["emmons-2003", "gable-2004"],
    evidence: "elozetes",
  },

  // Káros szerek
  {
    slug: "alkohol-mennyi-a-biztonsagos",
    pillar: "szerek",
    title: "Alkohol: mennyi a biztonságos?",
    short:
      "Az újabb elemzések szerint nincs olyan alkoholmennyiség, amely az egészség szempontjából biztonságosnak tekinthető. A mérsékelt fogyasztás látszólagos védőhatása a vizsgálatok torzításaiból adódott.",
    body:
      "Sokáig úgy tűnt, hogy a kis mennyiségű alkohol, például napi egy pohár bor, védi a szívet. Egy 87 vizsgálatot újraelemző metaanalízis szerint ez a látszat főként abból adódott, hogy a vizsgálatok az absztinensek közé sorolták a betegség miatt leszokott volt ivókat is; a torzítások kezelése után a védőhatás eltűnt (Stockwell és mtsai, 2016).\n\nA globális betegségteher-vizsgálat szerint az alkohol a halálozás és a betegségteher egyik vezető kockázati tényezője, és az egészségi veszteség a heti nulla italnál a legkisebb (Griswold és mtsai, 2018). Egy 30 éves követésben a mérsékelt, heti 14-21 egységnyi fogyasztás is kedvezőtlen agyi változásokkal járt (Topiwala és mtsai, 2017).\n\nA WHO Európai Regionális Irodája 2023-ban ki is mondta: az egészség szempontjából nincs biztonságos alkoholmennyiség. Ez nem tiltás, hanem tájékoztatás: a kevesebb mindig jobb.",
    steps: [
      "Legyenek a héten alkoholmentes napjaid.",
      "Társaságban válassz alkoholmentes italt, például ízesített szódát.",
      "Figyeld meg, mikor és miért iszol: megszokásból, feszültség levezetésére, vagy társaságban?",
      "Próbálj ki egy alkoholmentes hónapot, és figyeld meg az alvásodat és a hangulatodat.",
    ],
    help: "Ha nehezen tudod csökkenteni az ivást, vagy elvonási tüneteid vannak, fordulj orvoshoz. Ilyenkor a hirtelen abbahagyás veszélyes lehet.",
    research: ["stockwell-2016", "griswold-2018", "topiwala-2017"],
    evidence: "mersekelt",
  },
  {
    slug: "alkohol-es-alvas",
    pillar: "szerek",
    title: "Alkohol és alvás",
    short:
      "Az alkohol segíthet elaludni, de az éjszaka második felében több az ébredés, és kevesebb a REM-alvás. Az esti ital ezért gyakran rosszabb pihenéssel jár.",
    body:
      "Egy rendszerezett áttekintés szerint lefekvés előtt fogyasztott alkohol után gyorsabban jön az alvás, és az éjszaka első felében mélyebb. A második felében viszont gyakoribb az alvás megszakadása, a REM-alvás később kezdődik és összességében csökken (Ebrahim és mtsai, 2013).\n\nAz alkohol a horkolást és az alvás alatti légzéskimaradást is ronthatja, mert ellazítja a garat izmait. Ezért az esti ital, bár álmosít, gyakran rosszabb pihenéssel jár, mint ami érzésre tűnik.",
    steps: [
      "Ha iszol, legalább 3-4 órával lefekvés előtt fejezd be.",
      "Esti levezetésként válassz más rituálét: teát, sétát, olvasást.",
      "Hasonlítsd össze, hogyan ébredsz alkohollal és nélküle eltöltött esték után.",
    ],
    research: ["ebrahim-2013"],
    evidence: "mersekelt",
  },
  {
    slug: "dohanyzas-abbahagyasa",
    pillar: "szerek",
    title: "A dohányzás abbahagyása",
    short:
      "A dohányosok legalább tíz évet veszítenek a várható élettartamukból, de a leszokás bármely életkorban számít: 40 éves kor előtt a többletkockázat kb. 90 százaléka eltűnik.",
    body:
      "Egy nagy amerikai követéses vizsgálatban a dohányosok halálozási kockázata kb. háromszorosa volt a sosem dohányzókénak, és a várható élettartamuk több mint tíz évvel rövidebb volt (Jha és mtsai, 2013). A 25-34 éves korban leszokók kb. 10, a 35-44 évesen leszokók kb. 9, a 45-54 évesen leszokók kb. 6 életévet nyertek a dohányzást folytatókhoz képest.\n\nA leszokás nehéz, mert a nikotin függőséget okoz, és a dohányzás sokszor a feszültség levezetéséhez kötődik. A legeredményesebb a szakmai támogatás (tanácsadás) és, ahol indokolt, a gyógyszeres segítség együttese. A légzőgyakorlatok és a stresszkezelés a sóvárgás pillanataiban segíthetnek, de a leszokás programját nem helyettesítik.",
    steps: [
      "Válassz egy leszokási napot a következő két hétben, és mondd el valakinek.",
      "Gondold végig, mely helyzetekben gyújtasz rá, és tervezz helyettük mást.",
      "Sóvárgáskor várj 5 percet, és közben lélegezz lassan: a késztetés hulláma általában elmúlik.",
      "Kérj segítséget: a háziorvos és a leszokást támogató szolgálatok ingyenes tanácsot adnak.",
    ],
    help: "A leszokáshoz kérd háziorvosod segítségét; Magyarországon a Nemzeti Népegészségügyi és Gyógyszerészeti Központ ingyenes leszokástámogató tanácsadást is ad.",
    research: ["jha-2013"],
    evidence: "eros",
    practices: [{ kind: "legzes", slug: "fiziologias-sohaj", why: "Egy-két lassú sóhaj a sóvárgás pillanatában." }],
  },
  {
    slug: "kesztetes-es-figyelem",
    pillar: "szerek",
    title: "Késztetés és figyelem",
    short:
      "A sóvárgás hullámszerűen erősödik, majd gyengül. A figyelmes megfigyelés segíthet kivárni a csúcsot, mielőtt cselekednél; a kutatások ígéretesek, de még kevés a jó minőségű vizsgálat.",
    body:
      "A szerhasználat gyakran a kellemetlen érzések, a feszültség vagy az unalom gyors oldását szolgálja. A késztetés ilyenkor erős, de jellemzően hullámszerű: felerősödik, majd ha nem engedünk neki, néhány perc alatt gyengül.\n\nA figyelmes jelenlétre épülő módszerek ezt a hullámot teszik megfigyelhetővé: a késztetést testi érzésként, gondolatként és érzelemként veszik észre, anélkül, hogy azonnal cselekednének. Egy börtönben végzett, nem randomizált vizsgálatban a tíznapos meditációs elvonuláson részt vevők a szabadulás után kevesebb alkoholt és drogot használtak, mint a szokásos ellátásban részesülők (Bowen és mtsai, 2006). A vizsgálatban sok volt a lemorzsolódás, és az önként jelentkezők eleve különbözhettek a többiektől.\n\nA figyelmes megfigyelés a függőség kezelését nem helyettesíti, de kiegészítheti.",
    steps: [
      "Ha jön a késztetés, nevezd meg magadban: „most késztetést érzek”.",
      "Figyeld meg, hol érzed a testedben, és hogyan változik percről percre.",
      "Várj 10 percet, mielőtt döntenél; közben lélegezz lassan, vagy sétálj egyet.",
      "Jegyezd fel, mi előzte meg a késztetést: így a helyzetek előre láthatóbbá válnak.",
    ],
    help: "Ha szerhasználattal küzdesz, kérj segítséget háziorvosodtól vagy egy addiktológiai ambulanciától. A Kék Pont és más drogambulanciák névtelenül is fogadnak. Elvonási tünetek esetén a hirtelen abbahagyás veszélyes lehet.",
    research: ["bowen-2006"],
    evidence: "elozetes",
    practices: [
      { kind: "meditacio", slug: "rain", why: "Négy lépés egy erős késztetés megfigyeléséhez, mielőtt cselekednél." },
      { kind: "legzes", slug: "megnyujtott-kilegzes", why: "Néhány hosszabb kilégzés, amíg a késztetés hulláma levonul." },
    ],
  },
];

export function topicsOf(pillar: LifestyleTopic["pillar"]): LifestyleTopic[] {
  return LIFESTYLE_TOPICS.filter((t) => t.pillar === pillar);
}

export function getLifestyleTopic(slug: string): LifestyleTopic | undefined {
  return LIFESTYLE_TOPICS.find((t) => t.slug === slug);
}
