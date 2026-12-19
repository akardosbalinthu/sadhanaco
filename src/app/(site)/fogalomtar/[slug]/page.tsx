import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { GlossaryCategory } from "@/types/glossary";
import { ArrowLeft } from "lucide-react";
import { GLOSSARY, GLOSSARY_CATEGORIES, getGlossaryEntry } from "@/data/glossary";
import { EVIDENCE } from "@/data/breathwork/taxonomy";
import { createGlossaryLinker } from "@/components/glossary-text";
import { linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { glossaryUsage } from "@/lib/glossary-usage";
import { absoluteUrl, fitTitle, jsonLd, metaDescription, pageMeta } from "@/lib/seo";

export const dynamicParams = false;

/** A böngészőcím témakör-kiegészítése fogalomkategóriánként. */
const TITLE_CONTEXT: Record<GlossaryCategory, string> = {
  elettan: "az élettanban",
  idegtudomany: "az idegtudományban",
  pszichologia: "a pszichológiában",
  kutatas: "a kutatásmódszertanban",
  anatomia: "az anatómiában",
  eletmod: "az életmódorvoslásban",
  joga: "a jóga hagyományában",
  buddhista: "a buddhista hagyományban",
  taoista: "a taoista hagyományban",
  abrahami: "a zsidó, a keresztény és a szúfi hagyományban",
  "dzsain-szikh": "a dzsain és a szikh hagyományban",
};

export function generateStaticParams() {
  return GLOSSARY.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = getGlossaryEntry((await params).slug);
  if (!g) return {};
  return pageMeta({
    // A témakör a címben is (audit, 2026. december 14.): a rövid fogalomcím mellé kontextus kerül, 60 karakterig.
    title: fitTitle([
      `${g.term}: jelentése és háttere ${TITLE_CONTEXT[g.category]}`,
      `${g.term}: jelentése ${TITLE_CONTEXT[g.category]}`,
      `${g.term}: jelentése és háttere`,
      g.term,
    ]),
    description: metaDescription(g.short, ["Jelentése, háttere és kapcsolódó adatlapjai a Tudástár Fogalomtárában.", "Jelentése és háttere a Tudástár Fogalomtárában.", "A Tudástár Fogalomtárából."]),
    path: `/fogalomtar/${g.slug}`,
    shareTitle: `${g.term} · Fogalomtár`,
  });
}

const USAGE_LIMIT = 12;

export default async function GlossaryEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGlossaryEntry((await params).slug);
  if (!g) notFound();
  const gl = createGlossaryLinker({ exclude: `/fogalomtar/${g.slug}` });
  const related = g.related.map(getGlossaryEntry).filter((r) => r !== undefined);
  const uses = glossaryUsage().get(g.slug) ?? [];
  const shown = uses.slice(0, USAGE_LIMIT);
  const category = GLOSSARY_CATEGORIES[g.category];

  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "DefinedTerm",
            name: g.term,
            ...(g.original ? { alternateName: [g.original, ...g.synonyms] } : g.synonyms.length ? { alternateName: g.synonyms } : {}),
            description: g.short,
            url: absoluteUrl(`/fogalomtar/${g.slug}`),
            inLanguage: "hu-HU",
            inDefinedTermSet: { "@type": "DefinedTermSet", name: "Fogalomtár", url: absoluteUrl("/fogalomtar") },
          }),
        }}
      />
      <article className="max-w-3xl">
        <Link prefetch={false} href="/fogalomtar" className={`${linkClass} inline-flex min-h-11 items-center gap-2 text-sm`}>
          <ArrowLeft className="size-4" aria-hidden /> Fogalomtár
        </Link>
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-gold-ink">{category.label}</p>
        <h1 className="mt-2 font-serif text-4xl text-forest sm:text-5xl">{g.term}</h1>
        {(g.original || g.synonyms.length > 0) && (
          <p className="mt-3 text-ink-soft">
            {g.original && <span className="italic">{g.original}</span>}
            {g.original && g.synonyms.length > 0 && " · "}
            {g.synonyms.length > 0 && <span>Más néven: {g.synonyms.join(", ")}</span>}
          </p>
        )}
        <p className="mt-8 text-lg leading-relaxed text-ink">{g.short}</p>

        <div className="mt-8 space-y-4 leading-relaxed text-ink-soft">
          {gl(g.body).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {g.known && (
          <section aria-labelledby="mit-tudunk" className="mt-10 rounded-xl border border-line bg-paper-deep/40 p-5 sm:p-7">
            <h2 id="mit-tudunk" className="font-serif text-2xl text-forest">
              Mit tudunk és mit nem?
            </h2>
            <div className="mt-3 space-y-3 leading-relaxed text-ink-soft">
              {gl(g.known).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {g.evidence && (
              <p className="mt-4 text-sm text-ink-soft">
                <span className="font-medium text-forest">{EVIDENCE[g.evidence].label}.</span> {EVIDENCE[g.evidence].description}
              </p>
            )}
          </section>
        )}
        {!g.known && g.evidence && (
          <p className="mt-8 text-sm text-ink-soft">
            <span className="font-medium text-forest">{EVIDENCE[g.evidence].label}.</span> {EVIDENCE[g.evidence].description}
          </p>
        )}

        {related.length > 0 && (
          <section aria-labelledby="rokon" className="mt-12">
            <h2 id="rokon" className="font-serif text-2xl text-forest">
              Rokon fogalmak
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/fogalomtar/${r.slug}`} className={`${linkClass} inline-flex min-h-11 items-center`}>
                    {r.term}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {shown.length > 0 && (
          <section aria-labelledby="hol" className="mt-12">
            <h2 id="hol" className="font-serif text-2xl text-forest">
              Hol fordul elő a Tudástárban?
            </h2>
            <ul className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-2">
              {shown.map((u) => (
                <li key={u.href}>
                  <Link href={u.href} className={`${linkClass} inline-flex min-h-11 items-center`}>
                    {u.name}
                  </Link>
                  <span className="ml-2 text-xs text-ink-soft">{u.collection}</span>
                </li>
              ))}
            </ul>
            {uses.length > shown.length && <p className="mt-3 text-sm text-ink-soft">És még {uses.length - shown.length} további adatlapon.</p>}
          </section>
        )}

        <p className="mt-12 text-sm leading-relaxed text-ink-soft">
          A szócikk tájékoztató jellegű, nem orvosi tanács és nem gyakorlási útmutató. Ha egészségi panaszod van, előbb beszélj
          orvosoddal.
        </p>
      </article>
      <EncyclopediaFeedback collection={`Fogalomtár: ${g.term}`} />
    </main>
  );
}
