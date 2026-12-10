import { PageHeader } from "@/components/ornaments";
import { pageMeta } from "@/lib/seo";
import { compassLinks } from "@/data/compass-links";
import { verifyCode } from "@/lib/signed-code";
import { Compass } from "./compass";

/**
 * Életmód-iránytű (2026. december 10.): 3 perces önfelmérés az életmódorvoslás hat pillére mentén, azonnali eredménnyel.
 * A részletes eredmény e-mailben (aláírt link: /eletmod-iranytu/eredmeny), a bevezetőre külön, nem kötelező jelöléssel.
 * Visszamérés: ?elozo=KÓD&es=ALÁÍRÁS (a részletes eredmény oldaláról vagy a négyhetes emlékeztetőből) esetén az új
 * eredmény mellett az előző is látszik. Az aláírás miatt a link nem hamisítható.
 */
export const metadata = pageMeta({
  title: "Életmód-iránytű: 3 perces önfelmérés a hat életmód-pillér mentén · Kardos Bálint",
  description:
    "Táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok, káros szerek: 14 rövid kérdés, és rögtön látod, hol állsz, mit mond a kutatás, és mivel érdemes kezdened. Ingyenes, regisztráció nélkül.",
  path: "/eletmod-iranytu",
  shareTitle: "Életmód-iránytű: hol állsz a hat életmód-pillér mentén?",
  shareDescription: "14 rövid kérdés, azonnali eredmény pókhálóábrával és pillérenként egy első lépéssel.",
});

export default async function CompassPage({ searchParams }: { searchParams: Promise<{ elozo?: string; es?: string }> }) {
  const { elozo = "", es = "" } = await searchParams;
  const previous = elozo && es && verifyCode("lifestyle-compass", elozo, es) ? { code: elozo, sig: es } : null;
  return (
    <main className="py-16">
      <PageHeader eyebrow="Ingyenes önfelmérés" title="Életmód-iránytű">
        <p>
          Az életmódorvoslás hat pillérre épül: táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok és a káros szerek kerülése.
          Tizennégy rövid kérdés, nagyjából három perc, és rögtön látod, hol állsz, mit mond az egyes pillérekről a kutatás, és
          mivel érdemes kezdened.
        </p>
        {previous ? (
          <p>
            Most az előző kitöltésedhez méred magad: a végén az eredmény mellett szaggatott vonallal az előző is látszik. A kérdések a
            legutóbbi hetekre vonatkoznak.
          </p>
        ) : (
          <p>Regisztráció nélkül, azonnali eredménnyel. A részletes eredményt, ha kéred, e-mailben is elküldöm.</p>
        )}
      </PageHeader>
      <div className="mt-12">
        <Compass links={compassLinks()} previous={previous} />
      </div>
    </main>
  );
}
