import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonPrimary, buttonSecondary, PageHeader, SectionTitle } from "@/components/ornaments";
import { approxHuf, COMMUNITY, formatUsd, MEMBERSHIPS } from "@/lib/community";
import { INTRO } from "@/lib/intro";
import { OPEN_EVENING_PRICE_HUF } from "@/lib/open-evening-form";
import { createPublicClient } from "@/lib/supabase/public";
import { TRAINING_PRICE_HUF, trainingPath } from "@/lib/training-path";
import { loadTrainings } from "@/lib/trainings";
import { formatHuf } from "@/lib/site";
import { faqLd, jsonLd, pageMeta } from "@/lib/seo";

/**
 * „Az út” (2026. december 12., Bálint kérése): tisztázó oldal arról, hogyan illenek egymáshoz a szolgáltatások.
 * Minden lépés választható (az ingyenes alapok is). 0. ingyenes alapok (A Jelenlét Alapjai) → 1. Meditációs Est → 2. egynapos tréning
 * (gyorsan ad eszközöket, amelyekre a későbbi gyakorlás épül; más tananyag, mint a Társaságé, kihagyható)
 * → 3. Upāya Társaság (Skool), ahová bármelyik lépésből, vagy rögtön is lehet lépni.
 */
export const metadata = pageMeta({
  title: "Az út: hogyan kapcsolódnak egymáshoz a lehetőségek",
  description:
    "Ingyenes alapozó, Meditációs Est, egynapos élő Tréning és az Upāya Társaság: egy áttekintés arról, melyik mire való, és honnan hová léphetsz tovább.",
  path: "/ut",
});

export const revalidate = 300;

/** „január 30.” Budapest-idő szerint. */
const shortDate = (iso: string) =>
  new Intl.DateTimeFormat("hu-HU", { timeZone: "Europe/Budapest", month: "long", day: "numeric" }).format(new Date(iso));

async function nextEvening() {
  try {
    const { data } = await createPublicClient().rpc("public_open_evenings");
    return data?.[0] ?? null;
  } catch {
    return null;
  }
}

const FAQ = [
  {
    q: "Végig kell mennem minden lépésen?",
    a: "Nem. Minden lépés választható, az ingyenes alapok is. Bármelyiket kihagyhatod, és az Upāya Társaságba bármikor beléphetsz, akár rögtön az elején is.",
  },
  {
    q: "Ismétli egymást az egynapos Tréning és az Upāya Társaság?",
    a: "Nem. A kettő más tananyag, és egymásra épül: a Tréning egyetlen nap alatt ad olyan eszközöket, amelyekkel megalapozod a későbbi gyakorlásodat, például az Upāya Társaságban. A Tréning ugyanakkor kihagyható, a Társaságot nélküle is elkezdheted.",
  },
  {
    q: "Melyik lépéssel kezdjek, ha évek óta meditálok?",
    a: "Kezdheted rögtön az Upāya Társasággal. Az ingyenes bevezető akkor is hasznos, ha az alapokat szeretnéd felfrissíteni, de nem feltétel.",
  },
  {
    q: "A Meditációs Estre csak egyszer jöhetek?",
    a: "Bármikor jöhetsz, akárhányszor. Minden hónapban más témával és más meditációval készülök, így minden est új, és a többi lépés mellett is bekapcsolódhatsz bármelyik alkalomba.",
  },
];

type Station = {
  n: number;
  tag: string;
  title: string;
  text: string;
  facts: string[];
  href: string;
  cta: string;
  optional?: boolean;
  /** Kiemelő címke a kártya tetején (a minta „Kezdőknek ajánlott” jelölése mintájára). */
  badge?: string;
};

export default async function UtPage() {
  const [trainings, evening] = await Promise.all([loadTrainings(), nextEvening()]);
  const training = trainings[0];
  const fromUsd = Math.min(...MEMBERSHIPS.map((m) => m.monthlyUsd));

  const stations: Station[] = [
    {
      n: 0,
      tag: "Választható · ingyenes · otthon",
      title: "Az alapok",
      text: `${INTRO.name}: ${INTRO.days} napos e-mailes alapozó, naponta egy rövid levéllel és néhány perces feladattal. Mellette ingyenes eszközök: az Életmód-térkép, az ászana-gyakorlástervező és a napi összeállítás. A Tudástárban gyűjtemények, útmutatók és kutatások várnak, a saját tempódban.`,
      facts: ["0 Ft", "előképzettség nélkül", "bármikor leiratkozhatsz"],
      href: "/ingyenes",
      cta: "Kérem az ingyenes alapozót",
      optional: true,
      badge: "Ingyenes kezdés",
    },
    {
      n: 1,
      tag: "Választható · személyesen",
      title: "Meditációs Est",
      text: "Egy nyugodt este Budapesten, kis csoportban. Minden hónapban más téma és más meditáció, így minden alkalom új. Jó első személyes találkozás: megismersz engem és a közös gyakorlást. Később is bármikor visszajöhetsz, a többi lépés mellett is.",
      facts: [`${formatHuf(OPEN_EVENING_PRICE_HUF)}/fő`, "havonta más meditáció", evening ? `következő: ${shortDate(evening.starts_at)}` : "Budapest"],
      href: evening ? `/nyilt-estek/${evening.id}` : "/elo-esemenyek",
      cta: "Megnézem az esteket",
      optional: true,
    },
    {
      n: 2,
      tag: "Választható · egy teljes nap",
      title: "Bevezetés a Jelenlétbe",
      text: "Egyetlen nap alatt gyorsan kapsz eszközöket, amelyekkel megalapozhatod a későbbi gyakorlásodat, például az Upāya Társaságban: egy stresszes helyzetekben is használható légzést, egy kezdőbarát meditációt, és a nap végén mélyrelaxációt. Hazaviszed, és másnap reggel már önállóan gyakorolhatsz.",
      facts: [`${formatHuf(TRAINING_PRICE_HUF)}/fő`, "9:00 és 17:00 között", training ? `következő: ${shortDate(training.starts_at)}` : "Budapest"],
      href: training?.id ? trainingPath(training.id) : "/elo-esemenyek",
      cta: "Megnézem a Bevezető Tréninget",
      optional: true,
    },
    {
      n: 3,
      tag: "Online · hétről hétre",
      title: "Az Upāya Társaság",
      text: "Rendszeres gyakorlás közösségben, a Skoolon. Itt tanítom a fő programomat, az Út a Belső Szabadságig három egymásra épülő modulját (Jelenlét, Tudatosság, Szabadság), mindegyikhez integrációs programmal. Mellette heti élő közös meditáció, havi kérdezz-felelek. Itt épül be a gyakorlás a hétköznapjaidba.",
      facts: ["7 napig ingyen", `utána havi ${formatUsd(fromUsd)}-tól (kb. ${formatHuf(approxHuf(fromUsd))})`, "éves előfizetéssel 2 hónap ingyen", "bármikor lemondható"],
      href: "/upaya-tarsasag",
      cta: "Megnézem az Upāya Társaságot",
      badge: "A fő program",
    },
  ];

  return (
    <main className="py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqLd(FAQ)) }} />
      <PageHeader eyebrow="Áttekintés" title="Az út négy lépésben">
        <p>
          Négy lehetőség, egy irány: hogy a légzés és a meditáció a hétköznapjaid része legyen. A lépések egymásra épülnek, de
          mindegyik választható: bármelyiket kihagyhatod, és az Upāya Társaságba bármelyik lépésből, akár rögtön is átléphetsz.
        </p>
      </PageHeader>

      <aside className="mt-12 max-w-2xl rounded-r-lg border-l-2 border-gold bg-paper-deep/70 px-5 py-4 text-sm leading-relaxed text-ink-soft">
        A szaggatott keretes számok választható lépést jelölnek. Az Upāya Társaságba bármelyik lépésből, akár rögtön az elején is
        átléphetsz.
      </aside>

      {/* Idővonal (2026. december 14., Bálint kérése): középvonal számozott körökkel, a kártyák felváltva bal és jobb oldalon;
          telefonon a vonal bal oldalra kerül, és minden kártya mellette sorakozik. */}
      <ol className="relative mt-14 space-y-10 before:absolute before:inset-y-6 before:left-6 before:w-px before:bg-line md:space-y-0 md:before:left-1/2">
        {stations.map((s, i) => {
          const left = i % 2 === 1;
          const main = s.n === 3;
          return (
            <li
              key={s.n}
              className={`relative grid grid-cols-[3rem_1fr] gap-x-4 md:grid-cols-[1fr_5rem_1fr] md:gap-x-0 ${i > 0 ? "md:-mt-10" : ""}`}
            >
              <div className="col-start-1 row-start-1 flex justify-center pt-5 md:col-start-2">
                <span
                  aria-hidden
                  className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-paper font-serif text-xl text-gold-ink ${
                    s.optional ? "border border-dashed border-gold/70" : "border-2 border-gold"
                  }`}
                >
                  {s.n}
                </span>
              </div>

              <div className={`col-start-2 row-start-1 ${left ? "md:col-start-1 md:pr-6" : "md:col-start-3 md:pl-6"}`}>
                <section
                  aria-labelledby={`allomas-${s.n}`}
                  className={`rounded-xl border p-6 ${main ? "border-moss/25 bg-moss-tint/60" : "border-line bg-paper-deep/60"}`}
                >
                  {s.badge && (
                    <p
                      className={`mb-4 inline-flex items-center gap-2 rounded-md border px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] ${
                        main ? "border-moss/25 bg-paper/70 text-moss" : "border-gold/40 bg-paper/70 text-gold-ink"
                      }`}
                    >
                      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${main ? "bg-moss" : "bg-gold"}`} />
                      {s.badge}
                    </p>
                  )}
                  <p className="text-[11px] uppercase tracking-[0.16em] text-gold-ink">
                    {s.n}. lépés · {s.tag}
                  </p>
                  <h2 id={`allomas-${s.n}`} className="mt-2 font-serif text-2xl leading-snug text-forest">
                    {s.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{s.text}</p>
                  <p className="mt-4 text-xs text-ink-soft">{s.facts.join(" · ")}</p>
                </section>

                <div className={`mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 ${left ? "md:justify-end" : ""}`}>
                  <Link
                    href={s.href}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm transition-colors duration-500 ${
                      main ? "border-forest bg-forest text-paper hover:bg-forest/85" : "border-line bg-paper text-forest hover:border-forest/50"
                    }`}
                    data-track={`ut-${s.n}`}
                  >
                    {s.cta} <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  {!main && (
                    <Link
                      href="/upaya-tarsasag"
                      className="inline-flex min-h-11 items-center text-sm text-forest underline decoration-gold/50 underline-offset-4 transition-colors duration-300 hover:decoration-forest"
                      data-track={`ut-${s.n}-tarsasag`}
                    >
                      Innen is átléphetsz az Upāya Társaságba
                    </Link>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <section
        aria-labelledby="gyakorlott-cim"
        className="mt-24 bg-paper-deep py-16 shadow-[0_0_0_100vmax_var(--color-paper-deep)] [clip-path:inset(0_-100vmax)] sm:py-20"
      >
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Ha már gyakorolsz</p>
            <h2 id="gyakorlott-cim" className="mt-4 font-serif text-4xl leading-tight text-forest sm:text-5xl">
              Évek óta gyakorolsz?
              <span className="block italic text-moss">Kezdd a 3. lépéssel.</span>
            </h2>
          </div>
          <div>
            <p className="leading-relaxed text-ink-soft">
              Az előző lépések nem feltételek. Az Upāya Társaságban a Jelenlét modul a csatlakozás napjától nyitva van, és 7 napig díj nélkül kipróbálhatod.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={COMMUNITY.skoolUrl ?? "/upaya-tarsasag#tagsag"}
                className={buttonPrimary}
                data-track="ut-gyakorlott-skool"
                target="_blank"
                rel="noopener"
              >
                Kipróbálom 7 napig ingyen <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <Link href="/upaya-tarsasag" className={buttonSecondary} data-track="ut-gyakorlott-tarsasag">
                Részletek
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="kerdesek-cim" className="mt-16">
        <SectionTitle eyebrow="Gyakori kérdések" title="Ami gyakran felmerül" />
        <dl className="mt-8 max-w-3xl space-y-6">
          {FAQ.map((f) => (
            <div key={f.q}>
              <dt className="font-serif text-xl text-forest">{f.q}</dt>
              <dd className="mt-2 leading-relaxed text-ink-soft">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
