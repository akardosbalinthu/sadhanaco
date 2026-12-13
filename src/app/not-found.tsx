import { publicEnv } from "@/lib/env";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { buttonPrimary, buttonSecondary, PageHeader } from "@/components/ornaments";
import { NotFoundSignal } from "@/components/site-tracker";

export const metadata = { title: "Az oldal nem található · Kardos Bálint", robots: { index: false, follow: false } };

/** Saját 404-es oldal. A linkek abszolútak, hogy a résztvevői aldomainről is a fő oldalra vigyenek. */
export default function NotFound() {
  const site = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-6 py-24">
        <NotFoundSignal />
        <PageHeader eyebrow="404" title="Ez az oldal nem található.">
          <p>Lehet, hogy elírás van a címben, vagy ez az oldal már nem létezik. Semmi baj, innen is könnyen továbbmehetsz.</p>
        </PageHeader>
        {/* A többi oldalhoz igazodva: két fő lépés gombként, a Skool szövegesen alattuk. */}
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`${site}/#ingyenes`} className={`${buttonPrimary} w-full min-[440px]:w-auto`}>
            Ingyenes eszközök
          </a>
          <a href={`${site}/elo-esemenyek#trening`} className={`${buttonSecondary} w-full border-gold/70 bg-paper-deep min-[440px]:w-auto`}>
            Élő tréning
          </a>
        </div>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
          Már gyakorolsz, és kihagynád a bevezetőt?{" "}
          <a href={`${site}/upaya-tarsasag`} className="text-forest underline decoration-gold/50 underline-offset-4 transition-colors duration-300 hover:decoration-gold">
            Az Upāya Társaságban
          </a>{" "}
          rögtön hétről hétre haladhatsz tovább.
        </p>
        <nav className="mt-8 flex flex-wrap gap-x-6 text-sm text-ink-soft" aria-label="További oldalak">
          {[
            ["/", "Kezdőlap"],
            ["/tudastar", "Tudástár"],
            ["/rolam", "Rólam"],
          ].map(([path, label]) => (
            <a key={path} href={`${site}${path}`} className="inline-flex min-h-11 items-center underline decoration-gold/50 underline-offset-4 transition-colors duration-300 hover:text-gold-ink">
              {label}
            </a>
          ))}
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
