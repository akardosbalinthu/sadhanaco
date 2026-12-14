import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { createGlossaryLinker } from "@/components/glossary-text";
import { absoluteUrl, fitTitle, jsonLd, pageMeta } from "@/lib/seo";
import { resolveMythLink } from "@/lib/myth-links";
import { STUDY_TYPES, citationLabel, getResearch } from "@/data/research";
import { MYTHS, MYTH_CATEGORIES, MYTH_VERDICTS, getMyth } from "@/data/myths";
import { VerdictBadge } from "../verdict";

export const dynamicParams = false;

export function generateStaticParams() {
  return MYTHS.map((m) => ({ slug: m.slug }));
}

const question = (claim: string) => `Igaz-e, hogy ${claim.charAt(0).toLowerCase()}${claim.slice(1)}?`;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = getMyth((await params).slug);
  if (!m) return {};
  const desc = `${MYTH_VERDICTS[m.verdict].label}. ${m.short}`;
  return pageMeta({
    title: fitTitle([question(m.claim), `${question(m.claim).slice(0, 57).replace(/\s+\S*$/, "")}…?`]),
    description: desc.length > 158 ? `${desc.slice(0, 155).replace(/\s+\S*$/, "")}…` : desc,
    path: `/tevhitek/${m.slug}`,
    shareTitle: `${question(m.claim)} · Tévhitek`,
  });
}

export default async function MythPage({ params }: { params: Promise<{ slug: string }> }) {
  const m = getMyth((await params).slug);
  if (!m) notFound();
  const link = createGlossaryLinker();
  const research = m.research.map((s) => getResearch(s)!);
  const links = (m.links ?? []).map(resolveMythLink);
  const siblings = MYTHS.filter((x) => x.category === m.category && x.slug !== m.slug);

  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            url: absoluteUrl(`/tevhitek/${m.slug}`),
            inLanguage: "hu-HU",
            mainEntity: [
              {
                "@type": "Question",
                name: question(m.claim),
                acceptedAnswer: { "@type": "Answer", text: `${MYTH_VERDICTS[m.verdict].label}. ${m.short}` },
              },
            ],
          }),
        }}
      />
      <article className="max-w-3xl">
        <Link prefetch={false} href="/tevhitek" className={`${linkClass} inline-flex min-h-11 items-center gap-2 text-sm`}>
          <ArrowLeft className="size-4" aria-hidden /> Tévhitek
        </Link>
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-gold-ink">Tévhitek · {MYTH_CATEGORIES[m.category]}</p>
        <h1 className="mt-2 font-serif text-3xl text-forest sm:text-4xl">{question(m.claim)}</h1>

        <div className="mt-6 rounded-xl border border-line bg-paper-deep/40 p-5 sm:p-7">
          <p className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-ink-soft">Ítélet:</span>
            <VerdictBadge verdict={m.verdict} />
          </p>
          <p className="mt-3 text-lg leading-relaxed text-ink">{m.short}</p>
        </div>

        <section aria-labelledby="miert" className="mt-10">
          <h2 id="miert" className="font-serif text-2xl text-forest sm:text-3xl">
            Mit mondanak a kutatások?
          </h2>
          <div className="mt-4 space-y-4 leading-relaxed text-ink-soft">
            {link(m.body).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        <section aria-labelledby="forrasok" className="mt-10">
          <h2 id="forrasok" className="font-serif text-2xl text-forest">
            Források
          </h2>
          <ul className="mt-3 space-y-1">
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

        {links.length > 0 && (
          <section aria-labelledby="kapcsolodo" className="mt-10">
            <h2 id="kapcsolodo" className="font-serif text-2xl text-forest">
              Kapcsolódó lapok a Tudástárban
            </h2>
            <ul className="mt-3 space-y-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`${linkClass} inline-flex min-h-11 items-center`}>
                    {l.title}
                  </Link>
                  <span className="ml-2 text-xs uppercase tracking-[0.12em] text-gold-ink">{l.kind}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-12 text-sm leading-relaxed text-ink-soft">
          Az ítélet a mai kutatások állását tükrözi, tájékoztató jellegű, és nem helyettesíti az orvosi tanácsot.
        </p>

        {siblings.length > 0 && (
          <nav aria-labelledby="tovabbi" className="mt-10">
            <h2 id="tovabbi" className="font-serif text-xl text-forest">
              További tévhitek: {MYTH_CATEGORIES[m.category].toLowerCase()}
            </h2>
            <ul className="mt-3 space-y-1">
              {siblings.map((s) => (
                <li key={s.slug}>
                  <Link href={`/tevhitek/${s.slug}`} className={`${linkClass} inline-flex min-h-11 items-center`}>
                    {question(s.claim)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>
      <EncyclopediaFeedback collection={`Tévhitek: ${m.claim}`} />
    </main>
  );
}
