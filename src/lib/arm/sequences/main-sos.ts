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
 * - kattintásalapú szegmentálás: e01 profilozó kérdés (int:alvas, int:stressz, int:kezdo, int:abbamarad, int:halado),
 *   e04 Életmód-térkép (int:eletmod) és e05 ászanatervező (int:mozgas) link, e06 Meditációs
 *   Est és e10 Tréning jelentkezés (gombbal, egyben egységes hozzájárulás), e14 „Maradjunk kapcsolatban?”;
 * - a továbblépő ajánlat kikerült a fő sorozatból: a jelentkezőknek az eseménybevezető triád szól (sequences/events.ts);
 * - Ui. (a P.S. módszer): a levél végén egy rövid, személyes vagy kíváncsiságot keltő mondat.
 *
 * Nyelv (Bálint kérése, 2026. december 19.): szóismétlés nélkül, helyes magyar helyesírással, gördülékeny, élő beszéd.
 * Ütemezés: e01 a megerősítéskor azonnal, a többi minden reggel 6:00-kor (helyi idő). A tárgysor vége „(X. nap a 14-ből)”.
 */
export const MAIN_SOS_V2: ArmLetter[] = [
  // e01: indulás, profilozás, hely és időpont
  {
    id: "sos2:e01",
    subject: "Kezdjük egy perccel",
    preview: "Tizennégy nap, napi néhány perc. És egy kérdés, mielőtt elindulunk.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "2009-ben, tizennégy évesen ültem le először meditálni, és azóta is velem van ez a gyakorlás." },
      { p: "Közben jógaoktató (RYT-500, Rishikesh) és életmódorvoslás-alapú életmód-tanácsadó (Lifestyle Medicine Consultant, LifestylePro) lettem.\nA következő tizennégy napban azokat az alapokat adom át, amelyekre minden későbbi gyakorlás épülhet." },
      { p: "Abban a sorrendben haladunk, ahogyan a jóga is felépül:\nelőször a test, utána a légzés, végül a figyelem." },
      { p: "Minden reggel érkezik egy rövid levél, benne egy néhány perces feladattal.\nMindegyik mellé odaírom, mit mond róla a mai tudomány." },
      { h: "Egy kérdés, mielőtt elkezdjük" },
      { p: "Mi hozott ide? Kattints arra, ami a leginkább igaz rád, így tudom, mire figyeljek a levelekben." },
      {
        choice: {
          options: [
            { key: "alvas", label: "Nehezen alszom el, vagy éjjel felébredek" },
            { key: "stressz", label: "Sok a stressz, és nehezen kapcsolok ki" },
            { key: "kezdo", label: "Most kezdem a meditációt, és szilárd alapokat szeretnék építeni" },
            { key: "abbamarad", label: "Belekezdek a gyakorlásba, de mindig abbamarad" },
            { key: "halado", label: "Régóta gyakorlok, és felfrissíteném az alapjaimat" },
          ],
        },
      },
      { p: "A link a témádhoz illő oldalra visz a weboldalamon. Ha egyik válasz sem pontos, írd meg nyugodtan válaszlevélben." },
      { h: "Mai feladat (1 perc)" },
      { p: "Ülj le kényelmesen, és állíts be egy egyperces időzítőt. Ne csinálj semmit, csak figyeld meg:" },
      {
        ul: [
          "Hogyan érzi magát most a tested? Fáradt, feszült vagy nyugodt?",
          "Orron vagy szájon át veszed a levegőt?",
          "Hol érzed a légzés mozgását: a mellkasodban vagy a hasadban?",
        ],
      },
      { p: "Utána döntsd el, mikor és hol gyakorolsz a következő napokban." },
      { p: "Kösd az időpontot egy meglévő szokásodhoz: például reggel ébredés után, még mielőtt a telefonodért nyúlnál, ebéd után, vagy este fogmosás után.\nHelynek elég egy sarok, ahol kinyújthatod a karod, és lefekhetsz egy takaróra." },
      { p: "A kutatások szerint egy új szokás akkor rögzül a legkönnyebben, ha mindig ugyanabban a helyzetben ismétled." },
      { p: "Ha egy nap kimarad, nem kell pótolnod, egyszerűen folytasd a következő levéllel." },
      { p: "Holnap jelentkezem.\nBálint" },
      { ui: "Tizenkét évvel az első ülésem után jött egy év, amikor mindaz, amit addig tudtam, kevésnek bizonyult. Erről a légzéssel foglalkozó napokon írok majd." },
    ],
  },
  // e02: a feszültség jelei
  {
    id: "sos2:e02",
    subject: "Hol érzed a feszültséget?",
    preview: "A tested hamarabb jelez, mint ahogy észreveszed.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "2011-ben kezdtem el komolyabban tanulni a buddhizmusról és a keleti hagyományokról.\nEkkor vettem kézbe a szent könyveket is, többek között a Bibliát, a Koránt és a Bhagavad-gítát." },
      { p: "Sok mindenben különböznek, egy dologban azonban hasonlítanak: mindegyikben fontos szerepet kap a figyelem, vagyis az, hogy észreveszed, mi történik benned az adott pillanatban." },
      { p: "A mai idegtudomány más szavakkal, de ugyanezt mondja." },
      { p: "Amikor egyszerre sok minden nyomaszt, a tested gyakran még azelőtt reagál, hogy észrevennéd.\nÖsszeszorul az állkapcsod, felhúzódik a vállad, megfeszül a hasad, vagy egy pillanatra visszatartod a lélegzeted." },
      { p: "Ahhoz, hogy ezen változtatni tudj, előbb fel kell ismerned a saját jelzéseidet." },
      { h: "Mai feladat (3 × 30 másodperc)" },
      { p: "Ma háromszor állj meg: reggel, napközben és este. Nézz végig a testeden:" },
      {
        ul: [
          "Az állkapcsod: össze van szorítva?",
          "A vállad: felhúzódik a füled felé, vagy lazán lent van?",
          "A hasad: be van húzva, feszes?",
          "A légzésed: folyamatos, vagy néha visszatartod?",
        ],
      },
      { p: "Ne javíts ki semmit, csak vedd észre.\nHa valahol feszültséget találsz, az nem hiba, hanem jelzés, amelyet most már látsz." },
      { p: "Írd meg válaszlevélben, hol találtad a legtöbb feszültséget. Minden levelet elolvasok." },
      { p: "Bálint" },
      { ui: "Holnap elmesélem, miért a mozgással kezdünk, miért nem rögtön a meditációval, és hogyan jutottam el az első jógaórámig." },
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
      { p: "Akkor kezdtem a testem felől is közelíteni a gyakorláshoz.\nA jógában ugyanis az ászanák, vagyis a testhelyzetek megelőzik a légzőgyakorlatokat és a meditációt." },
      { p: "Ennek egyszerű oka van.\nHa a hátad merev és a vállad feszes, mert egész nap a gép előtt görnyedsz, nehéz mélyen lélegezni és nyugodtan ülni." },
      { p: "Az életmódorvoslásban ez a mozgás pillére.\nAz Egészségügyi Világszervezet felnőtteknek heti 150 és 300 perc közötti, közepes intenzitású mozgást ajánl, és azt javasolja, hogy kerüljük a hosszú, egyhuzamban töltött ülést." },
      { p: "Nagy összefoglaló elemzések szerint a rendszeres mozgás a stressz, a szorongás és a lehangoltság tüneteit is enyhíti." },
      { h: "Mai feladat (3 perc, állva vagy széken ülve)" },
      {
        ol: [
          "Vállkörzés: emeld a vállad a füled felé, húzd hátra, majd engedd le. Ötször hátrafelé, aztán ötször előrefelé.",
          "Nyak: lassan döntsd a fejed jobbra, a füledet a vállad felé, majd balra. Mindkét oldalon maradj három nyugodt légvételnyi ideig. Ha a karodba zsibbadás vagy fájdalom sugárzik, állj meg.",
          "Törzscsavarás: fordulj lassan jobbra, majd balra, a csípőd közben maradjon előre fordítva. Mindkét irányba ötször.",
          "Nyújtózás: kulcsold össze az ujjaidat, nyújtsd a karod a fejed fölé, és maradj így három légvételnyi ideig.",
        ],
      },
      { p: "Lassan, rántás nélkül mozdulj, és ott állj meg, ahol még kellemes." },
      { p: "Ha egész nap ülsz, napközben ismételd meg egyszer-kétszer. Írd meg, melyik mozdulat esett a legjobban." },
      { p: "Bálint" },
      {
        ui: "Holnap sorra vesszük a gerinced hat mozgásirányát, és elmesélem, hogyan jutottam el a konyhától az életmódorvoslásig.",
        link: { key: "joga-otthon", label: "Ha addig olvasnál, itt írtam az otthoni jógáról kezdőknek." },
      },
    ],
  },
  // e04: a gerinc hat iránya
  {
    id: "sos2:e04",
    subject: "A gerinced hat mozgásiránya",
    preview: "Előre, hátra, oldalra, csavarva: öt perc a gerincedért.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "2020-ban kezdtem el komolyan foglalkozni az egészséges életmóddal, elsősorban a táplálkozással." },
      { p: "Néhány évig séfként dolgoztam: öt országban, hatvannál is több eseményen főztem, részben jótékonysági céllal, összesen több mint ezer vendégnek." },
      { p: "Innen jutottam el az életmódorvosláshoz, amely hat pillérre épül: táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok és a káros szerek kerülése.\nAzóta a gyakorlást is így látom: a nyugalom mind a hat pilléren múlik." },
      { p: "Ma a mozgásnál maradunk." },
      { p: "A gerinced hat irányba mozdulhat: előre és hátra hajlik, jobbra és balra dől, és mindkét irányba csavarodik.\nEgy átlagos napon ebből alig használunk valamit." },
      { p: "Egy Cochrane-összefoglaló szerint a jóga a krónikus derékfájást is mérsékelheti.\nMa minden mozdulatot a légzéssel összehangolva végzel, ezzel készülünk a légzéssel foglalkozó napokra." },
      { h: "Mai feladat (5 perc, széken ülve)" },
      { p: "Ülj a szék elejére, a talpad legyen a földön, a kezed a térdeden." },
      {
        ol: [
          "Belégzéskor emeld meg a mellkasod, és nézz kissé felfelé. Kilégzéskor kerekítsd le a hátad, és közelítsd az állad a mellkasodhoz. Ötször.",
          "Belégzéskor emeld fel a jobb karod, kilégzéskor dőlj kissé balra. Térj vissza, majd jöhet a másik oldal. Oldalanként háromszor.",
          "Kilégzéskor fordulj jobbra, a bal kezedet a jobb térdedre téve. Belégzéskor térj vissza középre, majd fordulj balra. Oldalanként háromszor.",
          "Végül ülj egyenesen, és vegyél három nyugodt lélegzetet.",
        ],
      },
      { p: "Ha csontritkulásod vagy friss porckorongsérved van, a kerekített hátú előrehajlást és a csavarást csak kis mozdulattal végezd, vagy hagyd ki. Éles, szúró vagy kisugárzó fájdalomnál állj meg." },
      { p: "Várandósság alatt a csavarást nyitott irányba végezd: ha jobbra fordulsz, a jobb kezed kerüljön a szék háttámlájára, így a hasad szabad marad." },
      { p: "Melyik irányban érezted magad a legmerevebbnek? Írd meg, ha van kedved." },
      { p: "Bálint" },
      {
        ui: "Holnap két gyakorlat jön, amelyek évtizedekre szólnak. Az egyikből az is kiderül, hová kalandozik a figyelmed.",
        link: { key: "terkep", label: "Ha kíváncsi vagy, melyik pilléred erős, és melyik szorul több figyelemre, az ingyenes Életmód-térképen három perc alatt kiderül." },
      },
    ],
  },
  // e05: erő és egyensúly
  {
    id: "sos2:e05",
    subject: "Erő és egyensúly két gyakorlattal",
    preview: "Két hétköznapi mozdulat, amely az idősebb korodnak is jót tesz.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "A nyújtás mellett az erő és az egyensúly is fontos.\nAz Egészségügyi Világszervezet a rendszeres mozgás mellé hetente legalább két napon izomerősítő gyakorlatokat is javasol." },
      { p: "Ha nem használjuk az izmainkat, a harmincas, negyvenes éveinktől lassan fogyni kezdenek.\nA jó egyensúly pedig az időskori esések megelőzésének egyik kulcsa." },
      { p: "Ehhez nem kell edzőterem." },
      { h: "Mai feladat (5 perc)" },
      {
        ol: [
          "Felállás a székről: ülj egy stabil, nem gurulós szék elejére, a karodat fond keresztbe a mellkasod előtt. Lassan állj fel, majd ereszkedj vissza úgy, hogy a széket csak finoman érintsd. Ha kéz nélkül nehéz, told el magad a combodról vagy a karfáról. Tízszer ismételd, felálláskor fújd ki a levegőt.",
          "Egy lábon állás: állj egy fal vagy egy szék mellé, és ha kell, támaszkodj rá egy ujjal. Emeld meg kissé az egyik lábadat, maradj így húsz másodpercig, majd cserélj. Oldalanként kétszer.",
          "Végül maradj két lábon, és figyeld egy percig, hogyan vándorol a testsúlyod a talpadon.",
        ],
      },
      { p: "Ha a térdedben vagy a csípődben fájdalmat érzel, kevesebb ismétlés vagy kisebb mozdulat is elég.\nHa felálláskor elsötétül előtted a világ, vagy szédülsz, ülj vissza, és pihenj." },
      { p: "Az egy lábon állásnál gyorsan kiderül, hová kalandozik a figyelmed: ha elgondolkodsz, megbillensz.\nEz már a meditáció előszobája." },
      { p: "Írd meg, melyik lábadon volt könnyebb megtartani az egyensúlyt." },
      { p: "Bálint" },
      {
        ui: "Holnap megkeressük a számodra kényelmes ülést. Nem kell hozzá lótuszülés, és hajlékonyság sem.",
        link: { key: "tervezo", label: "Ha a sok ülés vagy a merev hát zavar, az ingyenes ászanatervezővel összeállíthatod a saját rövid sorozatodat." },
      },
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
      { p: "Ha kényelmetlenül ülsz, a figyelmed a fájó térdednél lesz, nem a légzésednél.\nA szék teljesen megfelel." },
      { h: "Mire figyelj bármelyik ülésnél?" },
      {
        ul: [
          "A gerinced egyenes, de nem merev. Képzeld el, hogy a fejed búbját egy fonal finoman felfelé húzza.",
          "A vállad lazán lent van, a kezed a combodon vagy az öledben pihen.",
          "Az állkapcsod laza, a nyelved a szájpadlásodhoz simul.",
          "Széken: a talpad a földön. Ha a hátad elfárad, támaszd meg egy párnával.",
          "Párnán: a csípőd legyen magasabban, mint a térded. Ehhez gyakran két párna vagy egy összehajtott takaró kell.",
        ],
      },
      { h: "Mai feladat (2 perc átmozgatás, utána 3 × 2 perc ülés)" },
      { p: "Először két percig mozgasd át a gerincedet a tegnapi hat iránnyal.\nUtána próbálj ki háromféle ülést, mindegyiket két percig: széken, párnán, és a falnak dőlve." },
      { p: "Amelyikben a legkevesebbet kell mocorognod, az lesz a te ülésed. Holnaptól ebben folytatjuk." },
      { p: "Bálint" },
      { ui: "Havonta egyszer, egy estére kis csoportban összegyűlünk Budapesten, és együtt meditálunk, minden alkalommal más témával. Nem kell hozzá tapasztalat." },
      { kerem: { key: "est", label: "Igen, szólj, amikor lesz a következő Meditációs Est", before: "Ha szeretnéd, hogy szóljak, amikor meghirdetem a következőt, elég egy gombnyomás: " } },
    ],
  },
  // e07: légzés 1 + a történet csúcspontja
  {
    id: "sos2:e07",
    subject: "Hol mozdul a tested légzéskor?",
    preview: "2021 tavaszán kevésnek bizonyult mindaz, amit addig tudtam.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Az első levélben említettem egy évet, amikor kevésnek bizonyult mindaz, amit addig tudtam." },
      { p: "2021 késő tavaszán kezdődött: álmatlansággal, és nem sokkal később pánikrohamokkal.\nAkkor már tizenkét éve meditáltam." },
      { p: "Közel egy évig tartott. Hogy mi hozott rajta változást, azt két nap múlva írom meg.\nAddig ott kezdjük, ahol én is újrakezdtem: a légzésnél." },
      { p: "A légzés fő izma a rekeszizom, amely kupolaként feszül a tüdő alatt.\nNyugodt légzésnél a has és az alsó bordák mozdulnak a legtöbbet. Feszültség idején viszont sokan a mellkas felső részével lélegeznek, és a nyak meg a váll izmait is bevonják." },
      { p: "Ma ezt térképezzük fel, változtatás nélkül." },
      { h: "Mai feladat (5 perc, fekve)" },
      { p: "Feküdj hanyatt, hajlítsd be a térded, a talpad legyen a földön. Lélegezz természetesen, és tedd a kezed egymás után három helyre, nagyjából egy-egy percre:" },
      {
        ol: [
          "A hasadra, a köldököd fölé. Mozdul belégzéskor?",
          "A bordáid két oldalára. Tágulnak oldalra?",
          "A mellkasod felső részére, a kulcscsontod alá. Emelkedik?",
        ],
      },
      { p: "Ne akarj semmit elérni. Lehet, hogy az egyik helyen sokat érzel, a másikon szinte semmit. Éppen erre vagyunk kíváncsiak." },
      {
        p: "Ha várandós vagy, a várandósság második felétől ne feküdj sokáig a hátadon: gyakorolj oldalt fekve, vagy félig ülve, párnákkal megtámasztva. Ha a hanyatt fekvés kényelmetlen, széken ülve is megfigyelheted a légzésed. Refluxnál emeld meg a felsőtested egy párnával, vagy gyakorolj ülve. A végén fordulj az oldaladra, és lassan ülj fel.",
      },
      { p: "Írd meg, hol érezted a legtöbb mozgást, és hol a legkevesebbet." },
      { p: "Bálint" },
      { ui: "Holnap kiderül, miért orron át lélegzünk szinte minden jógikus légzőgyakorlatban." },
    ],
  },
  // e08: orrlégzés
  {
    id: "sos2:e08",
    subject: "Miért lélegezz orron át?",
    preview: "Az orrod többet tesz a levegővel, mint gondolnád.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "A jógikus légzőgyakorlatokat szinte mindig orron át végezzük, és ennek élettani oka van." },
      { p: "Az orrüreg megszűri, felmelegíti és párásítja a levegőt.\nAz orrmelléküregek nitrogén-monoxidot termelnek, amely orrlégzéskor a tüdőbe jut, és ott a jól szellőző részek vérereinek tágulását segíti." },
      { p: "Az orrlégzés ráadásul lassabb is, mert az orr nagyobb ellenállást jelent a levegőnek.\nStresszes helyzetben pedig sokan észrevétlenül szájlégzésre váltanak, és gyorsabban, felületesebben veszik a levegőt." },
      { p: "Ha ezt észreveszed magadon, megtetted az első lépést a stressz kezelése felé." },
      { h: "Mai feladat (3 perc ülve, és figyelem napközben)" },
      {
        ul: [
          "Helyezkedj el a választott ülésedben, csukd be a szád, és három percig lélegezz csak orron át, a saját tempódban. Figyeld, hol érzed a levegő áramlását.",
          "Napközben háromszor figyeld meg, hogyan lélegzel: munka közben, egy telefonbeszélgetés után és séta közben.",
        ],
      },
      { p: "Ha eldugult az orrod, vagy nehezen kapsz levegőt, ne erőltesd: lélegezz úgy, ahogy kényelmes." },
      { p: "Írd meg, mikor vetted észre, hogy szájon át lélegzel." },
      { p: "Bálint" },
      { ui: "Holnap folytatom a történetet arról az évről, és jön egy légzés, amely a tested saját fékjét használja." },
    ],
  },
  // e09: hosszabb kilégzés + fordulópont
  {
    id: "sos2:e09",
    subject: "Mire jó a hosszabb kilégzés?",
    preview: "Egy légzéstechnikai műhelyfoglalkozás 2022-ben.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "2022 tavaszán részt vettem az első kifejezetten légzéstechnikai műhelyfoglalkozásomon, egy jógastúdióban, ahová akkoriban jártam." },
      { p: "Utána az álmatlanság és a pánik egy időre elmúlt.\nTizenhárom év meditáció után egy légzésről szóló alkalom hozta az első enyhülést." },
      { p: "Fontos, hogy ezt jól értsd: ez az én történetem, nem recept.\nHa álmatlansággal vagy pánikkal küzdesz, kérj orvostól vagy pszichológustól is segítséget." },
      { p: "A történetnek azonban még nincs vége: holnap elmondom, mi jött utána." },
      { h: "Ma: a kilégzés, a tested saját fékje" },
      { p: "Lassú légzésnél a pulzusod belégzéskor kissé gyorsul, kilégzéskor lassul.\nEzt főként a bolygóideg (nervus vagus) közvetíti, amely a nyugalmi, regeneráló működés egyik fő idege." },
      { p: "Ha lassan lélegzel, és a kilégzésed valamivel hosszabb a belégzésednél, a tested könnyebben vált nyugalmi működésre.\nVizsgálatokban a lassú légzés növelte a szívfrekvencia-variabilitást, amely a szervezet alkalmazkodóképességének egyik mérhető jele." },
      { h: "Mai feladat (2 perc átmozgatás, utána 4 perc légzés)" },
      {
        ol: [
          "Kezdd két perc gerincmozgatással, a hat iránnyal.",
          "Helyezkedj el a választott ülésedben, és lélegezz orron át.",
          "Belégzéskor számolj magadban négyig, kilégzéskor hatig. Ha ez sok, kezdd hárommal és néggyel.",
          "Folytasd négy percig. A légzésed maradjon könnyed, és ne tartsd vissza a levegőt.",
          "Végül engedd el a számolást, és lélegezz egy percig természetesen.",
        ],
      },
      { p: STOP_BREATH },
      { p: "Ezt bármikor használhatod: egy nehéz beszélgetés előtt, a dugóban, vagy esténként az ágyban. Írd meg, hogyan érezted magad utána." },
      { p: "Bálint" },
      { ui: "Holnap egy még lassabb ritmus jön, amelyet a kutatók különösen sokat vizsgáltak." },
    ],
  },
  // e10: hat légvétel + Tréning jelentkezés
  {
    id: "sos2:e10",
    subject: "Percenként hat légvétel",
    preview: "2022 végén visszatért. Ami akkor segített, nem egyetlen alkalom volt.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "2022 végén visszatért az álmatlanság és a pánik, és 2023 elejéig velem maradt." },
      { p: "A műhelyfoglalkozás egyetlen alkalom volt.\nAmi tartósan segített, később jött, és rendszeres, napi gyakorlásból állt. Erről holnap írok." },
      { h: "Ma: a kutatók kedvenc ritmusa" },
      { p: "Nyugalomban egy felnőtt nagyjából tizenkétszer-hússzor vesz levegőt percenként.\nAz egyik legtöbbet vizsgált ritmus ennél jóval lassabb: percenként körülbelül hat légvétel, öt másodperc belégzéssel és öt másodperc kilégzéssel." },
      { p: "Ebben a tempóban a legtöbb embernél összehangolódik a szívritmus és a légzés ingadozása.\nAz egyénileg legjobb ritmus személyenként kissé eltér: percenként nagyjából négy és fél és hét légvétel között van." },
      { p: "Egyes vizsgálatokban a rendszeres, lassú légzés a vérnyomásra és az alvás minőségére is kedvezően hatott.\nEz kiegészítés, nem kezelés: ha vérnyomásgyógyszert szedsz, ne változtass rajta orvosi egyeztetés nélkül." },
      { h: "Mai feladat (2 perc átmozgatás, utána 5 perc légzés)" },
      {
        ol: [
          "Kezdd két perc átmozgatással: vállkörzéssel és a gerinc hat irányával.",
          "Helyezkedj el a választott ülésedben, és lélegezz orron át úgy, hogy belégzéskor a hasad és az alsó bordáid mozduljanak.",
          "Lélegezz be öt másodpercig, majd ki öt másodpercig. Ha ez sok, kezdd négy másodperccel.",
          "A légzés legyen puha és csendes, ne mély és erőltetett. Folytasd öt percig, aztán engedd el a ritmust.",
        ],
      },
      { p: "Ha a hosszú fázisoktól feszültnek érzed magad, számolj rövidebben." },
      { p: STOP_BREATH },
      { p: "Ez a ritmus esténként, lefekvés előtt is jól használható. Írd meg, mikor próbáltad ki." },
      { p: "Bálint" },
      {
        ui: "Időnként egész napos élő Tréninget tartok Budapesten, kis csoportban, Bevezetés a Jelenlétbe címmel. Egy kíméletes légzést és egy kezdőbarát meditációt tanulunk, és ott helyben látom, hogyan ülsz és lélegzel.",
      },
      { kerem: { key: "trening", label: "Igen, érdekel, küldd el a részleteket", before: "Ha szeretnéd, hogy a két hét végén elküldjem a következő időpont részleteit, elég egy gombnyomás: " } },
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
      { p: "Ebből a két évből egy tapasztalatot adok tovább: nálam a változást a rendszeres, napi gyakorlás hozta el, nem egyetlen alkalom." },
      { p: "Még egyszer: ez nem recept. Ha te is hasonlóval küzdesz, fordulj orvoshoz vagy pszichológushoz is." },
      { p: "Ma a légzés után a figyelem következik. A meditáció egyik alapja, hogy egyetlen dolgon tartsd a figyelmedet." },
      { p: "Elsőre egyszerűnek hangzik.\nA legtöbben azonban egész nap több dolgot csinálunk egyszerre: például evés közben a telefonunkat nézzük." },
      { h: "Mai feladat (2 perc)" },
      { p: "Válassz egy apró, mindennapi tevékenységet, például egy pohár víz megivását, a kézmosást vagy a fogmosást, és közben csak erre figyelj:" },
      {
        ul: [
          "Nincs telefon, nincs zene, nincs más teendő.",
          "Figyeld a hőmérsékletet, az ízt, az érintést és a mozdulataidat.",
          "Ha máshol jár az eszed, vedd észre, és térj vissza.",
        ],
      },
      { p: "A figyelmed el fog kalandozni, ahogy mindenkié.\nA gyakorlás lényege az a pillanat, amikor ezt észreveszed, és visszatérsz." },
      { p: "Írd meg, melyik tevékenységet választottad." },
      { p: "Bálint" },
      { ui: "Holnap először ülsz öt percig csendben, és megnézzük, mi történik az agyban, amikor elkalandozik a figyelem." },
    ],
  },
  // e12: az elkalandozó figyelem + a két irány (USP)
  {
    id: "sos2:e12",
    subject: "Hová kalandozik a figyelmed?",
    preview: "Az elme magától vándorol. A visszatérés tanulható.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Két irányból közelítek ugyanahhoz." },
      { p: "Rishikeshben jógaoktatónak tanultam: ez a keleti oldal, ahonnan maguk a gyakorlatok származnak.\nEmellett életmódorvoslás-alapú életmód-tanácsadó (Lifestyle Medicine Consultant, LifestylePro) lettem: ez a nyugati, tudományos oldal, amely megmutatja, mi történik közben a testben." },
      { p: "A mai levél jól mutatja, hogy a kettő ugyanarra jut." },
      { p: "Egy több mint kétezer ember bevonásával készült vizsgálatban a résztvevők figyelme az ébren töltött idő közel felében nem azon járt, amit éppen csináltak.\nEzekben a pillanatokban általában kevésbé érezték jól magukat." },
      { p: "Ilyenkor az agyban jellemzően az úgynevezett alapértelmezett hálózat aktívabb, amely a tervezéssel, az emlékekkel és a rágódással jár együtt." },
      { p: "A meditáció nem kikapcsolja a gondolatokat: a visszatérést gyakorolja.\nEgy nagy összefoglaló (JAMA Internal Medicine) szerint a figyelemre épülő meditációs programok kis, de kimutatható mértékben csökkentették a szorongás, a lehangoltság és a fájdalom tüneteit." },
      { h: "Mai feladat (2 perc légzés, utána 5 perc ülés)" },
      {
        ol: [
          "Helyezkedj el a választott ülésedben, és két percig lélegezz négy számolásig be, hatig ki.",
          "Engedd el a számolást, és figyeld a légzést ott, ahol a legtisztábban érzed: az orrlyukaidnál vagy a hasadnál.",
          "Ha egy gondolat elvisz, mondd magadban csendben: „gondolat”, és térj vissza a következő légvételhez.",
          "Folytasd öt percig, az időt egy halk időzítő mérje.",
        ],
      },
      {
        p: "Ha a légzésre figyelve szorongani kezdesz, vagy pánikrohamaid szoktak lenni, válassz külső kapaszkodót: a talpad érintkezését a földdel, vagy a hangokat. Nyitott szemmel is gyakorolhatsz. Ha erős félelem, régi emlék vagy nehéz érzelem jön elő, nyisd ki a szemed, nézz körül, és hagyd abba a mai gyakorlást. Ez nem kudarc, hanem jó önszabályozás.",
      },
      { p: "Minden visszatérés egy ismétlés, olyan, mint egy guggolás az edzőteremben. Írd meg, merre kalandozott a legtöbbször a figyelmed." },
      { p: "Bálint" },
      {
        ui: "Holnap kicsit tovább ülünk, és sorra veszem, mit kezdj a viszketéssel, a nyugtalansággal és az álmossággal.",
        link: { key: "rolam", label: "Ha kíváncsi vagy a teljes utamra, a Rólam oldalon részletesen leírtam." },
      },
    ],
  },
  // e13: maradj ülve tovább
  {
    id: "sos2:e13",
    subject: "Maradj ülve egy kicsit tovább",
    preview: "Mit kezdj a viszketéssel, a nyugtalansággal és az álmossággal?",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Az elmélyültebb meditációk gyakran tizenöt és harminc perc között tartanak.\nMost elkezdjük fokozatosan meghosszabbítani az ülésedet." },
      { h: "Ami szinte biztosan előjön" },
      {
        ul: [
          "Viszketés, zsibbadás: először csak figyeld meg. Ha nem múlik el, mozdulj meg lassan, tudatosan, aztán helyezkedj el újra.",
          "Nyugtalanság, unalom: teljesen természetes. Nevezd meg magadban („nyugtalanság”), és maradj.",
          "Erős érzelem, félelem, régi emlékek: nyisd ki a szemed, érezd a talpadat, és nézz körül. Ha nem csillapodik, hagyd abba, és mozogj egy kicsit. Ha a nehéz érzés napokig veled marad, vagy krízisben vagy, a 116-123-as lelki elsősegély-vonal éjjel-nappal hívható.",
          "Álmosság: egyenesítsd ki a hátad, és nyisd ki kissé a szemed. Ha rendszeresen elálmosodsz, az annak is jele lehet, hogy keveset alszol. Felnőtteknek éjszakánként hét és kilenc óra közötti alvás ajánlott.",
        ],
      },
      { p: "Egyik sem jelenti azt, hogy rosszul csinálod.\nErős érzelem esetén önmagad gondozása a helyes lépés, nem a kitartás." },
      { h: "Mai feladat: mozgás, légzés, ülés (kb. 10 perc)" },
      {
        ol: [
          "Mozgás, 2 perc: vállkörzés és a gerinc hat iránya.",
          "Légzés, 2 perc: orron át, hosszabb kilégzéssel.",
          "Ülés, 5 perc: figyeld a testedet, a hangokat és a légzésedet úgy, ahogy magától jön.",
        ],
      },
      { p: "Ez a jóga felépítése kicsiben: előbb a test, aztán a légzés, végül a figyelem." },
      { p: "Írd meg, meddig jutottál, és mi jött elő közben." },
      { p: "Bálint" },
      { ui: "Holnap jön az utolsó lecke: összeállítjuk a saját tizenöt perces gyakorlásodat, és megkérdezem, hogyan tovább." },
    ],
  },
  // e14: a saját napi gyakorlás + „Maradjunk kapcsolatban?”
  {
    id: "sos2:e14",
    subject: "A saját napi gyakorlásod",
    preview: "Tizenöt perc, amely a tiéd marad.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Elérkeztünk az utolsó leckéhez. Ma a két hét darabjaiból összeállítjuk a saját napi gyakorlásodat." },
      { h: "Mai feladat: a teljes gyakorlás (kb. 15 perc)" },
      {
        ol: [
          "Mozgás, 3 perc: vállkörzés, a gerinc hat iránya, és oldalanként fél perc egy lábon állás.",
          "Ülés, 1 perc: helyezkedj el a választott ülésedben, egyenes, de laza háttal.",
          "Légzés, 3 perc: orron át, lassan, hosszabb kilégzéssel.",
          "Figyelem, 7 perc: maradj a légzés érzeténél, és ha elkalandozol, térj vissza.",
          "Lezárás, 1 perc: figyeld meg, hogyan érzed most magad, és miben más ez, mint a kezdéskor.",
        ],
      },
      { h: "Hogy megmaradjon" },
      {
        ul: [
          "Mindig ugyanott és ugyanakkor gyakorolj. A megszokott helyzet többet segít, mint az akaraterő.",
          "Ha kevés az időd, már a légzés és egy perc figyelem is számít.",
          "Hetente egyszer nézz rá az életmódorvoslás többi pillérére is: az alvásra, a táplálkozásra, a kapcsolataidra és a káros szerek kerülésére.",
        ],
      },
      { p: "A saját történetemben is így volt: amit egy-egy jó alkalom elindít, azt a rendszeres, napi gyakorlás tartja meg." },
      { h: "Hogyan tovább?" },
      { p: "Ha van kedved, kattints arra, ami most a leginkább vonz. Így csak arról írok majd, ami valóban érdekel:" },
      {
        choice: {
          options: [
            { key: "trening", label: "Egy teljes nap, amelyen személyesen sajátíthatod el az alapokat" },
            { key: "est", label: "Egy esti közös meditáció Budapesten, kis csoportban" },
            { key: "upaya", label: "Rendszeres, online gyakorlás egy közösségben" },
          ],
        },
      },
      { h: "Maradjunk kapcsolatban?" },
      { p: "Ezzel a levéllel véget ér a tizennégy nap. Ha szeretnéd, a jövőben is írok neked, de csak akkor, ha valóban hasznosat tudok mondani." },
      { kerem: { key: "levelek", label: "Igen, írj nekem a jövőben is", before: "Ehhez elég egy gombnyomás a weboldalamon: " } },
      { p: "Ha nem nyomod meg, az is rendben van: amit ebben a két hétben felépítettél, így is a tiéd marad." },
      { p: "Köszönöm, hogy velem gyakoroltál.\nBálint" },
      { ui: "Írd meg válaszlevélben, mi változott benned a két hét alatt. Minden levelet elolvasok, és ezekből tanulok a legtöbbet." },
    ],
  },
];

/** A fő sorozat 2. változatának levelei száma (az adatbázis `_sos_last_step(2)` értékével egyezik). */
export const MAIN_SOS_V2_LETTERS = MAIN_SOS_V2.length;
