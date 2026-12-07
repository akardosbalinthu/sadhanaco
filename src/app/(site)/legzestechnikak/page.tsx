import Link from "next/link";
import { BookOpen, TriangleAlert } from "lucide-react";
import { BREATHWORKS, toCard } from "@/data/breathwork";
import { SCHOOL_ORDER, SCHOOLS } from "@/data/breathwork/taxonomy";
import { PageHeader, linkClass } from "@/components/ornaments";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { BreathworkBrowser } from "./browser";
import { EncyclopediaBasics } from "@/components/encyclopedia-basics";
import { BREATH_BASICS } from "@/data/encyclopedia-basics";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";

export const metadata = pageMeta({
  title: `A Világ Légzéstechnikai Enciklopédiája: ${BREATHWORKS.length} légzéstechnika · Kardos Bálint`,
  description:
    "A pránájámától a klinikai légzésterápiákon és a csikungon át a szabadtüdős merülésig: ritmus, mechanika, élettani hatások, kontraindikációk és légzésütemező.",
  path: "/legzestechnikak",
  shareTitle: "A Világ Légzéstechnikai Enciklopédiája · Kardos Bálint",
});

export default function BreathworkPage() {
  const cards = BREATHWORKS.map(toCard);
  const counts = new Map(SCHOOL_ORDER.map((s) => [s, BREATHWORKS.filter((b) => b.school === s).length]));

  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "A Világ Légzéstechnikai Enciklopédiája",
            url: absoluteUrl("/legzestechnikak"),
            inLanguage: "hu-HU",
            author: { "@id": absoluteUrl("/#balint") },
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: BREATHWORKS.length,
              itemListElement: BREATHWORKS.map((b, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: absoluteUrl(`/legzestechnikak/${b.slug}`),
                name: b.name,
              })),
            },
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="A Világ Légzéstechnikai Enciklopédiája">
        <p>
          {BREATHWORKS.length} légzéstechnika {SCHOOL_ORDER.length} irányzatból, a hatha-jóga ősforrásaitól a klinikai
          légzésterápiákon át a szabadtüdős merülésig. Minden adatlapon megtalálod a technika ritmusát, mechanikáját,
          eredetét, a légzésélettani hatásait, és azt is, kinek nem ajánlott.
        </p>
        <p>
          A légzés a legközvetlenebb kapcsolat a tudatos akarat és az idegrendszer között. Ez a gyűjtemény segít
          megérteni, melyik technika mit csinál a testben, és tájékozottan választani.
        </p>
      </PageHeader>

      <aside className="mt-8 flex max-w-3xl gap-3 rounded-lg border border-alert/30 bg-paper-deep/50 p-4 text-sm leading-relaxed text-ink-soft">
        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-alert" aria-hidden />
        <p>
          Az enciklopédia ismeretterjesztő célú, nem orvosi tanács, és nem helyettesíti a képzett oktatót. A
          légzésvisszatartásos, hiperventillációs és szabadtüdős technikák eszméletvesztést okozhatnak: soha ne gyakorold
          őket vízben, víz közelében vagy járművezetés közben. Szív- és érrendszeri, légúti, neurológiai vagy pszichiátriai
          betegség, illetve várandósság esetén előbb egyeztess orvosoddal.
        </p>
      </aside>

      <EncyclopediaBasics {...BREATH_BASICS} />

      <div className="mt-14">
        <BreathworkBrowser cards={cards} />
      </div>

      <section className="mt-20" aria-labelledby="iranyzatok">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Áttekintés</p>
            <h2 id="iranyzatok" className="mt-2 font-serif text-3xl text-forest">
              Az irányzatok
            </h2>
          </div>
          <Link href="/legzestechnikak/iranyzatok" className={`${linkClass} inline-flex items-center gap-1.5`}>
            <BookOpen className="h-4 w-4" aria-hidden /> Az irányzatok részletes térképe
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SCHOOL_ORDER.map((s) => (
            <li key={s}>
              <Link
                href={`/legzestechnikak/iranyzatok#${s}`}
                className="flex h-full items-baseline gap-3 rounded-lg border border-line p-4 transition-colors duration-500 hover:border-gold/60"
              >
                <span className="font-serif text-2xl text-gold-ink">{SCHOOLS[s].letter}</span>
                <span>
                  <span className="block text-forest">{SCHOOLS[s].label}</span>
                  <span className="text-sm text-ink-soft">{counts.get(s)} technika</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-16 max-w-3xl text-sm text-ink-soft">
        A meditációs hagyományokról külön gyűjtemény szól:{" "}
        <Link href="/meditaciok" className={linkClass}>
          A Világ Meditációs Enciklopédiája
        </Link>
        .
      </p>
      <EncyclopediaFeedback collection={"A Világ Légzéstechnikai Enciklopédiája"} />
    </main>
  );
}
