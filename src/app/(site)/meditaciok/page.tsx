import Link from "next/link";
import { BookOpen, TriangleAlert } from "lucide-react";
import { MEDITATIONS, toCard } from "@/data/meditations";
import { TRADITION_ORDER, TRADITIONS } from "@/data/meditations/taxonomy";
import { PageHeader, linkClass } from "@/components/ornaments";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { EncyclopediaBrowser } from "./browser";
import { EncyclopediaBasics } from "@/components/encyclopedia-basics";
import { MEDITATION_BASICS } from "@/data/encyclopedia-basics";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";

export const metadata = pageMeta({
  title: "A Világ Meditációs Enciklopédiája: 118 technika, 13 hagyomány · Kardos Bálint",
  description:
    "A théravádától a zenen, a tibeti és jógikus hagyományokon át a modern klinikai módszerekig: eredet, módszer, élettani hatások és biztonsági szempontok.",
  path: "/meditaciok",
  shareTitle: "A Világ Meditációs Enciklopédiája · Kardos Bálint",
});

export default function EncyclopediaPage() {
  const cards = MEDITATIONS.map(toCard);
  const counts = new Map(TRADITION_ORDER.map((t) => [t, MEDITATIONS.filter((m) => m.tradition === t).length]));

  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "A Világ Meditációs Enciklopédiája",
            url: absoluteUrl("/meditaciok"),
            inLanguage: "hu-HU",
            author: { "@id": absoluteUrl("/#balint") },
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: MEDITATIONS.length,
              itemListElement: MEDITATIONS.map((m, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: absoluteUrl(`/meditaciok/${m.slug}`),
                name: m.name,
              })),
            },
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="A Világ Meditációs Enciklopédiája">
        <p>
          {MEDITATIONS.length} meditációs technika {TRADITION_ORDER.length} hagyományból, a páli kánontól a modern klinikai
          protokollokig. Minden adatlapon megtalálod a technika eredetét, módszertani szerkezetét, a mai kutatások
          szerinti élettani hatásait, és azt is, kinek nem ajánlott.
        </p>
        <p>
          Ez egy térkép, nem gyakorlási útmutató. Segít eligazodni, megérteni, mi mire való, és tájékozottan
          választani tanárt vagy irányt.
        </p>
      </PageHeader>

      <aside className="mt-8 flex max-w-3xl gap-3 rounded-lg border border-alert/30 bg-paper-deep/50 p-4 text-sm leading-relaxed text-ink-soft">
        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-alert" aria-hidden />
        <p>
          Az enciklopédia ismeretterjesztő célú, nem orvosi vagy pszichológiai tanács, és nem helyettesíti a képzett
          tanárt. Az intenzív légzéses, katarzis-alapú és elvonulásos technikák komoly élettani és lelki hatásokat
          válthatnak ki: mielőtt elkezded, olvasd el az adatlap biztonsági részét, és kétség esetén egyeztess orvosoddal.
        </p>
      </aside>

      <EncyclopediaBasics {...MEDITATION_BASICS} />

      <div className="mt-14">
        <EncyclopediaBrowser cards={cards} />
      </div>

      <section className="mt-20" aria-labelledby="hagyomanyok">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Áttekintés</p>
            <h2 id="hagyomanyok" className="mt-2 font-serif text-3xl text-forest">
              A hagyományvonalak
            </h2>
          </div>
          <Link href="/meditaciok/hagyomanyok" className={`${linkClass} inline-flex items-center gap-1.5`}>
            <BookOpen className="h-4 w-4" aria-hidden /> A hagyományok részletes térképe
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TRADITION_ORDER.map((t) => (
            <li key={t}>
              <Link
                href={`/meditaciok/hagyomanyok#${t}`}
                className="flex h-full items-baseline gap-3 rounded-lg border border-line p-4 transition-colors duration-500 hover:border-gold/60"
              >
                <span className="font-serif text-2xl text-gold-ink">{TRADITIONS[t].letter}</span>
                <span>
                  <span className="block text-forest">{TRADITIONS[t].label}</span>
                  <span className="text-sm text-ink-soft">{counts.get(t)} technika</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <EncyclopediaFeedback collection={"A Világ Meditációs Enciklopédiája"} />
    </main>
  );
}
