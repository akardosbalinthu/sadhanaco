import "server-only";
import { STOP_BREATH } from "@/lib/intro-letters";
import type { ArmLetter } from "@/lib/arm/render";

/**
 * Main SOS (Soap Opera Sequence), 2. változat: „A Jelenlét Alapjai” 14 levele (e01–e14), ARM 3.0 szerint.
 *
 * Ami megmaradt az 1. változatból: a leckék auditált szakmai magja és biztonsági szabályai, a jóga sorrendje (test,
 * légzés, figyelem), napi egy néhány perces feladat, a válaszlevél kérése.
 * Ami új:
 * - elbeszélő szál Bálint saját útjáról, kizárólag a CLAUDE.md-ben rögzített tényekből (2009, 2011, 2016, 2020,
 *   2021–2023, Rishikesh, LifestylePro); gyógyulási ígéret nélkül, a „nem recept” mondattal;
 * - nyitott hurkok (csendes kíváncsiság a következő levélre, nem függővég);
 * - rövid, 1–3 mondatos bekezdések;
 * - kattintásalapú szegmentálás: e01 profilozó kérdés (int:alvas, int:stressz, int:halado), e06 Meditációs Est és
 *   e10 Tréning jelentkezés (hand-raise gombbal, egyben egységes hozzájárulás), e14 „Maradjunk kapcsolatban?”;
 * - a továbblépő ajánlat kikerült a fő sorozatból: a jelentkezőknek az eseménybevezető triád szól (sequences/triad.ts).
 * - Ui. (a P.S. módszer): a levél végén egy rövid, személyes vagy kíváncsiságot keltő mondat.
 *
 * Ütemezés: e01 a megerősítéskor azonnal, a többi minden reggel 6:00-kor (helyi idő). A tárgysor vége „(X. nap a 14-ből)”.
 * Lektorálásra vár: a szakmai rész az 1. változat auditált szövege; az elbeszélő részeket Bálintnak jóvá kell hagynia.
 */
export const MAIN_SOS_V2: ArmLetter[] = [
  // e01: indulás, profilozás, hely és időpont
  {
    id: "sos2:e01",
    subject: "Kezdjük egy perccel",
    preview: "14 nap, napi néhány perc. És egy kérdés, mielőtt elindulunk.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "2009-ben, tizennégy évesen ültem le először meditálni.\nAzóta meditálok." },
      { p: "Közben jógaoktató lettem (RYT-500, Rishikesh) és életmódorvoslás-alapú életmód-tanácsadó.\nA következő 14 napban azokat az alapokat adom át, amelyekre minden későbbi gyakorlás épülhet." },
      { p: "Ugyanabban a sorrendben haladunk, ahogy a jóga felépül.\nElőször a tested, utána a légzés, végül a figyelem." },
      { p: "Minden nap egy rövid levél jön, egy néhány perces feladattal.\nMindegyik mellé odaírom, mit mond róla a mai tudomány." },
      { h: "Egy kérdés, mielőtt elkezdjük" },
      { p: "Mi hozott ide leginkább? Kattints arra, ami a leginkább igaz rád. Ebből tudom, mire figyeljek a levelekben." },
      {
        choice: {
          options: [
            { key: "alvas", label: "Nehezen alszom el, vagy éjjel felébredek" },
            { key: "stressz", label: "Sok a stressz és a feszültség a napjaimban" },
            { key: "halado", label: "Régóta gyakorlok, és felfrissíteném az alapokat" },
          ],
        },
      },
      { p: "A link egy rövid, a témádhoz illő írásra visz a weboldalamon. Ha egyik sem pontos, válaszlevélben is megírhatod." },
      { h: "Mai feladat (1 perc)" },
      { p: "Ülj le kényelmesen, és állíts be egy egyperces időzítőt. Ne csinálj semmit, csak figyeld meg:" },
      {
        ul: [
          "Hogy érzi magát most a tested? Fáradt, feszült, nyugodt?",
          "Orron vagy szájon át veszed a levegőt?",
          "Hol érzed a légzés mozgását: a mellkasodban vagy a hasadban?",
        ],
      },
      { p: "Utána dönts el két dolgot: mikor és hol gyakorolsz a következő két hétben." },
      { p: "Kösd egy meglévő szokáshoz: reggel ébredés után a telefon előtt, ebéd után, vagy este fogmosás után.\nA hely lehet egy sarok, ahol kinyújthatod a karod, és lefekhetsz egy takaróra." },
      { p: "A szokáskutatás szerint egy új szokás akkor rögzül a legkönnyebben, ha mindig ugyanabban a helyzetben ismétled." },
      { p: "Ha egy nap kimarad, nem kell pótolnod. Folytasd a következő levéllel." },
      { p: "Holnap jelentkezem.\nBálint" },
      { ui: "Tizenkét évvel az első ülésem után jött egy év, amikor mindaz, amit addig tudtam, kevésnek bizonyult. Erről a légzéses napoknál írok majd." },
    ],
  },
  // e02: a feszültség jelei
  {
    id: "sos2:e02",
    subject: "Hol érzed a feszültséget?",
    preview: "A tested hamarabb jelez, mint ahogy észreveszed.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "2011-ben kezdtem el komolyabban tanulni a keleti hagyományokról.\nEkkor kezdtem el olvasni a szent könyveket, többek között a Bibliát, a Koránt és a Bhagavad-gítát." },
      { p: "Sok mindenben különböznek. A figyelem viszont, vagyis hogy észreveszed, mi történik benned most, mindegyikben fontos szerepet kap." },
      { p: "A mai idegtudomány ugyanezt mondja, csak más szavakkal." },
      { p: "Amikor sok minden nyom egyszerre, a tested reagál, gyakran azelőtt, hogy észrevennéd.\nÖsszeszorul az állkapocs, felhúzódik a váll, megfeszül a has, vagy egy pillanatra visszatartod a levegőt." },
      { p: "Hogy ezen változtatni tudj, előbb látnod kell a saját jelzéseidet." },
      { h: "Mai feladat (3 × 30 másodperc)" },
      { p: "Ma háromszor állj meg: reggel, napközben és este. Nézz végig a testeden:" },
      {
        ul: [
          "Az állkapcsod: össze van szorítva?",
          "A vállad: fent van a füled felé, vagy lazán lent?",
          "A hasad: be van húzva, feszes?",
          "A légzésed: folyamatos, vagy néha visszatartod?",
        ],
      },
      { p: "Ne javíts ki semmit, csak vedd észre.\nHa valahol feszültséget találsz, az nem hiba. Egy jelzés, amelyet most már látsz." },
      { p: "Írd meg válaszlevélben, hol találtad a legtöbb feszültséget. Minden levelet elolvasok." },
      { p: "Bálint" },
      { ui: "Holnap arról írok, miért a mozgással kezdünk, és nem rögtön a meditációval. És arról, hogyan jutottam el az első jógaórámig." },
    ],
  },
  // e03: mozgás 1
  {
    id: "sos2:e03",
    subject: "Miért a mozgással kezdünk?",
    preview: "Az első jógaórám 2016-ban volt, hét év meditáció után.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Az első jógaórámra 2016-ban mentem el. Addigra hét éve meditáltam." },
      { p: "Abban az évben kezdtem el a testem felől is közelíteni a gyakorláshoz.\nA jógában az ászanák, vagyis a testhelyzetek előzik meg a légzőgyakorlatokat és a meditációt." },
      { p: "Ennek egyszerű oka van.\nHa a hátad merev, a vállad feszes, és egész nap ültél, nehéz mélyen lélegezni és nyugodtan ülni." },
      { p: "Az életmódorvoslás ezt a mozgás pillérének nevezi.\nAz Egészségügyi Világszervezet felnőtteknek heti 150 és 300 perc közötti közepes intenzitású mozgást ajánl, és azt, hogy minél kevesebbet üljünk egyhuzamban." },
      { p: "Nagy összefoglaló elemzések szerint a rendszeres mozgás a stressz, a szorongás és a lehangoltság tüneteit is enyhíti." },
      { h: "Mai feladat (3 perc, állva vagy széken ülve)" },
      {
        ol: [
          "Vállkörzés: emeld a vállad a füled felé, húzd hátra, engedd le. Ötször hátrafelé, ötször előre.",
          "Nyak: lassan döntsd a fejed jobbra, a fület a váll felé, majd balra. Mindkét oldalon három nyugodt légzésnyi ideig maradj. Ha a karodba zsibbadás vagy fájdalom sugárzik, állj meg.",
          "Törzscsavarás: fordulj lassan jobbra, majd balra, a csípőd maradjon előre. Mindkét irányba ötször.",
          "Nyújtózás: kulcsold össze az ujjaidat, és nyújtsd a karod a fejed fölé. Három légzésnyi ideig.",
        ],
      },
      { p: "Lassan dolgozz, rándítás nélkül. A mozdulat ott álljon meg, ahol még kellemes." },
      { p: "Ha egész nap ülsz, napközben ismételd meg egyszer-kétszer. Írd meg, melyik mozdulat esett a legjobban." },
      { p: "Bálint" },
      { ui: "Holnap a gerinced hat mozgásirányát nézzük meg. És elmesélem, hogyan kerültem a konyhából az életmódorvosláshoz.", link: { key: "joga-otthon", label: "Ha addig olvasnál a kezdő otthoni jógáról, itt találod." } },
    ],
  },
  // e04: a gerinc hat iránya
  {
    id: "sos2:e04",
    subject: "A gerinced hat mozgásiránya",
    preview: "Előre, hátra, oldalra, csavarva: 5 perc a gerincedért.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "2020-ban kezdtem el komolyan foglalkozni az egészséges életmóddal, először a táplálkozással." },
      { p: "Néhány évig séfként dolgoztam. Öt országban, több mint hatvan eseményen főztem, részben jótékonysági célra, összesen több mint ezer vendégnek." },
      { p: "Ebből az irányból jutottam el az életmódorvosláshoz, amely hat pillérre épít: táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok és a káros szerek kerülése.\nAzóta így nézem a gyakorlást is: a nyugalom ezeken együtt múlik." },
      { p: "Ma a mozgás pillérénél maradunk." },
      { p: "A gerinced hat irányba mozdul: előre és hátra hajlik, mindkét oldalra dől, és mindkét irányba csavarodik.\nA legtöbb nap ebből alig használunk valamit." },
      { p: "Egy Cochrane-összefoglaló szerint a jóga a krónikus derékfájást is mérsékelheti. Minden mozdulatot a légzéssel együtt végezz: ez készíti elő a légzéses napokat." },
      { h: "Mai feladat (5 perc, széken ülve)" },
      { p: "Ülj a szék elejére, a talpad a földön, a kezed a térdeden." },
      {
        ol: [
          "Belégzéskor emeld a mellkasod, a tekinteted kicsit felfelé. Kilégzéskor kerekítsd a hátad, az állad a mellkasod felé. Ötször.",
          "Belégzéskor emeld a jobb karod, kilégzéskor dőlj kicsit balra. Vissza, és másik oldal. Oldalanként háromszor.",
          "Kilégzéskor csavarodj jobbra, a bal kezed a jobb térdeden. Belégzéskor vissza középre. Utána balra. Oldalanként háromszor.",
          "Végül ülj egyenesen, és vegyél három nyugodt lélegzetet.",
        ],
      },
      { p: "Ha csontritkulásod vagy friss porckorongsérved van, a kerekített hátú előrehajlást és a csavarást csak kis mozdulattal végezd, vagy hagyd ki. Éles, szúró vagy kisugárzó fájdalomnál állj meg." },
      { p: "Várandósság alatt a csavarást nyitott irányba végezd: jobbra fordulva a jobb kezed kerüljön a szék háttámlájára, így a hasad szabad marad." },
      { p: "Írd meg, melyik irány volt a legmerevebb." },
      { p: "Bálint" },
      { ui: "Holnap két gyakorlat jön, amelyek évtizedekre szólnak. Az egyikből az is kiderül, hová kalandozik a figyelmed." },
    ],
  },
  // e05: erő és egyensúly
  {
    id: "sos2:e05",
    subject: "Erő és egyensúly két gyakorlattal",
    preview: "Két mindennapi mozdulat, amely évtizedekre szól.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "A nyújtás mellett ugyanilyen fontos az erő és az egyensúly.\nAz Egészségügyi Világszervezet a heti mozgás mellé legalább két napon izomerősítést is ajánl." },
      { p: "Az izomtömeg a harmincas, negyvenes évektől lassan csökken, ha nem használjuk.\nAz egyensúly pedig az idősebb kori esések megelőzésének egyik kulcsa." },
      { p: "Ehhez nem kell edzőterem." },
      { h: "Mai feladat (5 perc)" },
      {
        ol: [
          "Felállás a székről: ülj egy stabil, nem gurulós szék elejére, a karod keresztbe a mellkasodon. Állj fel lassan, majd ülj vissza, és a széket csak finoman érintsd meg. Ha kéz nélkül nehéz, told el magad a combodról vagy a karfáról. Tízszer, felálláskor fújd ki a levegőt.",
          "Egy lábon állás: állj egy fal vagy egy szék mellé, és ha kell, támaszkodj rá egy ujjal. Emeld fel kicsit az egyik lábad, és maradj így 20 másodpercig. Utána a másik lábbal. Kétszer mindkét oldalon.",
          "Végül állj egyenesen, két lábon, és figyeld egy percig, ahogy a súlyod finoman mozog a talpadon.",
        ],
      },
      { p: "Ha a térdedben vagy a csípődben fájdalmat érzel, kevesebb ismétlés vagy kisebb mozdulat is elég.\nHa felálláskor elsötétül előtted a világ, vagy szédülsz, ülj vissza, és pihenj." },
      { p: "Az egy lábon állásnál gyorsan kiderül, hová kalandozik a figyelmed: ha elgondolkodsz, megbillensz.\nEz már a meditáció előszobája." },
      { p: "Írd meg, melyik lábadon volt könnyebb állni." },
      { p: "Bálint" },
      { ui: "Holnap megkeressük a neked kényelmes ülést. Nem kell hozzá lótuszülés, és nem kell hozzá hajlékonyság sem." },
    ],
  },
  // e06: az ülés + Meditációs Est jelentkezés
  {
    id: "sos2:e06",
    subject: "Hogyan ülj kényelmesen?",
    preview: "Egy kényelmes ülés fél siker.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Az ászana szó eredetileg ülést jelent: azt a stabil és kényelmes testhelyzetet, amelyben hosszabb ideig nyugodtan lehet lélegezni és figyelni." },
      { p: "Ha az ülés kényelmetlen, a figyelmed a fájó térdeden lesz, nem a légzéseden.\nA szék teljesen jó." },
      { h: "Mire figyelj bármelyik ülésnél" },
      {
        ul: [
          "A gerinced egyenes, de nem merev. Képzeld el, hogy a fejed búbját egy fonal finoman felfelé húzza.",
          "A vállad lazán lent, a kezed a combodon vagy az öledben.",
          "Az állkapcsod laza, a nyelved a szájpadlásodon pihen.",
          "Széken: a talpad a földön. Ha a hátad elfárad, támaszd meg egy párnával.",
          "Párnán: a csípőd legyen magasabban, mint a térded. Ehhez gyakran két párna vagy egy összehajtott takaró kell.",
        ],
      },
      { h: "Mai feladat (3 × 2 perc ülés, előtte 2 perc átmozgatás)" },
      { p: "Először végezd el a gerincmozgatást két percben.\nUtána próbálj ki háromféle ülést, mindegyiket 2 percig: széken, párnán, és a falnak támaszkodva." },
      { p: "Amelyikben a legkevesebb mocorgással tudsz ülni, az lesz a te ülésed. Holnaptól ebben folytatjuk." },
      { p: "Bálint" },
      {
        ui: "Havonta egy estére összegyűlünk Budapesten egy kis csoporttal, és együtt meditálunk, minden hónapban más témával. Tapasztalat nem kell.",
      },
      { kerem: { key: "est", label: "Igen, szólj, amikor lesz a következő Meditációs Est", before: "Ha szeretnéd, hogy szóljak, amikor meghirdetem a következőt, egy gombnyomás: " } },
    ],
  },
  // e07: légzés 1 + a történet csúcspontja
  {
    id: "sos2:e07",
    subject: "Hol mozdul a tested légzéskor?",
    preview: "2021 tavaszán semmi nem működött abból, amit addig tudtam.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Az első levélben írtam egy évről, amikor kevés volt mindaz, amit addig tudtam." },
      { p: "2021 késő tavaszán kezdődött. Álmatlanság, és nem sokkal később pánikrohamok.\nAkkor már tizenkét éve meditáltam." },
      { p: "Közel egy évig tartott. Hogy mi változtatott rajta, azt két nap múlva írom meg.\nAddig ott kezdjük, ahol én is újrakezdtem: a légzésnél." },
      { p: "A légzés fő izma a rekeszizom, egy kupola alakú izom a tüdő alatt.\nNyugodt légzésnél a has és az alsó bordák mozdulnak a legtöbbet. Stresszben sokan a mellkas felső részével, a nyak és a váll izmait is használva lélegeznek." },
      { p: "Ma ezt térképezzük fel, változtatás nélkül." },
      { h: "Mai feladat (5 perc, fekve)" },
      { p: "Feküdj le a hátadra, a térdeidet hajlítsd be, a talpad a földön. Lélegezz természetesen, és tedd a kezed egymás után három helyre, nagyjából egy-egy percre:" },
      {
        ol: [
          "A hasadra, a köldököd fölé. Mozdul belégzéskor?",
          "A bordáid két oldalára. Tágulnak oldalra?",
          "A mellkasod felső részére, a kulcscsontod alá. Emelkedik?",
        ],
      },
      { p: "Ne akarj semmit elérni. Lehet, hogy az egyik helyen sokat érzel, a másikon szinte semmit. Éppen erre vagyunk kíváncsiak." },
      {
        p: "Ha várandós vagy, a második felétől ne feküdj sokáig a hátadon: végezd oldalt fekve vagy félig ülve, párnákkal. Ha a hanyatt fekvés kényelmetlen, széken ülve is megfigyelheted. Refluxnál emeld meg a felsőtested egy párnával, vagy gyakorolj ülve. A végén az oldaladon át, lassan ülj fel.",
      },
      { p: "Írd meg, hol érezted a legtöbb mozgást, és hol a legkevesebbet." },
      { p: "Bálint" },
      { ui: "Holnap arról, miért lélegeznek a jógikus gyakorlatok szinte mindig orron át. Az orrod többet tesz a levegővel, mint gondolnád." },
    ],
  },
  // e08: orrlégzés
  {
    id: "sos2:e08",
    subject: "Miért lélegezz orron át?",
    preview: "Az orrod többet tesz a levegővel, mint gondolnád.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "A jógikus légzőgyakorlatok szinte mindig orron át történnek. Ennek élettani oka van." },
      { p: "Az orrüreg megszűri, felmelegíti és párásítja a levegőt.\nAz orrmelléküregek nitrogén-monoxidot termelnek, amely orrlégzéskor a tüdőbe jut, és ott a jól szellőző részek vérereinek tágulását segíti." },
      { p: "Az orrlégzés lassabb is, mert az orr nagyobb ellenállást jelent.\nStresszben sokan észrevétlenül szájon át, gyorsabban és felületesebben lélegeznek." },
      { p: "Ez a stresszkezelés egyik legegyszerűbb kiindulópontja." },
      { h: "Mai feladat (3 perc ülve, és figyelem napközben)" },
      {
        ul: [
          "Ülj le a saját ülésedben, csukd be a szád, és lélegezz 3 percig csak orron át, a saját tempódban. Figyeld, hol érzed a levegőt.",
          "Napközben háromszor nézd meg, hogyan lélegzel: munka közben, telefonálás után és séta közben.",
        ],
      },
      { p: "Ha az orrod eldugult, vagy nehezen kapsz levegőt, ne erőltesd. Lélegezz úgy, ahogy kényelmes." },
      { p: "Írd meg, mikor vetted észre, hogy szájon át lélegzel." },
      { p: "Bálint" },
      { ui: "Holnap jön a folytatás arról az évről. És a légzés, amely akkor először hozott enyhülést." },
    ],
  },
  // e09: hosszabb kilégzés + fordulópont
  {
    id: "sos2:e09",
    subject: "Mire jó a hosszabb kilégzés?",
    preview: "Egy légzéstechnikai műhelyfoglalkozás 2022-ben.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "2022-ben elvégeztem az első kifejezetten légzéstechnikai műhelyfoglalkozásomat, egy jógastúdióban, ahová akkoriban jártam." },
      { p: "Utána az álmatlanság és a pánik egy időre elmúlt.\nTizenhárom év meditáció után egy légzéssel töltött nap hozta az első enyhülést." },
      { p: "Fontos, hogy ezt jól értsd: ez az én történetem, nem recept.\nHa álmatlansággal vagy pánikkal küzdesz, kérj orvostól vagy pszichológustól is segítséget." },
      { p: "És a történetnek itt még nincs vége. Holnap elmondom, mi jött utána." },
      { h: "Ma: a kilégzés, a tested saját fékje" },
      { p: "Lassú légzésnél a pulzusod belégzéskor kicsit gyorsul, kilégzéskor kicsit lassul.\nEzt főként a bolygóideg, a nervus vagus közvetíti, a nyugalmi, regeneráló működés egyik fő idege." },
      { p: "Ha a kilégzésed kicsit hosszabb, mint a belégzésed, és lassan lélegzel, a tested könnyebben vált nyugalmi működésbe.\nA lassú légzés vizsgálatokban növelte a szívfrekvencia-variabilitást, a szervezet alkalmazkodóképességének egyik mérhető jelét." },
      { h: "Mai feladat (4 perc légzés, előtte 2 perc átmozgatás)" },
      {
        ol: [
          "Kezdd a gerinc hat irányával, két percben.",
          "Ülj le a saját ülésedben, és lélegezz orron át.",
          "Belégzéskor számolj magadban négyig, kilégzéskor hatig. Ha ez sok, kezdd hárommal és néggyel.",
          "Folytasd 4 percig. A légzés maradjon könnyed, levegőt ne tarts vissza.",
          "Végül engedd el a számolást, és lélegezz egy percig természetesen.",
        ],
      },
      { p: STOP_BREATH },
      { p: "Ezt bármikor használhatod: egy nehéz beszélgetés előtt, dugóban, vagy lefekvés előtt. Írd meg, hogyan érezted magad utána." },
      { p: "Bálint" },
      { ui: "Holnap egy még lassabb ritmus jön, amelyet a kutatók különösen sokat vizsgáltak." },
    ],
  },
  // e10: hat légvétel + Tréning jelentkezés
  {
    id: "sos2:e10",
    subject: "Percenként hat légvétel",
    preview: "2022 végén visszatért. Ami akkor segített, az nem egyetlen alkalom volt.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "2022 végén visszatért az álmatlanság és a pánik, és 2023 elejéig velem maradt." },
      { p: "A műhelyfoglalkozás egyetlen alkalom volt.\nAmi tartósan segített, az később jött, és rendszeres, napi gyakorlásból állt. Erről szól a holnapi levél." },
      { h: "Ma: a kutatások kedvenc ritmusa" },
      { p: "Nyugalomban egy felnőtt percenként nagyjából 12 és 20 közötti alkalommal lélegzik.\nAz egyik legtöbbet vizsgált ritmus ennél jóval lassabb: körülbelül percenként hat légzés, 5 másodperc be, 5 másodperc ki." },
      { p: "Ennél a tempónál a legtöbb embernél a szívritmus és a légzés ingadozása összehangolódik.\nA mindenkinek legjobb ritmus kicsit eltér, percenként nagyjából négy és fél és hét légzés között." },
      { p: "Egyes vizsgálatokban a rendszeres, lassú légzés a vérnyomásra és az alvás minőségére is kedvezően hatott.\nEz kiegészítés, nem kezelés: ha vérnyomásgyógyszert szedsz, ne változtass rajta orvosi egyeztetés nélkül." },
      { h: "Mai feladat (5 perc légzés, előtte 2 perc átmozgatás)" },
      {
        ol: [
          "Kezdd a vállkörzéssel és a gerinc hat irányával, két percben.",
          "Ülj le a saját ülésedben, és lélegezz orron át úgy, hogy belégzéskor a hasad és az alsó bordáid mozduljanak.",
          "Belégzés 5 másodpercig, kilégzés 5 másodpercig. Ha ez sok, kezdd 4-gyel.",
          "A légzés legyen puha és csendes, ne mély és erőltetett. Folytasd 5 percig, aztán engedd el a ritmust.",
        ],
      },
      { p: "Ha a hosszú fázisoktól feszültnek érzed magad, rövidíts a számoláson." },
      { p: STOP_BREATH },
      { p: "Ez a ritmus este, lefekvés előtt is jól működik. Írd meg, mikor próbáltad ki." },
      { p: "Bálint" },
      {
        ui: "Időnként egy teljes napot tartok Budapesten, kis csoportban, Bevezetés a Jelenlétbe címmel. Egy kíméletes légzést és egy kezdőbarát meditációt tanulunk, és ott helyben látom, hogyan lélegzel és ülsz.",
      },
      { kerem: { key: "trening", label: "Igen, érdekel, küldd el a részleteket", before: "Ha szeretnéd, hogy a két hét után elküldjem a következő időpont részleteit, egy gombnyomás: " } },
    ],
  },
  // e11: figyelem egy dologra + a történet lezárása
  {
    id: "sos2:e11",
    subject: "Figyelj egyetlen dologra",
    preview: "2023 februárja óta nem tért vissza.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "2023 februárjában elkezdtem rendszeresen gyakorolni az Energy of Consciousness (ECO) módszereit.\nAzóta az álmatlanság és a pánik nem tért vissza." },
      { p: "Ebből a két évből egy dolgot adok tovább: nálam a változást a rendszeres, napi gyakorlás hozta el, nem egyetlen alkalom." },
      { p: "Még egyszer: ez nem recept. Ha te is ilyesmivel küzdesz, kérj orvostól vagy pszichológustól is segítséget." },
      { p: "Ma a légzésről a figyelemre lépünk. A meditáció egyik alapja, hogy a figyelmedet egy dolgon tartsd." },
      { p: "Elsőre egyszerűen hangzik.\nA legtöbben viszont egész nap egyszerre több dolgot csinálunk: eszünk és közben a telefont nézzük." },
      { h: "Mai feladat (2 perc)" },
      { p: "Válassz egy apró, mindennapi tevékenységet: egy pohár víz megivását, a kézmosást, vagy a fogmosást. Csináld úgy, hogy közben csak ezt csinálod:" },
      {
        ul: [
          "Nincs telefon, nincs zene, nincs más teendő.",
          "Figyeld a hőmérsékletet, az ízt, az érintést, a mozdulatokat.",
          "Ha máshol jár az eszed, vedd észre, és térj vissza.",
        ],
      },
      { p: "A figyelmed el fog kalandozni, mindenkié elkalandozik.\nA gyakorlás az a pillanat, amikor észreveszed, és visszatérsz." },
      { p: "Írd meg, melyik tevékenységet választottad." },
      { p: "Bálint" },
      { ui: "Holnap először ülsz csendben öt percig. És megnézzük, mi történik az agyban, amikor a figyelem elkalandozik." },
    ],
  },
  // e12: az elkalandozó figyelem + a két irány (USP)
  {
    id: "sos2:e12",
    subject: "Hová kalandozik a figyelmed?",
    preview: "Az elme magától vándorol. A visszatérés tanulható.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Ugyanazt két irányból tanultam." },
      { p: "Rishikeshben jógaoktató lettem: ez a keleti, gyakorlati oldal, ahonnan a gyakorlatok jönnek.\nA LifestylePro Academy-n életmódorvoslás-alapú életmód-tanácsadó: ez a nyugati, tudományos oldal, amely megmutatja, mi történik közben a testben." },
      { p: "A mai levél jó példa arra, hogy a kettő ugyanazt látja." },
      { p: "Egy több mint kétezer ember bevonásával készült vizsgálatban a résztvevők figyelme az ébren töltött idő közel felében nem azon járt, amit éppen csináltak.\nEzekben a pillanatokban általában kevésbé érezték jól magukat." },
      { p: "Ilyenkor az agyban jellemzően az úgynevezett alapértelmezett hálózat aktívabb, amely a tervezéssel, az emlékekkel és a rágódással jár együtt." },
      { p: "A meditáció nem kikapcsolja a gondolatokat, hanem gyakoroltatja a visszatérést.\nEgy nagy összefoglaló (JAMA Internal Medicine) szerint a figyelemre épülő meditációs programok kis, de kimutatható mértékben csökkentették a szorongás, a lehangoltság és a fájdalom tüneteit." },
      { h: "Mai feladat (2 perc légzés és 5 perc ülés)" },
      {
        ol: [
          "Ülj le a saját ülésedben, és lélegezz két percig a négyes belégzéssel és hatos kilégzéssel.",
          "Engedd el a számolást, és figyeld a légzés érzetét ott, ahol a legtisztábban érzed: az orrlyukaidban vagy a hasadban.",
          "Ha egy gondolat elvisz, mondd magadban csendben: „gondolat”, és térj vissza a következő légzéshez.",
          "Folytasd 5 percig, egy halk időzítővel.",
        ],
      },
      {
        p: "Ha a légzésre figyelve szorongani kezdesz, vagy pánikrohamaid szoktak lenni, válassz külső kapaszkodót: a talpad érintkezését a földdel, vagy a hangokat. Nyitott szemmel is gyakorolhatsz. Ha erős félelem, régi emlék vagy nehéz érzelem jön elő, nyisd ki a szemed, nézz körül, és hagyd abba a mai gyakorlást. Ez nem kudarc, hanem jó önszabályozás.",
      },
      { p: "Mindegyik visszatérés egy ismétlés, mint az edzésben egy guggolás. Írd meg, hová kalandozott a legtöbbször a figyelmed." },
      { p: "Bálint" },
      { ui: "Holnap kicsit tovább ülünk, és sorra veszem, mit kezdj a viszketéssel, a nyugtalansággal és az álmossággal.", link: { key: "rolam", label: "Ha kíváncsi vagy a teljes utamra, a Rólam oldalon leírtam." } },
    ],
  },
  // e13: maradj ülve tovább
  {
    id: "sos2:e13",
    subject: "Maradj ülve egy kicsit tovább",
    preview: "Mit kezdj a viszketéssel, a nyugtalansággal és az álmossággal?",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Az elmélyültebb meditációk gyakran 15 és 30 perc közöttiek.\nMost fokozatosan hosszabbítjuk az ülésedet." },
      { h: "Ami biztosan előjön" },
      {
        ul: [
          "Viszketés, zsibbadás: először csak figyeld meg. Ha nem múlik, lassan, tudatosan mozdulj, aztán ülj vissza.",
          "Nyugtalanság, unalom: teljesen természetes. Nevezd meg magadban („nyugtalanság”), és maradj.",
          "Erős érzelem, félelem, régi emlékek: nyisd ki a szemed, érezd a talpad, nézz körül. Ha nem csillapodik, hagyd abba, és mozogj egy kicsit. Ha a nehéz érzés napokig veled marad, vagy krízisben vagy, a 116-123-as lelki elsősegély-vonal éjjel-nappal hívható.",
          "Álmosság: egyenesítsd ki a hátad, nyisd ki kicsit a szemed. Ha rendszeresen elálmosodsz, az arra is jelzés lehet, hogy kevés az alvásod. Felnőtteknek éjszakánként hét és kilenc óra közötti alvás ajánlott.",
        ],
      },
      { p: "Egyik sem jelenti azt, hogy rosszul csinálod.\nAz erős érzelemnél a gondoskodás a helyes lépés, nem a kitartás." },
      { h: "Mai feladat: a teljes sorozat (kb. 10 perc)" },
      {
        ol: [
          "Mozgás, 2 perc: vállkörzés és a gerinc hat iránya.",
          "Légzés, 2 perc: orron át, hosszabb kilégzéssel.",
          "Ülés, 5 perc: figyeld a tested, a hangokat és a légzésed, ahogy magától jön.",
        ],
      },
      { p: "Ez a jóga felépítése kicsiben: előbb a test, aztán a légzés, végül a figyelem." },
      { p: "Írd meg, meddig jutottál, és mi jött elő közben." },
      { p: "Bálint" },
      { ui: "Holnap az utolsó lecke. Összerakjuk a saját 15 perces gyakorlásodat, és egy kérdést is felteszek arról, hogyan tovább." },
    ],
  },
  // e14: a saját napi gyakorlás + „Maradjunk kapcsolatban?”
  {
    id: "sos2:e14",
    subject: "A saját napi gyakorlásod",
    preview: "Egy 15 perces gyakorlás, amely a tiéd marad.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Ez az utolsó lecke. Ma összerakjuk a darabokat egy saját napi gyakorlássá." },
      { h: "Mai feladat: a teljes gyakorlás (kb. 15 perc)" },
      {
        ol: [
          "Mozgás, 3 perc: vállkörzés, a gerinc hat iránya, és fél perc egy lábon állás mindkét oldalon.",
          "Ülés, 1 perc: helyezkedj el a saját ülésedben, egyenes, de laza háttal.",
          "Légzés, 3 perc: orron át, lassan, hosszabb kilégzéssel.",
          "Figyelem, 7 perc: maradj a légzés érzeténél, és ha elkalandozol, térj vissza.",
          "Lezárás, 1 perc: figyeld meg, hogyan érzed most magad, és miben más ez, mint a kezdéskor.",
        ],
      },
      { h: "Hogy megmaradjon" },
      {
        ul: [
          "Ugyanott és ugyanakkor gyakorolj. A megszokott helyzet többet segít, mint az akaraterő.",
          "Ha kevés az időd, a légzésből és egy perc figyelemből álló rövid változat is számít.",
          "Hetente egyszer nézz rá az életmódorvoslás többi pillérére is: alvás, táplálkozás, kapcsolatok, szerek.",
        ],
      },
      { p: "Ahogy a saját történetemben is: a rendszeres, napi gyakorlás tartja meg azt, amit egy-egy jó alkalom elindít." },
      { h: "Hogyan tovább?" },
      { p: "Ha kedved van, kattints arra, ami most a leginkább vonz. Ez segít, hogy csak arról írjak, ami tényleg érdekel:" },
      {
        choice: {
          options: [
            { key: "est", label: "Egy esti közös meditáció Budapesten, kis csoportban" },
            { key: "trening", label: "Egy teljes nap, amelyen személyesen megtanulod az alapokat" },
            { key: "upaya", label: "Rendszeres, online gyakorlás egy közösségben" },
          ],
        },
      },
      { h: "Maradjunk kapcsolatban?" },
      { p: "Ezzel a levéllel a 14 nap véget ér. Ha szeretnéd, a jövőben is írok: ritkán, akkor, ha van valami, ami tényleg hasznos lehet neked." },
      { kerem: { key: "levelek", label: "Igen, írj nekem a jövőben is", before: "Ehhez egy gombnyomás kell a weboldalamon: " } },
      { p: "Ha nem nyomod meg, az is rendben van. Amit ebben a két hétben felépítettél, az így is a tiéd." },
      { p: "Köszönöm, hogy velem gyakoroltál.\nBálint" },
      { ui: "Írd meg válaszlevélben, mi változott benned a két hét alatt. Minden levelet elolvasok, és ezekből tanulok a legtöbbet." },
    ],
  },
];

/** A fő sorozat 2. változatának levelei száma (az adatbázis `_sos_last_step(2)` értékével egyezik). */
export const MAIN_SOS_V2_LETTERS = MAIN_SOS_V2.length;
