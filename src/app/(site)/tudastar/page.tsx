import Link from "next/link";
import { PEOPLE } from "@/data/people";
import { INSTRUMENTS } from "@/data/instruments";
import { READING_LIST } from "@/data/reading-list";
import { YOGA_STYLES } from "@/data/yoga-styles";
import { ArrowRight, BookOpen, Music2, PersonStanding, TriangleAlert, Waves } from "lucide-react";
import { MEDITATIONS } from "@/data/meditations";
import { STATES as MED_STATES, TRADITION_ORDER, TRADITIONS } from "@/data/meditations/taxonomy";
import { BREATHWORKS } from "@/data/breathwork";
import { SCHOOL_ORDER, SCHOOLS, STATES as BREATH_STATES } from "@/data/breathwork/taxonomy";
import { MANTRAS } from "@/data/mantras";
import { ASANAS } from "@/data/asanas";
import { ASANA_COLLECTION, CATEGORIES as ASANA_CATEGORIES, CATEGORY_ORDER as ASANA_CATEGORY_ORDER } from "@/data/asanas/taxonomy";
import { TRADITION_ORDER as MANTRA_TRADITION_ORDER, TRADITIONS as MANTRA_TRADITIONS } from "@/data/mantras/taxonomy";
import { PageHeader, linkClass } from "@/components/ornaments";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { KnowledgeSearch } from "./search";
import { knowledgeItems } from "@/lib/knowledge-index";
import { StartGuide } from "@/components/start-guide";
import { GLOSSARY } from "@/data/glossary";
import { RESEARCH } from "@/data/research";
import { LIFESTYLE_TOPICS } from "@/data/lifestyle";
import { MYTHS } from "@/data/myths";
import { CLASSIC_TEXTS } from "@/data/texts";
import { TIMELINE } from "@/data/timeline";
import { SEATING_MODES, SEATING_PROPS } from "@/data/seating";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { blogIndex } from "@/lib/blog-index";
import { shortSummary } from "@/lib/blog-links";
import { formatPostDate } from "@/lib/blog";

// A „Legfrissebb írásaim” blokk miatt: cikk közzétételekor frissül, egyébként óránként.
export const revalidate = 3600;

export const metadata = pageMeta({
  title: "Tudástár: ászanák, légzés, meditáció, kutatások, eszközök",
  description: `Ingyenes tudástár ${ASANAS.length + BREATHWORKS.length + MEDITATIONS.length + MANTRAS.length} adatlappal (ászanák, légzés, meditáció, mantrák), kutatásokkal, fogalomtárral és eszközökkel, hogy tudd, mit gyakorolsz.`,
  path: "/tudastar",
  shareTitle: "Tudástár · Kardos Bálint",
});

/** Állapothármasok: ugyanarra az élethelyzetre mit kínál a három gyűjtemény. */
const NEEDS = [
  { title: "Feszült vagy, túlpörögtél", breath: "panik", med: "tulporgott", mantra: "tulporgott" },
  { title: "Rágódsz, nem tudsz kikapcsolni", breath: "ragodo", med: "ragodo", mantra: "ragodo" },
  { title: "Fáradt vagy, lemerültél", breath: "faradt", med: "kimerult", mantra: "kimerult" },
] as const;

export default async function KnowledgePage() {
  const posts = (await blogIndex()).slice(0, 3);
  const items = knowledgeItems();

  const collections = [
    {
      id: "asanak",
      href: "/asanak",
      map: "/asanak/csoportok",
      mapLabel: "A csoportok térképe",
      icon: PersonStanding,
      title: ASANA_COLLECTION,
      count: ASANAS.length,
      unit: "ászana",
      groups: ASANA_CATEGORY_ORDER.map((c) => ({ id: c, label: ASANA_CATEGORIES[c].short, href: `/asanak?csoport=${c}` })),
      groupLabel: "csoport",
      text: "A klasszikus meditációs ülésektől a modern állóhelyzeteken, hátrahajlásokon és fordított helyzeteken át a pihenő helyzetekig. Minden testhelyzet vonalas rajzzal, anatómiával, kutatási háttérrel és ellenjavallatokkal.",
    },
    {
      id: "legzestechnikak",
      href: "/legzestechnikak",
      map: "/legzestechnikak/iranyzatok",
      mapLabel: "Az irányzatok térképe",
      icon: Waves,
      title: "A Légzéstechnikák Gyűjteménye",
      count: BREATHWORKS.length,
      unit: "légzéstechnika",
      groups: SCHOOL_ORDER.map((s) => ({ id: s, label: SCHOOLS[s].short, href: `/legzestechnikak?iranyzat=${s}` })),
      groupLabel: "irányzat",
      text: "A klasszikus pránájámától a taoista és harcművészeti légzésen, a klinikai légzésterápiákon át a sportélettanig és a szabadtüdős merülésig. Ritmus, élettani hatás, kiemelt ellenjavallatok, és ahol biztonságos, légzésütemező.",
    },
    {
      id: "meditaciok",
      href: "/meditaciok",
      map: "/meditaciok/hagyomanyok",
      mapLabel: "A hagyományok térképe",
      icon: BookOpen,
      title: "A Meditációk Gyűjteménye",
      count: MEDITATIONS.length,
      unit: "meditációs technika",
      groups: TRADITION_ORDER.map((t) => ({ id: t, label: TRADITIONS[t].short, href: `/meditaciok?hagyomany=${t}` })),
      groupLabel: "hagyomány",
      text: "A páli kánontól a zenen, a tibeti, jógikus, szúfi és keresztény szemlélődő hagyományokon át a modern klinikai programokig. Mit gyakorolnak, honnan ered, mit mond róla a kutatás, és kinek nem való.",
    },
    {
      id: "mantrak",
      href: "/mantrak",
      map: "/mantrak/hagyomanyok",
      mapLabel: "A hagyományok térképe",
      icon: Music2,
      title: "A Mantrák Gyűjteménye",
      count: MANTRAS.length,
      unit: "nyílt mantra",
      groups: MANTRA_TRADITION_ORDER.map((t) => ({ id: t, label: MANTRA_TRADITIONS[t].short, href: `/mantrak?hagyomany=${t}` })),
      groupLabel: "hagyomány",
      text: "Védikus békefohászok, kírtanok, szikh, dzsain és buddhista recitációk. Szöveg, magyar kiejtés, szavankénti jelentés, eredet és kutatások. Csak olyan mantrák, amelyeket a hagyományuk beavatás nélkül is mindenkinek tanít.",
    },
  ];

  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Tudástár",
            url: absoluteUrl("/tudastar"),
            inLanguage: "hu-HU",
            author: { "@id": absoluteUrl("/#balint") },
            hasPart: [
              { "@type": "CollectionPage", name: ASANA_COLLECTION, url: absoluteUrl("/asanak") },
              { "@type": "CollectionPage", name: "A Légzéstechnikák Gyűjteménye", url: absoluteUrl("/legzestechnikak") },
              { "@type": "CollectionPage", name: "A Meditációk Gyűjteménye", url: absoluteUrl("/meditaciok") },
              { "@type": "CollectionPage", name: "A Mantrák Gyűjteménye", url: absoluteUrl("/mantrak") },
            ],
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" title="Tudd, mit gyakorolsz, és miért működik">
        <p>
          Ingyenes, kereshető tudástár a mozgáshoz, a légzéshez és a meditációhoz.{" "}
          {ASANAS.length + BREATHWORKS.length + MEDITATIONS.length + MANTRAS.length} adatlap: {ASANAS.length} ászana rajzzal,{" "}
          {BREATHWORKS.length} légzéstechnika ütemezővel, {MEDITATIONS.length} meditáció és {MANTRAS.length} nyílt mantra. Mindegyiknél
          ott van, honnan ered, hogyan hat, mit mond róla a kutatás, és kinek nem való.
        </p>
        <p>
          Mellettük minden, ami a megértéshez kell: az életmódorvoslás hat pillére, {RESEARCH.length} kutatás összefoglalója a
          Kutatástárban, {GLOSSARY.length} fogalom, a gyakori tévhitek, a klasszikus szövegek és a gyakorlás története. És eszközök,
          amelyekkel még ma elindulhatsz: Életmód-térkép, ászana-gyakorlástervező, napi összeállítás, útmutató az üléshez.
        </p>
        <p>
          Nem kell egyedül eligazodnod. A{" "}
          <a href="#hol-kezdjem" className={linkClass}>
            Hol kezdjem?
          </a>{" "}
          két kérdés után megmutatja, mivel érdemes kezdened. Ez térkép, nem gyakorlási útmutató: segít megérteni, mi mire való,
          és tájékozottan választani.
        </p>
      </PageHeader>

      <section className="mt-12 max-w-5xl rounded-xl border border-line bg-paper-deep/40 p-5 sm:p-7" aria-label="Közös kereső">
        <KnowledgeSearch items={items} />
      </section>

      <StartGuide className="mt-10 max-w-5xl" />

      <section className="mt-16" aria-labelledby="gyujtemenyek">
        <h2 id="gyujtemenyek" className="font-serif text-3xl text-forest">
          A négy gyűjtemény
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {collections.map((c) => (
            <article key={c.id} className="group relative flex min-w-0 flex-col rounded-xl border border-line p-5 transition-colors duration-500 hover:border-gold/60 sm:p-7">
              <c.icon className="h-6 w-6 text-gold-ink" aria-hidden />
              <h3 className="mt-4 font-serif text-2xl leading-snug text-forest">
                <Link href={c.href} className="transition-colors duration-300 after:absolute after:inset-0 after:rounded-xl group-hover:text-gold-ink">
                  {c.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm text-ink-soft">
                {c.count} {c.unit} · {c.groups.length} {c.groupLabel}
              </p>
              <p className="mt-4 leading-relaxed text-ink-soft">{c.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${c.groupLabel}ok`}>
                {c.groups.map((g) => (
                  <li key={g.id}>
                    <Link
                      href={g.href}
                      className="relative z-10 inline-block rounded-full border border-line px-3 py-1 text-sm text-ink-soft transition-colors duration-300 hover:border-gold hover:text-forest"
                    >
                      {g.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="relative z-10 mt-auto flex flex-wrap gap-x-6 gap-y-1 pt-5 text-sm [&>a]:min-h-11 [&>a]:inline-flex [&>a]:items-center">
                <Link href={c.href} className={`${linkClass} inline-flex items-center gap-1.5`}>
                  Böngészés és szűrés <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link href={c.map} className={linkClass}>
                  {c.mapLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16" aria-labelledby="tovabbi-gyujtemenyek">
        <h2 id="tovabbi-gyujtemenyek" className="font-serif text-3xl text-forest">
          További gyűjtemények
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft">A négy gyűjtemény mellett: jógastílusok, az életmód hat pillére, gyakori tévhitek és a hagyományok alapszövegei.</p>
        <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <li className="min-w-0">
            <Link href="/tudastar/jogastilusok" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Jógastílusok</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                {YOGA_STYLES.length} ma tanított stílus: honnan erednek, milyen egy óra, kinek valók; tempó és cél szerinti szűrővel.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/eletmodorvoslas" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Az életmódorvoslás hat pillére</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                Táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok és a káros szerek kerülése: ajánlások, kutatások és{" "}
                {LIFESTYLE_TOPICS.length} témalap apró lépésekkel.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/eletmodorvoslas/ajanlasok" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Hivatalos ajánlások</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                Mennyi mozgás, alvás, zöldség, só és koffein? A WHO, az MDOSZ és a szakmai társaságok ajánlásai egy táblázatban, forrással.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/tevhitek" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Tévhitek: igaz-e, hogy…?</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                {MYTHS.length} gyakori állítás a légzésről, a meditációról és a jógáról, ítélettel és forrásokkal.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/klasszikus-szovegek" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Klasszikus szövegek</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                {CLASSIC_TEXTS.length} alapszöveg kalauza a Jóga-szútráktól a Tao Te Kingig: keletkezés, fejezetek, a rájuk épülő gyakorlatok.
              </span>
            </Link>
          </li>
        </ul>
      </section>

      <section className="mt-16" aria-labelledby="eszkozok">
        <h2 id="eszkozok" className="font-serif text-3xl text-forest">
          Eszközök
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft">Ingyenes segítség a gyakorlás elindításához; regisztráció nélkül.</p>
        <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <li className="min-w-0">
            <Link href="/tudastar/napi-osszeallitas" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Napi összeállítás</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                Mozgás, légzés és meditáció mára, az állapotod és a napszak szerint, kezdőknek való adatlapokból.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/tudastar/ules" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Hogyan ülj meditációhoz?</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                {SEATING_MODES.length} ülésmód és {SEATING_PROPS.length} kellék ízületvédelmi szempontból, panasz szerinti választóval.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/asanak/tervezo" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Ászana-gyakorlástervező</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">Nyolc kérdés alapján egyéni ászanasorozat, a panaszaidat is figyelembe véve.</span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/eletmod-terkep" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Életmód-térkép</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">Háromperces önfelmérés az életmódorvoslás hat pillére mentén, első lépésekkel.</span>
            </Link>
          </li>
        </ul>
      </section>

      <section className="mt-16" aria-labelledby="hatter">
        <h2 id="hatter" className="font-serif text-3xl text-forest">
          Háttér és források
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft">Fogalmak, kutatások, történet, és hogy hogyan készülnek az adatlapok.</p>
        <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <li className="min-w-0">
            <Link href="/fogalomtar" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Fogalomtár</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                {GLOSSARY.length} szakkifejezés röviden: élettan, idegtudomány, kutatásmódszertan és a meditációs hagyományok fogalmai.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/kutatastar" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Kutatástár</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                {RESEARCH.length} idézett kutatás azonosítva: vizsgálattípus, létszám, fő eredmény és korlátok.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/tudastar/bizonyitekterkep" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Bizonyítéktérkép</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                Stressz, szorongás, alvás, vérnyomás, fájdalom: mennyire erős a bizonyíték a meditációra, a jógára és a légzésre.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/tudastar/hagyomanyok" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">A hagyományok kalauza</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                Jóga, buddhizmus, taoizmus és a többi: hagyománycsaládonként minden meditáció, légzéstechnika, mantra, szöveg és fogalom.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/tudastar/ki-kicsoda" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Ki kicsoda</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                {PEOPLE.length} tanító, szerző és kutató röviden: mikor élt, és melyik gyakorlathoz kötődik a neve.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/tudastar/olvasolista" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Magyarul olvasható</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                {READING_LIST.length} magyarul megjelent könyv és ingyenes klasszikus szöveg a meditációról, a jógáról és a légzésről.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/tudastar/idovonal" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Idővonal</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                A meditáció és a légzésgyakorlatok története {TIMELINE.length} eseményben, hagyományonként szűrhetően.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/tudastar/hrv-meres" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">HRV-mérés okosórával</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                Mit mér az óra és a gyűrű, mennyire pontos az EKG-hoz képest, és hogyan olvasd a reggeli számot.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/tudastar/meroeszkozok" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Mérőeszközök kalauza</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                Mit mér a PSS, a PSQI vagy az FFMQ? A kutatásokban használt {INSTRUMENTS.length} kérdőív röviden, pontozás nélkül.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/tudastar/oktatovalasztas" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Oktatói képesítések</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                Mit jelent az RYT-200 vagy az E-RYT, kell-e végzettség a jógaoktatáshoz, és mit kérdezz meg egy oktatótól.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/tudastar/segitseg" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Mikor kérj segítséget?</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
                Segélyvonalak éjjel-nappal, a gyakorlás lehetséges nehézségei, és hogy kihez fordulhatsz.
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link href="/tudastar/modszertan" className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
              <span className="block font-serif text-xl text-forest">Hogyan készülnek az adatlapok?</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">Források, bizonyítékszintek, óvatossági jelölések és biztonsági elvek.</span>
            </Link>
          </li>
        </ul>
      </section>

      <section className="mt-16" aria-labelledby="hol-kezdj">
        <h2 id="hol-kezdj" className="font-serif text-3xl text-forest">
          Ajánló az állapotod szerint
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          Ha egy konkrét állapotból indulsz, a légzés-, a meditáció- és a mantragyűjtemény ajánlója a kezdőknek is biztonságos technikákat teszi előre.
        </p>
        <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {NEEDS.map((n) => (
            <li key={n.title} className="min-w-0 rounded-lg border border-line p-5">
              <h3 className="font-serif text-xl text-forest">{n.title}</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href={`/legzestechnikak?allapot=${n.breath}`} className={linkClass}>
                    Légzés: {BREATH_STATES[n.breath].label}
                  </Link>
                </li>
                <li>
                  <Link href={`/meditaciok?allapot=${n.med}`} className={linkClass}>
                    Meditáció: {MED_STATES[n.med].label}
                  </Link>
                </li>
                <li>
                  <Link href={`/mantrak?allapot=${n.mantra}`} className={linkClass}>
                    Mantra: {MED_STATES[n.mantra].label}
                  </Link>
                </li>
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {posts.length > 0 && (
        <section className="mt-16" aria-labelledby="a-blogon">
          <h2 id="a-blogon" className="font-serif text-3xl text-forest">
            Legfrissebb írásaim a blogon
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
            A cikkekben a hétköznapi helyzetekből indulok ki, és ide, az adatlapokra linkelek.{" "}
            <Link href="/blog" className={linkClass}>
              Az összes írás
            </Link>
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug} className="min-w-0">
                <Link href={`/blog/${p.slug}`} className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60">
                  <span className="block text-xs uppercase tracking-[0.14em] text-gold-ink">{p.published_at ? formatPostDate(p.published_at) : "Blog"}</span>
                  <span className="mt-1 block font-serif text-xl leading-snug text-forest">{p.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-ink-soft">{shortSummary(p.excerpt, 140)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <aside className="mt-16 flex max-w-3xl gap-3 rounded-lg border border-alert/30 bg-paper-deep/50 p-4 text-sm leading-relaxed text-ink-soft">
        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-alert" aria-hidden />
        <p>
          A Tudástár ismeretterjesztő célú, nem orvosi vagy pszichológiai tanács, és nem helyettesíti a képzett tanárt.
          Az intenzív légzéses, légzésvisszatartásos és katarzis-alapú technikák komoly élettani és lelki hatásokat
          válthatnak ki: mielőtt elkezded, olvasd el az adatlap biztonsági részét. Légzésvisszatartást és gyors
          légzést soha ne végezz vízben vagy vezetés közben.
        </p>
      </aside>
      <EncyclopediaFeedback collection={"Tudástár"} />
    </main>
  );
}
