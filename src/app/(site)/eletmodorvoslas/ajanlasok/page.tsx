import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { LIFESTYLE_DISCLAIMER, LIFESTYLE_PILLARS } from "@/data/lifestyle";
import { GUIDELINES, GUIDELINES_CHECKED } from "@/data/lifestyle/guidelines";

/** Hivatalos ajánlások egy helyen (Tudástár, 2026. december 13.). */
export const metadata = pageMeta({
  title: "Hivatalos életmód-ajánlások egy táblázatban",
  description:
    "Mennyi mozgás, alvás, zöldség, só, cukor és koffein? A WHO, az MDOSZ, az EFSA és az alvásorvosi társaságok ajánlásai forrással, korosztályonként.",
  path: "/eletmodorvoslas/ajanlasok",
});

const checked = new Date(GUIDELINES_CHECKED).toLocaleDateString("hu-HU", { year: "numeric", month: "long", day: "numeric" });

export default function GuidelinesPage() {
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Hivatalos életmód-ajánlások",
            url: absoluteUrl("/eletmodorvoslas/ajanlasok"),
            inLanguage: "hu-HU",
            isPartOf: { "@type": "CollectionPage", name: "Az életmódorvoslás hat pillére", url: absoluteUrl("/eletmodorvoslas") },
          }),
        }}
      />
      <PageHeader eyebrow="Az életmódorvoslás hat pillére" eyebrowHref="/eletmodorvoslas" title="Hivatalos életmód-ajánlások">
        <p>
          Egy helyen a nemzetközi és a hazai szakmai szervezetek számszerű ajánlásai: mennyi mozgás, alvás, zöldség, só, cukor
          és koffein ajánlott, korosztályonként. Minden sor mellett ott a forrás és az évszám, hogy utánanézhess.
        </p>
        <p>
          Az ajánlások egészséges népességre szólnak. Ha betegséged van, gyógyszert szedsz vagy várandós vagy, a saját helyzetedre
          vonatkozó tanácsot az orvosodtól kérd.
        </p>
      </PageHeader>

      <nav aria-label="Pillérek" className="mt-10 max-w-3xl text-sm">
        <ul className="flex flex-wrap gap-x-6 gap-y-1 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
          {LIFESTYLE_PILLARS.filter((p) => GUIDELINES.some((g) => g.pillar === p.id)).map((p) => (
            <li key={p.id}>
              <a href={`#${p.slug}`} className={linkClass}>
                {p.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {LIFESTYLE_PILLARS.map((p) => {
        const rows = GUIDELINES.filter((g) => g.pillar === p.id);
        if (rows.length === 0) return null;
        return (
          <section key={p.id} id={p.slug} aria-labelledby={`cim-${p.slug}`} className="mt-12 max-w-5xl scroll-mt-24">
            <h2 id={`cim-${p.slug}`} className="font-serif text-2xl text-forest">
              {p.name}
            </h2>
            <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Ajánlások táblázat, oldalra görgethető">
              <table className="w-full min-w-[40rem] text-left text-sm">
                <caption className="sr-only">Hivatalos ajánlások: {p.name}</caption>
                <thead>
                  <tr className="border-b border-forest/20 text-forest">
                    <th scope="col" className="w-40 py-2 pr-4 font-medium">
                      Kinek?
                    </th>
                    <th scope="col" className="py-2 pr-4 font-medium">
                      Ajánlás
                    </th>
                    <th scope="col" className="w-64 py-2 font-medium">
                      Forrás
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((g) => (
                    <tr key={g.text} className="border-b border-forest/10 align-top">
                      <td className="py-3 pr-4 text-ink-soft">{g.audience}</td>
                      <td className="py-3 pr-4 leading-relaxed text-ink">{g.text}</td>
                      <td className="py-3 text-ink-soft">
                        {g.url ? (
                          <a href={g.url} className={`${linkClass} inline-flex min-h-6 items-center`} rel="noopener noreferrer" target="_blank">
                            {g.source}
                          </a>
                        ) : (
                          g.source
                        )}{" "}
                        ({g.year})
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm">
              <Link href={`/eletmodorvoslas/${p.slug}`} className={`${linkClass} inline-flex min-h-11 items-center`}>
                Bővebben a pillérről: {p.name}
              </Link>
            </p>
          </section>
        );
      })}

      <section aria-labelledby="hasznalat" className="mt-14 max-w-3xl">
        <h2 id="hasznalat" className="font-serif text-2xl text-forest">
          Hogyan olvasd a táblázatot?
        </h2>
        <div className="mt-4 space-y-3 leading-relaxed text-ink-soft">
          <p>
            Az ajánlások népességi szintű célok: a kutatások alapján azt mutatják, mi szolgálja a legtöbb ember egészségét. Nem kell
            egyik napról a másikra elérni őket; a kiindulóponthoz képest minden kis javulás számít.
          </p>
          <p>
            Az egyes szervezetek számai kissé eltérhetnek (például a zöldség- és gyümölcsfogyasztásnál a WHO és az Okostányér), mert
            más népességre és más időpontban készültek. Az ajánlásokat időnként felülvizsgálják; a táblázatot legutóbb {checked}{" "}
            néztem át.
          </p>
          <p>
            Ha tudni szeretnéd, melyik pillérben van most a legtöbb lehetőséged, töltsd ki az{" "}
            <Link href="/eletmod-terkep" className={linkClass}>
              Életmód-térképet
            </Link>
            .
          </p>
        </div>
      </section>

      <p className="mt-12 max-w-3xl text-sm leading-relaxed text-ink-soft">{LIFESTYLE_DISCLAIMER}</p>
      <EncyclopediaFeedback collection="Életmódorvoslás: hivatalos ajánlások" />
    </main>
  );
}
