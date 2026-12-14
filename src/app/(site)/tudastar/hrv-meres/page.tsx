import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { createGlossaryLinker } from "@/components/glossary-text";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { HRV_GUIDE } from "@/data/hrv-guide";
import { articleDates } from "@/data/revisions";

/** HRV-mérés útmutató (Tudástár, 2026. december 13.): okosóra, okosgyűrű, pontosság, értelmezés. */
export const metadata = pageMeta({
  title: "HRV-mérés okosórával és gyűrűvel: mit mér, mennyire pontos?",
  description:
    "Hogyan méri az okosóra és a gyűrű a HRV-t, mennyire pontos az EKG-hoz képest, és hogyan érdemes olvasni a reggeli számot.",
  path: "/tudastar/hrv-meres",
});

export default function HrvGuidePage() {
  const link = createGlossaryLinker();
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            ...articleDates("/tudastar/hrv-meres"),
            headline: "HRV-mérés okosórával és gyűrűvel",
            url: absoluteUrl("/tudastar/hrv-meres"),
            inLanguage: "hu-HU",
            isPartOf: { "@type": "CollectionPage", name: "Tudástár", url: absoluteUrl("/tudastar") },
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="HRV-mérés okosórával és gyűrűvel">
        <p>
          Egyre több óra és gyűrű mutat reggelente egy HRV-számot. Itt összefoglalom, mit mérnek valójában, mennyire pontosak az
          orvosi méréshez képest, és hogyan érdemes olvasni az értéket. Márkát nem ajánlok, és vásárlási tanácsot sem adok.
        </p>
      </PageHeader>

      <nav aria-label="Tartalom" className="mt-10 max-w-3xl text-sm">
        <ul className="flex flex-wrap gap-x-6 gap-y-1 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
          {HRV_GUIDE.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={linkClass}>
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-6 max-w-3xl">
        {HRV_GUIDE.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-cim`} className="mt-12 scroll-mt-24">
            <h2 id={`${s.id}-cim`} className="font-serif text-2xl text-forest">
              {s.title}
            </h2>
            <div className="mt-4 space-y-3 leading-relaxed text-ink-soft">
              {link(s.body).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        ))}

        <section aria-labelledby="tovabb" className="mt-12 rounded-xl border border-line bg-paper-deep/40 p-5 sm:p-7">
          <h2 id="tovabb" className="font-serif text-2xl text-forest">
            Tovább olvasnál?
          </h2>
          <ul className="mt-3 space-y-1 text-sm [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
            <li>
              <Link href="/fogalomtar/hrv" className={linkClass}>
                A HRV a Fogalomtárban: mit tudunk és mit nem
              </Link>
            </li>
            <li>
              <Link href="/tevhitek/hrv-minel-magasabb-annal-jobb" className={linkClass}>
                Tévhit: minél magasabb a HRV, annál jobb?
              </Link>
            </li>
            <li>
              <Link href="/legzestechnikak/koherens-legzes" className={linkClass}>
                Koherens légzés (rezonancia-frekvenciás légzés)
              </Link>
            </li>
          </ul>
        </section>

        <p className="mt-12 text-sm leading-relaxed text-ink-soft">
          Az oldal tájékoztató jellegű, nem orvosi tanács. A viselhető eszközök nem orvosi mérőeszközök, hacsak a gyártó kifejezetten
          nem annak minősíti őket; szívpanasz esetén mindig orvoshoz fordulj.
        </p>
      </div>
      <EncyclopediaFeedback collection="HRV-mérés" />
    </main>
  );
}
