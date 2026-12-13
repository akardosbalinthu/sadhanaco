import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { CLASSIC_TEXTS, TEXT_TRADITIONS, TEXT_TRADITION_ORDER } from "@/data/texts";

/** Klasszikus szövegek kalauza (Tudástár, 2026. december 13.). */
export const metadata = pageMeta({
  title: "Klasszikus szövegek: a jóga, a buddhizmus és a taoizmus forrásai",
  description: `${CLASSIC_TEXTS.length} alapszöveg kalauza: keletkezés, szerkezet, fejezetenkénti összefoglaló, a rájuk épülő gyakorlatok és ajánlott kiadások.`,
  path: "/klasszikus-szovegek",
});

export default function ClassicTextsPage() {
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Klasszikus szövegek",
            url: absoluteUrl("/klasszikus-szovegek"),
            inLanguage: "hu-HU",
            isPartOf: { "@type": "CollectionPage", name: "Tudástár", url: absoluteUrl("/tudastar") },
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Klasszikus szövegek">
        <p>
          A Tudástár adatlapjai sokszor hivatkoznak néhány régi szövegre: a Jóga-szútrákra, a Hatha-jóga-pradípikára, a
          légzésfigyelés buddhista beszédeire. Itt {CLASSIC_TEXTS.length} ilyen alapszöveget mutatok be: mikor és hogyan
          keletkeztek, miből állnak, mit tartalmaznak fejezetenként, és mely gyakorlatok épülnek rájuk.
        </p>
        <p>
          Az összefoglalók saját szavaimmal készültek, és nem helyettesítik a szöveg elolvasását. Minden szövegnél ajánlok egy
          vagy két megbízható kiadást.
        </p>
      </PageHeader>

      {TEXT_TRADITION_ORDER.map((tr) => (
        <section key={tr} id={tr} aria-labelledby={`hagyomany-${tr}`} className="mt-12 scroll-mt-24">
          <h2 id={`hagyomany-${tr}`} className="font-serif text-3xl text-forest">
            {TEXT_TRADITIONS[tr].label}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft">{TEXT_TRADITIONS[tr].description}</p>
          <ul className="mt-5 max-w-4xl divide-y divide-line border-y border-line">
            {CLASSIC_TEXTS.filter((t) => t.tradition === tr).map((t) => (
              <li key={t.slug} className="py-4">
                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <Link href={`/klasszikus-szovegek/${t.slug}`} className={`${linkClass} font-medium`}>
                    {t.title}
                  </Link>
                  <span className="text-sm text-ink-soft">{t.period}</span>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="mt-12 max-w-3xl text-sm leading-relaxed text-ink-soft">
        A kalauz ismeretterjesztő: gyakorlási útmutatót nem ad. A szövegekben leírt technikák mai tudnivalóit, kockázatait és
        tiltó helyzeteit a kapcsolódó adatlapokon találod.
      </p>
      <EncyclopediaFeedback collection="Klasszikus szövegek" />
    </main>
  );
}
