import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CompassDivider } from "@/components/ornaments";
import { Portrait } from "@/components/portrait";
import { StartGuide } from "@/components/start-guide";
import { SkoolCta } from "@/components/skool-cta";
import { MEMBERSHIPS } from "@/lib/community";
import { pageMeta } from "@/lib/seo";
import { BlogPostCard } from "@/components/blog";
import { BLOG_LIST_COLUMNS } from "@/lib/blog";
import { loadTrainings } from "@/lib/trainings";
import { formatEventDate } from "@/lib/site";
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
    title: "A nyugalom alapjai",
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

export default async function HomePage() {
  const [trainings, posts] = await Promise.all([loadTrainings(), latestPosts()]);
  const nextTraining = trainings[0];
  const fromUsd = Math.min(...MEMBERSHIPS.map((m) => m.monthlyUsd));
  return (
    <main>
      {/* Nyitás: az ígéret és a két fő irány */}
      <section className="pb-14 pt-6 sm:pt-10">
        <h1 className="max-w-3xl text-balance font-serif text-[2rem] leading-tight text-forest sm:text-5xl">
          Ősi jógikus gyakorlatok modern tudományos alapon.
        </h1>
        <p className="mt-4 max-w-2xl font-serif text-xl leading-snug text-ink sm:text-2xl">
          Azonnal használható légzéstechnikák és meditációs eszközök a túlterhelt hétköznapokra.
        </p>
        <p className="mt-5 max-w-2xl leading-relaxed text-ink-soft sm:text-lg">
          Mindenkiért helytállsz, de rád ki figyel? Itt megtalálod, hogyan csendesítheted le a légzéseddel a túlpörgött
          idegrendszert: ingyenes eszközökkel kezdve, és ha szeretnéd, közösségben, hétről hétre.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#ingyenes"
            data-umami-event="fooldal-nyito-ingyenes"
            className="inline-flex min-h-11 items-center rounded-lg bg-forest px-5 text-[15px] font-medium text-paper transition-colors duration-300 hover:bg-forest/85"
          >
            Ingyenes eszközök
          </a>
          <Link
            href="/upaya-tarsasag"
            data-umami-event="fooldal-nyito-tarsasag"
            className="inline-flex min-h-11 items-center rounded-lg border border-forest/40 px-5 text-[15px] text-forest transition-colors duration-300 hover:border-forest hover:bg-paper-deep"
          >
            Az Upāya Társaság
          </Link>
        </div>
      </section>

      {/* „Hol kezdjem?”: két kérdés, egy ajánlás */}
      <StartGuide />

      {/* Ingyenes eszközök */}
      <section id="ingyenes" aria-labelledby="ingyenes-cim" className="mt-20 scroll-mt-24">
        <p className={eyebrow}>Ingyenes</p>
        <h2 id="ingyenes-cim" className="mt-2 text-balance font-serif text-3xl leading-snug text-forest">
          Kezdd itt, díjmentesen
        </h2>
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
      </section>

      <CompassDivider className="my-20" />

      {/* Bemutatkozás és a megkülönböztető érték */}
      <section aria-labelledby="rolam-cim">
        <div className="grid items-center gap-10 md:grid-cols-[15rem_1fr] lg:grid-cols-[17rem_1fr] lg:gap-14">
          <Portrait className="max-w-[13rem] md:max-w-none" sizes="(min-width: 1024px) 272px, (min-width: 768px) 240px, 208px" />
          <div>
            <p className={eyebrow}>Bemutatkozás</p>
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

      <CompassDivider className="my-20" />

      {/* Az egyetlen fizetős ajánlat: az Upāya Társaság */}
      <section aria-labelledby="tarsasag-cim" className="band py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className={eyebrow}>Online közösség a Skoolon</p>
            <h2 id="tarsasag-cim" className="mt-2 text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
              Az Upāya Társaság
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
          <div className="rounded-xl bg-paper p-6 sm:p-8">
            <p className="font-serif text-3xl text-ink">
              ${fromUsd}-tól <span className="text-base text-ink-soft">/ hó</span>
            </p>
            <p className="mt-1 text-sm text-ink-soft">Három tagsági szint, mindegyik 7 napig ingyen kipróbálható, és bármikor lemondható.</p>
            <SkoolCta className="mt-6" fullWidth note={false} label="Kipróbálom 7 napig ingyen" event="skool-csatlakozas-fooldal" />
            <Link href="/upaya-tarsasag" data-umami-event="fooldal-tarsasag-reszletek" className={`${linkArrow} mt-5 text-sm`}>
              Szakaszok, tagsági szintek, gyakori kérdések <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Személyesen: élő események (egynapos képzés, Nyílt Est) */}
      <section aria-labelledby="nyilt-est-cim" className="mt-16">
        <Link
          href="/elo-esemenyek"
          data-umami-event="fooldal-nyilt-est"
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gold/50 p-6 transition-colors duration-300 hover:border-gold"
        >
          <span className="max-w-2xl">
            <span className="block text-xs uppercase tracking-[0.16em] text-gold-ink">Személyesen, Budapesten</span>
            <span id="nyilt-est-cim" className="mt-1 block font-serif text-2xl text-forest">Élő események</span>
            {nextTraining && (
              <span className="mt-1 block leading-relaxed text-ink-soft">
                {nextTraining.title}: egynapos élő képzés, {formatEventDate(nextTraining.starts_at)}, {nextTraining.location}.
              </span>
            )}
            <span className="mt-1 block leading-relaxed text-ink-soft">
              Havonta Nyílt Meditációs Est kis csoportban, telefon nélkül, vezetett légzéssel és meditációval. A résztvevők átlagosan{" "}
              {fmtScore(FEEDBACK_SUMMARY.average)} pontra értékelték a 10-ből.
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-forest">
            Megnézem az eseményeket <ArrowRight className="h-4 w-4" aria-hidden />
          </span>
        </Link>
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
