import Link from "next/link";
import { ArrowRight, BookOpen, TriangleAlert } from "lucide-react";
import { ASANAS, toAsanaCard } from "@/data/asanas";
import { ASANA_COLLECTION, CATEGORIES, CATEGORY_ORDER } from "@/data/asanas/taxonomy";
import { PageHeader, linkClass } from "@/components/ornaments";
import { AsanaFigure } from "@/components/asana-figure";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { AsanaBrowser } from "./browser";
import { EncyclopediaBasics } from "@/components/encyclopedia-basics";
import { ASANA_BASICS } from "@/data/encyclopedia-basics";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";

export const metadata = pageMeta({
  title: `${ASANA_COLLECTION}: ${ASANAS.length} jógapóz rajzzal, anatómiával · Kardos Bálint`,
  description:
    "A hegytől a lótuszülésig: a jóga testhelyzetei vonalas illusztrációval, anatómiával, történettel, kutatási háttérrel és azzal, kinek nem ajánlott.",
  path: "/asanak",
  shareTitle: `${ASANA_COLLECTION} · Kardos Bálint`,
});

export default function AsanasPage() {
  const cards = ASANAS.map(toAsanaCard);
  const counts = new Map(CATEGORY_ORDER.map((c) => [c, ASANAS.filter((a) => a.category === c).length]));

  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: ASANA_COLLECTION,
            url: absoluteUrl("/asanak"),
            inLanguage: "hu-HU",
            author: { "@id": absoluteUrl("/#balint") },
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: ASANAS.length,
              itemListElement: ASANAS.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/asanak/${a.slug}`), name: a.name })),
            },
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title={ASANA_COLLECTION}>
        <p>
          {ASANAS.length} jógapóz {CATEGORY_ORDER.length} csoportban, a klasszikus meditációs ülésektől a modern
          állóhelyzeteken át a fordított helyzetekig. Minden adatlapon rajz mutatja a testhelyzetet, és megtalálod az
          anatómiáját, az eredetét, a kutatási hátterét, és azt is, kinek nem ajánlott.
        </p>
        <p>
          A jógában a mozgás készíti elő a légzést, a légzés a meditációt. Ez a gyűjtemény az első lépcsőhöz ad
          térképet: megmutatja, melyik testhelyzet mit csinál a testben.
        </p>
      </PageHeader>

      <div className="mt-8 flex gap-3 overflow-x-auto pb-1" aria-hidden>
        {["tadasana", "vrksasana", "virabhadrasana-2", "adho-mukha-svanasana", "sukhasana", "setu-bandha-sarvangasana", "savasana"].map((s) => {
          const a = ASANAS.find((x) => x.slug === s);
          return a ? <AsanaFigure key={s} pose={a.pose} title={a.name} size="sm" className="h-20 w-24 shrink-0 sm:h-24 sm:w-28" /> : null;
        })}
      </div>

      <aside className="mt-8 flex max-w-3xl gap-3 rounded-lg border border-alert/30 bg-paper-deep/50 p-4 text-sm leading-relaxed text-ink-soft">
        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-alert" aria-hidden />
        <p>
          Az enciklopédia ismeretterjesztő célú, nem orvosi tanács, és nem helyettesíti a képzett oktatót. Az adatlapok a
          testhelyzeteket mutatják be, nem vezetett gyakorlások. Sérülés, gerinc- vagy ízületi betegség, magas vérnyomás,
          zöldhályog vagy várandósság esetén előbb egyeztess orvosoddal; a fordított és a haladó helyzeteket tanártól tanuld.
        </p>
      </aside>

      <Link
        href="/asanak/tervezo"
        className="group mt-8 flex max-w-3xl items-center justify-between gap-4 rounded-lg border border-gold/50 bg-paper p-5 transition-colors duration-500 hover:border-forest"
      >
        <span>
          <span className="block text-xs uppercase tracking-[0.18em] text-gold-ink">Újdonság · ingyenes</span>
          <span className="mt-1 block font-serif text-xl text-forest">Ászana-gyakorlástervező</span>
          <span className="mt-1 block text-[15px] leading-relaxed text-ink-soft">
            Nyolc rövid kérdés a szintedről, az idődről és a célodról, és összeállítom az egyéni ászanasorodat, rajzokkal.
          </span>
        </span>
        <ArrowRight className="h-5 w-5 shrink-0 text-gold-ink transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
      </Link>

      <EncyclopediaBasics {...ASANA_BASICS} />

      <div className="mt-14">
        <AsanaBrowser cards={cards} />
      </div>

      <section className="mt-20" aria-labelledby="csoportok">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Áttekintés</p>
            <h2 id="csoportok" className="mt-2 font-serif text-3xl text-forest">
              A testhelyzetek csoportjai
            </h2>
          </div>
          <Link href="/asanak/csoportok" className={`${linkClass} inline-flex items-center gap-1.5`}>
            <BookOpen className="h-4 w-4" aria-hidden /> A csoportok részletes térképe
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_ORDER.map((c) => (
            <li key={c}>
              <Link
                href={`/asanak/csoportok#${c}`}
                className="flex h-full items-baseline justify-between gap-3 rounded-lg border border-line p-4 transition-colors duration-500 hover:border-gold/60"
              >
                <span className="text-forest">{CATEGORIES[c].label}</span>
                <span className="text-sm text-ink-soft">{counts.get(c)} ászana</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-16 max-w-3xl text-sm text-ink-soft">
        A jóga következő lépcsőiről külön gyűjtemény szól:{" "}
        <Link href="/legzestechnikak" className={linkClass}>
          A Világ Légzéstechnikai Enciklopédiája
        </Link>{" "}
        és{" "}
        <Link href="/meditaciok" className={linkClass}>
          A Világ Meditációs Enciklopédiája
        </Link>
        .
      </p>
      <EncyclopediaFeedback collection={ASANA_COLLECTION} />
    </main>
  );
}
