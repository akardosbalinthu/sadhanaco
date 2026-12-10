import { PageHeader } from "@/components/ornaments";
import { pageMeta } from "@/lib/seo";
import { Compass } from "./compass";

/**
 * Életmód-iránytű (2026. december 10.): 3 perces önfelmérés az életmódorvoslás hat pillére mentén, azonnali eredménnyel.
 * A részletes eredmény e-mailben (aláírt link: /eletmod-iranytu/eredmeny), a bevezetőre külön, nem kötelező jelöléssel.
 */
export const metadata = pageMeta({
  title: "Életmód-iránytű: 3 perces önfelmérés a hat életmód-pillér mentén · Kardos Bálint",
  description:
    "Táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok, káros szerek: 14 rövid kérdés, és rögtön látod, hol állsz, mit mond a kutatás, és mivel érdemes kezdened. Ingyenes, regisztráció nélkül.",
  path: "/eletmod-iranytu",
  shareTitle: "Életmód-iránytű: hol állsz a hat életmód-pillér mentén?",
  shareDescription: "14 rövid kérdés, azonnali eredmény pókhálóábrával és pillérenként egy első lépéssel.",
});

export default function CompassPage() {
  return (
    <main className="py-16">
      <PageHeader eyebrow="Ingyenes önfelmérés" title="Életmód-iránytű">
        <p>
          Az életmódorvoslás hat pillérre épül: táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok és a káros szerek kerülése.
          Tizennégy rövid kérdés, nagyjából három perc, és rögtön látod, hol állsz, mit mond az egyes pillérekről a kutatás, és
          mivel érdemes kezdened.
        </p>
        <p>Regisztráció nélkül, azonnali eredménnyel. A részletes eredményt, ha kéred, e-mailben is elküldöm.</p>
      </PageHeader>
      <div className="mt-12">
        <Compass />
      </div>
    </main>
  );
}
