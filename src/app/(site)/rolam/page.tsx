import Link from "next/link";
import Image from "next/image";
import { PathCta } from "@/components/path-cta-server";
import { CertificateGallery } from "@/components/certificate-gallery";
import { ArrowRight } from "lucide-react";
import { CompassDivider, CrestMagusok, GildedCard, PageHeader, SectionTitle, linkClass } from "@/components/ornaments";
import { Sprout, WindingPath } from "@/components/illustrations";
import { Portrait } from "@/components/portrait";
import { VideoEmbed, type Video } from "@/components/video-embed";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { LifestyleProLink, RudraLink } from "@/components/credential-links";

export const metadata = pageMeta({
  title: "Rólam · Kardos Bálint, jógaoktató és életmód-tanácsadó",
  description:
    "A gyári műszakoktól Rishikeshig: így lettem jógaoktató (RYT-500) és életmódorvoslás-alapú életmód-tanácsadó, és így született a módszerem.",
  path: "/rolam",
  shareTitle: "A nevem Kardos Bálint · Az utam a légzéstől Rishikeshig",
});

type Photo = { src: string; alt: string; caption: React.ReactNode; width: number; height: number };
type Station = {
  when: string;
  title: string;
  paras: string[];
  Art?: (p: { className?: string }) => React.ReactElement;
  photos?: Photo[];
  videos?: Video[];
  note?: { summary: string; paras: string[]; link?: { href: string; label: string } };
};

const STATIONS: Station[] = [
  {
    when: "1995-től 2005-ig",
    title: "Falun, szeretetben",
    Art: Sprout,
    paras: [
      "Egy dél-somogyi kisfaluban nőttem fel, és nagyon jó gyerekkorom volt. Másfél éves koromtól édesanyám egyedül nevelt. Anyagilag nem volt gondtalan az élet, de gyerekként ebből semmit sem éreztem: mindig volt mit ennem, mindig volt tiszta ruhám, tető a fejem fölött, és bárhová fordultam, hatalmas szeretet vett körül. Tízéves koromig én voltam a család szeme fénye, minden figyelem középpontja.",
      "Kíváncsi, gyors észjárású gyerek voltam: hamar átláttam a helyzeteket, és már ugrottam is volna a következőre. Tartósan lekötni a figyelmemet nem volt könnyű. Nagycsoportos óvodásként magamtól tanultam meg olvasni.",
    ],
  },
  {
    when: "2005-től 2006-ig · 10 évesen",
    title: "Menedék a fantáziavilágokban",
    Art: CrestMagusok,
    paras: [
      "Édesanyám később újraházasodott, és tízéves koromtól másfél éven belül megszületett a húgom és az öcsém (édesapám ágáról pedig van még egy húgom). Ma már nem hibáztatok érte senkit, de a világ közepéből hirtelen a legidősebb testvér lettem: egészen más szerep, más felelősséggel és jóval kevesebb figyelemmel, törődéssel.",
      "Ekkor fordultam a fantáziavilágok felé: a Harry Potterrel kezdődött, aztán jött a Warcraft, a Gyűrűk Ura és a Magus. Kamaszként a World of Warcraft online szerepjátékban éreztem először, hogy lehetek nagy, különleges és erős. Szinte mindig mágussal játszottam.",
    ],
  },
  {
    when: "2009 · 14 évesen",
    title: "Százig számolni, a légzésre figyelve",
    paras: [
      "Két kisebbik testvérem tíz és tizenegy évvel fiatalabb nálam, és a korkülönbség miatt sokszor az őrületbe kergettek. Tizennégy évesen rájöttem valamire: ha ilyenkor bemegyek a szobámba, leülök az ágyra, becsukom a szemem, és csak a légzésemre figyelve elszámolok százig, utána megnyugszom, és sokkal kedvesebb tudok lenni velük.",
      "Néhány évvel később kaptam a születésnapomra egy könyvet a buddhizmusról, és meglepve olvastam, hogy amit évek óta csinálok, annak neve van: meditáció. Legalábbis a legegyszerűbb, kezdő változata.",
      "2011-ben kezdtem el tanulni a buddhizmusról és a keleti hagyományokról, és ekkor kezdtem el olvasni a szent könyveket is: a Bibliát, a Koránt, a Bhagavad-gítát és még sok mást.",
    ],
  },
  {
    when: "2010-től 2014-ig · 15 és 19 éves korom között",
    title: "Kukoricaföld, pénztár, éjszakai műszak",
    paras: [
      "Tizenöt évesen kezdtem dolgozni: három nyáron át a dél-somogyi kukoricaföldeken címereztem, tizennyolc évesen a szomszéd város hipermarketében ültem a pénztárnál.",
      "Az érettségi évében szerdánként iskola után buszra ültem Kaposvárra, végigdolgoztam egy éjszakai műszakot egy műanyaggyárban, és reggel a második órára visszaértem az iskolába. Csütörtök délután, nagyjából harmincöt óra ébrenlét után feküdtem le aludni.",
    ],
  },
  {
    when: "2015",
    title: "Budapest és a legfiatalabb kolléga",
    paras: [
      "Felvettek egy budapesti egyetem gazdasági karára. Felköltöztem, és dolgoznom kellett, hogy fenntartsam magam: előbb egy gyorsétteremben, aztán gyakornokként egy rendezvényszervező cégnél, alig fél évvel a költözés után pedig egy nemzetközi telekommunikációs vállalat brit piacot támogató csapatában, a cég történetének legfiatalabb főállású munkatársaként.",
    ],
    photos: [{ src: "/images/rolam/multi.webp", alt: "Kardos Bálint szemüvegben, fekete pulóverben, karba tett kézzel, sötét háttér előtt", caption: "Amikor csatlakoztam a nemzetközi vállalathoz", width: 1000, height: 1500 }],
  },
  {
    when: "2016-tól 2018-ig · 21 és 23 éves korom között",
    title: "„Ez az élet?”",
    paras: [
      "A huszonegyedik születésnapom körül megfogalmazódott bennem egy kérdés: most akkor még kétszer annyi ideig, ahány éves vagyok, ezt kell csinálnom? Évente kétszer elmehetek egy rövid pihenésre, és ennyi? Szerettem volna azt hinni, hogy az élet ennél több. 2016-ban, ebben az időszakban voltam az első jógaórámon is.",
      "Tanulni kezdtem: webfejlesztést, keresőoptimalizálást, közösségimédia-marketinget és projektmenedzsmentet. Pár év múlva pedig kiléptem, és szabadúszó online marketing- és projektmenedzserként dolgoztam tovább. Csapatokat vezettem izgalmas projekteken, és szinte bárhonnan dolgozhattam. Elértem az akkori álmomat.",
    ],
    photos: [{ src: "/images/rolam/eloadas.webp", alt: "Kardos Bálint előadást tart egy teremnyi hallgatóságnak", caption: "Előadás közben, a marketinges évek alatt", width: 1000, height: 1244 }],
  },
  {
    when: "2016-tól 2018-ig",
    title: "„Szeretlek, apa”",
    paras: [
      "Édesapámat huszonegy évesen ismertem meg. Kisgyerekkoromban elhagyott, és két évtizedig nem is keresett, ezért az elején sok dühvel fordultam felé. Az első találkozásunkkor az egyik első mondatom az volt: „Remélem, tudod, hogy soha nem foglak apámnak hívni.”",
      "Aztán a kitartó felelősségvállalása, és ahogyan a tetteivel próbálta helyrehozni a hibáit, meggyőzött. Jóban lettünk, és igazi apa és fia kapcsolat lett köztünk. Alig másfél évvel később egyszer munkából hazafelé azzal hívtam fel: „Szeretlek, apa.” Három hónappal később már nem élt: gyomorrákban és annak szövődményeiben hunyt el.",
    ],
    photos: [{ src: "/images/rolam/apa.webp", alt: "Kardos Bálint és édesapja öltönyben, egymást átkarolva egy iskolaudvaron", caption: "Az egyetlen felnőttkori közös fotónk édesapámmal", width: 1000, height: 1121 }],
  },
  {
    when: "2020",
    title: "Az első kiégés",
    paras: [
      "Épp kiköltöztünk volna néhány barátommal Balira, amikor jött a járvány, és elsöpörte a terveinket. Ekkor égtem ki először.",
      "Egyre jobban zavart, hogy a munkám értéke egyetlen dolgon múlik: a megtérülésen. Az volt a dolgom, hogy néhány számot alacsonyabban, néhányat magasabban tartsak egy kijelzőn. Nem éreztem, hogy valódi értéket teremtek, inkább csak pörgettem a fogyasztói társadalmat.",
    ],
  },
  {
    when: "2020-tól",
    title: "Vacsoraestek egy tetőteraszon, aztán a nagykonyha",
    paras: [
      "Egy barátommal kibéreltünk egy belvárosi penthouse-t, saját tetőterasszal. Itt kezdődtek a vacsoraestek, amelyekből később jótékonysági vacsorák lettek: egy kórházban fekvő gyerekeket támogató kampány nagyköveteként, majd az azt követő hónapokban összesen közel másfél millió forintot gyűjtöttünk velük. Ez megnyugtatta a lelkemet, de tartós választ nem adott.",
      "2020 óta foglalkozom egészséges életmóddal, elsősorban táplálkozással. Otthagytam a jól fizető marketingprojekteket, és elmentem szakácsnak. Kevesebb pénz, több és keményebb munka, alig szabadidő, mégis boldogabb voltam, mint addig bármikor. Végigjártam a konyhai ranglétrát a mosogatótól a konyhafőnökig. Néhány évig séfként dolgoztam: öt országban, több mint hatvan eseményen, részben jótékonysági vacsorákon, eddig több mint ezer embernek főztem. Egy idő után viszont azt éreztem: többre vagyok képes.",
    ],
    videos: [
      {
        kind: "instagram",
        id: "Cbrfu9bIG9o",
        title: "Jótékonysági gálavacsora",
        caption: "Jótékonysági gálavacsora a Table Budapestben: az Amigos a Gyerekekért Alapítványnak gyűjtöttünk.",
        url: "https://www.instagram.com/tv/Cbrfu9bIG9o/",
      },
      {
        kind: "youtube",
        id: "yYsfMgttTxo",
        title: "Vacsoraest idegenekkel Milánóban",
        caption: "Milánói vacsoraest idegenekkel: reggel még senkit sem ismertünk, estére tizenhat fős vacsorapartink lett.",
        url: "https://youtu.be/yYsfMgttTxo",
      },
    ],
    photos: [
      { src: "/images/rolam/jotekonysag.webp", alt: "Kardos Bálint az adománygyűjtő kampány nagyköveti oklevelével", caption: "Nagyköveti oklevél: a teljes kampány több mint 11,5 millió forintot gyűjtött a gyerekeknek", width: 1000, height: 1333 },
      { src: "/images/rolam/konyhan-munka.webp", alt: "Kardos Bálint kötényben, munka közben egy étterem konyháján", caption: "Munka közben a konyhán, a Vivina’s-ban", width: 1400, height: 934 },
    ],
  },
  {
    when: "2021-től 2023 elejéig",
    title: "Álmatlan éjszakák és pánik",
    paras: [
      "2021 késő tavaszán, kora nyarán krónikus álmatlanság, inszomnia kezdődött nálam, és vele együtt pánikbetegség. Egészen 2022 tavaszáig velem maradt.",
      "Hogy segítsek magamon, elmentem az első, kifejezetten légzéstechnikai műhelyfoglalkozásomra abban a jógastúdióban, ahová akkoriban jártam. Ezután egy időre el is múlt, de 2022 végén, 2023 elején visszatért.",
      "2023 februárjában kezdtem el gyakorolni az Energy of Consciousness (ECO) technikáit, és ahogy elkezdtem, végleg elmúlt. Azóta sem tért vissza.",
      "Ez az én utam, nem recept. Az alvászavar és a pánikbetegség mögött sokféle ok állhat, ezért ha te is ezzel küzdesz, orvostól vagy pszichológustól is kérj segítséget. Biztosan tudom, milyen, amikor a saját idegrendszered ellened dolgozik.",
    ],
  },
  {
    when: "2010-től 2026-ig",
    title: "Sok minden, és egyetlen dolog",
    paras: [
      "Voltam telefonos értékesítő, kis- és középvállalkozások marketing- és értékesítési vezetője, egy gyerekeket segítő alapítvány kuratóriumi elnöke, privát séf, sofőr és podcaster. Építettem vályogházat Marokkóban, és több országban vigyáztam macskákra, „hivatásszerűen”.",
      "Ha van tankönyvi példája annak, akit mindig elcsábít a következő izgalmas dolog, az én vagyok. Egyetlen kivétellel: 2023 februárja óta minden áldott nap, kihagyás nélkül gyakorlom egy dogma- és vallásmentes önismereti út, az Energy of Consciousness (ECO) módszereit. Ez az egyetlen, amely mellett valóban kitartottam.",
    ],
    note: {
      summary: "Mi az ECO?",
      paras: [
        "Az ECO (Energy of Consciousness) vallás- és dogmamentes önismereti út: gyakorlatok és módszerek sora, amelyekkel a gyakorló a saját tapasztalatán keresztül ismerheti meg jobban önmagát, és tehet rendet az életében és a kapcsolataiban.",
      ],
      link: { href: "https://ecokozosseg.hu", label: "Bővebben: ecokozosseg.hu" },
    },
  },
  {
    when: "2026 nyara",
    title: "Egy mély pont és egy felismerés",
    paras: [
      "Egy szakítás után nagyon mélyre kerültem, annyira, hogy sürgősen beszélgetést kértem az egyik önismereti oktatómtól. Ott vált világossá, ami évek óta érlelődött bennem: semmi nem érdekel igazán, ami nem az emberi tudat fejlődéséről szól. Ezért tudtam kitartani az önismereti gyakorlás mellett, és ezért nem ment sokáig semmi más.",
      "Egy több százalékkal sikeresebb kampánytól nem csillan fel a szemem. Attól viszont igen, ha valaki egy önismereti folyamat végén felismer magában egy mintát, megdolgozik vele, és ettől kedvesebben szól a társához, ki meri mutatni a szeretetét a gyerekeinek, vagy önazonosabban húzza meg a határait. Szerintem ezek tesznek minket tartósan boldogabbá. A több pénz, a szebb autó vagy a két szobával nagyobb ház nem.",
    ],
  },
  {
    when: "2026 ősze",
    title: "Rishikesh: két hónap a forrásnál",
    Art: WindingPath,
    paras: [
      "Ezért minden racionalitást félretéve, szinte teljes anyagi és lelki csődben úgy döntöttem, hogy két hónapra Indiába utazom, egy 500 órás jógaoktatói képzésre. A jóga elvei közeli rokonai annak, amit addig is naponta gyakoroltam; korábban elvégeztem egy életmódorvoslás-alapú életmód-tanácsadói képzést, és 2009 óta meditálok. Minden a helyére került.",
      "Közvetlenül a forrásnál akartam tanulni, és közben megtalálni, ki is vagyok valójában.",
    ],
    photos: [
      { src: "/images/rolam/nitin.webp", alt: "Kardos Bálint fehér ruhában, mellette Nitin, az első pránájáma-oktatója", caption: "Nitinnel, az első pránájáma-oktatómmal, Rishikeshben", width: 1000, height: 1333 },
      { src: "/images/rolam/oklevel-200.webp", alt: "Kardos Bálint az oklevelével, tanáraival és társaival egy falfestmény előtt", caption: (
          <>
            A 200 órás képzés oklevelének átadásán, a <RudraLink>Rudra YogPeeth Yoga Ashramban</RudraLink>. A 300 órás rész oklevelét betegség miatt később, külön vettem át.
          </>
        ), width: 1400, height: 1050 },
    ],
  },

];

/** Amivel ma dolgozom, a ház ajánlási sorrendjében: Tréning, Meditációs Est, Upāya Társaság, és mellettük az ingyenes anyagok. */
const OFFERS: { eyebrow: string; title: string; text: string; href: string; link: string }[] = [
  {
    eyebrow: "Egy teljes nap, Budapesten",
    title: "Bevezető Tréning",
    text: "Bevezetés a Jelenlétbe: egy nap kis csoportban, amelyen megkapod az alapokat egy kíméletes légzéshez, egy kezdőbarát meditációhoz és a mély ellazuláshoz, hogy utána otthon is biztonságosan gyakorolhass.",
    href: "/elo-esemenyek#trening",
    link: "Megnézem a Bevezető Tréninget",
  },
  {
    eyebrow: "Havonta, Budapesten",
    title: "Meditációs Estek",
    text: "Minden hónapban más témával és más meditációval. Jó első lépés, ha előbb személyesen megismernél, és bármikor visszatérhetsz.",
    href: "/elo-esemenyek#nyilt-estek",
    link: "Megnézem a Meditációs Esteket",
  },
  {
    eyebrow: "Rendszeres gyakorlás, online",
    title: "Upāya Társaság",
    text: "Közösség a Skoolon, ahol az Út a Belső Szabadságig programmal lépésről lépésre építjük be a gyakorlást a hétköznapokba.",
    href: "/upaya-tarsasag",
    link: "Megnézem az Upāya Társaságot",
  },
  {
    eyebrow: "Ingyenes",
    title: "Ingyenes anyagok",
    text: "A Jelenlét Alapjai 14 napos levélsorozat, az Életmód-térkép, az ászanatervező és a Tudástár: bármikor elkezdheted, otthon, a saját tempódban.",
    href: "/ingyenes",
    link: "Megnézem az ingyenes anyagokat",
  },
];

const CONVERGE = [
  { from: "A százig számolás tizennégy évesen", to: "a meditáció, amely mindennek a gerince, amit tanítok" },
  { from: "A rishikeshi jógaoktató-képzés", to: "a módszer belső oldala: a jóga nyolc ága, az értékektől a meditációig" },
  { from: "Az életmódorvoslás és az idegtudomány", to: "a módszer külső oldala: az életmódorvoslás hat pillére (táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok és a káros szerek kerülése), mindig a magyarázattal, hogy tudd, mit miért csinálsz" },
  { from: "A vacsoraestek és a közösségszervezés", to: "a Meditációs Estek és a Tréningek, ahol személyesen is találkozunk, és az Upāya Társaság közössége" },
];

/** Az oklevelek képei (kattintásra nagyban nyílnak). A jógaoktatói oklevél a megérkezése után kerül ide. */
const CERTIFICATES = [
  {
    src: "/images/oklevelek/rudra-yogpeeth-200.webp",
    alt: "A Rudra YogPeeth (Rishikesh) oklevele: Bálint Kardos sikeresen elvégezte a 200 órás jógaoktatói képzést, 2026. október 1. és 24. között.",
    label: "Jógaoktató, 200 óra · Rudra YogPeeth, Rishikesh",
    w: 2000,
    h: 1373,
  },
  {
    src: "/images/oklevelek/rudra-yogpeeth-300.webp",
    alt: "A Rudra YogPeeth (Rishikesh) oklevele: Bálint Kardos sikeresen elvégezte a 300 órás jógaoktatói képzést, 2026. november 1. és 28. között.",
    label: "Jógaoktató, 300 óra · Rudra YogPeeth, Rishikesh",
    w: 2000,
    h: 1355,
  },
  {
    src: "/images/oklevelek/lifestyle-medicine-consultant.webp",
    alt: "A LifestylePro Academy tanúsítványa: Kardos Bálint sikeresen teljesítette az életmódorvoslás-alapú életmód-tanácsadó (Lifestyle Medicine Consultant) online képzést, 2026. június 30.",
    label: "Életmódorvoslás-alapú életmód-tanácsadó · LifestylePro Academy, Lifestyle Medicine Consultant",
    w: 2000,
    h: 1414,
  },
];

const LESSONS = [
  "A jóga nem a hajlékonyságról és a tökéletes pózokról szól, hanem a meditációról és a figyelemről.",
  "A „tökéletes” teljesen szubjektív, és folyamatosan változik.",
  "Az idegrendszerem irányítja az életemet. Ha változtatni szeretnék, érdemes ott kezdeni.",
  "A valódi tudatosság gyakorlás közben és a hétköznapok sűrűjében is jelen van.",
  "Az empátia, az őszinteség, a nemet mondás és a határok az egészséges kapcsolatok alapjai.",
  "Az életnek nem az a célja, hogy sikeres legyek, hanem hogy értékes. A siker ennek csak a mellékterméke.",
  "Nem kell feltétel nélkül elhinnem minden gondolatomat és érzésemet. Egyik sem én vagyok, csak néha azonosulok velük.",
  "Senkinél sem vagyok jobb, de nálam sem jobb senki.",
  "Minden az én felelősségem, de nem minden az én hibám.",
  "A fájdalom elkerülhetetlen, a szenvedés választható.",
  "Az aggódás az egyik legrosszabb dolog, amire a képzeletemet használhatom.",
  "Az értékemet nem az eredményeim határozzák meg.",
  "A bátorság nem a félelem hiánya, hanem az, hogy a félelem ellenére is cselekszem.",
  "Ha teli csészével mész a teaházba, a legnagyobb teamester sem tud megitatni.",
  "Mielőtt jót teszel valakivel, kérdezd meg, jó-e az neki.",
  "A chai jó. :)",
];

/** Profiloldal (audit, 5. kör): a fő témája a gráf Person csomópontja (a gyökérelrendezésben). */
const PROFILE_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: absoluteUrl("/rolam"),
  name: "Rólam · Kardos Bálint",
  inLanguage: "hu-HU",
  isPartOf: { "@id": `${absoluteUrl("/")}#website` },
  mainEntity: { "@id": `${absoluteUrl("/")}#balint` },
};

export default function AboutPage() {
  return (
    <main className="py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(PROFILE_LD) }} />
      <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <PageHeader eyebrow="Rólam" title="A nevem Kardos Bálint.">
          <p className="font-serif text-xl text-ink">
            Jógaoktató és életmódorvoslás-alapú életmód-tanácsadó (Lifestyle Medicine Consultant, <LifestyleProLink>LifestylePro</LifestyleProLink>) vagyok. A légzés és a meditáció ősi gyakorlatait tanítom, a jóga
            és a modern életmódorvoslás szemléletét ötvözve.
          </p>
          <p>
            A cél egyszerű: hogy a meditáció a párnán kívül, a hétköznapokban is működjön. Évekig kerestem, hol a helyem, és
            szinte mindent kipróbáltam a gyári műszakoktól az online marketingig. Ez az oldal arról szól, hogyan jutottam el idáig.
          </p>
        </PageHeader>
        <Portrait priority className="max-w-[12rem] sm:max-w-[15rem]" sizes="(min-width: 640px) 240px, 192px" />
      </div>

      <CompassDivider className="my-16" />

      <section data-reveal>
        <SectionTitle eyebrow="Az utam" title="Állomások, amelyek ide vezettek" />
        <ol className="relative mt-12 max-w-3xl border-l border-gold/35 pl-8 sm:pl-10">
          {STATIONS.map(({ when, title, paras, Art, photos, videos, note }) => (
            <li key={title} data-reveal className="relative pb-14 last:pb-0">
              <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rotate-45 border border-gold bg-paper sm:-left-[45px]" aria-hidden />
              <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">{when}</p>
              <div className="mt-2 flex items-start justify-between gap-6">
                <h3 className="text-balance font-serif text-2xl leading-snug text-forest">{title}</h3>
                {Art && <Art className="hidden h-16 w-16 shrink-0 sm:block" />}
              </div>
              <div className="mt-3 space-y-3 text-ink-soft">
                {paras.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
              {note && (
                <details className="group mt-4 max-w-2xl rounded-lg border border-line bg-paper-deep/50 px-4 py-3">
                  <summary className="flex min-h-6 cursor-pointer list-none items-center text-sm text-forest marker:hidden">
                    <span className="underline decoration-gold/50 underline-offset-4">{note.summary}</span>
                    <span className="ml-2 inline-block text-gold-ink transition-transform duration-500 group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <div className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
                    {note.paras.map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                    {note.link && (
                      <p>
                        <a href={note.link.href} target="_blank" rel="noopener" className={linkClass}>
                          {note.link.label}
                        </a>
                      </p>
                    )}
                  </div>
                </details>
              )}
              {videos && (
                <div className="mt-6 grid items-start gap-4 sm:grid-cols-2">
                  {videos.map((v) => (
                    <VideoEmbed key={v.id} video={v} />
                  ))}
                </div>
              )}
              {photos && (
                <div className={`mt-6 grid gap-4 ${photos.length > 1 ? "grid-cols-2" : "max-w-sm"}`}>
                  {photos.map((ph) => {
                    // A fekvő képek a teljes szélességet kapják, hogy ne vágjuk le a szereplőket.
                    const wide = ph.width > ph.height;
                    return (
                    <figure key={ph.src} className={wide && photos.length > 1 ? "col-span-2" : ""}>
                      <Image
                        src={ph.src}
                        alt={ph.alt}
                        width={ph.width}
                        height={ph.height}
                        sizes={wide ? "(min-width: 768px) 720px, 90vw" : "(min-width: 768px) 360px, 45vw"}
                        className={`${wide ? "aspect-[4/3]" : "aspect-[4/5]"} w-full rounded-lg border border-line object-cover`}
                      />
                      <figcaption className="mt-2 text-xs text-ink-soft">{ph.caption}</figcaption>
                    </figure>
                    );
                  })}
                </div>
              )}
            </li>
          ))}
        </ol>

        {/* Középső felhívás: aki a történet után már tudja, hogy kipróbálná, ne kelljen a lap aljáig görgetnie. */}
        <div className="mt-14 max-w-3xl rounded-2xl bg-paper-deep/70 px-6 py-7 sm:px-8">
          <p className="font-serif text-2xl leading-snug text-forest">Ha magadra ismertél, gyakoroljunk együtt.</p>
          <p className="mt-2 leading-relaxed text-ink-soft">
            Mindazt tanítom, ami nekem segített. Kezdd ingyenes eszközökkel otthon, vagy gyere el egy teljes napra, és tanuld
            meg személyesen, velem.
          </p>
          <PathCta className="mt-5" event="rolam-kozep" />
        </div>
      </section>

      <CompassDivider className="my-20" />

      <section data-reveal>
        <SectionTitle eyebrow="Ahol minden összeér" title="Amit ma tanítok, abban összeér a múltam és a jelenem." />
        <p className="mt-4 max-w-2xl text-ink-soft">
          Komoly téma, tudományos alapokon, mégis könnyed hangon. Nem orvosi kezelés és nem vallás. Négyféleképpen
          gyakorolhatsz velem, és mindegyikben benne van az, ami az utamon fontos lett nekem.
        </p>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {OFFERS.map((o) => (
            <li key={o.href} className="flex flex-col rounded-xl border border-line p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">{o.eyebrow}</p>
              <h3 className="mt-2 font-serif text-xl text-forest">{o.title}</h3>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-soft">{o.text}</p>
              <Link href={o.href} className={`${linkClass} mt-3 inline-flex min-h-11 items-center gap-2 self-start`} data-track="rolam-lehetoseg">
                {o.link}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-12 max-w-2xl text-ink-soft">Ezekből az állomásokból lett az, ahogyan tanítok:</p>
        <ul className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {CONVERGE.map(({ from, to }) => (
            <li key={from} className="border-t border-gold/30 pt-4">
              <p className="font-serif text-lg text-forest">{from}</p>
              <p className="mt-1 flex items-start gap-2 text-[15px] text-ink-soft">
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.5} aria-hidden />
                {to}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <CompassDivider className="my-20" />

      <section data-reveal id="miert" className="scroll-mt-24">
        <SectionTitle eyebrow="Miért?" title="Az idegrendszerről és a stresszről" />
        <div className="mt-6 max-w-2xl space-y-4 text-ink-soft">
          <p className="font-serif text-xl text-ink">
            A tartós stressz ma szinte mindannyiunk életének része, és sokszor csak akkor vesszük észre, amikor a
            testünk már jelez.
          </p>
          <p>
            Az Egészségügyi Világszervezet (WHO) szerint 2019-ben világszerte közel egymilliárd ember élt valamilyen
            mentális zavarral, leggyakrabban szorongással vagy depresszióval. A kiégést 2019 óta a betegségek nemzetközi
            osztályozása (BNO-11) is leírja: a munkahelyi krónikus stressz következménye, amelyet nem sikerült jól
            kezelni.
          </p>
          <p>
            A kutatások a tartós stresszt összefüggésbe hozzák a szív- és érrendszeri betegségekkel, a depresszióval és
            a fertőzésekkel szembeni gyengébb ellenállóképességgel is. A hétköznapokban sokan így ismerik: rossz alvás,
            feszült váll és állkapocs, emésztési panaszok, ingerlékenység, szétszórt figyelem, vagy az az érzés, hogy a
            fejünkben soha nincs csend.
          </p>
          <p>
            A jó hír az, hogy az idegrendszer alkalmazkodik, és tanul is. A megnyugvás képessége gyakorlással
            fejleszthető. Erre épül minden, amit tanítok, két irányból.
          </p>
          <p>
            <strong className="font-normal text-forest">Befelé</strong> a testünkkel, a légzésünkkel és a figyelmünkkel
            dolgozunk. Ez a napi gyakorlás, amely segít, hogy stresszhelyzetben is hamarabb visszatalálj a nyugalomhoz.
          </p>
          <p>
            <strong className="font-normal text-forest">Kifelé</strong> az életmódod kerül sorra: a táplálkozás, a mozgás,
            az alvás, a stresszkezelés, a kapcsolataid és a káros szerek kerülése: az életmódorvoslás hat pillére. A nyugalom ugyanis ott marad
            meg tartósan, ahol a hétköznapjaid is támogatják.
          </p>
          <p className="rounded-lg border border-line bg-paper-deep/50 px-4 py-3 text-sm">
            Fontos: amit tanítok, nem orvosi kezelés, és nem helyettesíti azt. Ha diagnosztizált betegséggel élsz vagy
            gyógyszert szedsz, a gyakorlást az orvosi kezelés mellett, azt kiegészítve érdemes végezni.
          </p>
        </div>
      </section>

      <CompassDivider className="my-20" />

      <section data-reveal>
        <SectionTitle eyebrow="A munkám alappillérei" title="Tanulságok Indiából" />
        <p className="mt-4 max-w-2xl text-ink-soft">
          Ezek a gondolatok az én utamat is formálták. Ezek a munkám alappillérei, és ezek mentén tanítok,
          bárhol is találkozunk.
        </p>
        <ol className="mt-10 grid gap-x-10 gap-y-4 md:grid-cols-2">
          {LESSONS.slice(0, 6).map((l, i) => (
            <li key={l} className="flex gap-3 text-ink-soft">
              <span className="w-6 shrink-0 text-right font-serif text-gold-ink">{i + 1}.</span>
              <span>{l}</span>
            </li>
          ))}
        </ol>
        {/* A többi tanulság lenyitható, hogy az oldal rövidebb maradjon. */}
        <details className="group mt-6">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-forest underline decoration-gold/50 underline-offset-4">
            További {LESSONS.length - 6} tanulság
            <span className="text-gold-ink transition-transform duration-500 group-open:rotate-45" aria-hidden>
              +
            </span>
          </summary>
          <ol start={7} className="mt-4 grid gap-x-10 gap-y-4 md:grid-cols-2">
            {LESSONS.slice(6).map((l, i) => (
              <li key={l} className="flex gap-3 text-ink-soft">
                <span className="w-6 shrink-0 text-right font-serif text-gold-ink">{i + 7}.</span>
                <span>{l}</span>
              </li>
            ))}
          </ol>
        </details>
      </section>

      <CompassDivider className="my-20" />

      <section data-reveal className="grid items-start gap-10 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Amiben hiszek" title="Figyeljünk jobban arra, ami tényleg számít." />
          <p className="mt-4 text-ink-soft">
            Szeretném, ha tudatosabbak lennénk, és jobban odafigyelnénk arra, ami tényleg fontos. Például egymásra.
            Hiszem, hogy ez nem nagy fogadalmakkal kezdődik, hanem egy lassú kilégzéssel, egy kedves mondattal, egy
            telefon nélküli reggellel. Napról napra.
          </p>
        </div>
        <GildedCard className="bg-paper-deep/60">
          <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">Végzettségeim</p>
          <ul className="mt-3 space-y-1.5 text-[15px] text-ink-soft">
            <li>
              Életmódorvoslás-alapú életmód-tanácsadó (<LifestyleProLink />, Lifestyle Medicine Consultant)
            </li>
            <li>
              Jógaoktató (RYT-500, <RudraLink>Rudra YogPeeth Yoga Ashram, Rishikesh</RudraLink>)
            </li>
            <li>2009 óta meditálok, és 2023 óta minden nap gyakorlom az Energy of Consciousness (ECO) módszereit</li>
          </ul>
          <CertificateGallery items={CERTIFICATES} />
        </GildedCard>
      </section>

      <CompassDivider className="my-20" />

      <section data-reveal className="text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Ha magadra ismertél</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
          Kezdjük el együtt.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-ink-soft">
          Ha valamelyik történetben magadra ismertél, és szeretnéd, hogy a nyugalmad nyomás alatt is megmaradjon, kezdd az
          ingyenes eszközökkel, vagy gyere el egy egynapos élő Tréningre Budapesten. Szeretettel várlak.
        </p>
        <PathCta className="mt-8" center event="rolam-zaro" />
        {/* A Kapcsolatfelvétel 2026. december 15-től nem külön menüpont (hat menüpontos menü), ezért a Rólam oldal végén is elérhető. */}
        <p className="mt-8 text-sm text-ink-soft">
          Kérdésed van, vagy szívesen írnál nekem?{" "}
          <Link prefetch={false} href="/kapcsolat" className={linkClass} data-track="rolam-kapcsolat">
            Kapcsolatfelvétel
          </Link>
        </p>
      </section>

      <footer className="mt-20 border-t border-line pt-6 text-xs text-ink-soft">
        <p className="uppercase tracking-[0.16em] text-gold-ink">Források</p>
        <ul className="mt-2 space-y-1">
          <li>WHO (2022): World mental health report: transforming mental health for all</li>
          <li>WHO (2019): Burn-out an „occupational phenomenon”: International Classification of Diseases (BNO-11)</li>
          <li>Cohen, S., Janicki-Deverts, D., Miller, G. E. (2007): Psychological Stress and Disease. JAMA, 298(14)</li>
          <li>American College of Lifestyle Medicine: az életmódorvoslás hat pillére</li>
        </ul>
      </footer>
    </main>
  );
}
