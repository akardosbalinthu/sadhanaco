import Link from "next/link";
import { PageHeader, buttonSecondary, linkClass } from "@/components/ornaments";
import { CompassPillars, CompassRadar } from "@/components/compass-view";
import { PrintButton } from "@/components/print-button";
import { SkoolCta } from "@/components/skool-cta";
import { decodeCompass, PILLAR_BY_ID, scoreCompass } from "@/lib/lifestyle-compass";
import { verifyCode } from "@/lib/signed-code";

export const metadata = {
  title: "Az Életmód-iránytűd részletes eredménye · Kardos Bálint",
  robots: { index: false, follow: false },
};

export default async function CompassResultPage({ searchParams }: { searchParams: Promise<{ k?: string; s?: string }> }) {
  const { k = "", s = "" } = await searchParams;
  const answers = verifyCode("lifestyle-compass", k, s) ? decodeCompass(k) : null;

  if (!answers) {
    return (
      <main className="py-16">
        <PageHeader eyebrow="Életmód-iránytű" title="Ez a link nem érvényes">
          <p>Az eredményhez tartozó link hiányos vagy hibás. Nézd meg, hogy a teljes linket nyitottad-e meg a levélből, vagy töltsd ki újra az iránytűt.</p>
        </PageHeader>
        <Link href="/eletmod-iranytu" className={`${buttonSecondary} mt-8`}>
          Kitöltöm újra
        </Link>
      </main>
    );
  }

  const result = scoreCompass(answers);
  const weak = PILLAR_BY_ID[result.weakest];
  return (
    <main className="py-16 print:py-0">
      <PageHeader eyebrow="Életmód-iránytű" title="A részletes eredményed">
        <p>
          A hat életmód-pillér a válaszaid alapján, 0-tól 10-ig. Pillanatkép arról, honnan indulsz, nem minősítés. A pillérek
          összefüggnek: ha egyiken javítasz, az a többire is hat, ezért elég egyetlen helyen elkezdeni.
        </p>
      </PageHeader>
      <div className="mt-6 flex flex-wrap gap-3 print:hidden">
        <PrintButton />
        <Link href="/eletmod-iranytu" className={buttonSecondary}>
          Kitöltöm újra
        </Link>
      </div>

      <div className="mt-10 max-w-2xl">
        <CompassRadar result={result} />
      </div>

      <section className="mt-14" aria-labelledby="het-cim">
        <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Itt nyerhetsz most a legtöbbet</p>
        <h2 id="het-cim" className="mt-2 font-serif text-2xl text-forest sm:text-3xl">
          Az első heted: {weak.name.toLowerCase()}
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">
          Naponta egy apró lépés. Ha egy nap kimarad, nem baj: másnap folytasd onnan, ahol tartasz. A cél nem a tökéletes hét,
          hanem hogy megtaláld, mi működik nálad.
        </p>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {weak.week.map((d, i) => (
            <li key={d} className="rounded-lg border border-gold/40 bg-paper p-4">
              <span className="block text-xs uppercase tracking-[0.12em] text-ink-soft">{i + 1}. nap</span>
              <span className="mt-1 block leading-relaxed text-ink">{d}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14 break-before-page" aria-labelledby="pillerek-cim">
        <h2 id="pillerek-cim" className="font-serif text-2xl text-forest sm:text-3xl">
          Pillérenként
        </h2>
        <div className="mt-6">
          <CompassPillars result={result} detailed />
        </div>
      </section>

      <section className="mt-14 max-w-3xl" aria-labelledby="ujra-cim">
        <h2 id="ujra-cim" className="font-serif text-2xl text-forest">
          Négy hét múlva
        </h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Töltsd ki újra az iránytűt négy hét múlva, és vesd össze ezzel az oldallal. Ezt a linket mentsd el: a levélből bármikor
          visszatalálsz ide.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">
          Az Életmód-iránytű önfelmérés, nem orvosi vizsgálat, és nem helyettesíti az orvosi tanácsot. Ha egészségi panaszod van,
          vagy a szerekkel kapcsolatban segítségre van szükséged, fordulj a háziorvosodhoz.
        </p>
      </section>

      <section className="band mt-16 py-12 print:hidden" aria-labelledby="tovabb-cim">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Ha tovább lépnél</p>
          <h2 id="tovabb-cim" className="mt-2 font-serif text-2xl leading-snug text-forest sm:text-3xl">
            Az Upāya Társaságban: {weak.skool.title}
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">{weak.skool.text}</p>
          <p className="mt-3 leading-relaxed text-ink-soft">
            A közösségben a légzés és a meditáció áll a középpontban, az életmódorvoslás hat pillérének keretében, és olyanok
            társaságában gyakorolhatsz, akik szintén a mindennapjaikba építik a változást.
          </p>
          <SkoolCta className="mt-6" event="iranytu-reszletes-skool" />
          <p className="mt-6 text-sm text-ink-soft">
            Vagy nézz körül a <Link href="/tudastar" className={linkClass}>Tudástárban</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
