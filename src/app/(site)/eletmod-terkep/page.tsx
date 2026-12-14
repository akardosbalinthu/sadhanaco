import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { pageMeta } from "@/lib/seo";
import { compassLinks } from "@/data/compass-links";
import { verifyCode } from "@/lib/signed-code";
import { Compass } from "./compass";

/**
 * Életmód-térkép (2026. december 10.): 3 perces önfelmérés az életmódorvoslás hat pillére mentén, azonnali eredménnyel.
 * A részletes eredmény e-mailben (aláírt link: /eletmod-terkep/eredmeny), a bevezetőre külön, nem kötelező jelöléssel.
 * Visszamérés: ?elozo=KÓD&es=ALÁÍRÁS (a részletes eredmény oldaláról vagy a négyhetes emlékeztetőből) esetén az új
 * eredmény mellett az előző is látszik. Az aláírás miatt a link nem hamisítható.
 */
export const metadata = pageMeta({
  title: "Életmód-térkép: 3 perces önfelmérés a hat életmód-pillérről",
  description:
    "Táplálkozás, mozgás, alvás, stressz, kapcsolatok, káros szerek: 14 kérdés, és rögtön látod, hol állsz, és mivel érdemes kezdened. Ingyenes, regisztráció nélkül.",
  path: "/eletmod-terkep",
  shareTitle: "Életmód-térkép: hol állsz a hat életmód-pillér mentén?",
  shareDescription: "14 rövid kérdés, azonnali eredmény pókhálóábrával és pillérenként egy első lépéssel.",
});

export default async function CompassPage({ searchParams }: { searchParams: Promise<{ elozo?: string; es?: string }> }) {
  const { elozo = "", es = "" } = await searchParams;
  const previous = elozo && es && verifyCode("lifestyle-compass", elozo, es) ? { code: elozo, sig: es } : null;
  return (
    <main className="py-16">
      <PageHeader eyebrow="Ingyenes önfelmérés" title="Életmód-térkép">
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
      <p className="mt-12 max-w-3xl text-sm leading-relaxed text-ink-soft">
        A pillérek mögötti számszerű ajánlásokat (mozgás, alvás, zöldség, só, koffein) forrásokkal a{" "}
        <Link href="/eletmodorvoslas/ajanlasok" className={linkClass}>
          Hivatalos életmód-ajánlások
        </Link>{" "}
        oldalon gyűjtöttem össze.
      </p>
    </main>
  );
}
