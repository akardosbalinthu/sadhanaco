import Link from "next/link";
import { ArrowRight, Check, Gift } from "lucide-react";
import { CompassDivider, GildedCard, PageHeader, SectionTitle } from "@/components/ornaments";
import { DawnLandscape, Sprout, WindingPath } from "@/components/illustrations";
import { approxHuf, COMMUNITY, LIBRARY, MEMBERSHIPS, STAGES } from "@/lib/community";
import { SkoolCta } from "@/components/skool-cta";
import { formatHuf } from "@/lib/site";
import { faqLd, jsonLd, pageMeta } from "@/lib/seo";

// Az Upāya Társaság oldala (2026. december 12-én átdolgozva, Bálint kérése): rövid bemutatás az „Az út” narratívájában.
// Az út 3. lépése, a rendszeres gyakorlás helye; ide bármelyik lépésből, vagy rögtön is be lehet lépni.
// A hosszú értékesítő részek (ígéretek, pillérek, kutatások, vélemények) lekerültek.
export const metadata = pageMeta({
  title: "Az Upāya Társaság: rendszeres gyakorlás közösségben",
  description:
    "Online közösség a Skoolon, ahol hétről hétre haladsz a jelenléttől a tudatosságon át a belső szabadságig: légzés és meditáció az életmódorvoslás szemléletével, heti élő közös gyakorlással.",
  path: "/upaya-tarsasag",
});

const FAQ = [
  {
    q: "Mennyi időt igényel?",
    a: "Reggel és este néhány perc gyakorlással indulsz, a hét néhány napján egy hosszabb üléssel. Úgy építettem fel, hogy egy zsúfolt hétbe is beleférjen.",
  },
  {
    q: "Kell hozzá előzetes tapasztalat?",
    a: "Nem. A Jelenlét az alapoktól indul. Ha már évek óta gyakorolsz, arra is tudsz építeni, és rögtön itt is kezdhetsz.",
  },
  {
    q: "Érdemes előtte elvégezni az egynapos tréninget?",
    a: "Nem kötelező. A tréning más tananyag: egyetlen nap alatt ad eszközöket, amelyekkel megalapozod a későbbi gyakorlásodat. A Társaságot nélküle is elkezdheted.",
  },
  {
    q: "Mit jelent a közösségi aktivitás?",
    a: "Azt, hogy részt veszel a közösség életében: megírod a heti beszámolódat, megosztod, mi működött és min akadtál el, hozzászólsz mások bejegyzéseihez. Nem verseny: a részvétel számít.",
  },
  {
    q: "Lemondhatom bármikor?",
    a: "Igen, a Skoolon bármikor lemondhatod. A havi tagság a kifizetett hónap végéig, az éves a kifizetett év végéig marad érvényben, utána nem újul meg. A tagsági szintet is bármikor módosíthatod.",
  },
  {
    q: "Miért dollárban fizetek?",
    a: "A közösség a Skoolon működik, amely dollárban számláz. A forintos összeg tájékoztató jellegű, a pontos díj az árfolyamtól függ.",
  },
  {
    q: "Ez terápia?",
    a: "Nem. A Társaság életmód- és stresszkezelési közösség, nem orvosi vagy pszichológiai kezelés, és nem is helyettesíti azt. Ha kezelés alatt állsz, a gyakorlást azzal együtt, kiegészítésként érdemes végezni.",
  },
];

/** Dolláros ár ezres tagolással: $27, $2 970. */
function usd(n: number): string {
  return "$" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}


export default function UpayaTarsasagPage() {
  return (
    <main className="py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqLd(FAQ)) }} />
      <PageHeader eyebrow="Az út 3. lépése · Rendszeres gyakorlás" eyebrowHref="/ut" title="Az Upāya Társaság">
        <p>
          Itt lesz a gyakorlás a hétköznapjaid része. Online közösség a Skoolon, ahol hétről hétre haladsz a jelenléttől a
          tudatosságon át a belső szabadságig. Az ősi jógikus légző- és meditációs gyakorlatokat az életmódorvoslás
          szemléletével tanítom.
        </p>
      </PageHeader>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <SkoolCta label="Csatlakozom a Skoolon" note={false} event="skool-csatlakozas-tarsasag-nyito" />
        <a href="#tagsag" className="text-sm text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink">
          Tagsági szintek és árak
        </a>
      </div>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
        Bármelyik lépésből ide léphetsz, akár rögtön is. Ha előbb személyesen ismerkednél, gyere el egy{" "}
        <Link href="/elo-esemenyek" className="text-forest underline decoration-gold/50 underline-offset-4">
          egynapos tréningre vagy egy Meditációs Estre
        </Link>
        .{" "}
        <Link href="/ut" className="text-forest underline decoration-gold/50 underline-offset-4">
          Hogyan kapcsolódnak egymáshoz?
        </Link>
      </p>

      {/* Az út a szabadságig: a három modul */}
      <section data-reveal id="modulok" className="mt-20 scroll-mt-24">
        <SectionTitle eyebrow="Út a Belső Szabadsághoz" title="Három modul, egymásra épülve" />
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">
          Mindegyik modulban egy rövid videós tréning adja a megértést, utána egy 8+1 hetes integrációs program segít
          beépíteni a hétköznapjaidba, napi gyakorlással és heti beszámolóval. Belépéskor a Jelenlét nyitott, a következő
          modul a közösségi aktivitásoddal, díj nélkül nyílik meg.
        </p>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {STAGES.map((s, i) => (
            <li key={s.key}>
              <GildedCard ornate={i === 0} className="h-full p-7">
                {i === 0 ? <Sprout className="h-10 w-10" /> : i === 1 ? <WindingPath className="h-10 w-10" /> : <DawnLandscape className="h-10 w-16" />}
                <p className="mt-5 text-xs uppercase tracking-[0.16em] text-gold-ink">{s.n}. modul</p>
                <h3 className="mt-2 font-serif text-2xl text-forest">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{s.training}</p>
                <p className="mt-4 text-sm text-forest">{s.access}</p>
              </GildedCard>
            </li>
          ))}
        </ol>
      </section>

      {/* Ami a modulok mellett vár */}
      <section data-reveal className="mt-20">
        <SectionTitle eyebrow="A közösségben" title="Ami a modulok mellett vár" />
        <ul className="mt-8 grid max-w-4xl gap-x-10 gap-y-5 sm:grid-cols-2">
          {LIBRARY.map((x) => (
            <li key={x.title} className="flex items-start gap-3">
              <Check className="mt-1.5 h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.75} aria-hidden />
              <span>
                <span className="block text-ink">{x.title}</span>
                <span className="mt-0.5 block text-[15px] leading-relaxed text-ink-soft">{x.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <CompassDivider className="my-20" />

      {/* Tagsági szintek */}
      <section data-reveal id="tagsag" className="band scroll-mt-24 py-16">
        <SectionTitle eyebrow="Tagság" title="Két tagsági szint, átlátható áron" />
        <div className="mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
          {MEMBERSHIPS.map((m, i) => (
            <GildedCard key={m.key} ornate={i === 1} className="relative flex flex-col p-8 transition-colors duration-500 hover:border-gold/60">
              <h3 className="font-serif text-2xl text-forest">{m.name}</h3>
              <p className="mt-3 font-serif text-3xl text-ink">
                {usd(m.monthlyUsd)} <span className="text-base text-ink-soft">/ hó</span>
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                kb. {formatHuf(approxHuf(m.monthlyUsd))} / hó. Éves előfizetéssel {usd(m.yearlyUsd)} / év (kb. {formatHuf(approxHuf(m.yearlyUsd))}), ajándékokkal.
              </p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {m.items.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-ink-soft">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.75} aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-lg border border-gold/60 bg-gold-soft/30 p-4">
                <p className="flex items-center gap-2 text-sm font-medium text-forest">
                  <Gift className="h-4 w-4 text-gold-ink" strokeWidth={1.75} aria-hidden />
                  Ajándék az éves előfizetéshez
                </p>
                <ul className="mt-2 space-y-1.5 text-[15px] text-ink">
                  {m.yearlyGifts.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
              <SkoolCta
                className="mt-8"
                fullWidth
                stretched
                note={false}
                label="Csatlakozom a Skoolon"
                ariaLabel={`${m.name} tagság: csatlakozom a Skoolon`}
                event={`skool-csatlakozas-${m.key}`}
              />
            </GildedCard>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-ink-soft">
          A Skoolon dollárban fizetsz; a forintösszeg tájékoztató jellegű, a pontos összeg az árfolyamtól függ. Mindkét szint
          havonta vagy évente megújul, és bármikor lemondható.
        </p>
      </section>

      <CompassDivider className="my-20" />

      {/* Gyakori kérdések */}
      <section data-reveal>
        <SectionTitle eyebrow="Gyakori kérdések" title="Amit érdemes tudni" />
        <div className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
          {FAQ.map(({ q, a }) => (
            <details key={q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg text-forest">
                {q}
                <span className="text-gold-ink transition-transform duration-500 group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 text-ink-soft">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section data-reveal className="mt-20 text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">{COMMUNITY.motto}</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-balance font-serif text-3xl leading-snug text-forest">Gyakoroljunk együtt.</h2>
        <div className="mt-8 flex justify-center">
          <SkoolCta label="Csatlakozom a Skoolon" note={false} event="skool-csatlakozas-tarsasag-zaro" />
        </div>
        <Link href="/ut" className="mt-6 inline-flex items-center gap-1.5 text-sm text-forest underline decoration-gold/50 underline-offset-4">
          Vissza az úthoz <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </section>
    </main>
  );
}
