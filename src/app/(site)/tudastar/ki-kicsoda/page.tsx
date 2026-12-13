import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { PEOPLE, PERSON_FAMILIES, PERSON_FAMILY_ORDER } from "@/data/people";

/** Ki kicsoda (Tudástár, 2026. december 13.): a gyűjteményekben említett tanítók, szerzők és kutatók. */
export const metadata = pageMeta({
  title: "Ki kicsoda: tanítók, szerzők és kutatók",
  description: `${PEOPLE.length} név a jóga, a meditáció és a légzés történetéből: Patandzsalitól Thich Nhat Hanhig és Jon Kabat-Zinnig, röviden és tényszerűen.`,
  path: "/tudastar/ki-kicsoda",
});

export default function PeoplePage() {
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Ki kicsoda",
            url: absoluteUrl("/tudastar/ki-kicsoda"),
            inLanguage: "hu-HU",
            isPartOf: { "@type": "CollectionPage", name: "Tudástár", url: absoluteUrl("/tudastar") },
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Ki kicsoda">
        <p>
          A Tudástár adatlapjai sok tanítót, szerzőt és kutatót említenek. Itt röviden megtalálod, ki volt vagy ki ő, mikor élt, és
          melyik gyakorlathoz vagy szöveghez kötődik a neve.
        </p>
        <p>
          A bemutatás tényszerű: életrajzi alapadatok és a gyakorlathoz fűződő szerep. Nem értékel, és nem tér ki a személyes életre.
          A régebbi korok adatai a hagyományból vagy becslésből származnak.
        </p>
      </PageHeader>

      <nav aria-label="Hagyománycsaládok" className="mt-10 flex max-w-4xl flex-wrap gap-2">
        {PERSON_FAMILY_ORDER.map((f) => (
          <a
            key={f}
            href={`#${f}`}
            className="inline-flex min-h-11 items-center rounded-full border border-line px-3.5 text-sm text-ink-soft transition-colors duration-300 hover:border-gold hover:text-forest"
          >
            {PERSON_FAMILIES[f]}
          </a>
        ))}
      </nav>

      {PERSON_FAMILY_ORDER.map((f) => (
        <section key={f} id={f} aria-labelledby={`${f}-cim`} className="mt-16 max-w-5xl scroll-mt-24">
          <h2 id={`${f}-cim`} className="font-serif text-3xl text-forest">
            {PERSON_FAMILIES[f]}
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {PEOPLE.filter((p) => p.family === f).map((p) => (
              <li key={p.slug} id={p.slug} className="min-w-0 scroll-mt-24 rounded-lg border border-line p-5">
                <h3 className="font-serif text-xl text-forest">{p.name}</h3>
                <p className="mt-0.5 text-sm text-ink-soft">{p.years}</p>
                <p className="mt-2 text-sm font-medium text-ink">{p.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.bio}</p>
                <ul className="mt-2 flex flex-wrap gap-x-4 text-sm">
                  {p.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={`${linkClass} inline-flex min-h-11 items-center`}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="mt-14 max-w-3xl text-sm leading-relaxed text-ink-soft">
        A lista a Tudástárban szereplő gyakorlatokhoz kötődő nevekből válogat, és bővülni fog. Ha pontatlanságot találsz, az oldal
        alján jelezheted.
      </p>
      <EncyclopediaFeedback collection="Ki kicsoda" />
    </main>
  );
}
