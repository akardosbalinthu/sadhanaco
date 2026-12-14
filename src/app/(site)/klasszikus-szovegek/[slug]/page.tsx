import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { createGlossaryLinker } from "@/components/glossary-text";
import { absoluteUrl, fitTitle, jsonLd, pageMeta } from "@/lib/seo";
import { CLASSIC_TEXTS, TEXT_TRADITIONS, getClassicText } from "@/data/texts";
import { resolveTextRef } from "@/lib/text-links";
import { articleDates } from "@/data/revisions";

export const dynamicParams = false;

export function generateStaticParams() {
  return CLASSIC_TEXTS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = getClassicText((await params).slug);
  if (!t) return {};
  return pageMeta({
    title: fitTitle([`${t.title}: keletkezés, szerkezet, fejezetkalauz`, t.title]),
    description: t.summary.length > 158 ? `${t.summary.slice(0, 155).replace(/\s+\S*$/, "")}…` : t.summary,
    path: `/klasszikus-szovegek/${t.slug}`,
    shareTitle: `${t.title} · Klasszikus szövegek`,
  });
}

const h2 = "font-serif text-2xl text-forest sm:text-3xl";

/** A glosszárium saját bejegyzése a szöveg címére ne linkeljen vissza önmagára feleslegesen. */
const OWN_TERM: Record<string, string> = { "joga-szutrak": "/fogalomtar/joga-szutra", "bhagavad-gita": "/fogalomtar/bhagavad-gita" };

export default async function ClassicTextPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = getClassicText((await params).slug);
  if (!t) notFound();
  const link = createGlossaryLinker(OWN_TERM[t.slug] ? { exclude: OWN_TERM[t.slug] } : {});
  const refs = t.builtOn.map(resolveTextRef);
  const siblings = CLASSIC_TEXTS.filter((x) => x.slug !== t.slug);

  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            ...articleDates("/klasszikus-szovegek"),
            headline: t.title,
            alternativeHeadline: t.international,
            description: t.summary,
            url: absoluteUrl(`/klasszikus-szovegek/${t.slug}`),
            inLanguage: "hu-HU",
            about: { "@type": "Book", name: t.international, author: t.author, inLanguage: t.original.language },
            isPartOf: { "@type": "CollectionPage", name: "Klasszikus szövegek", url: absoluteUrl("/klasszikus-szovegek") },
          }),
        }}
      />
      <article className="max-w-3xl">
        <Link prefetch={false} href="/klasszikus-szovegek" className={`${linkClass} inline-flex min-h-11 items-center gap-2 text-sm`}>
          <ArrowLeft className="size-4" aria-hidden /> Klasszikus szövegek
        </Link>
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-gold-ink">{TEXT_TRADITIONS[t.tradition].label}</p>
        <h1 className="mt-2 font-serif text-4xl text-forest sm:text-5xl">{t.title}</h1>
        <p className="mt-3 text-ink-soft">
          {t.original.text} <span className="text-sm">({t.original.language})</span> · {t.international}
        </p>
        <dl className="mt-4 grid gap-x-6 gap-y-1 text-sm text-ink-soft sm:grid-cols-[auto_1fr]">
          <dt className="font-medium text-forest">Szerző</dt>
          <dd>{t.author}</dd>
          <dt className="font-medium text-forest">Keletkezés</dt>
          <dd>{t.period}</dd>
        </dl>
        <p className="mt-6 text-lg leading-relaxed text-ink">{t.summary}</p>

        <section aria-labelledby="keletkezes" className="mt-10">
          <h2 id="keletkezes" className={h2}>
            Keletkezés és háttér
          </h2>
          <div className="mt-3 space-y-4 leading-relaxed text-ink-soft">
            {link(t.origin).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        <section aria-labelledby="szerkezet" className="mt-10">
          <h2 id="szerkezet" className={h2}>
            Szerkezet
          </h2>
          <p className="mt-3 leading-relaxed text-ink-soft">{link(t.structure)[0]}</p>
        </section>

        <section aria-labelledby="kalauz" className="mt-10">
          <h2 id="kalauz" className={h2}>
            Fejezetkalauz
          </h2>
          <dl className="mt-4 space-y-5">
            {t.chapters.map((c) => (
              <div key={c.title}>
                <dt className="font-serif text-xl text-forest">{c.title}</dt>
                <dd className="mt-1 leading-relaxed text-ink-soft">{link(c.summary)[0]}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="olvasas" className="mt-10 rounded-xl border border-line bg-paper-deep/40 p-5 sm:p-7">
          <h2 id="olvasas" className="font-serif text-2xl text-forest">
            Olvasás közben
          </h2>
          <p className="mt-3 leading-relaxed text-ink-soft">{link(t.reading)[0]}</p>
        </section>

        <section aria-labelledby="ra-epul" className="mt-10">
          <h2 id="ra-epul" className={h2}>
            Mi épül rá a Tudástárban?
          </h2>
          <ul className="mt-4 space-y-3">
            {refs.map((r) => (
              <li key={r.href}>
                <p className="flex flex-wrap items-baseline gap-x-3">
                  <Link href={r.href} className={`${linkClass} inline-flex min-h-11 items-center`}>
                    {r.title}
                  </Link>
                  <span className="text-xs uppercase tracking-[0.12em] text-gold-ink">{r.kind}</span>
                  {r.caution && <span className="text-xs text-ink-soft">({r.caution})</span>}
                </p>
                <p className="text-sm leading-relaxed text-ink-soft">{r.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="kiadasok" className="mt-10">
          <h2 id="kiadasok" className={h2}>
            Ajánlott kiadások
          </h2>
          <ul className="mt-4 space-y-3">
            {t.editions.map((e) => (
              <li key={e.label}>
                <p className="font-medium text-forest">{e.label}</p>
                <p className="text-sm leading-relaxed text-ink-soft">{e.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-12 text-sm leading-relaxed text-ink-soft">
          A kalauz saját összefoglaló, ismeretterjesztő céllal; gyakorlási útmutatót nem ad. A szövegben leírt technikákat a
          kapcsolódó adatlapok óvatossági tudnivalóival együtt olvasd.
        </p>

        <nav aria-labelledby="tovabbi" className="mt-10">
          <h2 id="tovabbi" className="font-serif text-xl text-forest">
            További klasszikus szövegek
          </h2>
          <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
            {siblings.map((s) => (
              <li key={s.slug}>
                <Link href={`/klasszikus-szovegek/${s.slug}`} className={`${linkClass} inline-flex min-h-11 items-center`}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
      <EncyclopediaFeedback collection={`Klasszikus szövegek: ${t.title}`} />
    </main>
  );
}
