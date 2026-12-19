import "server-only";
import { approxHuf, COMMUNITY, MEMBERSHIPS } from "@/lib/community";
import { INTRO } from "@/lib/intro";
import { emailButton, emailShell, escapeHtml as esc } from "@/lib/email";
import { formatEventDate, formatHuf, formatTime } from "@/lib/site";
import { OPEN_EVENING_PRICE_HUF } from "@/lib/open-evening-form";
import { TRAINING_GUARANTEE, TRAINING_INCLUDES, TRAINING_PRICE_HUF, trainingPath } from "@/lib/training-path";
import type { TrainingItem } from "@/lib/trainings";
import { venueFullText } from "@/lib/venues";

/**
 * „A Jelenlét Alapjai”: az ingyenes, 14 napos e-mailes bevezető 16 levele (2026. december 5.; 2026. december 10-től
 * Bálint kérésére a jóga sorrendjében: mozgás (ászana), légzés (pránájáma), meditáció, életmódorvoslási háttérrel).
 * Ütemezés: 1. levél a megerősítéskor (0. nap, nem lecke), utána naponta egy lecke (1–14. nap), végül a 15. napon a
 * továbblépésről szóló levél (2026. december 12., Bálint kérése: elsősorban az egynapos tréning, másodsorban a Skool).
 * Nem a Skool-tananyagot tanítják, hanem felkészítenek rá; gyakorlatnév nem szerepel bennük.
 * A {név} helyére a feliratkozó keresztneve kerül.
 */
type Block =
  | { p: string }
  | { h: string }
  | { ul: string[] }
  | { ol: string[] }
  | { small: string }
  | { button: { label: string; href: string; secondary?: boolean } }
  /** A legközelebbi egynapos tréning adatai és a jelentkezés gombja (kiküldéskor az adatbázisból). */
  | { training: true }
  /** Csak a tréning jelentkezési gombja (ugyanarra a tréningre, mint a { training } blokk). */
  | { trainingButton: true };

export type IntroLetter = { subject: string; preview: string; blocks: Block[] };

/** Biztonsági lábléc: minden levél végén megjelenik, hogy a később bekapcsolódó vagy az első levelet kihagyó olvasó is lássa. */
export const SAFETY_NOTE =
  "Ha bármelyik feladat közben fájdalmat érzel, szédülsz, zsibbadást érzel, vagy kellemetlenül érzed magad, hagyd abba, és lélegezz természetesen. Ha a befelé figyelés erős félelmet, régi emlékeket vagy nehéz érzelmeket hoz, nyisd ki a szemed, érezd a talpad, és hagyd abba a mai gyakorlást. Ha várandós vagy, krónikus betegséggel élsz, vagy pszichés kezelés alatt állsz, a feladatok előtt kérdezd meg az orvosodat. Ha lelki krízisben vagy, hívd a 116-123-as lelki elsősegély-vonalat, vagy a 112-t. A levelek nem helyettesítik az orvosi vizsgálatot és kezelést.";

/** „27 dollártól (kb. 9 000 Ft)”: a legolcsóbb havi tagság, a Skool-árazás szerint (`MEMBERSHIPS`). */
const SKOOL_FROM_USD = Math.min(...MEMBERSHIPS.map((m) => m.monthlyUsd));
const SKOOL_FROM = `${SKOOL_FROM_USD} dollártól (kb. ${formatHuf(approxHuf(SKOOL_FROM_USD))})`;

const skool = COMMUNITY.skoolUrl ?? "https://akardosbalint.hu/upaya-tarsasag#tagsag";
/** Az egynapos élő tréning (Bevezetés a Jelenlétbe) az Élő események oldalon. */
const training = "https://akardosbalint.hu/elo-esemenyek";
const eveningsUrl = "https://akardosbalint.hu/elo-esemenyek#nyilt-estek";

/**
 * A tárgysor vége (2026. december 12., Bálint kérése; 2026. december 14-től rövidebb, Resend-audit 3.7): „(X. nap a 14-ből)”.
 * Telefonon a tárgysor eleje látszik, ezért a jelölés rövid, és a magyarban szokatlan „14/X.” alak helyett természetes.
 * Az 1. levél a megerősítéskor megy, ez a 0. nap, ezért annak a tárgyában nincs jelölés; a 2–15. levél az 1–14. nap.
 */
/** A légzéses leckék megállási szabálya (a Tudástár légzés-adatlapjainak „Mikor hagyd abba azonnal?” részével összhangban). */
export const STOP_BREATH =
  "Ha szédülsz, ha zsibbadást vagy bizsergést érzel az ujjaidban vagy a szád körül, vagy ha úgy érzed, nem kapsz elég levegőt, hagyd abba a számolást, és lélegezz természetesen. Ezek a túl mély légzés jelei: ilyenkor lélegezz kisebbeket, ne mélyebbeket. Ha jobban vagy, rövidebb számolással próbáld újra. Ha mellkasi fájdalmat vagy szorítást érzel, ne folytasd, és kérj orvosi segítséget.";

export const introDayLabel = (step: number) =>
  step > 1 && step <= INTRO.days + 1 ? `${step - 1}. nap a ${INTRO.days}-ből` : null;

const SITE_BASE = "https://akardosbalint.hu";

/** A tréningblokk sorai és gombja: a legközelebbi meghirdetett tréning, vagy ha nincs, az Élő események oldal. */
function trainingLines(t: TrainingItem | null | undefined) {
  if (!t) {
    return {
      lines: [`A következő időpontot hamarosan meghirdetem. A díj ${formatHuf(TRAINING_PRICE_HUF)}.`],
      button: { label: "Megnézem az élő eseményeket", href: training },
    };
  }
  const hm = (iso: string) => formatTime(iso).replace(/^0/, "");
  const lines = [
    `Időpont: ${formatEventDate(t.starts_at)}, ${hm(t.starts_at)}${t.ends_at ? ` és ${hm(t.ends_at)} között` : ""}, ebédszünettel`,
    ...(t.location ? [`Helyszín: ${venueFullText(t.location)}`] : []),
    `Részvételi díj: ${formatHuf(t.price_external_huf ?? TRAINING_PRICE_HUF)}`,
  ];
  const href = t.id ? `${SITE_BASE}${trainingPath(t.id)}` : training;
  return { lines, button: { label: t.id && t.registration_open ? "Jelentkezem a Bevezető Tréningre" : "Megnézem a Bevezető Tréninget", href } };
}

export const INTRO_LETTERS: IntroLetter[] = [
  // 1. Indulás (azonnal, a megerősítéskor)
  {
    subject: "Kezdjük egy perccel",
    preview: "14 nap, 14 lecke: mozgás, légzés, figyelem.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Örülök, hogy itt vagy. A nevem Kardos Bálint. Jógaoktató és életmódorvoslás-alapú életmód-tanácsadó (Lifestyle Medicine Consultant, LifestylePro) vagyok." },
      {
        p: "A következő 14 napban minden nap küldök egy rövid levelet, néhány perces feladattal. Ugyanabban a sorrendben haladunk, ahogy a jóga is felépül: először a tested mozgatásával, utána a légzéssel, végül a figyelemmel, vagyis a meditáció alapjaival.",
      },
      {
        p: "Mindegyik lépés mellé odaírom, mit mond róla a mai tudomány. Az életmódorvoslás hat pillérre épít: táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok és a káros szerek kerülése. Ebben a két hétben főleg a mozgással és a stresszkezeléssel foglalkozunk, és az alvásra is hatással lesz.",
      },
      {
        p: "Sokan ott akadnak el, hogy rögtön egy húszperces meditációval kezdenek, és a harmadik napon feladják. Ha a tested átmozgatott, a légzésed nyugodt, és tudod, hogyan ülj, a meditáció sokkal könnyebben megy.",
      },
      { h: "Mielőtt elkezded" },
      {
        p: "A feladatok kíméletesek, de nem helyettesítik az orvosi vagy pszichológiai ellátást. Ha bármelyik közben fájdalmat érzel, szédülsz, vagy túl sok lesz, hagyd abba, és lélegezz természetesen. Ha várandós vagy, krónikus betegséggel élsz, vagy pszichés kezelés alatt állsz, a mozgásos és a légzéses feladatok előtt kérdezd meg az orvosodat.",
      },
      { h: "Mai feladat (1 perc)" },
      { p: "Ülj le kényelmesen, és állíts be egy egyperces időzítőt. Ne csinálj semmit, csak figyeld meg:" },
      {
        ul: [
          "Hogy érzi magát most a tested? Fáradt, feszült, nyugodt?",
          "Orron vagy szájon át veszed a levegőt?",
          "Hol érzed a légzés mozgását: a mellkasodban vagy a hasadban?",
        ],
      },
      { p: "Nincs jó vagy rossz válasz. Ha furcsa, hogy figyelni kezded, és ettől kicsit megváltozik a légzésed, az teljesen természetes." },
      { p: "Ha van kedved, írd meg válaszlevélben, mit vettél észre. Minden levelet elolvasok, és nekem is segít, ha tudom, honnan indulsz." },
      { p: "Holnap jelentkezem.\nBálint" },
      { small: SAFETY_NOTE },
    ],
  },
  // 2.
  {
    subject: "Hol érzed a feszültséget?",
    preview: "A tested hamarabb jelez, mint ahogy észreveszed.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "Amikor sok minden nyom egyszerre, a tested reagál, gyakran már azelőtt, hogy tudatosan észrevennéd. Összeszorul az állkapocs, felhúzódik a váll, megfeszül a has, vagy egy pillanatra visszatartod a levegőt.",
      },
      {
        p: "Hogy ezt a hétköznapokban is használni tudd, előbb meg kell tanulnod észrevenni a saját jelzéseidet. A következő napok mozgásos, légzési és figyelemfejlesztő feladatai is erre a képességre épülnek.",
      },
      { h: "Mai feladat (3 × 30 másodperc)" },
      { p: "Ma háromszor állj meg egy pillanatra: reggel, napközben és este. Mindegyik alkalommal nézz végig a testeden:" },
      {
        ul: [
          "Az állkapcsod: össze van szorítva?",
          "A vállad: fent van a füled felé, vagy lazán lent?",
          "A hasad: be van húzva, feszes?",
          "A légzésed: folyamatos, vagy néha visszatartod?",
        ],
      },
      { p: "Ne javíts ki semmit, csak vedd észre. Ha valahol feszültséget találsz, az nem hiba. Egy jelzés, amelyet most már látsz." },
      { p: "Írd meg válaszlevélben, hol találtad a legtöbb feszültséget. Minden levelet elolvasok." },
      { p: "Holnap kijelöljük a helyet és az időpontot, ahol a következő két hét gyakorlása történik." },
      { p: "Bálint" },
    ],
  },
  // 3.
  {
    subject: "Hely és időpont a gyakorláshoz",
    preview: "A rendszeresség előbb jön, mint a gyakorlat.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "A mozgás, a légzőgyakorlatok és a meditáció hatását nem egy-egy hosszú alkalom hozza, hanem a rendszeresség. Napi 10 perc többet ér, mint heti egy óra. A szokáskutatás szerint egy új szokás akkor rögzül a legkönnyebben, ha mindig ugyanabban a helyzetben ismétled. Ehhez két dolog kell: egy állandó időpont és egy állandó hely.",
      },
      { h: "Az időpont" },
      {
        p: "Kösd egy szokáshoz, ami már most is minden nap megtörténik: reggel ébredés után, még a telefon előtt, ebédszünet után, vagy este fogmosás után. Válassz egyet, ami a te napodba illik.",
      },
      { h: "A hely" },
      {
        p: "Nem kell hozzá külön szoba. Elég egy sarok, ahol kinyújthatod a karod, és lefekhetsz egy takaróra. Mellé egy szék vagy egy párna, és néhány perc, amikor nem zavarnak. Ha mindig ugyanott gyakorolsz, a tested idővel magától ráhangolódik.",
      },
      { h: "Mai feladat (5 perc)" },
      {
        ul: [
          "Döntsd el, mikor és hol fogsz gyakorolni.",
          "Ülj le ma ott, abban az időpontban, 2 percre. Nem kell csinálnod semmit.",
          "Holnaptól ott végzed a napi feladatot, ugyanakkor.",
        ],
      },
      { p: "Ennyi. Most csak a helyet és az időt építjük fel, a tartalom holnap kezdődik, a mozgással." },
      {
        p: "Ha egy nap kimarad, nem kell pótolnod. Csak folytasd a következő levéllel, ott, ahol épp tartasz. A levelek a postafiókodban maradnak, bármikor visszatérhetsz hozzájuk.",
      },
      { p: "Írd meg válaszlevélben, mikor és hol fogsz gyakorolni. Ami le van írva, az nagyobb eséllyel meg is valósul." },
      { p: "Bálint" },
    ],
  },
  // 4. Mozgás 1
  {
    subject: "Miért a mozgással kezdünk?",
    preview: "Egy átmozgatott test könnyebben lélegzik, és nyugodtabban ül.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "A jógában a tested átmozgatása, az ászanák gyakorlása előzi meg a légzőgyakorlatokat és a meditációt. Ennek egyszerű oka van: ha a hátad merev, a vállad feszes, és egész nap ültél, akkor nehéz mélyen lélegezni és nyugodtan ülni.",
      },
      {
        p: "Az életmódorvoslás ugyanezt a mozgás pillérének nevezi. Az Egészségügyi Világszervezet felnőtteknek heti 150 és 300 perc közötti közepes intenzitású mozgást ajánl, és azt, hogy minél kevesebbet üljünk egyhuzamban. Vizsgálatokban már az is javította a vércukor-szabályozást, ha a hosszú ülést félóránként néhány perces mozgással szakították meg. Nagy összefoglaló elemzések szerint a rendszeres mozgás a stressz, a szorongás és a lehangoltság tüneteit is enyhíti.",
      },
      { p: "Ma egy rövid, mindenhol elvégezhető átmozgatással kezdünk. Állva vagy széken ülve is csinálhatod." },
      { h: "Mai feladat (3 perc)" },
      {
        ol: [
          "Vállkörzés: emeld a vállad a füled felé, húzd hátra, engedd le. Ötször hátrafelé, ötször előre.",
          "Nyak: lassan döntsd a fejed jobbra, a fület a váll felé, majd balra. Mindkét oldalon három nyugodt légzésnyi ideig maradj. Ha a karodba zsibbadás vagy fájdalom sugárzik, állj meg.",
          "Törzscsavarás: ülve vagy állva fordulj lassan jobbra, majd balra, a csípőd maradjon előre. Mindkét irányba ötször.",
          "Nyújtózás: kulcsold össze az ujjaidat, és nyújtsd a karod a fejed fölé, mintha reggel ébredés után nyújtóznál. Három légzésnyi ideig.",
        ],
      },
      { p: "Lassan dolgozz, rándítás nélkül. A mozdulat ott álljon meg, ahol még kellemes. Nem az a cél, hogy messzire juss, hanem hogy érezd, mi mozdul." },
      { p: "Ha egész nap ülsz, a nap folyamán még egyszer-kétszer ismételd meg. Írd meg válaszlevélben, melyik mozdulat esett a legjobban." },
      { p: "Holnap a gerinced hat mozgásirányát nézzük meg, széken ülve." },
      { p: "Bálint" },
    ],
  },
  // 5. Mozgás 2
  {
    subject: "A gerinced hat mozgásiránya",
    preview: "Előre, hátra, oldalra, csavarva: 5 perc a gerincedért.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "A gerinced hat irányba tud mozdulni: előre és hátra hajlik, oldalra dől mindkét irányba, és mindkét irányba csavarodik. A legtöbb nap ebből alig használunk valamit, mert ülünk, és előre görnyedünk a képernyő fölé.",
      },
      {
        p: "A jógában a reggeli és az esti gyakorlás gyakran ezzel a hat iránnyal indul. Az életmódorvoslás szemével ez a rendszeres, kíméletes mozgás, amely a hátfájás megelőzését is segíti: egy Cochrane-összefoglaló szerint a jóga a krónikus derékfájást is mérsékelheti. Fontos, hogy minden mozdulatot a légzéssel együtt végezz, mert ez készíti elő a következő hét légzőgyakorlatait.",
      },
      { h: "Mai feladat (5 perc, széken ülve)" },
      { p: "Ülj a szék elejére, a talpad a földön, a kezed a térdeden." },
      {
        ol: [
          "Belégzéskor emeld a mellkasod, a tekinteted kicsit felfelé. Kilégzéskor kerekítsd a hátad, az állad a mellkasod felé. Ötször, a saját légzésed ütemében.",
          "Belégzéskor emeld a jobb karod, kilégzéskor dőlj kicsit balra. Vissza, és másik oldal. Oldalanként háromszor.",
          "Kilégzéskor csavarodj jobbra, a bal kezed a jobb térdeden. Belégzéskor vissza középre. Utána balra. Oldalanként háromszor.",
          "Végül ülj egyenesen, és vegyél három nyugodt lélegzetet. Figyeld, mit érzel most a hátadban.",
        ],
      },
      { p: "Ha a földön kényelmesebb, négykézláb is végezheted ugyanezeket a mozdulatokat. A lényeg a lassúság és az, hogy a mozdulat kövesse a légzést." },
      { p: "Ha csontritkulásod vagy friss porckorongsérved van, a kerekített hátú előrehajlást és a csavarást csak kis mozdulattal végezd, vagy hagyd ki. Ha a hátadban vagy a lábadban éles, szúró vagy kisugárzó fájdalmat érzel, állj meg." },
      { p: "Várandósság alatt a csavarást nyitott irányba végezd: jobbra fordulva a jobb kezed kerüljön a szék háttámlájára, így a hasad szabad marad." },
      { p: "Írd meg válaszlevélben, melyik irány volt a legmerevebb." },
      { p: "Holnap két egyszerű gyakorlat jön az erőért és az egyensúlyért." },
      { p: "Bálint" },
    ],
  },
  // 6. Mozgás 3
  {
    subject: "Erő és egyensúly két gyakorlattal",
    preview: "Két egyszerű gyakorlat, amely évtizedekre szól.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "A jógás mozgásban a nyújtás mellett ugyanilyen fontos az erő és az egyensúly, és ezt az életmódorvoslás is megerősíti: az Egészségügyi Világszervezet a heti mozgás mellé legalább két napon izomerősítést is ajánl. Az izomtömeg a harmincas, negyvenes évektől lassan csökken, ha nem használjuk, az egyensúly pedig az idősebb kori esések megelőzésének egyik kulcsa.",
      },
      {
        p: "A jó hír, hogy ehhez nem kell edzőterem. Két mindennapi mozdulat is sokat ad, ha rendszeresen végzed.",
      },
      { h: "Mai feladat (5 perc)" },
      {
        ol: [
          "Felállás a székről: ülj egy stabil, nem gurulós szék elejére, a karod keresztbe a mellkasodon. Állj fel lassan, majd ülj vissza, és a széket csak finoman érintsd meg. Ha kéz nélkül nehéz, told el magad a combodról vagy a karfáról: így is ugyanazt gyakorlod. Tízszer, nyugodt légzéssel: felálláskor fújd ki a levegőt.",
          "Egy lábon állás: állj egy fal vagy egy szék mellé, és ha kell, támaszkodj rá egy ujjal. Emeld fel kicsit az egyik lábad, és maradj így 20 másodpercig. Utána a másik lábbal. Kétszer mindkét oldalon.",
          "Végül állj meg egyenesen, két lábon, és figyeld egy percig, ahogy a súlyod finoman mozog a talpadon.",
        ],
      },
      { p: "Ha a térdedben vagy a csípődben fájdalmat érzel, kevesebb ismétlés vagy kisebb mozdulat is elég. Ha felálláskor elsötétül előtted a világ, vagy szédülsz, ülj vissza, és pihenj." },
      { p: "Az egy lábon állás közben gyorsan kiderül, hová kalandozik a figyelmed: ha elgondolkodsz, megbillensz. Ez már a meditáció előszobája." },
      { p: "Írd meg válaszlevélben, melyik lábadon volt könnyebb állni." },
      { p: "Holnap megkeressük a neked kényelmes ülést, mert erre épül a légzés és a meditáció." },
      { p: "Bálint" },
    ],
  },
  // 7. Átmenet: az ülés
  {
    subject: "Hogyan ülj kényelmesen?",
    preview: "Egy kényelmes ülés fél siker.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "Az ászana szó eredetileg ülést jelent: azt a stabil és kényelmes testhelyzetet, amelyben hosszabb ideig nyugodtan lehet lélegezni és figyelni. Az elmúlt napok átmozgatása erre készített fel. A légzőgyakorlatok és a meditáció nagy része ülve történik, és ha az ülés kényelmetlen, a figyelmed a fájó térdeden és a hátadon lesz, nem a légzéseden.",
      },
      { p: "Nem kell törökülés vagy lótuszülés. A szék teljesen jó." },
      { h: "Mire figyelj bármelyik ülésnél" },
      {
        ul: [
          "A gerinced legyen egyenes, de ne merev. Képzeld el, hogy a fejed búbját egy fonal finoman felfelé húzza.",
          "A vállad lazán lent, a kezed a combodon vagy az öledben.",
          "Az állkapcsod laza, a nyelved a szájpadlásodon pihen.",
          "Széken: a talpad a földön, a hátad ne dőljön a támlának, ha bírod. Ha nem, támaszd meg egy párnával.",
          "Párnán: a csípőd legyen magasabban, mint a térded. Ehhez gyakran két párna vagy egy összehajtott takaró kell.",
        ],
      },
      { h: "Mai feladat (3 × 2 perc ülés, előtte 2 perc átmozgatás)" },
      {
        p: "Először végezd el a tegnapelőtti gerincmozgatást két percben. Utána a gyakorlóhelyeden próbálj ki háromféle ülést, mindegyiket 2 percig: széken, párnán, és a falnak támaszkodva. Figyeld, melyikben tudsz a legkevesebb mocorgással nyugodtan ülni. Az lesz a te ülésed.",
      },
      { p: "Melyik ülés lett a tiéd? Írd meg válaszlevélben. Holnaptól ebben az ülésben folytatjuk, a légzéssel." },
      { p: "Bálint" },
    ],
  },
  // 8. Légzés 1
  {
    subject: "Hol mozdul a tested légzéskor?",
    preview: "Tedd a kezed a hasadra, és csak figyelj.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "A mozgás után a jógában a légzés, a pránájáma következik. Ha az elmúlt napokban nem jutott időd a mozgásra, semmi baj: a mai feladat anélkül is működik. A légzőgyakorlatok azzal indulnak, hogy tudatosan irányítod, hová érkezzen a levegő. Ehhez előbb érezned kell, hogyan mozdul most a tested, amikor lélegzel.",
      },
      {
        p: "A légzés fő izma a rekeszizom, egy kupola alakú izom a tüdő alatt. Belégzéskor lesüllyed, ezért nyugodt légzésnél a has és az alsó bordák mozdulnak a legtöbbet. Stresszben sokan inkább a mellkas felső részével, a nyak és a váll izmait is használva lélegeznek. Ma ezt térképezzük fel, változtatás nélkül.",
      },
      { h: "Mai feladat (5 perc, fekve)" },
      { p: "Feküdj le a hátadra, a térdeidet hajlítsd be, a talpad legyen a földön. Lélegezz természetesen, és tedd a kezed egymás után három helyre, mindegyikre nagyjából egy percre:" },
      {
        ol: [
          "A hasadra, a köldököd fölé. Mozdul belégzéskor?",
          "A bordáid két oldalára. Tágulnak oldalra?",
          "A mellkasod felső részére, a kulcscsontod alá. Emelkedik?",
        ],
      },
      {
        p: "Ne akarj semmit elérni. Lehet, hogy az egyik helyen sokat érzel, a másikon szinte semmit. Éppen erre vagyunk kíváncsiak.",
      },
      { p: "Ha van kedved, a végén maradj még egy percig, a kezed nélkül, és figyeld az egész tested mozgását." },
      {
        p: "Ha várandós vagy, a második felétől ne feküdj sokáig a hátadon: végezd a feladatot oldalt fekve vagy félig ülve, a hátad mögött párnákkal. Ha a hanyatt fekvés kényelmetlen, ugyanezt széken ülve is megfigyelheted. Ha refluxod van, egy párnával emeld meg a felsőtested, vagy gyakorolj ülve. A végén az oldaladon át, lassan ülj fel.",
      },
      { p: "Írd meg válaszlevélben, hol érezted a legtöbb mozgást, és hol a legkevesebbet." },
      { p: "Holnap megnézzük, miért érdemes orron át lélegezni." },
      { p: "Bálint" },
    ],
  },
  // 9. Légzés 2
  {
    subject: "Miért lélegezz orron át?",
    preview: "Az orrod többet tesz a levegővel, mint gondolnád.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "A jógikus légzőgyakorlatok szinte mindig orron át történnek. Ennek élettani oka van. Az orrüreg megszűri, felmelegíti és párásítja a levegőt, mielőtt a tüdődbe érne. Az orrmelléküregek ráadásul nitrogén-monoxidot termelnek, amely orrlégzéskor a tüdőbe jut, és ott a jól szellőző részek vérereinek tágulását segíti. Szájlégzésnél ennek nagy része elmarad.",
      },
      {
        p: "Az orrlégzés természetesen lassabb is, mert az orr nagyobb ellenállást jelent a levegőnek. Aki stresszben van, gyakran észrevétlenül szájon át, gyorsabban és felületesebben lélegzik. Az életmódorvoslás szemével ez a stresszkezelés egyik legegyszerűbb kiindulópontja.",
      },
      { h: "Mai feladat (3 perc ülve és figyelem napközben)" },
      {
        ul: [
          "Ülj le a saját ülésedben, csukd be a szád, és lélegezz 3 percig csak orron át, a saját tempódban. Figyeld, hol érzed a levegőt: az orrlyukaidban, a torkodban, a hasadban.",
          "Napközben háromszor nézd meg, hogyan lélegzel: munka közben, telefonálás után és séta közben. Orron át vagy szájon át?",
        ],
      },
      { p: "Ha az orrod eldugult, vagy nehezen kapsz levegőt, ne erőltesd. Ilyenkor lélegezz úgy, ahogy kényelmes." },
      { p: "Írd meg válaszlevélben, mikor vetted észre, hogy szájon át lélegzel." },
      { p: "Holnap egy egyszerű ritmust tanulsz, amellyel lassíthatod a légzésed." },
      { p: "Bálint" },
    ],
  },
  // 10. Légzés 3
  {
    subject: "Mire jó a hosszabb kilégzés?",
    preview: "A kilégzés a tested saját fékje.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "Figyeld meg egyszer a pulzusodat lassú légzés közben: belégzéskor kicsit gyorsul, kilégzéskor kicsit lassul. Ezt a természetes ingadozást főként a bolygóideg, a nervus vagus közvetíti, amely a szervezet nyugalmi, regeneráló működésének egyik fő idege. Ha a kilégzésed kicsit hosszabb, mint a belégzésed, és közben lassan lélegzel, a tested könnyebben vált ebbe a nyugalmi működésbe.",
      },
      {
        p: "A jógikus légzőgyakorlatok egy része ezt a mechanizmust használja, az életmódorvoslásban pedig a stresszkezelés egyik alapeszköze. A lassú, nyugodt légzés vizsgálatokban növelte a szívfrekvencia-variabilitást, amely a szervezet alkalmazkodóképességének és a vagus működésének egyik mérhető jele.",
      },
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
      { p: "Ezt bármikor használhatod a hétköznapokban is: egy nehéz beszélgetés előtt, dugóban, vagy lefekvés előtt. Írd meg válaszlevélben, hogyan érezted magad utána." },
      { p: "Holnap egy még lassabb, kutatásokban sokat vizsgált ritmus jön." },
      { p: "Bálint" },
    ],
  },
  // 11. Légzés 4
  {
    subject: "Percenként hat légvétel",
    preview: "Egy lassú ritmus, amelyet sok vizsgálat mért.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "Nyugalomban egy felnőtt percenként nagyjából 12 és 20 közötti alkalommal lélegzik. A kutatások egyik legtöbbet vizsgált légzésritmusa ennél jóval lassabb: körülbelül percenként hat légzés, vagyis 5 másodperc belégzés és 5 másodperc kilégzés. Ennél a tempónál a legtöbb embernél a szívritmus és a légzés ingadozása összehangolódik, és a szívfrekvencia-variabilitás megnő. A mindenkinek legjobb ritmus egyénenként kicsit eltér, percenként nagyjából négy és fél és hét légzés között.",
      },
      {
        p: "Egyes vizsgálatokban a rendszeres, lassú légzés a vérnyomásra és az alvás minőségére is kedvezően hatott. Ez kiegészítés, nem kezelés: ha vérnyomásgyógyszert szedsz, ne változtass rajta orvosi egyeztetés nélkül. A jóga légzőgyakorlatai évszázadok óta lassítják a légzést; ma már azt is értjük, mi történik közben a testben.",
      },
      { h: "Mai feladat (5 perc légzés, előtte 2 perc átmozgatás)" },
      {
        ol: [
          "Kezdd a vállkörzéssel és a gerinc hat irányával, két percben.",
          "Ülj le a saját ülésedben, és lélegezz orron át, úgy, hogy belégzéskor a hasad és az alsó bordáid mozduljanak.",
          "Belégzés 5 másodpercig, kilégzés 5 másodpercig. Számolhatsz magadban, vagy használhatsz egy időzítőt.",
          "Ha az 5 másodperc sok, kezdd 4-gyel. A légzés legyen puha és csendes, ne mély és erőltetett.",
          "Folytasd 5 percig, aztán engedd el a ritmust.",
        ],
      },
      { p: "Ha a hosszú fázisoktól feszültnek érzed magad, rövidíts a számoláson." },
      { p: STOP_BREATH },
      { p: "Ez a ritmus este, lefekvés előtt is jól működik. Írd meg válaszlevélben, mikor próbáltad ki, és mit vettél észre." },
      { p: "Holnap a légzésről a figyelemre lépünk, egy pohár vízzel." },
      { p: "Bálint" },
    ],
  },
  // 12. Meditáció 1
  {
    subject: "Figyelj egyetlen dologra",
    preview: "Egy pohár víz, amelyből sokat tanulhatsz.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "A mozgás és a légzés után a jógában a figyelem következik. A meditáció egyik alapja, hogy a figyelmedet egy dolgon tartsd. Ez elsőre egyszerűen hangzik, a gyakorlatban viszont legtöbbünk egész nap egyszerre több dolgot csinál: eszünk és közben a telefont nézzük, beszélgetünk és közben a teendőkön jár az eszünk.",
      },
      {
        p: "Mielőtt csendben ülve próbálnád, érdemes a hétköznapokban kipróbálni. Itt könnyebb, mert van mire figyelni.",
      },
      { h: "Mai feladat (2 perc)" },
      { p: "Válassz egy apró, mindennapi tevékenységet: egy pohár víz vagy tea megivását, a kézmosást, vagy a fogmosást. Ma ezt csináld úgy, hogy közben csak ezt csinálod:" },
      {
        ul: [
          "Nincs telefon, nincs zene, nincs más teendő.",
          "Figyeld a hőmérsékletet, az ízt, az érintést, a mozdulatokat.",
          "Ha azon kapod magad, hogy máshol jár az eszed, vedd észre, és térj vissza.",
        ],
      },
      {
        p: "A figyelmed el fog kalandozni, mindenkié elkalandozik. Nem az a cél, hogy ez ne történjen meg. A gyakorlás az a pillanat, amikor észreveszed, és visszatérsz.",
      },
      { p: "Írd meg válaszlevélben, melyik tevékenységet választottad, és mit vettél észre közben." },
      { p: "Holnap először figyeled csendben, ülve a légzésed, öt percig." },
      { p: "Bálint" },
    ],
  },
  // 13. Meditáció 2
  {
    subject: "Hová kalandozik a figyelmed?",
    preview: "Az elme magától vándorol. A visszatérés tanulható.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "Egy több mint kétezer ember bevonásával készült vizsgálatban a résztvevők figyelme az ébren töltött idő közel felében nem azon járt, amit éppen csináltak, és ezekben a pillanatokban általában kevésbé érezték jól magukat. Ilyenkor az agyban jellemzően az úgynevezett alapértelmezett hálózat aktívabb, amelynek működése a tervezéssel, az emlékekkel és a rágódással jár együtt.",
      },
      {
        p: "A meditáció nem kikapcsolja a gondolatokat, hanem gyakoroltatja a visszatérést. Egy nagy, a JAMA Internal Medicine folyóiratban megjelent összefoglaló szerint a figyelemre épülő meditációs programok kis, de kimutatható mértékben csökkentették a szorongás, a lehangoltság és a fájdalom tüneteit. Az életmódorvoslásban ez a stresszkezelés pillérének egyik eszköze.",
      },
      { h: "Mai feladat (2 perc légzés és 5 perc ülés)" },
      {
        ol: [
          "Ülj le a saját ülésedben, és lélegezz két percig a négyes belégzéssel és hatos kilégzéssel.",
          "Utána engedd el a számolást, és figyeld a légzés érzetét ott, ahol a legtisztábban érzed: az orrlyukaidban vagy a hasadban.",
          "Ha egy gondolat elvisz, mondd magadban csendben: „gondolat”, és térj vissza a következő légzéshez.",
          "Folytasd 5 percig, egy halk időzítővel.",
        ],
      },
      {
        p: "Ha a légzésre figyelve szorongani kezdesz, vagy pánikrohamaid szoktak lenni, válassz külső kapaszkodót: a talpad érintkezését a földdel, vagy a hangokat körülötted. Nyitott szemmel is gyakorolhatsz. Ha erős félelem, régi emlék vagy nehéz érzelem jön elő, nyisd ki a szemed, nézz körül, és hagyd abba a mai gyakorlást. Ez nem kudarc, hanem jó önszabályozás.",
      },
      { p: "Lehet, hogy ötször, lehet, hogy ötvenszer kalandozol el. Mindegyik visszatérés egy ismétlés, mint az edzésben egy-egy guggolás." },
      { p: "Írd meg válaszlevélben, hová kalandozott a legtöbbször a figyelmed: tervezésbe, emlékekbe vagy valami másba." },
      { p: "Holnap kicsit tovább ülünk, és megnézzük, mit kezdj a nyugtalansággal és az álmossággal." },
      { p: "Bálint" },
    ],
  },
  // 14. Meditáció 3
  {
    subject: "Maradj ülve egy kicsit tovább",
    preview: "Mit kezdj a viszketéssel, a nyugtalansággal és az álmossággal?",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "Az elmélyültebb meditációk gyakran 15 és 30 perc közöttiek. Ez elsőre soknak tűnhet, ezért most fokozatosan, lépésenként hosszabbítjuk meg az ülésedet. Aki néhány percig nyugodtan el tud ülni, annak a hosszabb ülés is elérhető közelségbe kerül.",
      },
      { h: "Ami biztosan előjön" },
      {
        ul: [
          "Viszketés, zsibbadás: először csak figyeld meg. Ha nem múlik, lassan, tudatosan mozdulj, aztán ülj vissza.",
          "Nyugtalanság, unalom: teljesen természetes. Vedd észre, nevezd meg magadban („nyugtalanság”), és maradj.",
          "Erős érzelem, félelem, régi emlékek: nyisd ki a szemed, érezd a talpad és az ülésed, nézz körül. Ha nem csillapodik, hagyd abba a mai gyakorlást, és mozogj egy kicsit. Ez nem kudarc, hanem jó önszabályozás. Ha a nehéz érzés napokig veled marad, vagy krízisben vagy, kérj segítséget: a 116-123-as lelki elsősegély-vonal éjjel-nappal hívható.",
          "Álmosság: egyenesítsd ki a hátad, nyisd ki kicsit a szemed, és nézz a földre magad elé. Ha rendszeresen elálmosodsz, az arra is jelzés lehet, hogy kevés az alvásod. A felnőtteknek éjszakánként hét és kilenc óra közötti alvás ajánlott.",
        ],
      },
      { p: "Egyik sem jelenti azt, hogy rosszul csinálod. A testi és a figyelmi jelenségek a gyakorlás részei; az erős érzelemnél pedig a gondoskodás a helyes lépés, nem a kitartás." },
      { h: "Mai feladat: a teljes sorozat (kb. 10 perc)" },
      {
        ol: [
          "Mozgás, 2 perc: vállkörzés és a gerinc hat iránya.",
          "Légzés, 2 perc: orron át, hosszabb kilégzéssel.",
          "Ülés, 5 perc: a saját ülésedben figyeld a tested, a hangokat körülötted és a légzésed, ahogy magától jön.",
        ],
      },
      { p: "Ez a sorrend a jóga felépítése kicsiben: előbb a test, aztán a légzés, végül a figyelem. Holnap ebből állítod össze a saját napi gyakorlásodat, egy kicsit hosszabb üléssel." },
      { p: "Írd meg válaszlevélben, meddig jutottál, és mi jött elő közben. Ha valamin elakadtál, abban is szívesen segítek." },
      { p: "Bálint" },
    ],
  },
  // 15. A 14. nap leckéje: a saját napi gyakorlás
  {
    subject: "A saját napi gyakorlásod",
    preview: "Egy 15 perces gyakorlás, amely a tiéd marad.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Ez az utolsó lecke. Két hét alatt minden darabot megkaptál, ma összerakjuk őket egy saját napi gyakorlássá, amelyet holnaptól egyedül is végezhetsz." },
      { h: "Mai feladat: a teljes gyakorlás (kb. 15 perc)" },
      {
        ol: [
          "Mozgás, 3 perc: vállkörzés, a gerinc hat iránya, és fél perc egy lábon állás mindkét oldalon.",
          "Ülés, 1 perc: helyezkedj el a saját ülésedben, egyenes, de laza háttal.",
          "Légzés, 3 perc: orron át, lassan, hosszabb kilégzéssel, kb. percenként hat légvétellel.",
          "Figyelem, 7 perc: maradj a légzés érzeténél, és ha elkalandozol, egyszerűen térj vissza.",
          "Lezárás, 1 perc: mielőtt felállsz, figyeld meg, hogyan érzed most magad, és miben más ez, mint a kezdéskor.",
        ],
      },
      { h: "Mi van már meg?" },
      {
        ul: [
          "észreveszed, hol jelenik meg a feszültség a testedben;",
          "van egy helyed és egy időpontod a gyakorláshoz;",
          "van egy rövid átmozgató sorozatod a gerincedért, és két gyakorlatod az erőért és az egyensúlyért;",
          "megtaláltad a neked kényelmes ülést;",
          "tudsz orron át, lassan, hosszabb kilégzéssel lélegezni;",
          "tudod, milyen egyetlen dologra figyelni, és visszatérni, ha elkalandozol;",
          "el tudsz ülni néhány percig nyugodtan.",
        ],
      },
      { p: "Ha nem sikerült minden nap, semmi baj. Ez minden kezdőnél így van. A helyed és az időpontod ott vár, ahol abbahagytad." },
      { h: "Hogy megmaradjon" },
      {
        ul: [
          "Ugyanott és ugyanakkor gyakorolj, mint eddig. A megszokott helyzet többet segít, mint az akaraterő.",
          "Ha egy nap kevés az időd, a légzésből és egy perc figyelemből álló rövid változat is számít. A kihagyott nap nem nullázza le, amit felépítettél.",
          "Hetente egyszer nézz rá az életmódorvoslás többi pillérére is: mikor fekszel le, mit eszel, kikkel töltesz időt, és milyen gyakran nyúlsz szerekhez, például alkoholhoz. A nyugalmat a gyakorláson kívül ezek tartják meg.",
        ],
      },
      { p: "Írd meg válaszlevélben, milyen volt ma a 15 perc, és mi változott benned a két hét alatt. Minden levelet elolvasok." },
      { p: "Holnap még egyszer írok: arról, hogyan léphetsz tovább innen.\nBálint" },
    ],
  },
  // 16. Továbblépés (a 14 nap után, a leckék közé nem számít): kezdőknek az egynapos tréning, aki előbb személyesen
  // megismerne, annak a Meditációs Est, a régóta gyakorlóknak a Skool
  {
    subject: "Hogyan tovább? Gyakoroljunk együtt egy teljes napot",
    preview: "A két hét után a természetes következő lépés: egy nap személyesen, kis csoportban.",
    blocks: [
      { p: "Kedves {név}!" },
      {
        p: "Két hete kezdtük egy perccel. Ha végigcsináltad a feladatokat, most már van egy helyed, egy ülésed, egy nyugodt légzésed, és egy rövid napi gyakorlásod. Ez komoly alap.",
      },
      {
        p: "Sokan itt, az első hetekben akadnak el, amikor egyedül folytatják. Nem a kitartással van baj: egyedül nehéz észrevenni, ha a légzés megfeszül, ha az ülés kényelmetlen, vagy ha a figyelem mindig ugyanoda szökik el. Ezeket a legkönnyebben személyesen lehet rendbe tenni.",
      },
      { h: "A következő lépés: Bevezetés a Jelenlétbe" },
      {
        p: "Ez egy egynapos élő Tréning Budapesten, kis csoportban, ahol az alapokat tanuljuk: egy kíméletes légzést, amely a stresszes helyzetekben is kéznél van, és egy könnyű, kezdőbarát meditációt, amelyet ébredés után és lefekvés előtt használhatsz. A napot egy vezetett mély pihenéssel zárjuk, amelyben a tested mélyen ellazul. Egy teremben ülünk, látom, hogyan lélegzel és hogyan ülsz, ott helyben segítek, és minden kérdésedre választ kapsz.",
      },
      { p: "Különösen neked szól, ha:" },
      {
        ul: [
          "gyakran feszült vagy szorongó vagy, és a légzésed felületes, a mellkasodba szorul,",
          "nehezen alszol el, vagy reggel sem érzed kipihentnek magad,",
          "a nyakad és a vállad állandóan feszes,",
          "kimerültnek érzed magad, vagy közel vagy a kiégéshez,",
          "most kezdenél bele a meditációba, és biztos alapokat szeretnél.",
        ],
      },
      { p: "Amit hazaviszel:" },
      { ul: [...TRAINING_INCLUDES] },
      { training: true },
      { p: TRAINING_GUARANTEE },
      { h: "Melyik a te következő lépésed?" },
      {
        p: "Ha most kezdted a meditációt, és korábban nem gyakoroltál rendszeresen: gyere el a Tréningre. Egy nap alatt személyes visszajelzést kapsz mindarra, amit egyedül nehéz észrevenni, és biztos alapokkal folytathatod otthon.",
      },
      { trainingButton: true },
      {
        p: `Ha előbb személyesen megismernél, mielőtt egy egész napot együtt töltünk: gyere el egy Meditációs Estre. Havonta egy este gyakorlunk együtt Budapesten, kis csoportban, minden alkalommal más témával és más meditációval. A részvétel ${formatHuf(OPEN_EVENING_PRICE_HUF)}.`,
      },
      { button: { label: "Megnézem a Meditációs Esteket", href: eveningsUrl, secondary: true } },
      {
        p: "Ha évek óta meditálsz, és csak kíváncsi voltál a bevezetőre, vagy fel akartad frissíteni az alapokat: gyere az Upāya Társaságba, az online közösségembe a Skoolon. Itt végigjárhatod a fő programomat, az Út a Belső Szabadságig három modulját: Jelenlét, Tudatosság, Szabadság. Mindegyik modulban egy tréning és egy 8+1 hetes integrációs program vár, hogy amit megértettél, a hétköznapjaidban is működjön.",
      },
      {
        p: "A közösségben hetente élő közös meditáció, havonta kérdezz-felelek, ászana-videótár és egészséges recepttár vár, valamint havi közös túra és negyedévente személyes társasági találkozó Budapesten.",
      },
      {
        p: `A tagság 7 napig ingyen kipróbálható. Utána havonta ${SKOOL_FROM}, és bármikor lemondható. Éves előfizetéssel 2 hónap ingyen jár, és ajándékba 4 × 60 perc egyéni konzultáció (csatlakozáskor, majd negyedévente).`,
      },
      { button: { label: "Kipróbálom az Upāya Társaságot 7 napig ingyen", href: skool, secondary: true } },
      {
        p: "Ha bizonytalan vagy, melyik illik hozzád, írd meg válaszlevélben, hol tartasz most, és segítek dönteni. Ha most egyiket sem érzed időszerűnek, az is rendben van: amit ebben a két hétben felépítettél, az így is a tiéd.",
      },
      { p: "Köszönöm, hogy velem gyakoroltál.\nBálint" },
    ],
  },
];

/** Az utóirat a 7. levélben (6. nap) a Meditációs Estről, a 11. levélben (10. nap) az egynapos Tréningről. */
const POSTSCRIPTS: Record<number, { lead: string; label: string; href: string }> = {
  7: {
    lead: "Ha élőben is gyakorolnál velem: havonta egy estére összegyűlünk Budapesten egy kis csoporttal, és együtt meditálunk, minden hónapban más témával. Tapasztalat nem kell, bármelyik alkalomhoz csatlakozhatsz.",
    label: "Megnézem a következő Meditációs Estet",
    href: eveningsUrl,
  },
  11: {
    lead: "Ha egy nap alatt biztos alapokra tennéd a gyakorlásod, gyere el a Bevezetés a Jelenlétbe Tréningre. Megtanulsz egy kíméletes, stresszes pillanatokban is jól használható légzést és egy könnyű meditációt reggelre és estére, a napot pedig egy vezetett mély pihenéssel zárjuk.",
    label: "Megnézem a Bevezető Tréninget",
    href: training,
  },
};

/** Egy levél HTML- és szövegváltozata, a leiratkozó linkkel a láblécben. */
export function renderIntroLetter(
  step: number,
  firstName: string,
  unsubscribeUrl: string,
  ctx?: { training?: TrainingItem | null },
) {
  const letter = INTRO_LETTERS[step - 1];
  if (!letter) throw new Error(`Nincs ${step}. levél.`);
  const fill = (s: string) => s.replace(/\{név\}/g, firstName);
  const html: string[] = [];
  const text: string[] = [];
  const blocks: Block[] = letter.blocks.some((b) => "small" in b && b.small === SAFETY_NOTE) ? letter.blocks : [...letter.blocks, { small: SAFETY_NOTE }];
  for (const b of blocks) {
    if ("p" in b) {
      html.push(`<p style="margin:0 0 16px">${esc(fill(b.p)).replace(/\n/g, "<br>")}</p>`);
      text.push(fill(b.p));
    } else if ("h" in b) {
      html.push(`<p style="margin:24px 0 8px;font-weight:bold;color:#1c2520">${esc(b.h)}</p>`);
      text.push(b.h.toUpperCase());
    } else if ("ul" in b || "ol" in b) {
      const items = "ul" in b ? b.ul : b.ol;
      const tag = "ul" in b ? "ul" : "ol";
      html.push(`<${tag} style="margin:0 0 16px;padding-left:22px">${items.map((i) => `<li style="margin:0 0 6px">${esc(fill(i))}</li>`).join("")}</${tag}>`);
      text.push(items.map((i, n) => `${"ul" in b ? "•" : `${n + 1}.`} ${fill(i)}`).join("\n"));
    } else if ("small" in b) {
      html.push(`<p style="margin:24px 0 0;font-size:13px;color:#4d544f">${esc(b.small)}</p>`);
      text.push(b.small);
    } else if ("training" in b) {
      const t = trainingLines(ctx?.training);
      html.push(
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 16px"><tr><td bgcolor="#f1eee6" style="padding:16px 18px;background:#f1eee6;border-radius:8px">${t.lines
          .map((l) => `<p style="margin:0 0 6px">${esc(l)}</p>`)
          .join("")}${emailButton(t.button.href, t.button.label)}</td></tr></table>`,
      );
      text.push(`${t.lines.join("\n")}\n${t.button.label}: ${t.button.href}`);
    } else if ("trainingButton" in b) {
      const t = trainingLines(ctx?.training);
      html.push(emailButton(t.button.href, t.button.label));
      text.push(`${t.button.label}: ${t.button.href}`);
    } else if ("button" in b) {
      html.push(emailButton(b.button.href, b.button.label, b.button.secondary ? "secondary" : "primary"));
      text.push(`${b.button.label}: ${b.button.href}`);
    }
  }
  // Ajánlás a leckékben (2026. december 14., Resend-audit 3.1): a leckék alján nincs állandó ajánlósor, csak két levélben egy
  // rövid utóirat, a ház sorrendjében: először a Meditációs Est (bármikor be lehet kapcsolódni), később az egynapos Tréning.
  // A teljes továbblépést az utolsó levél mutatja be (Tréning, Meditációs Est, Upāya Társaság).
  const ps = POSTSCRIPTS[step];
  if (ps) {
    html.push(
      `<p style="margin:28px 0 0;padding-top:16px;border-top:1px solid #e4e0d6;font-size:15px">Ui. ${esc(ps.lead)} <a href="${esc(ps.href)}" style="color:#1c2520;font-weight:bold">${esc(ps.label)}</a></p>`,
    );
    text.push(`Ui. ${ps.lead}\n${ps.label}: ${ps.href}`);
  }
  const day = introDayLabel(step);
  const footerText = `Ezt a levelet azért kapod, mert feliratkoztál az ingyenes, ${INTRO.days} napos bevezetőre${day ? ` (${day})` : ""}.`;
  const body = emailShell(
    `${html.join("\n")}
<p style="margin:32px 0 0;color:#4d544f;font-size:13px">Kardos Bálint · akardosbalint.hu</p>
<p style="margin:12px 0 0;color:#4d544f;font-size:12px">${esc(footerText)} <a href="${esc(unsubscribeUrl)}" style="color:#4d544f">Leiratkozás</a></p>`,
    letter.preview,
  );
  const plain = [...text, "", "Kardos Bálint · akardosbalint.hu", `${footerText} Leiratkozás: ${unsubscribeUrl}`].join("\n\n");
  return { subject: day ? `${letter.subject} (${day})` : letter.subject, html: body, text: plain };
}
