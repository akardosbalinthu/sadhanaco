import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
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
      text: `${INTRO.name}: ${INTRO.days} napos e-mailes alapozó, naponta egy rövid levéllel és egy pár perces feladattal. Mellette ingyenes eszközök: az Életmód-térkép, az ászana-gyakorlástervező és a napi összeállítás. A Tudástárban gyűjtemények, útmutatók és kutatások várnak, a saját tempódban.`,
      facts: ["0 Ft", "előképzettség nélkül", "bármikor leiratkozhatsz"],
      href: "/ingyenes",
      cta: "Kérem az ingyenes alapozót",
      optional: true,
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
      facts: [`havi ${formatUsd(fromUsd)}-tól (kb. ${formatHuf(approxHuf(fromUsd))})`, "éves előfizetéssel 2 hónap ingyen", "bármikor lemondható"],
      href: "/upaya-tarsasag",
      cta: "Megnézem az Upāya Társaságot",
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

      <ol className="mt-14 space-y-4">
        {stations.map((s, i) => (
          <li key={s.n}>
            <section
              aria-labelledby={`allomas-${s.n}`}
              className={`grid gap-6 rounded-2xl border p-6 sm:grid-cols-[auto_1fr] sm:p-8 ${
                s.n === 3 ? "border-gold/60 bg-gold-soft/20" : "border-line bg-paper"
              }`}
            >
              <span
                aria-hidden
                className={`flex h-12 w-12 items-center justify-center rounded-full font-serif text-2xl ${
                  s.optional ? "border border-dashed border-gold/70 text-gold-ink" : "border border-gold/70 text-gold-ink"
                }`}
              >
                {s.n}
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">
                  {s.n}. lépés · {s.tag}
                </p>
                <h2 id={`allomas-${s.n}`} className="mt-2 font-serif text-2xl text-forest sm:text-3xl">
                  {s.title}
                </h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{s.text}</p>
                <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                  {s.facts.map((f) => (
                    <li key={f} className="rounded-full border border-line bg-paper px-3 py-1 text-ink-soft">
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link href={s.href} className={s.n === 3 ? buttonPrimary : buttonSecondary} data-track={`ut-${s.n}`}>
                    {s.cta} <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  {s.n < 3 && (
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
            </section>
            {i < stations.length - 1 && (
              <p className="flex items-center gap-2 py-2 pl-9 text-sm text-ink-soft sm:pl-11">
                <ArrowDown className="h-4 w-4 text-gold-ink" aria-hidden />
                {stations[i + 1].optional ? "ha szeretnéd" : "amikor készen állsz"}
              </p>
            )}
          </li>
        ))}
      </ol>

      <section aria-labelledby="gyakorlott-cim" className="mt-16 rounded-2xl border border-line bg-paper-deep/50 p-6 sm:p-8">
        <h2 id="gyakorlott-cim" className="font-serif text-2xl text-forest">
          Évek óta gyakorolsz?
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          Akkor kezdheted rögtön a 3. lépéssel. Az Upāya Társaságban a Jelenlét modul a csatlakozás napjától nyitva van.
        </p>
        <a
          href={COMMUNITY.skoolUrl ?? "/upaya-tarsasag#tagsag"}
          className={`${buttonPrimary} mt-6`}
          data-track="ut-gyakorlott-skool"
          target="_blank"
          rel="noopener"
        >
          Csatlakozom a Skoolon <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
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
