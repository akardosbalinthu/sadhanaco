import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { RESEARCH, RESEARCH_TOPICS, STUDY_TYPES, citationLabel, getResearch } from "@/data/research";
import { RESEARCH_SUBJECTS } from "@/data/research/subjects";
import { linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { researchUsage } from "@/lib/glossary-usage";
import { absoluteUrl, fitTitle, jsonLd, metaDescription, pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return RESEARCH.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const r = getResearch((await params).slug);
  if (!r) return {};
  return pageMeta({
    // A cím elején a téma (audit, 5. kör): erre keresnek, nem a szerzőre.
    title: fitTitle(
      RESEARCH_SUBJECTS[r.slug]
        ? [
            `${RESEARCH_SUBJECTS[r.slug]}: ${citationLabel(r)}`,
            `${RESEARCH_SUBJECTS[r.slug]}: ${r.authors.split(/[ ,]/)[0]} (${r.year})`,
            `${RESEARCH_SUBJECTS[r.slug]} (${r.year})`,
          ]
        : [`${citationLabel(r)}: ${STUDY_TYPES[r.type].label.toLowerCase()}`, citationLabel(r)],
    ),
    description: metaDescription(r.finding, [`${STUDY_TYPES[r.type].label}, ${r.year}: módszer, eredmény és korlátok magyarul.`, `${STUDY_TYPES[r.type].label}, ${r.year}, magyar összefoglaló.`, `${STUDY_TYPES[r.type].label}, ${r.year}.`]),
    path: `/kutatastar/${r.slug}`,
    shareTitle: `${citationLabel(r)} · Kutatástár`,
  });
}

export default async function ResearchEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  const r = getResearch((await params).slug);
  if (!r) notFound();
  const uses = researchUsage().get(r.slug) ?? [];
  const type = STUDY_TYPES[r.type];
  const rows: [string, React.ReactNode][] = [
    ["Vizsgálattípus", type.label],
    ...(r.n ? ([["Létszám", r.n]] as [string, React.ReactNode][]) : []),
    ["Megjelent", `${r.journal}, ${r.year}`],
    ...(r.doi
      ? ([
          [
            "DOI",
            <a key="doi" href={`https://doi.org/${r.doi}`} className={`${linkClass} break-all`} rel="noopener noreferrer" target="_blank">
              {r.doi}
            </a>,
          ],
        ] as [string, React.ReactNode][])
      : []),
    ...(r.pmid
      ? ([
          [
            "PubMed",
            <a key="pm" href={`https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/`} className={linkClass} rel="noopener noreferrer" target="_blank">
              {r.pmid}
            </a>,
          ],
        ] as [string, React.ReactNode][])
      : []),
  ];

  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "ScholarlyArticle",
            headline: r.title,
            datePublished: String(r.year),
            isPartOf: { "@type": "Periodical", name: r.journal },
            ...(r.doi ? { sameAs: `https://doi.org/${r.doi}` } : {}),
            url: absoluteUrl(`/kutatastar/${r.slug}`),
          }),
        }}
      />
      <article className="max-w-3xl">
        <Link prefetch={false} href="/kutatastar" className={`${linkClass} inline-flex min-h-11 items-center gap-2 text-sm`}>
          <ArrowLeft className="size-4" aria-hidden /> Kutatástár
        </Link>
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-gold-ink">
          {RESEARCH_TOPICS[r.topic]} · {type.label}
        </p>
        <h1 className="mt-2 font-serif text-4xl text-forest sm:text-5xl">{citationLabel(r)}</h1>
        <p className="mt-3 text-ink-soft" lang="en">
          {r.title}
        </p>

        <section aria-labelledby="eredmeny" className="mt-10">
          <h2 id="eredmeny" className="font-serif text-2xl text-forest">
            Mit találtak?
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-ink">{r.finding}</p>
        </section>

        <section aria-labelledby="korlatok" className="mt-8 rounded-xl border border-line bg-paper-deep/40 p-5 sm:p-7">
          <h2 id="korlatok" className="font-serif text-2xl text-forest">
            Mire nem alkalmas?
          </h2>
          <p className="mt-3 leading-relaxed text-ink-soft">{r.limits}</p>
        </section>

        <dl className="mt-10 grid gap-x-6 gap-y-3 rounded-lg border border-line p-5 sm:grid-cols-[9rem_1fr]">
          {rows.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-sm font-medium text-forest">{k}</dt>
              <dd className="text-ink-soft">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-ink-soft">{type.description}</p>

        {uses.length > 0 && (
          <section aria-labelledby="hol" className="mt-12">
            <h2 id="hol" className="font-serif text-2xl text-forest">
              Melyik adatlap hivatkozik rá?
            </h2>
            <ul className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-2">
              {uses.map((u) => (
                <li key={u.href}>
                  <Link href={u.href} className={`${linkClass} inline-flex min-h-11 items-center`}>
                    {u.name}
                  </Link>
                  <span className="ml-2 text-xs text-ink-soft">{u.collection}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-12 text-sm leading-relaxed text-ink-soft">
          Az összefoglaló a közlemény kivonata alapján készült, tájékoztató jellegű, nem orvosi tanács. Egyetlen vizsgálat
          eredménye ritkán általánosítható; a részletekért olvasd el az eredeti közleményt.
        </p>
      </article>
      <EncyclopediaFeedback collection={`Kutatástár: ${citationLabel(r)}`} />
    </main>
  );
}
