import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonSecondary, CompassDivider, CrestMagusok, GildedCard, PageHeader, SectionTitle } from "@/components/ornaments";
import { KindCall, Sprout, WindingPath } from "@/components/illustrations";
import { SkoolCta } from "@/components/skool-cta";
import { Portrait } from "@/components/portrait";

export const metadata = {
  title: "Rólam · Kardos Bálint",
  description:
    "A gyári műszakoktól az online marketingen és a nagykonyhán át Rishikeshig: így lettem jógaoktató és életmódorvoslás-alapú életmód-tanácsadó, és így született a módszerem.",
};

type Photo = { src: string; alt: string; caption: string; width: number; height: number };
type Station = {
  when: string;
  title: string;
  paras: string[];
  Art?: (p: { className?: string }) => React.ReactElement;
  photos?: Photo[];
  note?: { summary: string; paras: string[] };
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
      "Ekkor fordultam a fantáziavilágok felé. Olvastam őket, és éltem is bennük. A fejemben minden főszereplőhöz volt valamilyen viszonyom; én is a világ része voltam.",
      "A Harry Potterrel kezdődött, aztán jött a Warcraft, a Gyűrűk Ura és a Magus, és onnan egyenes út vezetett a világok mélyére. Kamaszként a World of Warcraft online szerepjátékban éreztem először, hogy lehetek nagy, különleges és erős. Szinte mindig mágussal játszottam.",
    ],
  },
  {
    when: "2007 · 12 évesen",
    title: "Százig számolni, a légzésre figyelve",
    paras: [
      "Két kisebbik testvérem tíz és tizenegy évvel fiatalabb nálam, és a korkülönbség miatt sokszor az őrületbe kergettek. Tizenkét évesen rájöttem valamire: ha ilyenkor bemegyek a szobámba, leülök az ágyra, becsukom a szemem, és csak a légzésemre figyelve elszámolok százig, utána megnyugszom, és sokkal kedvesebb tudok lenni velük.",
      "Néhány évvel később kaptam a születésnapomra egy könyvet a buddhizmusról, és meglepve olvastam, hogy amit évek óta csinálok, annak neve van: meditáció. Legalábbis a legegyszerűbb, kezdő változata.",
    ],
  },
  {
    when: "2010-től 2014-ig · 15 és 19 éves korom között",
    title: "Kukoricaföld, pénztár, éjszakai műszak",
    paras: [
      "Tizenöt évesen kezdtem dolgozni: három nyáron át a dél-somogyi kukoricaföldeken címereztem, tizennyolc évesen pedig a szomszéd város hipermarketében ültem a pénztárnál.",
      "Az érettségi évében, mivel angolból már leérettségiztem, csütörtökönként nem volt első órám. Ilyenkor szerdán reggel hatkor keltem, iskola után egy barátom családja megetetett, este hétkor buszra ültem Kaposvárra, végigdolgoztam egy éjszakai műszakot egy műanyaggyárban, és reggel a második órára visszaértem az iskolába. Csütörtök délután, nagyjából harmincöt óra ébrenlét után feküdtem le aludni.",
    ],
  },
  {
    when: "2015",
    title: "Budapest és a legfiatalabb kolléga",
    paras: [
      "Felvettek egy budapesti egyetem gazdasági karára. Felköltöztem, és dolgoznom kellett, hogy fenntartsam magam: előbb egy gyorsétteremben, aztán gyakornokként egy rendezvényszervező cégnél, alig fél évvel a költözés után pedig egy nemzetközi telekommunikációs vállalat brit piacot támogató csapatában, a cég történetének legfiatalabb főállású munkatársaként.",
    ],
  },
  {
    when: "2016-tól 2018-ig · 21 és 23 éves korom között",
    title: "„Ez az élet?”",
    paras: [
      "A huszonegyedik születésnapom körül megfogalmazódott bennem egy kérdés: most akkor még kétszer annyi ideig, ahány éves vagyok, ezt kell csinálnom? Évente kétszer elmehetek egy rövid pihenésre, és ennyi? Szerettem volna azt hinni, hogy az élet ennél több.",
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
      "Egy barátommal kibéreltünk egy elképesztően szép, háromszintes belvárosi penthouse-t, harminc négyzetméteres saját tetőterasszal. Itt kezdődtek a vacsoraestek, amelyekből később jótékonysági vacsorák lettek. Egy kórházban fekvő gyerekeket támogató adománygyűjtő kampány nagyköveteként ezeken a vacsorákon valamivel több mint félmillió forintot gyűjtöttem, amellyel a kampány második legtöbbet gyűjtő nagykövete lettem. A kampányt követő öt hónapban pedig további közel egymillió forintot gyűjtöttünk ugyanilyen vacsorákon. A csúcs egy 2021. márciusi jótékonysági fine dining gálavacsora volt: hét fogás, harmincöt vendég. Ez megnyugtatta a lelkemet, de tartós választ nem adott.",
      "Ezután otthagytam a jól fizető marketingprojekteket, és elmentem szakácsnak. Kevesebb pénz, több és keményebb munka, alig szabadidő, mégis boldogabb voltam, mint addig bármikor. Végigjártam a konyhai ranglétrát a mosogatótól a konyhafőnökig. Néhány év után viszont azt éreztem: többre vagyok képes.",
    ],
    photos: [
      { src: "/images/rolam/jotekonysag.webp", alt: "Kardos Bálint az adománygyűjtő kampány nagyköveti oklevelével", caption: "Nagyköveti oklevél: a teljes kampány több mint 11,5 millió forintot gyűjtött a gyerekeknek", width: 1000, height: 1333 },
      { src: "/images/rolam/konyha.webp", alt: "Kardos Bálint tálal egy jótékonysági gálavacsorán", caption: "2021 márciusa, jótékonysági fine dining gálavacsora: hét fogás, 35 vendég", width: 1000, height: 1333 },
    ],
  },
  {
    when: "2010-től 2026-ig",
    title: "Sok minden, és egyetlen dolog",
    paras: [
      "Dolgoztam a kereskedelemben és telefonos értékesítőként, voltam értékesítéstámogató egy multinál, kis- és középvállalkozások marketing- és értékesítési vezetője, közösségszervező, jótékonysági vacsorák házigazdája, egy gyerekeket segítő alapítvány kuratóriumi elnöke, privát séf, sofőr, raktáros és podcaster, egyszer még szinkronszínésznek is jelentkeztem. Építettem vályogházat Marokkóban, és több országban vigyáztam macskákra, „hivatásszerűen”.",
      "Ha van tankönyvi példája annak, akit mindig elcsábít a következő izgalmas dolog, az én vagyok. Egyetlen kivétellel: három és fél éve minden áldott nap, kihagyás nélkül gyakorlok egy dogma- és vallásmentes önismereti technikát, az ECO-t. Ez az egyetlen, amely mellett valóban kitartottam.",
    ],
    note: {
      summary: "Mi az ECO?",
      paras: [
        "Az ECO (Energy of Consciousness) vallás- és dogmamentes önismereti út: gyakorlatok és módszerek sora, amelyekkel a gyakorló a saját tapasztalatán keresztül ismerheti meg jobban önmagát, és tehet rendet az életében és a kapcsolataiban.",
      ],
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
      "Ezért minden racionalitást félretéve, szinte teljes anyagi és lelki csődben úgy döntöttem, hogy két hónapra Indiába utazom, egy 500 órás jógaoktatói képzésre. A jóga elvei közeli rokonai annak, amit addig is naponta gyakoroltam; korábban elvégeztem egy életmódorvoslás-alapú életmód-tanácsadói képzést, és tizenkét éves korom óta meditálok. Minden a helyére került.",
      "Közvetlenül a forrásnál akartam tanulni, és közben megtalálni, ki is vagyok valójában.",
    ],
    photos: [
      { src: "/images/rolam/nitin.webp", alt: "Kardos Bálint fehér ruhában, mellette Nitin, az első pránájáma-oktatója", caption: "Nitinnel, az első pránájáma-oktatómmal, Rishikeshben", width: 1000, height: 1333 },
      { src: "/images/rolam/oklevel-200.webp", alt: "Kardos Bálint az oklevelével, tanáraival és társaival egy falfestmény előtt", caption: "A 200 órás képzés oklevelének átadásán, a Rudra YogPeeth Yoga Ashramban. A 300 órás rész oklevelét betegség miatt később, külön vettem át.", width: 1400, height: 1050 },
    ],
  },
  {
    when: "2026 ősze · Indiában",
    title: "Egy kedves üzenet",
    Art: KindCall,
    paras: [
      "Indiában bukkantam rá egy amerikai kezdeményezésre, amely meglepetés-telefonhívásokban ad át kedves üzeneteket. Írtam nekik, és megkaptam az engedélyt, hogy magyarul is elindítsam.",
      "Hiszem, hogy egy-egy ilyen üzenettel bearanyozhatjuk egymás napjait. Olyan ritkán mondjuk ki, ami szép, jó és szeretetteljes. Melengeti a szívemet, hogy ezt visszahozhatom az emberek életébe. Így született az Egy Kedves Üzenet.",
    ],
  },

];

const CONVERGE = [
  { from: "A százig számolás tizenkét évesen", to: "a meditáció, amely a Társaság gerince" },
  { from: "A rishikeshi jógaoktató-képzés", to: "a módszer belső oldala: a jóga nyolc ága, az értékektől a meditációig" },
  { from: "Az életmódorvoslás és az idegtudomány", to: "a módszer külső oldala: az életmódorvoslás hat pillére (táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok és a káros szerek kerülése), mindig a magyarázattal, hogy tudd, mit miért csinálsz" },
  { from: "A közösségszervezés", to: "a Nyílt Meditációs Estek, ahol személyesen is találkozunk" },
];

/** Az oklevelek képei (kattintásra nagyban nyílnak). A jógaoktatói oklevél a megérkezése után kerül ide. */
const CERTIFICATES = [
  {
    src: "/images/oklevelek/rudra-yogpeeth-200.webp",
    alt: "A Rudra Yogpeeth (Rishikesh) oklevele: Bálint Kardos sikeresen elvégezte a 200 órás jógaoktatói képzést, 2026. október 1. és 24. között.",
    label: "Jógaoktató, 200 óra · Rudra Yogpeeth, Rishikesh",
    w: 2000,
    h: 1373,
  },
  {
    src: "/images/oklevelek/rudra-yogpeeth-300.webp",
    alt: "A Rudra Yogpeeth (Rishikesh) oklevele: Bálint Kardos sikeresen elvégezte a 300 órás jógaoktatói képzést, 2026. november 1. és 28. között.",
    label: "Jógaoktató, 300 óra · Rudra Yogpeeth, Rishikesh",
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

export default function AboutPage() {
  return (
    <main className="py-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <PageHeader eyebrow="Rólam" title="A nevem Kardos Bálint.">
          <p className="font-serif text-xl text-ink">
            Jógaoktató és életmódorvoslás-alapú életmód-tanácsadó vagyok. A légzés és a meditáció ősi gyakorlatait tanítom, a jóga
            és a modern életmódorvoslás szemével egyszerre.
          </p>
          <p>
            A jóga ősi gyakorlatait az életmódorvoslással ötvözöm. A cél egyszerű: hogy a meditáció a párnán kívül,
            a hétköznapokban is működjön. Abban, ahogy alszol, eszel, mozogsz, és ahogy a többiekhez fordulsz.
          </p>
          <p>
            Évekig kerestem, hol a helyem. Szinte mindent kipróbáltam a gyári műszakoktól a szabadúszó online
            marketingmenedzseri munkáig. Ez az oldal arról szól, hogyan jutottam el idáig.
          </p>
        </PageHeader>
        <Portrait priority className="max-w-[16rem] sm:max-w-xs" sizes="(min-width: 1024px) 320px, 256px" />
      </div>

      <CompassDivider className="my-16" />

      <section data-reveal aria-labelledby="ut">
        <SectionTitle eyebrow="Az utam" title="Állomások, amelyek ide vezettek" />
        <h2 id="ut" className="sr-only">
          Az utam
        </h2>
        <ol className="relative mt-12 max-w-3xl border-l border-gold/35 pl-8 sm:pl-10">
          {STATIONS.map(({ when, title, paras, Art, photos, note }) => (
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
                  <summary className="cursor-pointer list-none text-sm text-forest marker:hidden">
                    <span className="underline decoration-gold/50 underline-offset-4">{note.summary}</span>
                    <span className="ml-2 inline-block text-gold-ink transition-transform duration-500 group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <div className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
                    {note.paras.map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>
                </details>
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
      </section>

      <CompassDivider className="my-20" />

      <section data-reveal>
        <SectionTitle eyebrow="Ahol minden összeér" title="Az Upāya Társaság összeköti a múltamat a jelenemmel." />
        <p className="mt-4 max-w-2xl text-ink-soft">
          Komoly téma, tudományos alapokon, mégis könnyed hangon. Nem orvosi kezelés és nem vallás: egy közös út,
          amelyben összeér minden, ami fontos nekem:
        </p>
        <ul className="mt-10 grid gap-x-10 gap-y-6 md:grid-cols-2">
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
            Magyarországon a szív- és érrendszeri betegségek a leggyakoribb halálokok: a KSH adatai szerint 2024-ben
            több mint 60 000 ember, az összes elhunyt csaknem fele halt meg a keringési rendszer valamelyik betegségében.
            Ezeknek több kockázati tényezője van: a dohányzás, a magas vérnyomás, a mozgásszegény életmód és az
            egészségtelen étkezés mellett a tartós stressz is.
          </p>
          <p>
            A jó hír az, hogy az idegrendszer alkalmazkodik, és tanul is. A megnyugvás képessége gyakorlással
            fejleszthető. Erre épül az Upāya Társaság, két irányból.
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
            Fontos: a Társaság nem orvosi kezelés, és nem helyettesíti azt. Ha diagnosztizált betegséggel élsz vagy
            gyógyszert szedsz, a gyakorlást az orvosi kezelés mellett, azt kiegészítve érdemes végezni.
          </p>
        </div>
      </section>

      <CompassDivider className="my-20" />

      <section data-reveal>
        <SectionTitle eyebrow="A munkám alappillérei" title="Tanulságok Indiából" />
        <p className="mt-4 max-w-2xl text-ink-soft">
          Ezek a gondolatok az én utamat is formálták. Ezek a munkám alappillérei, és ezek mentén vezetem a
          Társaságot is.
        </p>
        <ol className="mt-10 grid gap-x-10 gap-y-4 md:grid-cols-2">
          {LESSONS.map((l, i) => (
            <li key={l} className="flex gap-3 text-ink-soft">
              <span className="w-6 shrink-0 text-right font-serif text-gold-ink">{i + 1}.</span>
              <span>{l}</span>
            </li>
          ))}
        </ol>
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
            <li>Életmódorvoslás-alapú életmód-tanácsadó (LifestylePro Academy, Lifestyle Medicine Consultant)</li>
            <li>Jógaoktató (RYT-500, Rudra YogPeeth Yoga Ashram, Rishikesh)</li>
            <li>12 éves korom óta meditálok, és 3,5 éve minden nap gyakorlom az ECO önismereti technikát</li>
          </ul>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {CERTIFICATES.map((c) => (
              <a key={c.src} href={c.src} target="_blank" rel="noopener" className="group block w-[calc(50%-0.375rem)]" title="Megnyitás nagyban">
                <Image
                  src={c.src}
                  alt={c.alt}
                  width={c.w}
                  height={c.h}
                  sizes="(min-width: 1024px) 220px, 45vw"
                  className="w-full rounded-md border border-line transition-colors duration-500 group-hover:border-gold/60"
                />
                <span className="mt-1.5 block text-xs text-ink-soft">{c.label}</span>
              </a>
            ))}
          </div>
        </GildedCard>
      </section>

      <CompassDivider className="my-20" />

      <section data-reveal className="text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Ha magadra ismertél</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
          Kezdjük el együtt.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-ink-soft">
          Ha valamelyik történetben magadra ismertél, és szeretnéd, hogy a nyugalmad nyomás alatt is megmaradjon, csatlakozz
          az Upāya Társasághoz. Ha előbb személyesen ismerkednél, gyere el egy Nyílt Meditációs Estre. Szeretettel várlak.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <SkoolCta note={false} />
          <Link href="/nyilt-estek" className={buttonSecondary}>
            Közelgő Nyílt Estek
          </Link>
        </div>
      </section>

      <footer className="mt-20 border-t border-line pt-6 text-xs text-ink-soft">
        <p className="uppercase tracking-[0.16em] text-gold-ink">Források</p>
        <ul className="mt-2 space-y-1">
          <li>WHO (2022): World mental health report: transforming mental health for all</li>
          <li>WHO (2019): Burn-out an „occupational phenomenon”: International Classification of Diseases (BNO-11)</li>
          <li>KSH (2025): Halálozások halálokok szerint, 2024</li>
          <li>Cohen, S., Janicki-Deverts, D., Miller, G. E. (2007): Psychological Stress and Disease. JAMA, 298(14)</li>
          <li>American College of Lifestyle Medicine: az életmódorvoslás hat pillére</li>
        </ul>
      </footer>
    </main>
  );
}
