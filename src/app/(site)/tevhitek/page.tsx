import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { MYTHS, MYTH_CATEGORIES, MYTH_CATEGORY_ORDER, MYTH_VERDICTS } from "@/data/myths";
import { VerdictBadge } from "./verdict";

/** Tévhitek (Tudástár, 2026. december 13.): gyakori állítások a légzésről, a meditációról, a jógáról és az életmódról. */
export const metadata = pageMeta({
  title: "Tévhitek: igaz-e, hogy…?",
  description: `${MYTHS.length} gyakori állítás a légzésről, a meditációról, a jógáról és az életmódról, ítélettel és forrásokkal a kutatásokból.`,
  path: "/tevhitek",
});

export default function MythsPage() {
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            name: "Tévhitek: igaz-e, hogy…?",
            url: absoluteUrl("/tevhitek"),
            inLanguage: "hu-HU",
            mainEntity: MYTHS.map((m) => ({
              "@type": "Question",
              name: `Igaz-e, hogy ${m.claim.charAt(0).toLowerCase()}${m.claim.slice(1)}?`,
              acceptedAnswer: { "@type": "Answer", text: `${MYTH_VERDICTS[m.verdict].label}. ${m.short}`, url: absoluteUrl(`/tevhitek/${m.slug}`) },
            })),
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Tévhitek: igaz-e, hogy…?">
        <p>
          A légzésről, a meditációról és a jógáról sok állítás kering, a tudományos hangzásúaktól a hagyományból eredőkig.
          Itt {MYTHS.length} gyakorit vettem sorra: mit mondanak róluk a kutatások, és mennyire biztos, amit tudunk.
        </p>
        <p>Minden ítélet mögött a Kutatástár azonosított forrásai állnak. Új bizonyítéknál az ítélet változhat.</p>
      </PageHeader>

      <dl className="mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
        {Object.entries(MYTH_VERDICTS).map(([k, v]) => (
          <div key={k} className="flex items-start gap-3 text-sm">
            <dt>
              <VerdictBadge verdict={k as keyof typeof MYTH_VERDICTS} />
            </dt>
            <dd className="leading-relaxed text-ink-soft">{v.description}</dd>
          </div>
        ))}
      </dl>

      <nav aria-label="Témák" className="mt-10 max-w-3xl text-sm">
        <ul className="flex flex-wrap gap-x-6 gap-y-1 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
          {MYTH_CATEGORY_ORDER.map((c) => (
            <li key={c}>
              <a href={`#${c}`} className={linkClass}>
                {MYTH_CATEGORIES[c]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {MYTH_CATEGORY_ORDER.map((c) => (
        <section key={c} id={c} aria-labelledby={`tema-${c}`} className="mt-12 scroll-mt-24">
          <h2 id={`tema-${c}`} className="font-serif text-3xl text-forest">
            {MYTH_CATEGORIES[c]}
          </h2>
          <ul className="mt-5 max-w-4xl divide-y divide-line border-y border-line">
            {MYTHS.filter((m) => m.category === c).map((m) => (
              <li key={m.slug} className="py-4">
                <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                  <Link href={`/tevhitek/${m.slug}`} className={`${linkClass} font-medium`}>
                    Igaz-e, hogy {m.claim.charAt(0).toLowerCase() + m.claim.slice(1)}?
                  </Link>
                  <VerdictBadge verdict={m.verdict} />
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{m.short}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="mt-12 max-w-3xl text-sm leading-relaxed text-ink-soft">
        Az ítéletek tájékoztató jellegűek, és nem helyettesítik az orvosi tanácsot. A bizonyítékok súlyozásáról a{" "}
        <Link href="/tudastar/modszertan" className={linkClass}>
          módszertani oldalon
        </Link>{" "}
        írok.
      </p>
      <EncyclopediaFeedback collection="Tévhitek" />
    </main>
  );
}
