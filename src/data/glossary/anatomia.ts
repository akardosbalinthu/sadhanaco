import type { GlossaryEntry } from "@/types/glossary";

/** Fogalomtár: anatómia az Ászanák Gyűjteményéhez (2026. december 13.). Ismeretterjesztő meghatározások, nem diagnózis. */
export const ANATOMIA: GlossaryEntry[] = [
  {
    slug: "gerincoszlop",
    term: "Gerincoszlop",
    synonyms: ["gerinc szakaszai", "nyaki, háti és ágyéki gerinc"],
    category: "anatomia",
    short:
      "A test tengelye: 33-34 csigolyából áll, öt szakaszra tagolódik (nyaki, háti, ágyéki, keresztcsonti, farkcsonti), oldalról nézve kettős S alakú.",
    body:
      "A nyaki és az ágyéki szakasz előre domborodik (lordózis), a háti hátra (kifózis); ez a kettős ív rugalmasan nyeli el a terhelést. A nyaki és az ágyéki gerinc a legmozgékonyabb, a háti szakasz a bordákhoz kapcsolódva merevebb, főként a csavarásban vesz részt.\n\nAz ászanák egy része hajlítja (előrehajlás), feszíti (hátrahajlás), csavarja vagy oldalra dönti a gerincet. Az adatlapok ezért jelzik, melyik szakaszt terheli egy-egy helyzet.",
    related: ["porckorong", "csipoizulet", "keresztcsonti-csipoizulet"],
    match: ["gerincoszlop*", "ágyéki gerinc*", "háti gerinc*", "nyaki gerinc*"],
  },
  {
    slug: "porckorong",
    term: "Porckorong",
    original: "discus intervertebralis",
    synonyms: ["porckorongsérv", "gerincsérv"],
    category: "anatomia",
    short:
      "A csigolyatestek közti rugalmas „párna”: kemény külső rostgyűrűből és kocsonyás belső magból áll. Sérvről akkor beszélünk, ha a belső anyag a gyűrűn túl kitüremkedik.",
    body:
      "A porckorong elosztja a terhelést, és mozgást enged a csigolyák között. Terhelt előrehajlásnál, különösen csavarással együtt, a hátsó részére nagyobb nyomás jut.\n\nA porckorongsérv gyakran tünetmentes, máskor ideggyöki fájdalmat, zsibbadást okoz. Ismert sérvnél vagy kisugárzó fájdalomnál a mély előrehajlások és a terhelt csavarások előtt orvossal vagy gyógytornásszal kell egyeztetni; az ászanatervező ilyenkor nem készít tervet.",
    related: ["gerincoszlop"],
    match: ["porckorong*", "gerincsérv*", "discus intervertebralis"],
  },
  {
    slug: "csipoizulet",
    term: "Csípőízület",
    synonyms: ["csípő"],
    category: "anatomia",
    short:
      "Gömbízület a combcsont feje és a medence ízületi vápája között; minden irányban mozog, és a test súlyát viseli.",
    body:
      "A csípő hajlít, feszít, közelít, távolít, és befelé, kifelé forgat. A lótusz és a féllótusz főként a kifelé forgatás mozgásterjedelmét igényli; ha ez hiányzik, a térd vállalja át a csavaró terhelést, ezért sérülhet.\n\nA csípő mozgásterjedelmét az ízület alakja is meghatározza, ezért egyes helyzetek nyújtással sem érhetők el mindenkinél teljesen. Ez nem hiba, csak egyéni különbség.",
    related: ["keresztcsonti-csipoizulet", "csipohajlito-izmok", "combhajlito-izmok", "mozgasterjedelem"],
    match: ["csípőízület*"],
  },
  {
    slug: "keresztcsonti-csipoizulet",
    term: "Keresztcsonti-csípőízület",
    original: "articulatio sacroiliaca, SI-ízület",
    synonyms: ["SI-ízület", "sacroiliacalis ízület"],
    category: "anatomia",
    short:
      "A keresztcsont és a két csípőcsont közti, szalagokkal erősen rögzített ízület; csak néhány milliméteres mozgást enged.",
    body:
      "Feladata a törzs súlyának átadása a medencére és a lábakra. Aszimmetrikus, csavarással járó ülő helyzetekben és egyoldali terhelésnél érzékeny lehet; várandósság alatt a szalagok lazulása miatt különösen.\n\nAz ilyen eredetű fájdalom gyakran féloldali, a fenék fölött jelentkezik. Ilyenkor érdemes a szimmetrikus helyzeteket előnyben részesíteni, és szakemberrel tisztázni az okot.",
    related: ["csipoizulet", "gerincoszlop", "medencefenek"],
    match: ["keresztcsonti-csípőízület*", "SI-ízület*", "sacroiliacalis*"],
  },
  {
    slug: "medencefenek",
    term: "Medencefenék",
    synonyms: ["medencefenék izmai", "gáttájék izmai"],
    category: "anatomia",
    short: "A medence alját lezáró izom- és kötőszövetes réteg, amely a hasi és a medencei szerveket tartja, és a záróizmok működésében is részt vesz.",
    body:
      "A medencefenék a rekeszizommal és a mély hasizmokkal együtt szabályozza a hasűri nyomást: belégzéskor enyhén lesüllyed, kilégzéskor visszaemelkedik.\n\nA jógahagyomány múla bandhaként ír egy ehhez kapcsolódó tudatos összehúzást. Szülés után, medencefenéki panasz vagy műtét után a megerősítés és az ellazítás egyaránt szakember (például medencefenék-terapeuta) útmutatását igényli.",
    related: ["rekeszizom", "bandha", "keresztcsonti-csipoizulet"],
    match: ["medencefen*"],
  },
  {
    slug: "combhajlito-izmok",
    term: "Combhajlító izmok",
    original: "hamstrings",
    synonyms: ["hátsó combizmok", "hamstring"],
    category: "anatomia",
    short: "A comb hátsó oldalán futó három izom, amely a térdet hajlítja és a csípőt feszíti; az előrehajlásokban ezek nyúlnak a legjobban.",
    body:
      "Mivel a medencéhez tapadnak, rövidségük a medencét hátrabillenti, és előrehajláskor a hát kerekítésére kényszerít. Ilyenkor a térd enyhe hajlítása vagy egy ülőpárna levesz a terhelésből.\n\nA tapadásuk közelében, az ülőcsontnál fellépő, éles vagy tartós fájdalom túlterhelés jele lehet; ilyenkor a mély előrehajlásokat érdemes szüneteltetni.",
    related: ["csipoizulet", "mozgasterjedelem"],
    match: ["combhajlító*", "hamstring*", "hátsó combizm*"],
  },
  {
    slug: "csipohajlito-izmok",
    term: "Csípőhajlító izmok",
    original: "iliopsoas",
    synonyms: ["iliopsoas", "csípőhorpasz-izom"],
    category: "anatomia",
    short: "A csípőt hajlító izmok, közülük a legfontosabb a csípőhorpaszizom (iliopsoas), amely az ágyéki csigolyákról és a medencéről indul a combcsontig.",
    body:
      "Sok üléssel rövidülhetnek, ami álló helyzetben fokozhatja az ágyéki homorulatot. A kitörés jellegű helyzetek és a hátrahajlások nyújtják őket.\n\nA népszerű állítás, hogy a csípőhajlító izmokban „elraktározódnak az érzelmek”, nem kutatott tény; a csípőnyitó helyzetek közbeni érzelmi reakciók inkább a figyelem, az ellazulás és a helyzet megélésének következményei lehetnek.",
    known:
      "Az iliopsoas anatómiája és mozgató szerepe jól ismert. Az „érzelmeket tároló izom” képe népszerű, de nincs rá tudományos bizonyíték.",
    related: ["csipoizulet", "gerincoszlop"],
    match: ["csípőhajlító*", "iliopsoas*", "csípőhorpasz*"],
  },
  {
    slug: "vallov",
    term: "Vállöv",
    synonyms: ["lapocka és kulcscsont", "vállízület"],
    category: "anatomia",
    short: "A lapockák és a kulcscsontok rendszere, amely a karokat a törzshöz köti; a vállízülettel együtt a test legmozgékonyabb ízületi egysége.",
    body:
      "A vállízület mozgékonysága stabilitás árán jön létre: a rotátorköpeny izmai és a lapockát mozgató izmok tartják a helyén. Kartámaszos helyzetekben (például négykézláb, lefelé néző kutya, kartámaszos egyensúlyok) a lapocka helyes mozgása védi az ízületet.\n\nTartós vállfájdalom, zsibbadás vagy éles fájdalom kartámasznál jelzés arra, hogy a terhelést csökkenteni kell, és szakemberrel tisztázni az okot.",
    related: ["gerincoszlop", "mozgasterjedelem"],
    match: ["vállöv*", "vállízület*", "rotátorköpeny*"],
  },
  {
    slug: "fascia",
    term: "Fascia",
    original: "fascia",
    synonyms: ["pólya", "kötőszöveti pólya"],
    category: "anatomia",
    short: "Az izmokat, szerveket és csontokat beburkoló és összekötő kötőszöveti hálózat.",
    body:
      "A fascia rugalmas, de a nyújtásra lassabban reagál, mint az izom; a jin jóga hosszú kitartásait gyakran ezzel indokolják.\n\nA fasciáról sok túlzó állítás kering (például hogy „emlékeket tárol”, vagy egy-egy gyakorlattal „feloldható”). A kutatások szerint a nyújtás után mért nagyobb mozgásterjedelem rövid programok után főként a nyújtási érzet változásából adódik (Weppler és Magnusson, 2010).",
    known:
      "A fascia szerkezete és szerepe az erőátvitelben valós kutatási terület. A „fascia oldása” és az érzelmek fasciában tárolása népszerű, de nem igazolt elképzelés.",
    related: ["mozgasterjedelem", "hipermobilitas"],
    match: ["fasci*", "kötőszöveti pólya*"],
  },
  {
    slug: "mozgasterjedelem",
    term: "Mozgásterjedelem",
    original: "range of motion",
    synonyms: ["mozgástartomány", "hajlékonyság"],
    category: "anatomia",
    short: "Az ízület mozgásának terjedelme fokban mérve; a hajlékonyság mérhető oldala.",
    body:
      "A mozgásterjedelmet az ízület alakja, a szalagok, az izmok és az idegrendszer nyújtástűrése együtt határozza meg. A rendszeres nyújtás növeli, de rövid programok után főként azért, mert jobban tűrjük a nyújtás érzését (Weppler és Magnusson, 2010).\n\nA nagyobb mozgásterjedelem nem önérték: a jó gyakorlás a meglévő terjedelemben erőt és kontrollt is épít.",
    related: ["hipermobilitas", "fascia", "csipoizulet"],
    match: ["mozgásterjedelm*", "mozgástartomány*"],
  },
  {
    slug: "hipermobilitas",
    term: "Hipermobilitás",
    original: "joint hypermobility",
    synonyms: ["túlmozgékonyság", "laza ízületek"],
    category: "anatomia",
    short: "Az átlagosnál nagyobb ízületi mozgékonyság; gyakran öröklött, és többnyire nem okoz panaszt.",
    body:
      "A túlmozgékony ember könnyen eléri a helyzetek végpontját, ezért hajlamos az ízület szélső helyzetébe „belelógni” (például a könyök vagy a térd túlfeszítésére). Számára a nyújtás helyett az izomerő és a kontroll építése a fontosabb.\n\nHa a túlmozgékonyság gyakori ficammal, ízületi fájdalommal vagy fáradékonysággal jár, érdemes orvossal beszélni.",
    related: ["mozgasterjedelem", "fascia"],
    match: ["hipermobil*", "túlmozgékony*"],
  },
  {
    slug: "csontritkulas",
    term: "Csontritkulás",
    original: "osteoporosis",
    synonyms: ["oszteoporózis"],
    category: "anatomia",
    short: "A csonttömeg csökkenése és a csontszerkezet romlása, amely növeli a törés kockázatát; különösen a csigolyák, a csípő és a csukló érintett.",
    body:
      "Csontritkulásban a terhelt, kerekített hátú előrehajlás és a mély csavarás növelheti a csigolya-összeroppanás kockázatát, a fordított helyzetek pedig az esés miatt kockázatosak. Ezért az ászanatervező csontritkulásnál ezeket kihagyja.\n\nA súlyt viselő, egyensúlyt fejlesztő mozgás és az izomerősítés a csontokra kedvezően hat; a megfelelő formát a kezelőorvossal vagy gyógytornásszal érdemes egyeztetni.",
    related: ["gerincoszlop"],
    match: ["csontritkulás*", "oszteoporózis*", "osteoporosis"],
  },
  {
    slug: "ortosztatikus-hipotenzio",
    term: "Ortosztatikus hipotenzió",
    original: "orthostatic hypotension",
    synonyms: ["felálláskor jelentkező vérnyomásesés"],
    category: "anatomia",
    short: "Gyors felálláskor fellépő vérnyomásesés, amely szédülést, elsötétülő látást, ritkán ájulást okoz.",
    body:
      "Fekvő, ülő vagy fejjel lefelé hajló helyzetből hirtelen felállva a vér a lábakba áramlik, és a szervezet nem mindig követi elég gyorsan. Hosszú relaxáció, meleg terem, kiszáradás és egyes gyógyszerek fokozzák.\n\nEzért a gyakorlás végén érdemes lassan, oldalra fordulva, ülésen át felállni.",
    related: ["baroreflex", "autonom-idegrendszer"],
    match: ["ortosztatikus*"],
  },
  {
    slug: "izometrias-osszehuzodas",
    term: "Izometriás összehúzódás",
    original: "isometric contraction",
    synonyms: ["statikus tartás", "izometriás gyakorlat"],
    category: "anatomia",
    short: "Izommunka, amelyben az izom feszül, de nem rövidül és nem nyúlik; a test mozdulatlan marad, mint egy kitartott helyzetben.",
    body:
      "Az ászanák kitartása nagyrészt izometriás munka. Egy nagy metaanalízis szerint a nyugalmi vérnyomást minden edzésforma csökkentette, a legnagyobb mértékben az izometriás gyakorlatok (Edwards és mtsai, 2023).\n\nErős izometriás feszítés közben könnyű a levegőt visszatartani, ami átmenetileg megemeli a vérnyomást; ezért kitartás közben is érdemes folyamatosan lélegezni.",
    related: ["valsalva-manover", "mozgasterjedelem"],
    match: ["izometriás*", "re:statikus\\s+tartás\\p{L}*"],
  },
];
