import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { ASANAS, getAsana } from "@/data/asanas";
import { ASHTANGA_ORDER, ASHTANGA_SERIES } from "@/data/asanas/styles";
import { ASHTANGA } from "@/data/asanas/sources";
import { ASANA_COLLECTION, CATEGORIES, CATEGORY_ORDER } from "@/data/asanas/taxonomy";
import { AsanaFigure } from "@/components/asana-figure";
import { DifficultyMeter } from "@/components/difficulty-meter";
import { PageHeader, linkClass } from "@/components/ornaments";
import { pageMeta } from "@/lib/seo";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";

export const metadata = pageMeta({
  title: `A jógapózok csoportjai: álló, ülő, hátrahajló és fordított helyzetek · ${ASANA_COLLECTION}`,
  description: "A jóga testhelyzeteinek kilenc csoportja és az astanga vinjásza sorozatai: mit dolgoztatnak, honnan erednek, és melyik ászana milyen nehéz.",
  path: "/asanak/csoportok",
});

export default function CategoriesPage() {
  return (
    <main className="py-16">
      <PageHeader eyebrow={`Tudástár · ${ASANA_COLLECTION}`} eyebrowHref="/asanak" title="A testhelyzetek csoportjai">
        <p>
          A jógagyakorlás hagyományosan álló helyzetekkel indul, ülő és hajló helyzetekkel folytatódik, és fekvő pihenéssel
          zárul. Itt csoportonként látod, mit dolgoztatnak a testhelyzetek, honnan erednek, és melyik milyen nehéz.
        </p>
      </PageHeader>

      <nav aria-label="Ugrás csoportra" className="mt-10 flex flex-wrap gap-2">
        {CATEGORY_ORDER.map((c) => (
          <a
            key={c}
            href={`#${c}`}
            className="inline-flex min-h-10 items-center rounded-full border border-line px-3.5 text-sm text-ink-soft transition-colors duration-300 hover:border-gold hover:text-forest"
          >
            {CATEGORIES[c].label}
          </a>
        ))}
        <a
          href="#astanga"
          className="inline-flex min-h-10 items-center rounded-full border border-gold/50 px-3.5 text-sm text-gold-ink transition-colors duration-300 hover:border-forest hover:text-forest"
        >
          Az astanga sorozatai
        </a>
      </nav>

      <div className="mt-14 space-y-16">
        {CATEGORY_ORDER.map((c) => {
          const cat = CATEGORIES[c];
          const items = ASANAS.filter((a) => a.category === c);
          return (
            <section key={c} id={c} aria-labelledby={`${c}-cim`} className="scroll-mt-28">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <div className="min-w-0">
                  <h2 id={`${c}-cim`} className="font-serif text-2xl leading-snug text-forest sm:text-3xl">
                    {cat.label}
                  </h2>
                  <p className="mt-4 leading-relaxed text-ink-soft">{cat.description}</p>
                  <Link href={`/asanak?csoport=${c}`} className={`${linkClass} mt-4 inline-block text-sm`}>
                    Szűrés erre a csoportra
                  </Link>
                </div>
                <ul className="divide-y divide-line rounded-lg border border-line">
                  {items.map((a) => (
                    <li key={a.slug}>
                      <Link href={`/asanak/${a.slug}`} className="flex items-center gap-4 px-4 py-2.5 transition-colors duration-300 hover:bg-paper-deep/60">
                        <AsanaFigure pose={a.pose} title={a.name} size="sm" className="h-12 w-16 shrink-0" />
                        <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                          <span className="text-forest">
                            {a.number}. {a.name}
                          </span>
                          <span className="block text-sm text-ink-soft">
                            {a.common && <span className="text-forest">{a.common.join(", ")} · </span>}
                            {a.international}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-3">
                          {a.contraindications.level === "magas" && <TriangleAlert className="h-4 w-4 text-alert" aria-label="Felügyeletet igényel" />}
                          <DifficultyMeter value={a.difficulty} />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>
      <section id="astanga" aria-labelledby="astanga-cim" className="mt-20 scroll-mt-28 space-y-8">
        <div className="max-w-3xl">
          <h2 id="astanga-cim" className="font-serif text-2xl leading-snug text-forest sm:text-3xl">
            Az astanga vinjásza sorozatai
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">
            {ASHTANGA} Itt a sorozatok fő helyzeteit látod a gyakorlási sorrendben, egyszerűsítve: az enciklopédiában szereplő
            ászanákkal, az ismétlődő átmenetek és a kisebb változatok nélkül.
          </p>
        </div>
        {ASHTANGA_ORDER.map((id) => {
          const s = ASHTANGA_SERIES[id];
          return (
            <div key={id} className="rounded-lg border border-line p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-serif text-xl text-forest">{s.label}</h3>
                <Link href={`/asanak?hagyomany=astanga-${id}`} className={`${linkClass} text-sm`}>
                  Megnyitás a keresőben
                </Link>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.description}</p>
              <ol className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-7">
                {s.slugs.map((slug, i) => {
                  const a = getAsana(slug)!;
                  return (
                    <li key={slug}>
                      <Link href={`/asanak/${slug}`} className="block h-full rounded-md p-1.5 text-center transition-colors duration-300 hover:bg-paper-deep/60">
                        <AsanaFigure pose={a.pose} title={a.name} size="sm" className="mx-auto h-14 w-20" />
                        <span className="mt-1 block text-xs leading-snug text-ink-soft [overflow-wrap:anywhere]">
                          {i + 1}. {a.name.replace(/\s*\(.*\)$/, "")}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        })}
      </section>

      <EncyclopediaFeedback collection={`${ASANA_COLLECTION} · csoportok`} />
    </main>
  );
}
