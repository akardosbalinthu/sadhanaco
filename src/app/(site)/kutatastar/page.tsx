import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { RESEARCH, RESEARCH_TOPIC_ORDER, RESEARCH_TOPICS, STUDY_TYPES, citationLabel } from "@/data/research";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";

/** Kutatástár (2026. december 13.): az adatlapokon idézett kutatások, azonosítva, a fő eredménnyel és a korlátokkal. */
export const metadata = pageMeta({
  title: "Kutatástár: a légzés, a meditáció és a jóga kutatásai",
  description: `${RESEARCH.length} kutatás, amelyre a Tudástár adatlapjai hivatkoznak: vizsgálattípus, létszám, fő eredmény és korlátok, DOI- vagy PubMed-azonosítóval.`,
  path: "/kutatastar",
});

export default function ResearchPage() {
  const sorted = [...RESEARCH].sort((a, b) => a.authors.localeCompare(b.authors, "hu") || a.year - b.year);
  const strong = RESEARCH.filter((r) => r.type === "metaanalizis" || r.type === "szisztematikus").length;
  const rct = RESEARCH.filter((r) => r.type === "rct").length;
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Kutatástár",
            url: absoluteUrl("/kutatastar"),
            inLanguage: "hu-HU",
            isPartOf: { "@type": "CollectionPage", name: "Tudástár", url: absoluteUrl("/tudastar") },
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Kutatástár">
        <p>
          A Tudástár adatlapjai {RESEARCH.length} kutatásra hivatkoznak. Itt mindegyiket megtalálod azonosítva, a vizsgálat típusával, a
          létszámmal, a fő eredménnyel és azzal, mire nem alkalmas. Egy kis élettani kísérlet és egy sok ezer résztvevős metaanalízis
          nem ugyanannyit nyom a latban: ezért írom ki mindegyiknél.
        </p>
        <p>
          {strong} összefoglaló elemzés (metaanalízis vagy szisztematikus áttekintés) és {rct} randomizált kontrollált vizsgálat van
          köztük. Az adatlapokon a szöveges hivatkozás pontozott aláhúzással ide mutat. Panaszonként rendezve a{" "}
          <Link href="/tudastar/bizonyitekterkep" className={linkClass}>
            bizonyítéktérképen
          </Link>{" "}
          látod őket, a vizsgálatokban használt kérdőíveket pedig a{" "}
          <Link href="/tudastar/meroeszkozok" className={linkClass}>
            Kérdőívek a kutatásokban
          </Link>{" "}
          oldal mutatja be.
        </p>
      </PageHeader>

      <nav aria-label="Témák" className="mt-10 max-w-3xl text-sm">
        <ul className="flex flex-wrap gap-x-6 gap-y-1 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
          {RESEARCH_TOPIC_ORDER.map((t) => (
            <li key={t}>
              <a href={`#${t}`} className={linkClass}>
                {RESEARCH_TOPICS[t]}
              </a>
            </li>
          ))}
          <li>
            <a href="#tipusok" className={linkClass}>
              A vizsgálattípusokról
            </a>
          </li>
        </ul>
      </nav>

      {RESEARCH_TOPIC_ORDER.map((t) => {
        const entries = sorted.filter((r) => r.topic === t);
        if (!entries.length) return null;
        return (
          <section key={t} id={t} aria-labelledby={`tema-${t}`} className="mt-14 scroll-mt-24">
            <h2 id={`tema-${t}`} className="font-serif text-3xl text-forest">
              {RESEARCH_TOPICS[t]}
            </h2>
            <ul className="mt-6 max-w-4xl divide-y divide-line border-y border-line">
              {entries.map((r) => (
                <li key={r.slug} className="py-4">
                  <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <Link href={`/kutatastar/${r.slug}`} className={`${linkClass} font-medium`}>
                      {citationLabel(r)}
                    </Link>
                    <span className="text-xs uppercase tracking-[0.12em] text-gold-ink">{STUDY_TYPES[r.type].label}</span>
                    <span className="text-sm italic text-ink-soft">{r.journal}</span>
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{r.finding}</p>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <section id="tipusok" aria-labelledby="tipusok-cim" className="mt-16 max-w-3xl scroll-mt-24">
        <h2 id="tipusok-cim" className="font-serif text-3xl text-forest">
          A vizsgálattípusokról
        </h2>
        <dl className="mt-6 space-y-3 text-sm leading-relaxed text-ink-soft">
          {Object.values(STUDY_TYPES).map((s) => (
            <div key={s.label}>
              <dt className="inline font-medium text-forest">{s.label}: </dt>
              <dd className="inline">{s.description}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm leading-relaxed text-ink-soft">
          A bizonyítékok súlyozásáról a{" "}
          <Link href="/tudastar/modszertan" className={linkClass}>
            módszertani oldalon
          </Link>{" "}
          írok bővebben.
        </p>
      </section>

      <EncyclopediaFeedback collection="Kutatástár" />
    </main>
  );
}
