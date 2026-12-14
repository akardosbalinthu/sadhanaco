import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { PageHeader, linkClass } from "@/components/ornaments";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { YOGA_STYLES } from "@/data/yoga-styles";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { REVISIONS, articleDates } from "@/data/revisions";
import { StyleList } from "./style-list";

/** A jógastílusok gyűjteménye (2026. december 13.): a ma tanított fő stílusok tényszerűen, tempó és cél szerinti szűrővel. */
export const metadata = pageMeta({
  title: "Jógastílusok: melyik jóga való neked?",
  description: `Hatha, astanga, vinjásza, Iyengar, jin, restoratív és további stílusok: honnan erednek, milyen egy óra, kinek valók. ${YOGA_STYLES.length} stílus szűrővel.`,
  path: "/tudastar/jogastilusok",
});

export default function YogaStylesPage() {
  const revision = REVISIONS.find((r) => r.href === "/tudastar/jogastilusok");
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            ...articleDates("/tudastar/jogastilusok"),
            headline: "Jógastílusok: melyik jóga való neked?",
            url: absoluteUrl("/tudastar/jogastilusok"),
            inLanguage: "hu-HU",
            author: { "@id": absoluteUrl("/#balint") },
            isPartOf: { "@type": "CollectionPage", name: "Tudástár", url: absoluteUrl("/tudastar") },
            ...(revision ? { dateModified: revision.date, datePublished: revision.first } : {}),
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Jógastílusok">
        <p>
          Hatha, vinjásza, jin vagy Iyengar? Az órarendek nevei sokszor többet ígérnek, mint amennyit elárulnak. Itt {YOGA_STYLES.length}{" "}
          ma tanított stílust találsz: honnan erednek, milyen tempójúak, milyen egy óra, és kinek valók.
        </p>
        <p>
          Egyik stílus sem jobb a másiknál. A jó választás az, amelyikhez rendszeresen szívesen visszatérsz, és amelyik illik a
          testedhez. Ugyanaz a név oktatónként is mást jelenthet, ezért az első óra előtt érdemes rákérdezni a tempóra és a szintre.
        </p>
      </PageHeader>

      <section className="mt-12" aria-labelledby="valaszto">
        <h2 id="valaszto" className="font-serif text-3xl text-forest">
          Melyik stílus illik hozzád?
        </h2>
        <StyleList styles={YOGA_STYLES} />
      </section>

      <section className="mt-16 max-w-3xl" aria-labelledby="valasztas">
        <h2 id="valasztas" className="font-serif text-3xl text-forest">
          Néhány szempont a választáshoz
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink-soft marker:text-gold">
          <li>Kezdőként egy lassabb vagy közepes tempójú, kezdőknek hirdetett óra a biztos kiindulópont.</li>
          <li>Ha van ízületi panaszod, sérülésed vagy krónikus betegséged, az óra előtt szólj az oktatónak, és kérdezd meg az orvosodat.</li>
          <li>Fűtött terem, sok fordított helyzet vagy erőteljes légzés mellett a kockázatok is nagyobbak; ezeket a stílusoknál jelzem.</li>
          <li>
            Az egyes testhelyzetek anatómiáját, kockázatait és változatait az{" "}
            <Link prefetch={false} href="/asanak" className={linkClass}>
              Ászanák Gyűjteménye
            </Link>{" "}
            írja le.
          </li>
        </ul>
      </section>

      <aside className="mt-16 flex max-w-3xl gap-3 rounded-lg border border-alert/30 bg-paper-deep/50 p-4 text-sm leading-relaxed text-ink-soft">
        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-alert" aria-hidden />
        <p>
          Ez az oldal ismeretterjesztő célú, nem ajánlás egyetlen iskolára vagy oktatóra sem, és nem orvosi tanács.{" "}
          <Link href="/tudastar/segitseg" className={linkClass}>
            Mikor kérj segítséget?
          </Link>
        </p>
      </aside>

      <EncyclopediaFeedback collection="Jógastílusok" />
    </main>
  );
}
