import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { GLOSSARY, GLOSSARY_CATEGORIES, GLOSSARY_CATEGORY_ORDER } from "@/data/glossary";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";

/** Fogalomtár (2026. december 13.): az adatlapok szakkifejezései röviden, kategóriák szerint. */
export const metadata = pageMeta({
  title: "Fogalomtár: légzés, meditáció, jóga és idegtudomány",
  description: `${GLOSSARY.length} fogalom röviden és érthetően: vagusideg, HRV, hiperventiláció, pránájáma, szati, tolerancia-ablak és a többi szakkifejezés.`,
  path: "/fogalomtar",
});

const GROUPS = [
  { id: "tudomany", title: "Tudomány" },
  { id: "hagyomany", title: "Hagyomány" },
] as const;

export default function GlossaryPage() {
  const sorted = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term, "hu"));
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "DefinedTermSet",
            name: "Fogalomtár",
            url: absoluteUrl("/fogalomtar"),
            inLanguage: "hu-HU",
            hasDefinedTerm: sorted.map((g) => ({
              "@type": "DefinedTerm",
              name: g.term,
              description: g.short,
              url: absoluteUrl(`/fogalomtar/${g.slug}`),
            })),
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Fogalomtár">
        <p>
          A Tudástár adatlapjai sok szakkifejezést használnak az élettanból, az idegtudományból és a meditációs hagyományokból. Itt
          mindegyiknek rövid, érthető meghatározását találod, és azt is, hol fordul elő. Ahol egy fogalom körül túlzó állítások keringenek,
          külön leírom, mit tudunk róla és mit nem.
        </p>
        <p>Az adatlapokon a fogalom első előfordulása pontozott aláhúzással ide mutat.</p>
      </PageHeader>

      <nav aria-label="Kategóriák" className="mt-10 max-w-3xl text-sm">
        <ul className="flex flex-wrap gap-x-6 gap-y-1 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
          {GLOSSARY_CATEGORY_ORDER.map((c) => (
            <li key={c}>
              <a href={`#${c}`} className={linkClass}>
                {GLOSSARY_CATEGORIES[c].label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {GROUPS.map((group) => (
        <section key={group.id} aria-labelledby={`csoport-${group.id}`} className="mt-14">
          <h2 id={`csoport-${group.id}`} className="font-serif text-3xl text-forest">
            {group.title}
          </h2>
          {GLOSSARY_CATEGORY_ORDER.filter((c) => GLOSSARY_CATEGORIES[c].group === group.id).map((c) => {
            const entries = sorted.filter((g) => g.category === c);
            return (
              <section key={c} id={c} aria-labelledby={`kat-${c}`} className="mt-10 scroll-mt-24">
                <h3 id={`kat-${c}`} className="font-serif text-2xl text-forest">
                  {GLOSSARY_CATEGORIES[c].label}
                </h3>
                <dl className="mt-5 grid max-w-4xl gap-x-10 gap-y-5 sm:grid-cols-2">
                  {entries.map((g) => (
                    <div key={g.slug}>
                      <dt>
                        <Link href={`/fogalomtar/${g.slug}`} className={`${linkClass} font-medium`}>
                          {g.term}
                        </Link>
                        {g.original && <span className="ml-2 text-sm italic text-ink-soft">{g.original}</span>}
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{g.short}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            );
          })}
        </section>
      ))}

      <EncyclopediaFeedback collection="Fogalomtár" />
    </main>
  );
}
