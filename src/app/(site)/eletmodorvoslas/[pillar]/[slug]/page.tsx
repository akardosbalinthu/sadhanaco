import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { createGlossaryLinker } from "@/components/glossary-text";
import { absoluteUrl, fitTitle, jsonLd, pageMeta } from "@/lib/seo";
import { resolvePracticeRef } from "@/data/compass-links";
import { EVIDENCE } from "@/data/breathwork/taxonomy";
import { STUDY_TYPES, citationLabel, getResearch } from "@/data/research";
import { LIFESTYLE_DISCLAIMER, LIFESTYLE_TOPICS, getLifestyleTopic, pillarById, topicsOf } from "@/data/lifestyle";

export const dynamicParams = false;

export function generateStaticParams() {
  return LIFESTYLE_TOPICS.map((t) => ({ pillar: pillarById(t.pillar).slug, slug: t.slug }));
}

async function load(params: Promise<{ pillar: string; slug: string }>) {
  const { pillar, slug } = await params;
  const t = getLifestyleTopic(slug);
  if (!t || pillarById(t.pillar).slug !== pillar) return null;
  return { t, p: pillarById(t.pillar) };
}

export async function generateMetadata({ params }: { params: Promise<{ pillar: string; slug: string }> }): Promise<Metadata> {
  const hit = await load(params);
  if (!hit) return {};
  const { t, p } = hit;
  return pageMeta({
    title: fitTitle([`${t.title} · ${p.name}`, t.title]),
    description: t.short.length > 158 ? `${t.short.slice(0, 155).replace(/\s+\S*$/, "")}…` : t.short,
    path: `/eletmodorvoslas/${p.slug}/${t.slug}`,
    shareTitle: `${t.title} · Életmódorvoslás`,
  });
}

const h2 = "font-serif text-2xl text-forest sm:text-3xl";

export default async function TopicPage({ params }: { params: Promise<{ pillar: string; slug: string }> }) {
  const hit = await load(params);
  if (!hit) notFound();
  const { t, p } = hit;
  const link = createGlossaryLinker();
  const practices = (t.practices ?? []).map((r) => resolvePracticeRef(r, `lifestyle/${t.slug}`));
  const research = t.research.map((s) => getResearch(s)!).filter(Boolean);
  const siblings = topicsOf(p.id).filter((x) => x.slug !== t.slug);
  const url = absoluteUrl(`/eletmodorvoslas/${p.slug}/${t.slug}`);

  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "MedicalWebPage",
            name: t.title,
            description: t.short,
            url,
            inLanguage: "hu-HU",
            audience: { "@type": "PeopleAudience", audienceType: "Laikus érdeklődők" },
            isPartOf: { "@type": "MedicalWebPage", name: p.name, url: absoluteUrl(`/eletmodorvoslas/${p.slug}`) },
            citation: research.map((r) => ({
              "@type": "ScholarlyArticle",
              name: r.title,
              datePublished: String(r.year),
              ...(r.doi ? { sameAs: `https://doi.org/${r.doi}` } : {}),
            })),
          }),
        }}
      />
      <article className="max-w-3xl">
        <Link href={`/eletmodorvoslas/${p.slug}`} className={`${linkClass} inline-flex min-h-11 items-center gap-2 text-sm`}>
          <ArrowLeft className="size-4" aria-hidden /> {p.name}
        </Link>
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-gold-ink">Életmódorvoslás · {p.name}</p>
        <h1 className="mt-2 font-serif text-4xl text-forest sm:text-5xl">{t.title}</h1>
        <p className="mt-5 rounded-xl border border-line bg-paper-deep/40 p-5 text-lg leading-relaxed text-ink">{t.short}</p>

        <section aria-labelledby="mit-tudunk" className="mt-10">
          <h2 id="mit-tudunk" className={h2}>
            Mit tudunk?
          </h2>
          <div className="mt-4 space-y-4 leading-relaxed text-ink-soft">
            {link(t.body).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <p className="mt-5 text-sm text-ink-soft">
            <span className="font-medium text-forest">{EVIDENCE[t.evidence].label}.</span> {EVIDENCE[t.evidence].description}
          </p>
        </section>

        <section aria-labelledby="mit-tehetsz" className="mt-12">
          <h2 id="mit-tehetsz" className={h2}>
            Mit tehetsz?
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink">
            {t.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        {t.help && (
          <section aria-labelledby="szakember" className="mt-10 rounded-xl border border-gold/40 p-5 sm:p-7">
            <h2 id="szakember" className="font-serif text-xl text-forest">
              Mikor kérj szakember segítségét?
            </h2>
            <p className="mt-2 leading-relaxed text-ink-soft">{t.help}</p>
          </section>
        )}

        {practices.length > 0 && (
          <section aria-labelledby="gyakorlas" className="mt-12">
            <h2 id="gyakorlas" className={h2}>
              Kapcsolódó gyakorlások a Tudástárból
            </h2>
            <ul className="mt-4 space-y-4">
              {practices.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className={`${linkClass} font-medium`}>
                    {s.title}
                  </Link>
                  <span className="ml-2 text-xs uppercase tracking-[0.12em] text-gold-ink">{s.kind}</span>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.why}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="forrasok" className="mt-12">
          <h2 id="forrasok" className={h2}>
            Források
          </h2>
          <ul className="mt-4 space-y-2">
            {research.map((r) => (
              <li key={r.slug}>
                <Link href={`/kutatastar/${r.slug}`} className={`${linkClass} inline-flex min-h-11 items-center`}>
                  {citationLabel(r)}
                </Link>
                <span className="ml-2 text-sm text-ink-soft">
                  {STUDY_TYPES[r.type].label.toLowerCase()}, {r.journal}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-12 text-sm leading-relaxed text-ink-soft">{LIFESTYLE_DISCLAIMER}</p>

        {siblings.length > 0 && (
          <nav aria-labelledby="tovabbi" className="mt-10">
            <h2 id="tovabbi" className="font-serif text-xl text-forest">
              További témák: {p.name.toLowerCase()}
            </h2>
            <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
              {siblings.map((s) => (
                <li key={s.slug}>
                  <Link href={`/eletmodorvoslas/${p.slug}/${s.slug}`} className={`${linkClass} inline-flex min-h-11 items-center`}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>
      <EncyclopediaFeedback collection={`Életmódorvoslás: ${t.title}`} />
    </main>
  );
}
