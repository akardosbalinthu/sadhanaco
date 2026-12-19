import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Clock, MapPin, ShieldCheck, Star } from "lucide-react";
import { buttonPrimary, CompassDivider, GildedCard } from "@/components/ornaments";
import { Portrait } from "@/components/portrait";
import { StartGuide } from "@/components/start-guide";
import { SkoolCta } from "@/components/skool-cta";
import { eveningCtaLabel, PathCtaView, trainingCtaLabel } from "@/components/path-cta";
import { Testimonials } from "@/components/testimonials";
import { approxHuf, formatUsd, MEMBERSHIPS } from "@/lib/community";
import { pageMeta } from "@/lib/seo";
import { BlogPostCard } from "@/components/blog";
import { BLOG_LIST_COLUMNS } from "@/lib/blog";
import { loadTrainings, TRAINING_SCHEDULE, trainingPath } from "@/lib/trainings";
import { formatEventDate, formatHuf, formatTime } from "@/lib/site";
import { createPublicClient } from "@/lib/supabase/public";
import { FEEDBACK_SUMMARY, fmtScore } from "@/lib/testimonials";
import { ASANAS } from "@/data/asanas";
import { BREATHWORKS } from "@/data/breathwork";
import { MEDITATIONS } from "@/data/meditations";
import { MANTRAS } from "@/data/mantras";
import { RESEARCH } from "@/data/research";
import { GLOSSARY } from "@/data/glossary";
import { MYTHS } from "@/data/myths";
import { CLASSIC_TEXTS } from "@/data/texts";
import { TIMELINE } from "@/data/timeline";
import { LIFESTYLE_TOPICS, RECIPES } from "@/data/lifestyle";
import { YOGA_STYLES } from "@/data/yoga-styles";
import { PEOPLE } from "@/data/people";
import { READING_LIST } from "@/data/reading-list";

const ENTRY_COUNT = ASANAS.length + BREATHWORKS.length + MEDITATIONS.length + MANTRAS.length;

// A cím kulcsszóval indul (a márkanévre még nincs keresés), a leírás legfeljebb kb. 155 karakter.
export const metadata = pageMeta({
  // Az ajánlási sorrend szerint az élő alkalmak (Budapest) állnak elöl (2026. december 12., audit).
  title: "Meditáció és légzőgyakorlatok Budapesten · Kardos Bálint",
  description:
    "Egynapos élő Tréning és havi Meditációs Est Budapesten, ingyenes bevezető és tudástár. Ősi jógikus gyakorlatok modern tudományos alapon.",
  path: "/",
  shareTitle: "Ősi jógikus gyakorlatok modern tudományos alapon · Upāya Társaság",
});

/**
 * Főoldal mint elosztóoldal (2026. december 10., Bálint kérése): rövid nyitás, „Hol kezdjem?”, az ingyenes eszközök,
 * rövid bemutatkozás és egyetlen blokkban a fizetős lehetőség. A Skool-tagság minden részlete az /upaya-tarsasag oldalon.
 */
const FREE_TOOLS: { href: string; event: string; tag: string; title: string; text: string; facts?: string[]; cta: string }[] = [
  {
    href: "/ingyenes",
    event: "fooldal-bevezeto",
    tag: "E-mailben · 14 nap",
    title: "A Jelenlét Alapjai",
    text: "Naponta egy rövid levél, néhány perces feladattal: mozgás, légzés, meditáció, a tudományos háttérrel.",
    cta: "Kérem az alapozót",
  },
  {
    href: "/eletmod-terkep",
    event: "terkep-fooldal",
    tag: "Önfelmérés · 3 perc",
    title: "Életmód-térkép",
    text: "Tizennégy kérdés az életmódorvoslás hat pillére mentén. Rögtön látod, hol állsz, és mivel érdemes kezdened.",
    cta: "Kitöltöm a térképet",
  },
  {
    href: "/tudastar",
    event: "fooldal-tudastar",
    tag: `Tudástár · ${ENTRY_COUNT} adatlap`,
    title: "Gyűjtemények, eszközök, háttértudás",
    // A számok az adatból jönnek (2026. december 13., Bálint kérése: minden darabszám látszódjon). Audit, 2026. december 14.:
    // a szövegben csak a négy gyűjtemény, a többi darabszám tömör, átfutható listában a kártya alján (nem rejtve).
    text: `${ASANAS.length} ászana rajzzal, ${BREATHWORKS.length} légzéstechnika ütemezővel, ${MEDITATIONS.length} meditáció és ${MANTRAS.length} mantra, mellettük háttértudás és gyakorlati útmutatók.`,
    facts: [
      `${RESEARCH.length} kutatás`,
      `${GLOSSARY.length} fogalom`,
      `${MYTHS.length} tévhit`,
      `${CLASSIC_TEXTS.length} klasszikus szöveg`,
      `${YOGA_STYLES.length} jógastílus`,
      `${PEOPLE.length} tanító és kutató`,
      `${READING_LIST.length} magyar könyv`,
      `${TIMELINE.length} történeti állomás`,
      `${LIFESTYLE_TOPICS.length} életmódtéma`,
      `${RECIPES.length} recept`,
    ],
    cta: "Megnyitom a Tudástárat",
  },
  {
    href: "/asanak/tervezo",
    event: "fooldal-tervezo",
    tag: "Tervező · 1 perc",
    title: "Ászana-gyakorlástervező",
    text: "Nyolc kérdés után egyéni ászanasorozat a szintedhez, az idődhöz és a célodhoz, rajzokkal.",
    cta: "Összeállítom a gyakorlásom",
  },
];

/** A javasolt út: ingyen kezdeni, egy nap élőben, utána hétről hétre. */
const PATH_STEPS = [
  { href: "#ingyenes", title: "Kezdd ingyen", text: "14 napos alapozó e-mailben, Életmód-térkép, ászanatervező és napi összeállítás, mellettük a Tudástár gyűjteményei és útmutatói. Otthon, a saját tempódban." },
  { href: "/elo-esemenyek", title: "Meditációs Est", text: "Ha szeretnéd: egy este személyesen, hogy megismerj engem és a közös gyakorlást." },
  { href: "#elo", title: "Egy nap élőben", text: "Ha szeretnéd: Bevezetés a Jelenlétbe, egy nap alatt eszközöket kapsz, amelyekre a későbbi gyakorlásod épülhet." },
  { href: "#tarsasag", title: "Gyakorolj tovább", text: "Az Upāya Társaságban hétről hétre építed be a gyakorlást. Bármelyik lépésből ide léphetsz." },
];

const SKOOL_POINTS = [
  "Út a Belső Szabadságig: a fő programom légzésről és meditációról, három egymásra épülő modulban",
  "Heti élő közös meditáció és havi kérdezz-felelek",
  "Támogató közösség, amely hétről hétre a gyakorlásban tart",
];

// A legfrissebb blogbejegyzések miatt időnként újraépül; közzétételkor az admin azonnal frissíti.
export const revalidate = 300;

/** A legutóbbi három közzétett blogbejegyzés; hiba esetén (például ha a tábla még nincs kint) üres lista. */
async function latestPosts() {
  try {
    const { data } = await createPublicClient().from("blog_posts").select(BLOG_LIST_COLUMNS).order("published_at", { ascending: false }).limit(3);
    return data ?? [];
  } catch {
    return [];
  }
}

const eyebrow = "text-xs uppercase tracking-[0.18em] text-gold-ink";
const linkArrow = "inline-flex items-center gap-1.5 text-forest underline decoration-gold/50 underline-offset-4 transition-colors duration-300 hover:decoration-gold";

/** A következő meghirdetett Meditációs Est (hiba esetén nincs). */
async function nextOpenEvening() {
  try {
    const { data } = await createPublicClient().rpc("public_open_evenings");
    return data?.[0] ?? null;
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const [trainings, posts, nextEvening] = await Promise.all([loadTrainings(), latestPosts(), nextOpenEvening()]);
  const nextTraining = trainings[0];
  const trainingHref = nextTraining?.id ? trainingPath(nextTraining.id) : "/elo-esemenyek#trening";
  const fromUsd = Math.min(...MEMBERSHIPS.map((m) => m.monthlyUsd));
  return (
    <main>
      {/* Nyitás: az ígéret és az élő alkalmak (tréning, Meditációs Est), harmadikként az Upāya Társaság */}
      {/* Gépen (lg) kétoszlopos nyitás: jobbra Bálint fotója és a Meditációs Estek átlagpontszáma (audit, 2026. december 14.);
          mobilon a korábbi, egyoszlopos elrendezés marad. */}
      <section className="pb-12 pt-6 sm:pt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center lg:gap-14 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <h1 className="max-w-3xl text-balance font-serif text-[2rem] leading-tight text-forest sm:text-5xl">
            Ősi jógikus gyakorlatok modern tudományos alapon.
          </h1>
          <p className="mt-4 max-w-2xl font-serif text-xl leading-snug text-ink sm:text-2xl">
            Azonnal használható légzéstechnikák és meditációs eszközök a túlterhelt hétköznapokra.
          </p>
          {/* Bizalmi sor (2026. december 12., audit): már az első képernyőn látszik, ki vezeti az alkalmakat, milyen végzettséggel.
              A végzettség után egy rövid mondat a haszonról és annak hasznáról (Bálint kérése, 2026. december 12.).
              A Tréning, a Meditációs Est és a többi személyes alkalom gyűjtőneve: „élő események”. */}
          <Link href="/rolam" className="group mt-6 flex max-w-2xl items-center gap-4" data-track="fooldal-nyito-rolam">
            <Image
              src="/images/rolam/portre-feher-ing.webp"
              alt=""
              width={112}
              height={112}
              sizes="56px"
              priority
              className="h-14 w-14 shrink-0 rounded-full border border-gold/50 object-cover object-[50%_18%] lg:hidden"
            />
            <span className="text-[15px] leading-snug text-ink-soft">
              A nevem{" "}
              <span className="font-medium text-forest underline decoration-gold/40 underline-offset-4 transition-colors duration-300 group-hover:decoration-gold">
                Kardos Bálint
              </span>
              . Jógaoktató és életmódorvoslás-alapú életmód-tanácsadó vagyok. Meditálni tanítok, hogy könnyebben
              elaludj, és kipihenten indulj neki a napnak; hogy a nap végén ki tudj kapcsolni, és tényleg ott legyél
              azokkal, akik fontosak neked; hogy a gyakorlásod szilárd alapokra épüljön, ne maradjon abba, és évek múlva
              is megtartson. Ha régóta gyakorolsz, a felfrissített alapokkal újra elmélyülhetnek az üléseid.
            </span>
          </Link>
          <PathCtaView
            className="mt-7"
            event="fooldal-nyito"
            trainingHref={trainingHref}
            trainingLabel={trainingCtaLabel(nextTraining?.starts_at)}
            eveningHref={nextEvening ? `/nyilt-estek/${nextEvening.id}` : "/elo-esemenyek#nyilt-estek"}
            eveningLabel={eveningCtaLabel(nextEvening?.starts_at)}
          />
          {/* Mobilon is az első képernyőn a résztvevők értékelése (audit, 5. kör); gépen a fotó alatt áll. */}
          <p className="mt-5 flex items-center gap-2 text-sm leading-snug text-ink-soft lg:hidden">
            <Star className="h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.25} aria-hidden />
            <span>
              Meditációs Estek: <span className="score-green font-medium">{fmtScore(FEEDBACK_SUMMARY.average)}</span> / 10 a
              résztvevők értékelése szerint
            </span>
          </p>
        </div>
        <figure className="hidden lg:block">
          <HeroPhoto />
          <figcaption className="mt-4 flex items-baseline gap-2 text-[15px] leading-snug text-ink-soft">
            <Star className="h-4 w-4 shrink-0 self-center text-gold-ink" strokeWidth={1.25} aria-hidden />
            <span>
              Meditációs Estek: <span className="score-green font-medium">{fmtScore(FEEDBACK_SUMMARY.average)}</span> / 10 a
              résztvevők értékelése szerint
            </span>
          </figcaption>
        </figure>
      </section>

      {/* Az út négy lépésben (0–3, 2026. december 12.): részletesen az /ut oldalon */}
      <nav aria-labelledby="ut-cim" className="border-y border-line py-8">
        <h2 id="ut-cim" className={`${eyebrow} font-sans`}>
          Az út négy lépésben
        </h2>
        <ol className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PATH_STEPS.map((s, i) => (
            <li key={s.href}>
              <a href={s.href} className="group flex gap-4">
                <span
                  aria-hidden
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/60 font-serif text-lg text-gold-ink"
                >
                  {i}
                </span>
                <span>
                  <span className="block font-serif text-xl text-forest underline decoration-transparent underline-offset-4 transition-colors duration-300 group-hover:decoration-gold">
                    {s.title}
                  </span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-ink-soft">{s.text}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-sm text-ink-soft">
          Mindegyik lépés választható, és az Upāya Társaságba bármikor átléphetsz.{" "}
          <Link href="/ut" className="text-forest underline decoration-gold/50 underline-offset-4 hover:decoration-forest" data-track="fooldal-ut">
            Részletesen: Az út
          </Link>
        </p>
      </nav>

      {/* 0. lépés: ingyenes eszközök */}
      <section id="ingyenes" aria-labelledby="ingyenes-cim" className="mt-16 scroll-mt-24">
        <p className={eyebrow}>0. lépés · Ingyenes</p>
        <h2 id="ingyenes-cim" className="mt-2 text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
          Kezdd itt, díjmentesen
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          Otthon, a saját tempódban: kipróbálhatod, milyen hatással van rád néhány perc tudatos jelenlét. Nem tudod, melyikkel
          kezdd? A{" "}
          <a
            href="#hol-kezdjem"
            data-track="fooldal-hol-kezdjem"
            className="text-forest underline decoration-gold/50 underline-offset-4 hover:decoration-forest"
          >
            Hol kezdjem?
          </a>{" "}
          két kérdés után megmutatja.
        </p>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {FREE_TOOLS.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                data-track={t.event}
                className="flex h-full flex-col rounded-xl border border-line bg-paper p-6 transition-colors duration-300 hover:border-gold"
              >
                <span className="text-xs uppercase tracking-[0.16em] text-gold-ink">{t.tag}</span>
                <span className="mt-2 font-serif text-2xl text-forest">{t.title}</span>
                <span className="mt-2 flex-1 leading-relaxed text-ink-soft">
                  {t.text}
                  {t.facts && (
                    <span className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-ink-soft">
                      {t.facts.map((f, i) => (
                        <span key={f} className="whitespace-nowrap">
                          <span aria-hidden className="mr-1.5 text-gold-ink">·</span>
                          {f}
                          {i < t.facts!.length - 1 && <span className="sr-only">,</span>}
                        </span>
                      ))}
                    </span>
                  )}
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-forest">
                  {t.cta} <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {/* „Hol kezdjem?”: ha nem egyértelmű, melyik eszközzel induljon */}
        <StartGuide className="mt-8" />
      </section>

      {/* 1–2. lépés: élő tréning (és mellette, csendesebben, a Meditációs Est) */}
      <section id="elo" aria-labelledby="elo-cim" className="band mt-20 scroll-mt-24 py-16">
        <div className="max-w-3xl">
          <p className={eyebrow}>1. és 2. lépés · Személyesen, Budapesten</p>
          <h2 id="elo-cim" className="mt-2 text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
            Élőben, velem
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft sm:text-lg">
            Amit egy képernyő nem ad meg: látom, hogyan lélegzel, ott helyben segítek, és a csoport is erőt ad. Kis létszámmal,
            telefon nélkül, előzetes tapasztalat nélkül is.
          </p>
        </div>

        {nextTraining && (
          <GildedCard ornate className="mt-10 flex flex-col p-7 transition-colors duration-500 hover:border-gold/60 sm:p-9">
            <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">Egynapos élő Tréning</p>
                <h3 className="mt-2 font-serif text-3xl text-forest sm:text-4xl">
                  {/* Az egész kártya kattintható: a cím linkje kitölti a dobozt. */}
                  <Link href={trainingHref} className="after:absolute after:inset-0 after:rounded-lg">
                    {nextTraining.title}
                  </Link>
                </h3>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  Egy nap, amely után másképp veszed a levegőt. Megérted, mi történik a testedben feszültség alatt, és néhány
                  egyszerű eszközzel mész haza, amelyet másnap reggeltől használhatsz.
                </p>
                <ul className="mt-6 space-y-2.5 text-[15px] text-ink">
                  <li className="flex gap-3">
                    <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" strokeWidth={1.25} aria-hidden />
                    {formatEventDate(nextTraining.starts_at)}
                  </li>
                  <li className="flex gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" strokeWidth={1.25} aria-hidden />
                    {TRAINING_SCHEDULE}
                  </li>
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" strokeWidth={1.25} aria-hidden />
                    {nextTraining.location ?? "Budapest"}
                  </li>
                  <li className="flex gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" strokeWidth={1.25} aria-hidden />
                    Elégedettségi garanciával: ha nem érte meg, visszakapod a díjat.
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-3 lg:items-start">
                <p className="font-serif text-3xl text-ink">
                  {nextTraining.price_external_huf ? formatHuf(nextTraining.price_external_huf) : ""}
                  <span className="text-base text-ink-soft">/fő</span>
                </p>
                <Link href={trainingHref} className={`${buttonPrimary} relative z-10`} data-track="fooldal-trening">
                  Részletek és jelentkezés <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
          </GildedCard>
        )}

        {/* A Meditációs Est csendesebb, egysoros ajánló: egy estére is el lehet jönni */}
        <div className="relative mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-xl border border-line bg-paper px-6 py-5 transition-colors duration-500 hover:border-gold/60">
          <div>
            <p className="font-serif text-xl text-forest">
              <Link
                href={nextEvening ? `/nyilt-estek/${nextEvening.id}` : "/elo-esemenyek#nyilt-estek"}
                data-track="fooldal-nyilt-est"
                className="after:absolute after:inset-0 after:rounded-xl"
              >
                Előbb csak egy estére jönnél? Meditációs Est
              </Link>
            </p>
            <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] text-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.25} aria-hidden />
                Értékelés: <span className="font-medium text-forest">{fmtScore(FEEDBACK_SUMMARY.average)}</span> / 10
              </span>
              {nextEvening && (
                <span>
                  Következő: {formatEventDate(nextEvening.starts_at)}, {formatTime(nextEvening.starts_at)}
                </span>
              )}
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-forest" aria-hidden />
        </div>

        <p className="mt-6 text-sm">
          <Link href="/elo-esemenyek" className={`${linkArrow} min-h-11`}>
            Minden élő esemény <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </p>

        {/* Valódi, névtelen visszajelzések a Meditációs Estről (2026. december 12., audit: a főoldalról hiányzott a társadalmi bizonyíték). */}
        <div className="mt-14">
          <Testimonials eyebrow="Visszajelzések" title="Így élték meg a résztvevők" />
        </div>
      </section>

      {/* 3. lépés: az egyetlen havidíjas ajánlat, az Upāya Társaság */}
      <section id="tarsasag" aria-labelledby="tarsasag-cim" className="mt-20 scroll-mt-24">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className={eyebrow}>3. lépés · Online közösség a Skoolon</p>
            <h2 id="tarsasag-cim" className="mt-2 text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
              Gyakorolj tovább az Upāya Társaságban
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
              Egyedül nehéz rendszeresen gyakorolni. A Társaságban lépésről lépésre, közösségben tanulod meg, hogyan maradj
              nyugodt a hétköznapokban.
            </p>
            <ul className="mt-6 space-y-2.5">
              {SKOOL_POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-ink">
                  <Check className="mt-1.5 h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.75} aria-hidden />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-paper p-6 sm:p-8">
            <p className="font-serif text-3xl text-ink">
              <span className="text-xl text-ink-soft">havonta kb.</span> {formatHuf(approxHuf(fromUsd))}-tól
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              Két tagsági szint, mindkettő 7 napig ingyen kipróbálható, havonta vagy évente fizethető, és bármikor lemondható. Éves előfizetéssel 2 hónap
              ingyen, és ajándékba 4×60 perc egyéni konzultáció. A Skool dollárban terhel (havonta {formatUsd(fromUsd)}-tól), a forintösszeg tájékoztató.
            </p>
            <SkoolCta className="mt-6" fullWidth note={false} label="Kipróbálom 7 napig ingyen" event="skool-csatlakozas-fooldal" />
            <Link href="/upaya-tarsasag" data-track="fooldal-tarsasag-reszletek" className={`${linkArrow} mt-5 min-h-11 text-sm`}>
              Modulok, tagsági szintek, gyakori kérdések <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <CompassDivider className="my-20" />

      {/* Bemutatkozás és a megkülönböztető érték */}
      <section aria-labelledby="rolam-cim">
        <div className="grid items-center gap-10 md:grid-cols-[15rem_1fr] lg:grid-cols-[17rem_1fr] lg:gap-14">
          <Portrait className="max-w-[13rem] md:max-w-none" sizes="(min-width: 1024px) 272px, (min-width: 768px) 240px, 208px" />
          <div>
            <p className={eyebrow}>Ki vezet végig?</p>
            <h2 id="rolam-cim" className="mt-3 font-serif text-3xl leading-snug text-forest sm:text-4xl">
              A nevem Kardos Bálint.
            </h2>
            <p className="mt-4 max-w-2xl font-serif text-xl leading-relaxed text-ink">
              Jógaoktató (RYT-500) és életmódorvoslás-alapú életmód-tanácsadó (Lifestyle Medicine Consultant, LifestylePro) vagyok. 2009 óta meditálok, és megjártam
              a kiégést, a pánikbetegséget és a krónikus álmatlanságot is.
            </p>
            <h3 className="mt-8 font-serif text-2xl text-forest">Két irányból vizsgálom ugyanazt</h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <p className="leading-relaxed text-ink-soft">
                <span className="text-ink">A jóga felől:</span> a mozgás, a légzés és a meditáció több ezer éves gyakorlatait Indiában
                tanultam, 500 órás jógaoktató-képzésen, Rishikeshben.
              </p>
              <p className="leading-relaxed text-ink-soft">
                <span className="text-ink">Az életmódorvoslás felől:</span> megmutatom, mi történik gyakorlás közben a
                testedben, és hogyan épül fel az egészséges élet a hat pillér mentén.
              </p>
            </div>
            <Link href="/rolam" className={`${linkArrow} mt-6`}>
              Az én történetem <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            </Link>
          </div>
        </div>
      </section>


      {posts.length > 0 && (
        <section aria-labelledby="blog-friss" className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className={eyebrow}>Blog</p>
              <h2 id="blog-friss" className="mt-2 text-balance font-serif text-3xl leading-snug text-forest">
                Szakmai cikkek
              </h2>
              <p className="mt-3 leading-relaxed text-ink-soft">
                A légzésről, a meditációról, a stresszről és az alvásról: mit tanít a hagyomány, és mit mond róla a kutatás. Forrásokkal, gyakorlati tanácsokkal.
              </p>
            </div>
            <Link prefetch={false} href="/blog" className={`${linkArrow} text-sm`}>
              Minden cikk <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div
            className={`mt-8 grid gap-6 ${posts.length === 1 ? "max-w-xl" : posts.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}
          >
            {posts.map((p) => (
              <BlogPostCard key={p.id} post={p} headingLevel="h3" />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

/**
 * A gépes nyitás fotója (audit, 5. kör): ez az oldal legnagyobb eleme (LCP) gépen, ezért magas letöltési prioritással
 * töltődik. A <picture> forrása csak 1024 px fölött érvényes, így telefonon (ahol a fotó rejtett) le sem töltődik.
 */
const HERO_SIZES = "(min-width: 1280px) 320px, 288px";
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAACH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
function HeroPhoto() {
  const {
    props: { srcSet, ...rest },
  } = getImageProps({
    src: "/images/rolam/portre-feher-ing.webp",
    alt: "Kardos Bálint fehér ingben, a szabadban",
    width: 1200,
    height: 1500,
    sizes: HERO_SIZES,
    priority: true,
  });
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={srcSet} sizes={HERO_SIZES} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- az alt a getImageProps-ból jön (rest) */}
      <img
        {...rest}
        src={BLANK}
        fetchPriority="high"
        className="aspect-[4/5] w-full rounded-2xl border border-line object-cover object-[50%_20%]"
      />
    </picture>
  );
}
