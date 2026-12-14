import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader, linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { LIFESTYLE_DISCLAIMER, LIFESTYLE_PILLARS, LIFESTYLE_TOPICS, topicsOf } from "@/data/lifestyle";

/** Az életmódorvoslás hat pillére (Tudástár, 2026. december 13.): gyűjtőoldal. */
export const metadata = pageMeta({
  title: "Az életmódorvoslás hat pillére",
  description:
    "Táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok és a káros szerek kerülése: ajánlások, kutatások és apró lépések, közérthetően.",
  path: "/eletmodorvoslas",
});

export default function LifestylePage() {
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Az életmódorvoslás hat pillére",
            url: absoluteUrl("/eletmodorvoslas"),
            inLanguage: "hu-HU",
            isPartOf: { "@type": "CollectionPage", name: "Tudástár", url: absoluteUrl("/tudastar") },
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Az életmódorvoslás hat pillére">
        <p>
          Az életmódorvoslás a mindennapi szokásokra épít: arra, hogyan eszünk, mozgunk, alszunk, hogyan kezeljük a
          stresszt, milyenek a kapcsolataink, és mennyire kerüljük a káros szereket. Ez a hat terület együtt formálja a
          krónikus betegségek kockázatát és a hétköznapi jóllétet.
        </p>
        <p>
          Pillérenként összegyűjtöttem a legfontosabb szakmai ajánlásokat, a legerősebb kutatásokat és {LIFESTYLE_TOPICS.length}{" "}
          témalapon azt, amit egy-egy kérdésről ma tudunk, apró, kipróbálható lépésekkel.
        </p>
      </PageHeader>

      <ul className="mt-12 grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
        {LIFESTYLE_PILLARS.map((p, i) => (
          <li key={p.id} className="min-w-0">
            <Link
              href={`/eletmodorvoslas/${p.slug}`}
              className="block h-full rounded-lg border border-line p-5 transition-colors duration-500 hover:border-gold/60"
            >
              <span className="block text-xs uppercase tracking-[0.2em] text-gold-ink">{i + 1}. pillér</span>
              <span className="mt-1 block font-serif text-2xl text-forest">{p.name}</span>
              <span className="mt-2 block text-sm leading-relaxed text-ink-soft">{p.tagline}</span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-forest">
                {topicsOf(p.id).length} témalap <ArrowRight className="size-4" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section aria-labelledby="terkep" className="mt-14 max-w-3xl rounded-xl border border-line bg-paper-deep/40 p-5 sm:p-7">
        <h2 id="terkep" className="font-serif text-2xl text-forest">
          Hol tartasz most?
        </h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Az{" "}
          <Link href="/eletmod-terkep" className={linkClass}>
            Életmód-térkép
          </Link>{" "}
          három perc alatt megmutatja, melyik pillérben van a legtöbb lehetőséged, és onnan egyenesen a megfelelő pillérlapra
          jutsz. A számszerű ajánlásokat (mozgás, alvás, zöldség, só, koffein) egy táblázatban a{" "}
          <Link href="/eletmodorvoslas/ajanlasok" className={linkClass}>
            Hivatalos életmód-ajánlások
          </Link>{" "}
          oldalon találod.
        </p>
      </section>

      <p className="mt-12 max-w-3xl text-sm leading-relaxed text-ink-soft">{LIFESTYLE_DISCLAIMER}</p>
      <EncyclopediaFeedback collection="Életmódorvoslás" />
    </main>
  );
}
