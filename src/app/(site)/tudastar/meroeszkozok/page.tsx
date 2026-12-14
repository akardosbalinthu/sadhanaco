import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { INSTRUMENTS, INSTRUMENT_GROUPS, INSTRUMENT_GROUP_ORDER } from "@/data/instruments";

/** Kérdőívek a kutatásokban (korábban Mérőeszközök kalauza; Tudástár, 2026. december 13.): a kutatásokban használt kérdőívek, pontozás nélkül. */
export const metadata = pageMeta({
  title: "Kérdőívek a kutatásokban: mit mér a PSS, a PSQI, az FFMQ?",
  description: "Mit mér a PSS, a PSQI, a GAD-7 vagy az FFMQ? A meditációs, jóga- és alváskutatások gyakori kérdőívei röviden, pontozás nélkül.",
  path: "/tudastar/meroeszkozok",
});

export default function InstrumentsPage() {
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Kérdőívek a kutatásokban",
            url: absoluteUrl("/tudastar/meroeszkozok"),
            inLanguage: "hu-HU",
            isPartOf: { "@type": "CollectionPage", name: "Tudástár", url: absoluteUrl("/tudastar") },
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Kérdőívek a kutatásokban">
        <p>
          Ha egy kutatás azt írja, hogy a résztvevők „stressze csökkent”, érdemes tudni, mivel mérték. A legtöbbször kérdőívvel: a
          résztvevők a program előtt és után ugyanazokra a kérdésekre válaszolnak. Itt a{" "}
          <Link prefetch={false} href="/kutatastar" className={linkClass}>
            Kutatástár
          </Link>{" "}
          témáiban leggyakrabban használt kérdőíveket mutatom be: mit mérnek, hány kérdésből állnak, és mire figyelj, ha egy
          vizsgálatban találkozol velük.
        </p>
        <p>
          Kérdéseket, pontozást és határértékeket szándékosan nem közlök. A kérdőívek a szerzőik szellemi termékei, és önállóan,
          szakember nélkül kitöltve félrevezetők lehetnek. Egyik sem ad diagnózist.
        </p>
      </PageHeader>

      <nav aria-label="Témák" className="mt-10 flex max-w-4xl flex-wrap gap-2">
        {INSTRUMENT_GROUP_ORDER.map((g) => (
          <a
            key={g}
            href={`#${g}`}
            className="inline-flex min-h-11 items-center rounded-full border border-line px-3.5 text-sm text-ink-soft transition-colors duration-300 hover:border-gold hover:text-forest"
          >
            {INSTRUMENT_GROUPS[g]}
          </a>
        ))}
      </nav>

      {INSTRUMENT_GROUP_ORDER.map((g) => (
        <section key={g} id={g} aria-labelledby={`${g}-cim`} className="mt-14 max-w-4xl scroll-mt-24">
          <h2 id={`${g}-cim`} className="font-serif text-3xl text-forest">
            {INSTRUMENT_GROUPS[g]}
          </h2>
          <div className="mt-6 space-y-6">
            {INSTRUMENTS.filter((i) => i.group === g).map((i) => (
              <article key={i.slug} id={i.slug} aria-labelledby={`${i.slug}-cim`} className="scroll-mt-24 rounded-lg border border-line p-5">
                <h3 id={`${i.slug}-cim`} className="font-serif text-2xl text-forest">
                  {i.abbr} <span className="text-lg text-ink-soft">· {i.hu}</span>
                </h3>
                <p className="mt-0.5 text-sm italic text-ink-soft">{i.name}</p>
                <p className="mt-3 leading-relaxed text-ink">{i.measures}</p>
                <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[9rem_1fr]">
                  <dt className="font-medium text-forest">Kérdések</dt>
                  <dd className="text-ink-soft">{i.items}</dd>
                  <dt className="font-medium text-forest">Időszak</dt>
                  <dd className="text-ink-soft">{i.period}</dd>
                  <dt className="font-medium text-forest">Mire használják?</dt>
                  <dd className="text-ink-soft">{i.use}</dd>
                  {i.note && (
                    <>
                      <dt className="font-medium text-forest">Mire figyelj?</dt>
                      <dd className="text-ink-soft">{i.note}</dd>
                    </>
                  )}
                  <dt className="font-medium text-forest">Forrás</dt>
                  <dd className="text-ink-soft">
                    {i.source.cite}: {i.source.title}. <span className="italic">{i.source.journal}</span>.{" "}
                    {i.source.doi && (
                      <a href={`https://doi.org/${i.source.doi}`} className={linkClass} rel="noopener noreferrer" target="_blank">
                        DOI
                      </a>
                    )}
                    {i.source.pmid && (
                      <>
                        {" · "}
                        <a href={`https://pubmed.ncbi.nlm.nih.gov/${i.source.pmid}/`} className={linkClass} rel="noopener noreferrer" target="_blank">
                          PubMed
                        </a>
                      </>
                    )}
                  </dd>
                </dl>
                {i.related && (
                  <p className="mt-2 text-sm">
                    <Link href={i.related.href} className={`${linkClass} inline-flex min-h-11 items-center`}>
                      Kapcsolódó: {i.related.label}
                    </Link>
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}

      <section aria-labelledby="olvasas" className="mt-14 max-w-3xl">
        <h2 id="olvasas" className="font-serif text-2xl text-forest">
          Hogyan olvasd a kérdőíves eredményeket?
        </h2>
        <div className="mt-4 space-y-3 leading-relaxed text-ink-soft">
          <p>
            A kérdőív azt méri, hogyan éli meg valaki a saját állapotát. Ez értékes, de torzulhat: aki tudja, hogy meditációs programban
            vesz részt, és várja a hatást, hajlamos kedvezőbben válaszolni. Ezért erősebb az a vizsgálat, amelyben aktív
            összehasonlító csoport is van.
          </p>
          <p>
            Egy átlagos változás ritkán jelenti, hogy mindenkinek egyformán segített. A bizonyítékok erősségéről a{" "}
            <Link href="/tudastar/bizonyitekterkep" className={linkClass}>
              Bizonyítéktérkép
            </Link>{" "}
            és a{" "}
            <Link href="/tudastar/modszertan" className={linkClass}>
              Módszertan
            </Link>{" "}
            oldal ad áttekintést.
          </p>
        </div>
      </section>

      <p className="mt-12 max-w-3xl text-sm leading-relaxed text-ink-soft">
        Ha a tüneteid aggasztanak, ne kérdőívvel mérd magad: beszélj háziorvosoddal vagy pszichológussal. Hogy kihez fordulhatsz, a{" "}
        <Link href="/tudastar/segitseg" className={linkClass}>
          Mikor kérj segítséget?
        </Link>{" "}
        oldalon találod.
      </p>
      <EncyclopediaFeedback collection="Kérdőívek a kutatásokban" />
    </main>
  );
}
