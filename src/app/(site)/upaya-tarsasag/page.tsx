import Link from "next/link";
import { ArrowRight, Check, Gift } from "lucide-react";
import { CompassDivider, GildedCard, PageHeader, SectionTitle } from "@/components/ornaments";
import { DawnLandscape, Sprout, WindingPath } from "@/components/illustrations";
import { approxHuf, COMMUNITY, formatUsd, LIBRARY, MEMBERSHIPS, STAGES } from "@/lib/community";
import { SkoolCta } from "@/components/skool-cta";
import { formatHuf } from "@/lib/site";
import { absoluteUrl, faqLd, jsonLd, pageMeta } from "@/lib/seo";

// Az Upāya Társaság oldala. 2026. december 13-án teljesen átírva (Bálint kérése): a középpontban az egyedi módszer (Upāya-módszer)
// és a cél, a szabadság (első lépés a jelenlét, második a tudatosság, harmadik a szabadság); modulonként a haszon és az, ami a hétköznapokban
// következik belőle. Ugyanaznap: a fő program neve „Út a Belső Szabadságig”, ez az oldal címe. Gyakorlatnév a nyilvános szövegben nem szerepel.
export const metadata = pageMeta({
  title: "Út a Belső Szabadságig · Upāya Társaság",
  description:
    "A fő programom három modulban: Jelenlét, Tudatosság, Szabadság, mindegyikhez integrációs programmal. Légzés és meditáció lépésről lépésre, a Skoolon, 7 napig ingyen.",
  path: "/upaya-tarsasag",
});

/** Miben más: a három megkülönböztető pont. */
const DIFFERENCE = [
  {
    title: "Egy út, sorrenddel",
    text: "Meditációs videót és légzőgyakorlatot ma bárhol találsz. A legtöbben mégsem anyag híján akadnak el. Azért akadnak el, mert nincs sorrend: ma ezt próbálják, holnap azt, és semmi nem épül fel. Itt minden lépésnek helye van, és mindig tudod, mi következik.",
  },
  {
    title: "Egy saját módszer",
    text: "Az Út a Belső Szabadságig módszerét én állítottam össze, a jógaoktatói és az életmódorvoslási tudásomból. Az ősi jógikus légző- és meditációs gyakorlatokat az életmódorvoslás szemével rendeztem egymásra épülő modulokba. Ebben a formában máshol nem tanulhatod meg.",
  },
  {
    title: "Egy közösség, közös iránnyal",
    text: "Itt mindenki ugyanazon az úton halad. Hetente beszámolunk egymásnak: mi működött, és hol akadtunk el. Tapasztalatot osztunk meg, tanácsot nem osztogatunk. Így könnyebb kitartani akkor is, amikor egy hét nehezebb.",
  },
];

/** Hogyan halad egy modul. */
const METHOD = [
  {
    title: "Tréning: megérted",
    text: "Rövid videós tréning arról, mi történik a testedben és a figyelmedben, és milyen gyakorlatokkal hathatsz rá. Minden gyakorlatnál elmondom, mit mond róla a tudomány.",
  },
  {
    title: "8 hét: beépíted",
    text: "Reggel és este néhány perc, a hét néhány napján egy hosszabb ülés, és heti beszámoló a közösségben. Így lesz a tudásból szokás, a szokásból képesség.",
  },
  {
    title: "+1 hét: továbblépsz",
    text: "Visszatekintünk a kilenc hétre, és átvezetlek a következő modulba. A következő modul a közösségi aktivitásoddal, díj nélkül nyílik meg.",
  },
];

/** Modulonként: mit tanulsz, mit ad ez, és mi következik belőle a hétköznapokban. */
const MODULE_GAINS: Record<string, { gain: string; then: string }> = {
  jelenlet: {
    gain: "Bármikor le tudod csendesíteni magad: egy nehéz megbeszélés előtt, egy veszekedés után, vagy este, amikor nem jön az álom.",
    then: "Az estéid újra a tieid. Amikor hazaérsz, ott vagy a szeretteiddel, és nem fejben a munkában.",
  },
  tudatossag: {
    gain: "Észreveszed a feszültséget és a régi reakcióidat, mielőtt elsodornának. Lesz egy pillanatod, amelyben választhatsz.",
    then: "Nyugodtabban döntesz, kevesebb olyat mondasz, amit utána megbánsz, és a kapcsolataid könnyebbek lesznek.",
  },
  szabadsag: {
    gain: "A gondolataidat és az állapotaidat meg tudod figyelni úgy, hogy közben nem azonosulsz velük.",
    then: "Ez a belső szabadság: a napjaidat nem a körülmények és a régi szokásaid irányítják. Ezért indulunk el.",
  },
};

const FAQ = [
  {
    q: "Miben más, mint egy meditációs alkalmazás vagy egy videótár?",
    a: "Az alkalmazások és a videótárak sok anyagot adnak, sorrend nélkül. Itt egy módszer szerint haladsz: minden modul az előzőre épül, mindegyikhez nyolc hét gyakorlás tartozik heti beszámolóval, és egy közösség, amely ugyanazon az úton jár.",
  },
  {
    q: "Mennyi időt igényel?",
    a: "Reggel és este néhány perc gyakorlással indulsz, a hét néhány napján egy hosszabb üléssel. Úgy építettem fel, hogy egy zsúfolt hétbe is beleférjen.",
  },
  {
    q: "Kell hozzá előzetes tapasztalat?",
    a: "Nem. A Jelenlét az alapoktól indul. Ha már évek óta gyakorolsz, arra is tudsz építeni, és rögtön itt is kezdhetsz.",
  },
  {
    q: "Érdemes előtte elvégezni az egynapos Tréninget?",
    a: "Nem kötelező. A Tréning más tananyag: egyetlen nap alatt ad eszközöket, amelyekkel megalapozod a későbbi gyakorlásodat. A Társaságot nélküle is elkezdheted.",
  },
  {
    q: "Mit jelent a közösségi aktivitás?",
    a: "Azt, hogy részt veszel a közösség életében: megírod a heti beszámolódat, megosztod, mi működött és min akadtál el, hozzászólsz mások bejegyzéseihez. Nem verseny: a részvétel számít.",
  },
  {
    q: "Ki lehet próbálni?",
    a: "Igen, mindkét szint 7 napig díjmentesen kipróbálható. Ha ezalatt lemondod a Skoolon, nem fizetsz semmit.",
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

const usd = formatUsd;

/**
 * A program gépileg olvasható leírása (audit, 2026. december 14.): `Course` a tagsági szintek havi és éves ajánlatával.
 * Az árak és a nevek a `MEMBERSHIPS`-ből jönnek; a díjat a Skool kezeli, ezért az ajánlat oda mutat.
 */
const COURSE_LD = {
  "@context": "https://schema.org",
  "@type": "Course",
  "@id": `${absoluteUrl("/upaya-tarsasag")}#course`,
  name: COMMUNITY.program,
  description: `Online légzés- és meditációs program három modulban (${STAGES.map((s) => s.title).join(", ")}), heti élő közös meditációval, az ${COMMUNITY.name}ban.`,
  url: absoluteUrl("/upaya-tarsasag"),
  inLanguage: "hu",
  provider: { "@id": absoluteUrl("/#organization") },
  instructor: { "@id": absoluteUrl("/#balint") },
  hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", inLanguage: "hu", instructor: { "@id": absoluteUrl("/#balint") } },
  offers: MEMBERSHIPS.flatMap((m) => [
    { months: 1, price: m.monthlyUsd, label: "havi" },
    { months: 12, price: m.yearlyUsd, label: "éves" },
  ].map((o) => ({
    "@type": "Offer",
    name: `${m.name} tagság (${o.label} díj)`,
    category: "Subscription",
    price: o.price,
    priceCurrency: "USD",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: o.price,
      priceCurrency: "USD",
      billingDuration: o.months === 1 ? "P1M" : "P1Y",
    },
    availability: "https://schema.org/InStock",
    url: COMMUNITY.skoolUrl,
  }))),
};

export default function UpayaTarsasagPage() {
  return (
    <main className="py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqLd(FAQ)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(COURSE_LD) }} />
      <PageHeader eyebrow="Az út 3. lépése · Rendszeres gyakorlás" eyebrowHref="/ut" title={COMMUNITY.program}>
        <p>
          {/* A menüpont („Rendszeres gyakorlás”) és a cím (a program neve) összekötése (audit, 2026. december 14.). */}
          Rendszeres gyakorlás az Upāya Társaságban: ez a fő programom és a saját módszerem, amelyet a Skoolon tanítok,
          lépésről lépésre. Az első lépés a jelenlét, a második a tudatosság, a harmadik a szabadság: hogy a stressz, a
          gondolataid és a régi reakcióid ne irányítsák a napjaidat.
        </p>
        <p>
          Az ősi jógikus légző- és meditációs gyakorlatokat az életmódorvoslás szemléletével rendeztem egymásra épülő
          modulokba, és a közösséggel hétről hétre együtt gyakorlunk.
        </p>
      </PageHeader>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <SkoolCta label="Kipróbálom 7 napig ingyen" note={false} event="skool-csatlakozas-tarsasag-nyito" />
        <a href="#tagsag" className="inline-flex min-h-11 items-center text-sm text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink">
          Tagsági szintek és árak
        </a>
      </div>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
        Bármelyik lépésből ide léphetsz, akár rögtön is. Ha előbb személyesen ismerkednél, gyere el egy{" "}
        <Link href="/elo-esemenyek" className="text-forest underline decoration-gold/50 underline-offset-4">
          egynapos Tréningre vagy egy Meditációs Estre
        </Link>
        .{" "}
        <Link href="/ut" className="text-forest underline decoration-gold/50 underline-offset-4">
          Hogyan kapcsolódnak egymáshoz?
        </Link>
      </p>

      {/* Miben más */}
      <section data-reveal className="mt-20">
        <SectionTitle eyebrow="Miben más" title="Mi valójában az Upāya Társaság?" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {DIFFERENCE.map((d) => (
            <div key={d.title} className="rounded-lg bg-paper-deep/70 px-6 py-6">
              <h3 className="font-serif text-xl text-forest">{d.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* A módszer */}
      <section data-reveal id="modszer" className="mt-20 scroll-mt-24">
        <SectionTitle eyebrow={`${COMMUNITY.program} · a módszer`} title="Megérted, beépíted, továbblépsz" />
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">
          A Társaság nevében az upāya szanszkrit szó: ügyes eszközt jelent, amely célba visz. Mindhárom modul ugyanúgy épül fel, és mindegyik az
          előzőre épít. Belépéskor a Jelenlét nyitott.
        </p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {METHOD.map((m, i) => (
            <li key={m.title} className="rounded-lg border border-line px-5 py-5">
              <p className="font-serif text-3xl text-gold-ink">{i + 1}.</p>
              <p className="mt-2 font-serif text-lg text-forest">{m.title}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* A három modul: mit tanulsz, mit ad, mi következik belőle */}
      <section data-reveal id="modulok" className="mt-20 scroll-mt-24">
        <SectionTitle eyebrow={`${COMMUNITY.program} · a három modul`} title="Jelenlét, Tudatosság, Szabadság" />
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">
          Három modul, egymásra épülve, és mindegyikhez tartozik egy integrációs program: 8 hét gyakorlás a hétköznapokban és egy
          lezáró hét. Mindegyiknél leírom, mit tanulsz, mit ad ez neked, és mit hoz a hétköznapjaidba.
        </p>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {STAGES.map((s, i) => (
            <li key={s.key}>
              <GildedCard ornate={i === 0} className="flex h-full flex-col p-7">
                {i === 0 ? <Sprout className="h-10 w-10" /> : i === 1 ? <WindingPath className="h-10 w-10" /> : <DawnLandscape className="h-10 w-16" />}
                <p className="mt-5 text-xs uppercase tracking-[0.16em] text-gold-ink">
                  {s.n}. modul{i === 2 ? " · a harmadik lépés" : i === 0 ? " · az első lépés" : " · a második lépés"}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-forest">{s.title}</h3>
                <dl className="mt-4 space-y-4 text-[15px] leading-relaxed">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-gold-ink">Amit megtanulsz</dt>
                    <dd className="mt-1 text-ink-soft">{s.training}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-gold-ink">Amit ad</dt>
                    <dd className="mt-1 text-ink">{MODULE_GAINS[s.key].gain}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-gold-ink">Ami ebből következik</dt>
                    <dd className="mt-1 text-ink">{MODULE_GAINS[s.key].then}</dd>
                  </div>
                </dl>
                <p className="mt-auto pt-5 text-sm text-forest">{s.access}</p>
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
                {usd(m.monthlyUsd)}<span className="text-base text-ink-soft">/hó</span>
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                kb. {formatHuf(approxHuf(m.monthlyUsd))}/hó. Éves előfizetéssel {usd(m.yearlyUsd)}/év (kb. {formatHuf(approxHuf(m.yearlyUsd))}), ajándékokkal.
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
                label="Kipróbálom 7 napig ingyen"
                ariaLabel={`${m.name} tagság: kipróbálom 7 napig ingyen`}
                event={`skool-csatlakozas-${m.key}`}
              />
            </GildedCard>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-ink-soft">
          A Skoolon dollárban fizetsz; a forintösszeg tájékoztató jellegű, a pontos összeg az árfolyamtól függ. Mindkét szint
          7 napig díjmentesen kipróbálható, utána havonta vagy évente megújul, és bármikor lemondható.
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
        <h2 className="mx-auto mt-4 max-w-2xl text-balance font-serif text-3xl leading-snug text-forest">
          A cél a szabadság. Az első lépés a jelenlét.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">Gyere, és induljunk el együtt.</p>
        <div className="mt-8 flex justify-center">
          <SkoolCta label="Kipróbálom 7 napig ingyen" note={false} event="skool-csatlakozas-tarsasag-zaro" />
        </div>
        <Link href="/ut" className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm text-forest underline decoration-gold/50 underline-offset-4">
          Vissza az úthoz <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </section>
    </main>
  );
}
