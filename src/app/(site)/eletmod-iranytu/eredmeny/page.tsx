import Link from "next/link";
import { PageHeader, buttonSecondary, linkClass } from "@/components/ornaments";
import { CompassPillars, CompassRadar } from "@/components/compass-view";
import { PrintButton } from "@/components/print-button";
import { SkoolCta } from "@/components/skool-cta";
import { decodeCompass, PILLAR_BY_ID, scoreCompass } from "@/lib/lifestyle-compass";
import { verifyCode } from "@/lib/signed-code";
import { compassLinks } from "@/data/compass-links";

export const metadata = {
  title: "Az Életmód-iránytűd részletes eredménye · Kardos Bálint",
  robots: { index: false, follow: false },
};

export default async function CompassResultPage({ searchParams }: { searchParams: Promise<{ k?: string; s?: string; e?: string; es?: string }> }) {
  const { k = "", s = "", e = "", es = "" } = await searchParams;
  const answers = verifyCode("lifestyle-compass", k, s) ? decodeCompass(k) : null;
  const prevAnswers = e && es && verifyCode("lifestyle-compass", e, es) ? decodeCompass(e) : null;
  const previous = prevAnswers ? scoreCompass(prevAnswers) : null;
  const retake = `/eletmod-iranytu?elozo=${k}&es=${encodeURIComponent(s)}`;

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
        <Link href={`/lap/iranytu?k=${k}&s=${encodeURIComponent(s)}`} className={buttonSecondary}>
          Egyoldalas lap a hűtőre
        </Link>
        <Link href={retake} className={buttonSecondary}>
          Kitöltöm újra, és összevetem
        </Link>
      </div>

      <div className="mt-10 max-w-2xl">
        <CompassRadar result={result} previous={previous} />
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
          <CompassPillars result={result} detailed links={compassLinks()} previous={previous} />
        </div>
      </section>

      <section className="mt-14 max-w-3xl" aria-labelledby="ujra-cim">
        <h2 id="ujra-cim" className="font-serif text-2xl text-forest">
          Négy hét múlva
        </h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Négy hét múlva töltsd ki újra az iránytűt a fenti „Kitöltöm újra, és összevetem” gombbal: az új eredmény mellett ez is
          látszik majd, szaggatott vonallal. Ezt a linket mentsd el: a levélből bármikor visszatalálsz ide.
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
