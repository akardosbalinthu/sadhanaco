import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { absoluteUrl, jsonLd, nameParts, pageMeta } from "@/lib/seo";
import { CAUTION } from "@/data/breathwork/taxonomy";
import { MUDRAS, MUDRA_KINDS, MUDRA_KIND_ORDER } from "@/data/mudras";

/** Mudrák és bandhák (Tudástár, 2026. december 13.). */
export const metadata = pageMeta({
  title: "Mudrák és bandhák: kéztartások, pecsétek és zárak",
  description: `${MUDRAS.length} mudrá és bandha a jóga és a buddhizmus hagyományából: eredet, szöveges forrás, élettani háttér és óvatosság.`,
  path: "/mudrak",
});

export default function MudrasPage() {
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Mudrák és bandhák",
            url: absoluteUrl("/mudrak"),
            inLanguage: "hu-HU",
            isPartOf: { "@type": "CollectionPage", name: "Tudástár", url: absoluteUrl("/tudastar") },
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Mudrák és bandhák">
        <p>
          A mudrá pecsétet, gesztust jelent: kéztartás, tekintet vagy testtartás, amelyet a jóga és a buddhizmus hagyománya
          jelentéssel ruház fel. A bandha zár: izomösszehúzás a medencében, a hasban vagy a torokban, amelyet a hatha-jóga a
          légzőgyakorlatokkal kapcsol össze.
        </p>
        <p>
          Itt {MUDRAS.length} tételt találsz az eredetükkel, a szöveges forrásukkal, azzal, amit az élettanuk alapján tudunk, és
          az óvatossági tudnivalókkal. A legtöbb mudrára nincs kutatás, és ezt minden adatlapon jelzem. A bandhák nyomásfokozó
          hatásúak: ezeknél végrehajtási útmutatót nem adok, mert tanárral tanulandók.
        </p>
      </PageHeader>

      <nav aria-label="Csoportok" className="mt-10 max-w-3xl text-sm">
        <ul className="flex flex-wrap gap-x-6 gap-y-1 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
          {MUDRA_KIND_ORDER.map((k) => (
            <li key={k}>
              <a href={`#${k}`} className={linkClass}>
                {MUDRA_KINDS[k].label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {MUDRA_KIND_ORDER.map((k) => (
        <section key={k} id={k} aria-labelledby={`csoport-${k}`} className="mt-12 scroll-mt-24">
          <h2 id={`csoport-${k}`} className="font-serif text-3xl text-forest">
            {MUDRA_KINDS[k].label}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft">{MUDRA_KINDS[k].description}</p>
          <ul className="mt-5 max-w-4xl divide-y divide-line border-y border-line">
            {MUDRAS.filter((m) => m.kind === k).map((m) => {
              const { base, paren } = nameParts(m.name);
              return (
                <li key={m.slug} className="py-4">
                  <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <Link href={`/mudrak/${m.slug}`} className={`${linkClass} font-medium`}>
                      {base}
                    </Link>
                    {paren && <span className="text-sm text-ink-soft">{paren}</span>}
                    {m.contraindications.level !== "alap" && (
                      <span className="text-xs uppercase tracking-[0.12em] text-gold-ink">{CAUTION[m.contraindications.level].label}</span>
                    )}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{m.summary}</p>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <p className="mt-12 max-w-3xl text-sm leading-relaxed text-ink-soft">
        Az adatlapok ismeretterjesztő jellegűek, nem adnak lépésről lépésre vezetett gyakorlást, és nem helyettesítik a tanárt vagy
        az orvosi tanácsot. Az óvatossági szintekről a{" "}
        <Link href="/tudastar/modszertan" className={linkClass}>
          módszertani oldalon
        </Link>{" "}
        írok.
      </p>
      <EncyclopediaFeedback collection="Mudrák és bandhák" />
    </main>
  );
}
