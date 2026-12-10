import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { ASANAS, getAsana } from "@/data/asanas";
import { SEQUENCES, SEQUENCE_GROUPS, SEQUENCE_GROUP_ORDER } from "@/data/asanas/styles";
import { ASHTANGA } from "@/data/asanas/sources";
import { ASANA_COLLECTION, CATEGORIES, CATEGORY_ORDER } from "@/data/asanas/taxonomy";
import { AsanaFigure } from "@/components/asana-figure";
import { DifficultyMeter } from "@/components/difficulty-meter";
import { PageHeader, linkClass } from "@/components/ornaments";
import { pageMeta } from "@/lib/seo";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";

export const metadata = pageMeta({
  title: "A jógapózok csoportjai: álló, ülő, hátrahajló, fordított",
  description: "A jóga testhelyzeteinek kilenc csoportja, az astanga vinjásza sorozatai és a hatha nevezetes sorozatai: mit dolgoztatnak, honnan erednek, és melyik ászana milyen nehéz.",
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
          href="#sorozatok"
          className="inline-flex min-h-10 items-center rounded-full border border-gold/50 px-3.5 text-sm text-gold-ink transition-colors duration-300 hover:border-forest hover:text-forest"
        >
          Nevezetes sorozatok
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
                        <AsanaFigure pose={a.pose} title={a.name} size="xs" className="h-12 w-16 shrink-0" />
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
      <section id="sorozatok" aria-labelledby="sorozatok-cim" className="mt-20 scroll-mt-28 space-y-8">
        <div className="max-w-3xl">
          <h2 id="sorozatok-cim" className="font-serif text-2xl leading-snug text-forest sm:text-3xl">
            Nevezetes sorozatok
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Itt a sorozatok helyzeteit látod sorrendben, egyszerűsítve: az enciklopédiában szereplő ászanákkal, az ismétlődő
            átmenetek és a kisebb változatok nélkül. A sorozatok áttekintést adnak, nem gyakorlási útmutatót; a haladó sorozatokat
            tapasztalt tanár vezetésével tanulják.
          </p>
        </div>
        {SEQUENCE_GROUP_ORDER.map((g) => (
          <div key={g} id={g} className="scroll-mt-28 space-y-6">
            <h3 className="font-serif text-xl text-forest sm:text-2xl">{SEQUENCE_GROUPS[g].label}</h3>
            {g === "astanga" && <p className="max-w-3xl text-sm leading-relaxed text-ink-soft">{ASHTANGA}</p>}
            {SEQUENCE_GROUPS[g].order.map((id) => {
              const s = SEQUENCES[id];
              return (
                <div key={id} id={id} className="relative scroll-mt-28 rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h4 className="font-serif text-lg text-forest">{s.label}</h4>
                    <Link href={`/asanak?sorozat=${id}`} className={`${linkClass} text-sm after:absolute after:inset-0 after:rounded-lg`}>
                      Megnyitás a keresőben
                    </Link>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.description}</p>
                  {s.note && <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.note}</p>}
                  <ol className="relative z-10 mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-7">
                    {s.slugs.map((slug, i) => {
                      const a = getAsana(slug)!;
                      return (
                        <li key={slug}>
                          <Link href={`/asanak/${slug}`} className="block h-full rounded-md p-1.5 text-center transition-colors duration-300 hover:bg-paper-deep/60">
                            <AsanaFigure pose={a.pose} title={a.name} size="xs" className="mx-auto h-14 w-20" />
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
          </div>
        ))}
      </section>

      <EncyclopediaFeedback collection={`${ASANA_COLLECTION} · csoportok`} />
    </main>
  );
}
