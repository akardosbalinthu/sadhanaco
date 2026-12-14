import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { createGlossaryLinker } from "@/components/glossary-text";
import { absoluteUrl, jsonLd, metaDescription, pageMeta } from "@/lib/seo";
import { compassLinks } from "@/data/compass-links";
import { STUDY_TYPES, citationLabel, getResearch } from "@/data/research";
import { ALLERGEN_LABEL, LIFESTYLE_DISCLAIMER, LIFESTYLE_PILLARS, RECIPES, getLifestylePillar, topicsOf } from "@/data/lifestyle";

export const dynamicParams = false;

export function generateStaticParams() {
  return LIFESTYLE_PILLARS.map((p) => ({ pillar: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ pillar: string }> }): Promise<Metadata> {
  const p = getLifestylePillar((await params).pillar);
  if (!p) return {};
  return pageMeta({
    title: `${p.name}: az életmódorvoslás pillére`,
    description: metaDescription(p.tagline, ["Mit mond a kutatás, és hogyan kezdj hozzá kis lépésekkel?", "Mit mond a kutatás, és hol kezdd?"]),
    path: `/eletmodorvoslas/${p.slug}`,
    shareTitle: `${p.name} · Életmódorvoslás`,
  });
}

const h2 = "font-serif text-3xl text-forest";

export default async function PillarPage({ params }: { params: Promise<{ pillar: string }> }) {
  const p = getLifestylePillar((await params).pillar);
  if (!p) notFound();
  const link = createGlossaryLinker();
  const topics = topicsOf(p.id);
  const starters = compassLinks()[p.id];
  const research = p.research.map((s) => getResearch(s)!).filter(Boolean);
  const idx = LIFESTYLE_PILLARS.findIndex((x) => x.id === p.id);
  const next = LIFESTYLE_PILLARS[(idx + 1) % LIFESTYLE_PILLARS.length];
  const url = absoluteUrl(`/eletmodorvoslas/${p.slug}`);

  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "MedicalWebPage",
            name: `${p.name}: az életmódorvoslás pillére`,
            description: p.tagline,
            url,
            inLanguage: "hu-HU",
            audience: { "@type": "PeopleAudience", audienceType: "Laikus érdeklődők" },
            isPartOf: { "@type": "CollectionPage", name: "Az életmódorvoslás hat pillére", url: absoluteUrl("/eletmodorvoslas") },
            ...(p.myths.length
              ? {
                  mainEntity: {
                    "@type": "FAQPage",
                    mainEntity: p.myths.map((m) => ({
                      "@type": "Question",
                      name: m.claim,
                      acceptedAnswer: { "@type": "Answer", text: m.answer },
                    })),
                  },
                }
              : {}),
          }),
        }}
      />
      <article className="max-w-3xl">
        <Link prefetch={false} href="/eletmodorvoslas" className={`${linkClass} inline-flex min-h-11 items-center gap-2 text-sm`}>
          <ArrowLeft className="size-4" aria-hidden /> Az életmódorvoslás hat pillére
        </Link>
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-gold-ink">{idx + 1}. pillér</p>
        <h1 className="mt-2 font-serif text-4xl text-forest sm:text-5xl">{p.name}</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink">{p.tagline}</p>

        <section aria-labelledby="mit-mond" className="mt-10">
          <h2 id="mit-mond" className={h2}>
            Mit mond az életmódorvoslás?
          </h2>
          <div className="mt-4 space-y-4 leading-relaxed text-ink-soft">
            {link(p.intro).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        <section aria-labelledby="ajanlasok" className="mt-12">
          <h2 id="ajanlasok" className={h2}>
            A legfontosabb ajánlások
          </h2>
          <ul className="mt-5 space-y-4">
            {p.recommendations.map((r) => (
              <li key={r.text} className="border-l-2 border-gold/50 pl-4">
                <p className="leading-relaxed text-ink">{r.text}</p>
                <p className="mt-1 text-sm text-ink-soft">Forrás: {r.source}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="temak" className="mt-12">
          <h2 id="temak" className={h2}>
            Témalapok
          </h2>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {topics.map((t) => (
              <li key={t.slug} className="py-4">
                <Link href={`/eletmodorvoslas/${p.slug}/${t.slug}`} className={`${linkClass} font-medium`}>
                  {t.title}
                </Link>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t.short}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="kutatasok" className="mt-12">
          <h2 id="kutatasok" className={h2}>
            A legerősebb kutatások
          </h2>
          <ul className="mt-5 space-y-3">
            {research.map((r) => (
              <li key={r.slug}>
                <Link href={`/kutatastar/${r.slug}`} className={`${linkClass} font-medium`}>
                  {citationLabel(r)}
                </Link>
                <span className="ml-2 text-xs uppercase tracking-[0.12em] text-gold-ink">{STUDY_TYPES[r.type].label}</span>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{r.finding}</p>
              </li>
            ))}
          </ul>
        </section>

        {p.myths.length > 0 && (
          <section aria-labelledby="tevhitek" className="mt-12">
            <h2 id="tevhitek" className={h2}>
              Gyakori tévhitek
            </h2>
            <dl className="mt-5 space-y-5">
              {p.myths.map((m) => (
                <div key={m.claim}>
                  <dt className="font-medium text-forest">„{m.claim}”</dt>
                  <dd className="mt-1 leading-relaxed text-ink-soft">{m.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section aria-labelledby="joga" className="mt-12 rounded-xl border border-line bg-paper-deep/40 p-5 sm:p-7">
          <h2 id="joga" className="font-serif text-2xl text-forest">
            Hogyan kapcsolódik a jógához?
          </h2>
          <div className="mt-3 space-y-3 leading-relaxed text-ink-soft">
            {link(p.yoga).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        {starters.length > 0 && (
          <section aria-labelledby="kezdes" className="mt-12">
            <h2 id="kezdes" className={h2}>
              Ingyenes kezdőlépések a Tudástárból
            </h2>
            <ul className="mt-5 space-y-4">
              {starters.map((s) => (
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

        {p.id === "taplalkozas" && (
          <section aria-labelledby="receptek" className="mt-12">
            <h2 id="receptek" className={h2}>
              Recept-ízelítő
            </h2>
            <p className="mt-3 leading-relaxed text-ink-soft">
              Néhány egyszerű, növényi alapú étel a hétköznapokra. Allergének a recept alján; ételallergia vagy -intolerancia
              esetén mindig az összetevők címkéje az irányadó.
            </p>
            <div className="mt-6 space-y-4">
              {RECIPES.map((r) => (
                <details key={r.slug} id={r.slug} className="group rounded-lg border border-line p-5">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4">
                    <span className="font-serif text-xl text-forest">{r.name}</span>
                    <span className="shrink-0 text-sm text-ink-soft">
                      {r.minutes} perc · {r.serves} adag
                    </span>
                  </summary>
                  <div className="mt-4 grid gap-6 sm:grid-cols-[1fr_1.4fr]">
                    <div>
                      <h3 className="text-sm font-medium text-forest">Hozzávalók</h3>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-soft">
                        {r.ingredients.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-forest">Elkészítés</h3>
                      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-ink-soft">
                        {r.steps.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ol>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-ink">
                    <span className="font-medium">Allergének: </span>
                    {r.allergens.length ? r.allergens.map((a) => ALLERGEN_LABEL[a]).join(", ") : "a fő allergének közül egyik sem"}
                  </p>
                  {r.tip && <p className="mt-1 text-sm text-ink-soft">{r.tip}</p>}
                </details>
              ))}
            </div>
          </section>
        )}

        <p className="mt-14 text-sm leading-relaxed text-ink-soft">{LIFESTYLE_DISCLAIMER}</p>

        <nav aria-label="További pillérek" className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm">
          <Link href="/eletmod-terkep" className={`${linkClass} inline-flex min-h-11 items-center`}>
            Hol tartasz most? Életmód-térkép
          </Link>
          <Link href={`/eletmodorvoslas/${next.slug}`} className={`${linkClass} inline-flex min-h-11 items-center gap-1.5`}>
            Következő pillér: {next.name} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </nav>
      </article>
      <EncyclopediaFeedback collection={`Életmódorvoslás: ${p.name}`} />
    </main>
  );
}
