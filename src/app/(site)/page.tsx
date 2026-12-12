import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Clock, MapPin, ShieldCheck, Star } from "lucide-react";
import { buttonPrimary, CompassDivider, GildedCard } from "@/components/ornaments";
import { Portrait } from "@/components/portrait";
import { StartGuide } from "@/components/start-guide";
import { SkoolCta } from "@/components/skool-cta";
import { approxHuf, MEMBERSHIPS } from "@/lib/community";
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

const ENTRY_COUNT = ASANAS.length + BREATHWORKS.length + MEDITATIONS.length + MANTRAS.length;

// A cím kulcsszóval indul (a márkanévre még nincs keresés), a leírás legfeljebb kb. 155 karakter.
export const metadata = pageMeta({
  title: "Légzőgyakorlatok és meditáció online közösségben · Upāya Társaság",
  description:
    "Ősi légző- és meditációs gyakorlatok modern tudományos alapon, a túlterhelt hétköznapokra. Ingyenes bevezető, önfelmérés, tudástár és online közösség.",
  path: "/",
  shareTitle: "Ősi jógikus gyakorlatok modern tudományos alapon · Upāya Társaság",
});

/**
 * Főoldal mint elosztóoldal (2026. december 10., Bálint kérése): rövid nyitás, „Hol kezdjem?”, az ingyenes eszközök,
 * rövid bemutatkozás és egyetlen blokkban a fizetős lehetőség. A Skool-tagság minden részlete az /upaya-tarsasag oldalon.
 */
const FREE_TOOLS = [
  {
    href: "/ingyenes",
    event: "fooldal-bevezeto",
    tag: "E-mailben · 14 nap",
    title: "A Jelenlét Alapjai",
    text: "Naponta egy rövid levél, egy pár perces feladattal: mozgás, légzés, meditáció, a tudományos háttérrel.",
    cta: "Kérem a bevezetőt",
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
    title: "Ászanák, légzés, meditáció, mantrák",
    text: "Négy enciklopédia kereshetően, kutatási háttérrel és ellenjavallatokkal; a légzéstechnikákhoz ütemezővel.",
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
  { href: "#ingyenes", title: "Kezdd ingyen", text: "Bevezető, Életmód-térkép, Tudástár és ászanatervező, otthon, a saját tempódban." },
  { href: "#elo", title: "Egy nap élőben", text: "Bevezetés a Jelenlétbe: egy teljes nap személyesen, kis csoportban, velem." },
  { href: "#tarsasag", title: "Gyakorolj tovább", text: "Az Upāya Társaságban hétről hétre, közösségben építed be a gyakorlást." },
];

const SKOOL_POINTS = [
  "Az alapoktól felépített tananyag légzésről és meditációról, három szakaszban",
  "Heti élő közös meditáció és havi kérdezz-felelek",
  "Támogató közösség, amely hétről hétre megtart",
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

/** „január 30.” Budapest-idő szerint. */
const shortDate = (iso: string) =>
  new Intl.DateTimeFormat("hu-HU", { timeZone: "Europe/Budapest", month: "long", day: "numeric" }).format(new Date(iso));

export default async function HomePage() {
  const [trainings, posts, nextEvening] = await Promise.all([loadTrainings(), latestPosts(), nextOpenEvening()]);
  const nextTraining = trainings[0];
  const trainingHref = nextTraining?.id ? trainingPath(nextTraining.id) : "/elo-esemenyek#trening";
  const fromUsd = Math.min(...MEMBERSHIPS.map((m) => m.monthlyUsd));
  return (
    <main>
      {/* Nyitás: az ígéret és a két fő irány (ingyenes kezdés, élő tréning) */}
      <section className="pb-12 pt-6 sm:pt-10">
        <h1 className="max-w-3xl text-balance font-serif text-[2rem] leading-tight text-forest sm:text-5xl">
          Ősi jógikus gyakorlatok modern tudományos alapon.
        </h1>
        <p className="mt-4 max-w-2xl font-serif text-xl leading-snug text-ink sm:text-2xl">
          Azonnal használható légzéstechnikák és meditációs eszközök a túlterhelt hétköznapokra.
        </p>
        <p className="mt-5 max-w-2xl leading-relaxed text-ink-soft sm:text-lg">
          Mindenki helyett helytállsz, de rád ki figyel? Itt megtalálod, hogyan csendesítheted le a légzéseddel a túlpörgött
          idegrendszert. Kezdd ingyenes eszközökkel otthon, vagy gyere el egy teljes napra, és tanuld meg személyesen, velem.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#ingyenes"
            data-umami-event="fooldal-nyito-ingyenes"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg min-[440px]:w-auto bg-forest px-5 text-[15px] font-medium text-paper transition-colors duration-300 hover:bg-forest/85"
          >
            Ingyenes eszközök
          </a>
          <Link
            href={trainingHref}
            data-umami-event="fooldal-nyito-trening"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 min-[440px]:w-auto rounded-lg border border-gold/70 bg-paper-deep px-5 text-[15px] text-forest transition-colors duration-300 hover:border-gold"
          >
            <CalendarDays className="h-4 w-4 text-gold-ink" aria-hidden />
            {nextTraining ? `Élő tréning, ${shortDate(nextTraining.starts_at)}` : "Élő tréning"}
          </Link>
        </div>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
          Már gyakorolsz, és kihagynád a bevezetőt?{" "}
          <Link
            href="/upaya-tarsasag"
            data-umami-event="fooldal-nyito-tarsasag"
            className="text-forest underline decoration-gold/50 underline-offset-4 transition-colors duration-300 hover:decoration-gold"
          >
            Az Upāya Társaságban
          </Link>{" "}
          rögtön hétről hétre haladhatsz tovább.
        </p>
      </section>

      {/* Az út három lépésben: egy javasolt sorrend, hogy ne kelljen mindent egyszerre átlátni */}
      <nav aria-labelledby="ut-cim" className="border-y border-line py-8">
        <h2 id="ut-cim" className={`${eyebrow} font-sans`}>
          Az út három lépésben
        </h2>
        <ol className="mt-5 grid gap-6 sm:grid-cols-3">
          {PATH_STEPS.map((s, i) => (
            <li key={s.href}>
              <a href={s.href} className="group flex gap-4">
                <span
                  aria-hidden
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/60 font-serif text-lg text-gold-ink"
                >
                  {i + 1}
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
        <p className="mt-5 text-sm text-ink-soft">Ez a javasolt sorrend, de bármelyik lépéssel kezdhetsz.</p>
      </nav>

      {/* 1. lépés: ingyenes eszközök */}
      <section id="ingyenes" aria-labelledby="ingyenes-cim" className="mt-16 scroll-mt-24">
        <p className={eyebrow}>1. lépés · Ingyenes</p>
        <h2 id="ingyenes-cim" className="mt-2 text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
          Kezdd itt, díjmentesen
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          Otthon, a saját tempódban: kipróbálhatod, milyen hatással van rád néhány perc tudatos légzés.
        </p>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {FREE_TOOLS.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                data-umami-event={t.event}
                className="flex h-full flex-col rounded-xl border border-line bg-paper p-6 transition-colors duration-300 hover:border-gold"
              >
                <span className="text-xs uppercase tracking-[0.16em] text-gold-ink">{t.tag}</span>
                <span className="mt-2 font-serif text-2xl text-forest">{t.title}</span>
                <span className="mt-2 flex-1 leading-relaxed text-ink-soft">{t.text}</span>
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

      {/* 2. lépés: élő tréning (és mellette, csendesebben, a Meditációs Est) */}
      <section id="elo" aria-labelledby="elo-cim" className="band mt-20 scroll-mt-24 py-16">
        <div className="max-w-3xl">
          <p className={eyebrow}>2. lépés · Személyesen, Budapesten</p>
          <h2 id="elo-cim" className="mt-2 text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
            Egy nap élőben, velem
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft sm:text-lg">
            Amit egy képernyő nem ad meg: látom, hogyan lélegzel, ott helyben segítek, és a csoport megtart. Kis létszámmal,
            telefon nélkül, előzetes tapasztalat nélkül is.
          </p>
        </div>

        {nextTraining && (
          <GildedCard ornate className="mt-10 flex flex-col p-7 transition-colors duration-500 hover:border-gold/60 sm:p-9">
            <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">Egynapos élő tréning</p>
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
                  <span className="text-base text-ink-soft"> / fő</span>
                </p>
                {nextTraining.seats_left !== null && nextTraining.seats_left > 0 && nextTraining.seats_left <= 5 && (
                  <p className="text-sm text-ink-soft">Már csak {nextTraining.seats_left} hely</p>
                )}
                <Link href={trainingHref} className={`${buttonPrimary} relative z-10`} data-umami-event="fooldal-trening">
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
                data-umami-event="fooldal-nyilt-est"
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
              <span className="text-xl text-ink-soft">kb.</span> {formatHuf(approxHuf(fromUsd))}-tól{" "}
              <span className="text-base text-ink-soft">/ hó</span>
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              Két tagsági szint, mindkettő 7 napig ingyen kipróbálható, és bármikor lemondható. A Skool dollárban terhel
              (${fromUsd}), a forintösszeg tájékoztató.
            </p>
            <SkoolCta className="mt-6" fullWidth note={false} label="Kipróbálom 7 napig ingyen" event="skool-csatlakozas-fooldal" />
            <Link href="/upaya-tarsasag" data-umami-event="fooldal-tarsasag-reszletek" className={`${linkArrow} mt-5 text-sm`}>
              Szakaszok, tagsági szintek, gyakori kérdések <ArrowRight className="h-4 w-4" aria-hidden />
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
              Jógaoktató (RYT-500) és életmódorvoslás-alapú életmód-tanácsadó vagyok. 12 éves korom óta meditálok, és megjártam
              a kiégést, a pánikbetegséget és a krónikus álmatlanságot is.
            </p>
            <h3 className="mt-8 font-serif text-2xl text-forest">Két irányból vizsgálom ugyanazt</h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <p className="leading-relaxed text-ink-soft">
                <span className="text-ink">A jóga felől:</span> a légzés és a meditáció több ezer éves gyakorlatait Indiában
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
            <Link href="/blog" className={`${linkArrow} text-sm`}>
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
