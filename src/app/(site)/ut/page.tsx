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
 *
 * Megjelenés (2026. december 14., Bálint kérése egy mintaoldal alapján): függőleges idővonal középen számozott
 * karikákkal, váltakozva bal és jobb oldali kártyákkal, alattuk kapcsolódó címkékkel; telefonon az idővonal bal oldalra kerül.
 * Utána kétoszlopos záró sáv („Évek óta gyakorolsz?”).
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

type Chip = { label: string; text: string; href?: string };

type Station = {
  n: number;
  badge: string;
  tag: string;
  title: string;
  text: string;
  facts: string[];
  chips: Chip[];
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
      badge: "Választható",
      tag: "Ingyenes · otthon",
      title: "Az alapok",
      text: `${INTRO.name}: ${INTRO.days} napos e-mailes alapozó, naponta egy rövid levéllel és néhány perces feladattal. Mellette ingyenes eszközök és a Tudástár gyűjteményei, útmutatói, a saját tempódban.`,
      facts: ["0 Ft", "előképzettség nélkül", "bármikor leiratkozhatsz"],
      chips: [
        { label: "Eszköz", text: "Életmód-térkép", href: "/eletmod-terkep" },
        { label: "Eszköz", text: "Ászana-gyakorlástervező", href: "/asanak/tervezo" },
        { label: "Gyűjtemény", text: "Tudástár", href: "/tudastar" },
      ],
      href: "/ingyenes",
      cta: "Kérem az ingyenes alapozót",
      optional: true,
    },
    {
      n: 1,
      badge: "Választható",
      tag: "Személyesen · Budapest",
      title: "Meditációs Est",
      text: "Egy nyugodt este kis csoportban. Minden hónapban más téma és más meditáció, így minden alkalom új. Jó első személyes találkozás: megismersz engem és a közös gyakorlást. Később is bármikor visszajöhetsz, a többi lépés mellett is.",
      facts: [`${formatHuf(OPEN_EVENING_PRICE_HUF)}/fő`, "havonta más meditáció", "kis csoport"],
      chips: evening ? [{ label: "Következő est", text: shortDate(evening.starts_at), href: `/nyilt-estek/${evening.id}` }] : [],
      href: evening ? `/nyilt-estek/${evening.id}` : "/elo-esemenyek",
      cta: "Megnézem az esteket",
      optional: true,
    },
    {
      n: 2,
      badge: "Választható",
      tag: "Személyesen · egy teljes nap",
      title: "Bevezetés a Jelenlétbe",
      text: "Egyetlen nap alatt gyorsan kapsz eszközöket, amelyekkel megalapozhatod a későbbi gyakorlásodat, például az Upāya Társaságban. Hazaviszed, és másnap reggel már önállóan gyakorolhatsz.",
      facts: [`${formatHuf(TRAINING_PRICE_HUF)}/fő`, "9:00 és 17:00 között", ...(training ? [`következő: ${shortDate(training.starts_at)}`] : [])],
      chips: [
        { label: "A nap része", text: "Légzés nehéz helyzetekre" },
        { label: "A nap része", text: "Kezdőbarát meditáció" },
        { label: "A nap része", text: "Mélyrelaxáció" },
      ],
      href: training?.id ? trainingPath(training.id) : "/elo-esemenyek",
      cta: "Megnézem a Bevezető Tréninget",
      optional: true,
    },
    {
      n: 3,
      badge: "Ide vezet az út",
      tag: "Online · hétről hétre",
      title: "Az Upāya Társaság",
      text: "Rendszeres gyakorlás közösségben, a Skoolon. Itt tanítom a fő programomat, az Út a Belső Szabadságig három egymásra épülő modulját, mindegyikhez integrációs programmal. Mellette heti élő közös meditáció és havi kérdezz-felelek. Itt épül be a gyakorlás a hétköznapjaidba.",
      facts: ["7 napig ingyen", `utána havi ${formatUsd(fromUsd)}-tól (kb. ${formatHuf(approxHuf(fromUsd))})`, "éves előfizetéssel 2 hónap ingyen", "bármikor lemondható"],
      chips: [
        { label: "1. modul", text: "Jelenlét", href: "/upaya-tarsasag#modulok" },
        { label: "2. modul", text: "Tudatosság", href: "/upaya-tarsasag#modulok" },
        { label: "3. modul", text: "Szabadság", href: "/upaya-tarsasag#modulok" },
      ],
      href: "/upaya-tarsasag",
      cta: "Megnézem az Upāya Társaságot",
    },
  ];

  return (
    <main className="py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqLd(FAQ)) }} />
      <PageHeader eyebrow="A gyakorlás útja" title="Az út négy lépésben">
        <p>
          Négy lehetőség, egy irány: hogy a légzés és a meditáció a hétköznapjaid része legyen. A lépések egymásra épülnek, de
          mindegyik választható.
        </p>
      </PageHeader>

      <p className="mt-8 max-w-2xl rounded-r-lg border-l-2 border-gold bg-gold-soft/25 px-4 py-3 text-sm leading-relaxed text-ink-soft">
        A szaggatott karikával jelölt lépéseket kihagyhatod. Az Upāya Társaságba bármelyik lépésből, akár rögtön az elején is
        átléphetsz.
      </p>

      <ol className="relative mt-14">
        <span aria-hidden className="absolute bottom-6 left-5 top-6 w-px bg-line md:left-1/2 md:-translate-x-1/2" />
        {stations.map((s, i) => {
          const right = i % 2 === 0;
          const main = !s.optional;
          return (
            <li
              key={s.n}
              className={`relative grid grid-cols-[2.5rem_1fr] gap-x-3 pb-12 last:pb-0 sm:gap-x-4 md:grid-cols-[1fr_3.5rem_1fr] md:gap-x-6 ${
                i > 0 ? "md:-mt-40" : ""
              }`}
            >
              <span
                aria-hidden
                className={`z-10 col-start-1 row-start-1 flex h-10 w-10 items-center justify-center rounded-full bg-paper font-serif text-lg text-gold-ink md:col-start-2 md:mx-auto md:mt-6 ${
                  main ? "border-2 border-gold" : "border border-dashed border-gold/80"
                }`}
              >
                {s.n}
              </span>
              <div className={`col-start-2 row-start-1 ${right ? "md:col-start-3" : "md:col-start-1"}`}>
                <section
                  aria-labelledby={`allomas-${s.n}`}
                  className={`rounded-xl border p-5 sm:p-6 shadow-[0_1px_2px_rgba(28,37,32,0.04)] ${
                    main ? "border-gold/60 bg-gold-soft/20" : "border-line bg-paper-deep/40"
                  }`}
                >
                  <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-moss-soft">
                    <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${main ? "bg-gold" : "bg-moss-soft/70"}`} />
                    {s.badge}
                  </p>
                  <p className="mt-3 text-xs uppercase tracking-[0.16em] text-gold-ink">
                    {s.n}. lépés · {s.tag}
                  </p>
                  <h2 id={`allomas-${s.n}`} className="mt-1.5 font-serif text-2xl text-forest">
                    {s.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-ink-soft">{s.text}</p>
                  <p className="mt-4 text-sm text-ink-soft">{s.facts.join(" · ")}</p>
                  <div className="mt-5 flex flex-col items-start gap-3">
                    <Link href={s.href} className={main ? buttonPrimary : buttonSecondary} data-track={`ut-${s.n}`}>
                      {s.cta} <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                    {s.optional && (
                      <Link
                        href="/upaya-tarsasag"
                        className="inline-flex min-h-11 items-center text-sm text-forest underline decoration-gold/50 underline-offset-4 transition-colors duration-300 hover:decoration-forest"
                        data-track={`ut-${s.n}-tarsasag`}
                      >
                        Innen is átléphetsz az Upāya Társaságba
                      </Link>
                    )}
                  </div>
                </section>
                {s.chips.length > 0 && (
                  <ul className={`mt-3 flex flex-col gap-2 ${right ? "items-start" : "items-start md:items-end"}`}>
                    {s.chips.map((c) => {
                      const inner = (
                        <>
                          <span className="shrink-0 whitespace-nowrap rounded border border-line px-1.5 py-0.5 text-[10px] uppercase tracking-[0.12em] text-ink-soft">
                            {c.label}
                          </span>
                          <span>{c.text}</span>
                          {c.href && <ArrowRight className="h-3.5 w-3.5 text-gold-ink" aria-hidden />}
                        </>
                      );
                      const cls =
                        "inline-flex items-center gap-2 rounded-lg border border-line bg-paper px-2.5 py-1.5 text-sm text-forest";
                      return (
                        <li key={c.text}>
                          {c.href ? (
                            <Link
                              href={c.href}
                              className={`${cls} min-h-11 transition-colors duration-300 hover:border-gold/60`}
                              data-track={`ut-${s.n}-cimke`}
                            >
                              {inner}
                            </Link>
                          ) : (
                            <span className={cls}>{inner}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <section aria-labelledby="gyakorlott-cim" className="band mt-20 py-14">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Rögtön a 3. lépés</p>
            <h2 id="gyakorlott-cim" className="mt-3 font-serif text-4xl leading-tight text-forest">
              Évek óta
              <br />
              <em className="text-moss-soft">gyakorolsz?</em>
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
