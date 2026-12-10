import { StartGuide } from "@/components/start-guide";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { buttonSecondary, CompassDivider, GildedCard, SectionTitle } from "@/components/ornaments";
import { Portrait } from "@/components/portrait";
import { Testimonials } from "@/components/testimonials";
import { DawnLandscape, Sprout, WindingPath } from "@/components/illustrations";
import { approxHuf, COMMUNITY, MEMBERSHIPS, STAGES } from "@/lib/community";
import { SkoolCta } from "@/components/skool-cta";
import { INTRO } from "@/lib/intro";
import { formatHuf } from "@/lib/site";
import { faqLd, jsonLd, pageMeta } from "@/lib/seo";
import { BlogPostCard } from "@/components/blog";
import { BLOG_LIST_COLUMNS } from "@/lib/blog";
import { createPublicClient } from "@/lib/supabase/public";

// A cím kulcsszóval indul (a márkanévre még nincs keresés), a leírás legfeljebb kb. 155 karakter.
export const metadata = pageMeta({
  title: "Légzőgyakorlatok és meditáció online közösségben · Upāya Társaság",
  description:
    "Ősi légző- és meditációs gyakorlatok modern tudományos alapon, a túlterhelt hétköznapokra. Heti élő közös meditáció és lótuszülés mesterkurzus, 7 napig ingyen kipróbálható.",
  path: "/",
  shareTitle: "Ősi jógikus gyakorlatok modern tudományos alapon · Upāya Társaság",
});

// A fő ígéret (2026. november 28-án jóváhagyott szöveg).
// Előny + az előny előnye: mit kapsz, és mit jelent ez az életedben.
const PROMISES = [
  {
    benefit: "bármilyen helyzetben néhány perc alatt megnyugtasd magad",
    deeper: "így a fontos pillanatokban is önmagad vagy, és nem a feszültség beszél helyetted.",
  },
  {
    benefit: "kipihentebben ébredj",
    deeper: "így frissen indul a napod, nem kimerülten.",
  },
  {
    benefit: "este valóban ki tudj kapcsolni",
    deeper: "így a szeretteiddel tényleg együtt vagy, fejben is.",
  },
  {
    benefit: "ritkábban reagálj túl",
    deeper: "így a stressz nem terheli meg a kapcsolataidat.",
  },
  {
    benefit: "nyugodt fejjel dönts akkor is, amikor nagy a nyomás",
    deeper: "így olyan döntéseket hozol, amelyeket később sem bánsz meg.",
  },
  {
    benefit: "napközben is összeszedett maradj",
    deeper: "így a figyelmed ott van, ahol éppen vagy, és estére is marad erőd arra, ami igazán fontos.",
  },
];

// A nyitó rész három pontja: mit kapsz, amikor csatlakozol.
const HERO_POINTS = [
  "Az alapoktól felépített tananyag légzésről és meditációról",
  "Élő online közös meditáció hetente",
  "Támogató közösség, amely hétről hétre megtart",
];

// A tartós változás három alapja (a „Hogyan lesz ebből tartós változás?” rész).
const PILLARS = [
  {
    title: "Rendszer",
    text: "Lépésről lépésre felépített tananyag az alapoktól. Mindig tudod, mit gyakorolj, és miért éppen azt.",
  },
  {
    title: "Megértés",
    text: "Minden gyakorlatnál elmagyarázom, mi történik közben a testedben. Amit értesz, azt könnyebb folytatni.",
  },
  {
    title: "Közösség",
    text: "Heti élő közös meditáció és emberek, akik ugyanezen az úton járnak. Így akkor is folytatod, amikor nehezebb.",
  },
];

// Tudományos háttér (2026. december 7.): a résztvevői visszajelzések mellett publikált kutatások is erősítik a bizalmat. Csak óvatos, a forrással egyező állítás; gyakorlatnév nem szerepelhet.
const RESEARCH = [
  {
    stat: "Napi 5 perc",
    title: "Légzőgyakorlat egy hónapon át",
    text: "A Stanford Egyetem vizsgálatában a résztvevők egy hónapon át napi 5 percig végeztek strukturált légzőgyakorlatot. A hangulatuk mérhetően javult, a nyugalmi légzésszámuk csökkent.",
    source: "Balban és mtsai., 2023, Cell Reports Medicine",
  },
  {
    stat: "15 tanulmány",
    title: "A lassú légzés hatása",
    text: "Egy szisztematikus áttekintés szerint a lassú, tudatos légzés a szívritmus-variabilitás növekedésével, nagyobb ellazultsággal és kevesebb szorongással jár együtt.",
    source: "Zaccaro és mtsai., 2018, Frontiers in Human Neuroscience",
  },
  {
    stat: "47 vizsgálat",
    title: "Meditáció és stressz",
    text: "Egy több mint 3 500 résztvevőt összesítő elemzés szerint a meditációs programok mérsékelten, de kimutathatóan csökkentették a szorongást és a lehangoltságot.",
    source: "Goyal és mtsai., 2014, JAMA Internal Medicine",
  },
  {
    stat: "18 vizsgálat",
    title: "Meditáció és alvás",
    text: "Randomizált vizsgálatok összesítése alapján a rendszeres meditáció javította az alvás minőségét.",
    source: "Rusch és mtsai., 2019, Annals of the New York Academy of Sciences",
  },
];

const FAQ = [
  {
    q: "Mennyi időt igényel?",
    a: "Napi rövid gyakorlással indulsz, reggel és este néhány perccel, és a hét néhány napján egy hosszabb üléssel. Úgy építettem fel, hogy egy zsúfolt hétbe is beleférjen.",
  },
  {
    q: "Kell hozzá előzetes tapasztalat?",
    a: "Nem szükséges. A Jelenlét az alapoktól indul. Ha már gyakorolsz, arra is tudsz építeni.",
  },
  {
    q: "Mi a különbség a három tagsági szint között?",
    a: "A Standardban benne van a teljes közösségi élet és a Jelenlét szakasz. A Premium ehhez havi egyéni konzultációt, élő kérdezési lehetőséget, havi workshopot és saját ritmusú haladást ad. A VIP-ben kéthetente egyéni alkalmon dolgozunk együtt, és hétköznapokon közvetlenül is írhatsz nekem. A részleteket a tagsági kártyákon látod.",
  },
  {
    q: "Hogyan nyílik meg a Tudatosság és a Szabadság?",
    a: "Belépéskor a Jelenlét (a tréning és az integrációs program) azonnal elérhető. Standard tagságban a Tudatosság és a Szabadság díj nélkül, a közösségi aktivitásod alapján, automatikusan nyílik meg. Külön teendőd nincs vele: ha végigcsinálod az integrációs programot, és hetente megírod a beszámolódat, mire a tananyagban odaérsz, a következő szakasz magától megnyílik. Premium és VIP tagságban a szakaszok az aktivitástól függetlenül, a saját ritmusodban nyílnak meg.",
  },
  {
    q: "Mit jelent a közösségi aktivitás?",
    a: "Azt, hogy részt veszel a közösség életében: megírod a heti beszámolódat, megosztod, mi működött és min akadtál el, hozzászólsz mások bejegyzéseihez. Ha ez hasznos a többieknek, visszajelzést kapsz rá. Nem verseny: a részvétel számít.",
  },
  {
    q: "Van éves tagság?",
    a: "Igen. Mindhárom szint havonta és évente is fizethető. Az éves díj 10 havi díjnak felel meg, vagyis 2 hónapot ajándékba kapsz: a Standard évente $270, a Premium évente $670, a VIP évente $2 970.",
  },
  {
    q: "Ki lehet próbálni?",
    a: "Igen, mindhárom szint 7 napig díjmentesen kipróbálható. Ha ezalatt lemondod, nem fizetsz semmit.",
  },
  {
    q: "Lemondhatom bármikor?",
    a: "Igen, a Skoolon bármikor lemondhatod. A havi tagság a kifizetett hónap végéig, az éves tagság a kifizetett év végéig marad érvényben, utána nem újul meg.",
  },
  {
    q: "Válthatok tagsági szintet?",
    a: "Igen, a tagsági szintedet a Skoolon bármikor módosíthatod.",
  },
  {
    q: "Miért dollárban fizetek?",
    a: "A közösség a Skoolon működik, amely dollárban számláz. A forintos összeg tájékoztató jellegű, a pontos díj az aktuális árfolyamtól függ.",
  },
  {
    q: "Ez terápia?",
    a: "Nem. A Társaság életmód- és stresszkezelési közösség, nem orvosi vagy pszichológiai kezelés, és nem is helyettesíti azt. Ez a Premium és a VIP egyéni alkalmaira is vonatkozik. Ha kezelés alatt állsz, a gyakorlást azzal együtt, kiegészítésként érdemes végezni.",
  },
];

/** Dolláros ár ezres tagolással: $27, $2 970. */
function usd(n: number): string {
  return "$" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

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

export default async function HomePage() {
  const posts = await latestPosts();
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqLd(FAQ)) }} />
      {/* Nyitó rész: két oszlop, görgetés nélkül is látszik, miről szól az oldal, és lehet kattintani */}
      <section className="grid gap-8 pb-16 pt-6 sm:pt-10 lg:min-h-[calc(100svh-6rem)] lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14 lg:pb-12 lg:pt-4">
        {/* Kisebb kijelzőn a gombok a leírás elé kerülnek, hogy görgetés nélkül is elérhetők legyenek. */}
        <div className="flex flex-col">
          <h1 className="text-balance font-serif text-[2rem] leading-tight text-forest sm:text-5xl">
            Ősi jógikus gyakorlatok modern tudományos alapon.
          </h1>
          <p className="mt-4 max-w-xl font-serif text-xl leading-snug text-ink sm:text-2xl">
            Azonnal használható légzéstechnikák és meditációs eszközök a túlterhelt hétköznapokra.
          </p>
          <p className="order-last mt-6 max-w-xl leading-relaxed text-ink sm:text-lg lg:order-none lg:mt-4">
            Napközben bírod a nyomást, aztán hajnali 3‑kor a plafont bámulod, és reggel kimerülten kelsz. A tested túl régóta
            van riadóállapotban. A légzéseddel ezt le tudod csendesíteni, és megtanítom, hogyan.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start">
            <SkoolCta label="Kipróbálom a Skool-tagságot 7 napig ingyen" note={false} event="skool-csatlakozas-hero" />
            <a href={`#${INTRO.anchor}`} className={buttonSecondary} data-umami-event="bevezeto-hero">
              Kérem az ingyenes 14 napos bevezetőt
            </a>
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
            Ha még csak ismerkedsz a témával, kezdd az ingyenes, e‑mailes bevezetővel.
          </p>
        </div>

        <div className="rounded-2xl bg-paper-deep/70 px-6 py-7 sm:px-8 sm:py-8">
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Az Upāya Társaság</p>
          <p className="mt-3 font-serif text-2xl leading-snug text-forest">
            Online közösség, ahol lépésről lépésre megtanulsz nyugodt maradni a hétköznapokban.
          </p>
          <ul className="mt-5 space-y-2.5">
            {HERO_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-ink">
                <Check className="mt-1.5 h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.75} aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-line pt-5 text-[15px] leading-relaxed text-ink-soft">
            <p>
              <span className="text-ink">A nevem Kardos Bálint.</span> Jógaoktató (RYT-500) és életmódorvoslás-alapú
              életmód-tanácsadó vagyok. Az ősi gyakorlatokat az életmódorvoslás szemléletével tanítom.
            </p>
            <p className="mt-3">
              A Társaság a Skoolon működik, telefonról és számítógépről is eléred. 7 napig ingyen kipróbálhatod, és bármikor
              lemondhatod.
            </p>
          </div>
        </div>
      </section>

      {/* Miért működik, mit változtat meg, hogyan lesz tartós: bizalomépítés a csatlakozás előtt */}
      <section data-reveal className="pb-20">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Miért működik</p>
          <h2 className="mt-3 text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
            A légzés a legrövidebb út a nyugalomhoz.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            A légzés az egyetlen olyan folyamat a testedben, amely magától működik, mégis tudatosan irányíthatod. Ezért rajta
            keresztül közvetlenül hatni tudsz az idegrendszeredre. Ha például a kilégzésed hosszabb, mint a belégzésed, a
            szívverésed lassul, és a tested a megnyugvás felé billen.
          </p>

          <p className="mt-10 font-serif text-xl text-ink">
            Napi rövid légzőgyakorlással és meditációval lépésről lépésre eléred, hogy:
          </p>
          <ul className="mt-4 space-y-3">
            {PROMISES.map((p) => (
              <li key={p.benefit} className="flex items-start gap-3 text-lg">
                <Check className="mt-1.5 h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.75} aria-hidden />
                <span>
                  <span className="text-ink">{p.benefit}</span>
                  <span className="text-ink-soft">, {p.deeper}</span>
                </span>
              </li>
            ))}
          </ul>

          <h3 className="mt-14 font-serif text-2xl leading-snug text-forest">Hogyan lesz ebből tartós változás?</h3>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
            Sokan kipróbálták már a meditációt egy alkalmazással vagy egy videóval, aztán két hét után abbahagyták. Egyedül
            nehéz rendszeresen gyakorolni. Ezért az Upāya Társaságot három dologra építettem:
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="rounded-lg bg-paper-deep/70 px-5 py-4">
                <p className="font-serif text-lg text-forest">{pillar.title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{pillar.text}</p>
              </div>
            ))}
          </div>

          <SkoolCta className="mt-10" label="Kipróbálom a Skool-tagságot 7 napig ingyen" note={false} event="skool-csatlakozas-miert" />
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
            Ha az első héten úgy érzed, nem neked való, a Skoolon egy kattintással lemondod, és nem fizetsz semmit.
          </p>
        </div>
      </section>

      {/* Társadalmi bizonyíték: a Nyílt Est résztvevőinek valódi visszajelzései (2026. december 9.) */}
      <section data-reveal className="pb-20">
        <Testimonials />
      </section>

      {/* Tudományos háttér: publikált kutatások */}
      <section data-reveal className="band py-14">
        <SectionTitle eyebrow="Tudományos háttér" title="Amit a kutatások mutatnak" />
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
          A légzés és a meditáció hatását egyre több vizsgálat méri. Egyik sem csodaszer, de az irány egyértelmű: néhány
          perc rendszeres gyakorlás is számít.
        </p>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {RESEARCH.map((r) => (
            <li key={r.title} className="flex flex-col rounded-lg bg-paper px-5 py-5 sm:px-6">
              <p className="font-serif text-3xl text-gold-ink">{r.stat}</p>
              <p className="mt-1 font-serif text-lg text-forest">{r.title}</p>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-soft">{r.text}</p>
              <p className="mt-3 text-xs text-ink-soft">{r.source}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Bemutatkozás fotóval és a megkülönböztető érték: a két irány */}
      <section data-reveal className="mt-24">
        <div className="grid items-center gap-10 md:grid-cols-[15rem_1fr] lg:grid-cols-[17rem_1fr] lg:gap-14">
          <Portrait className="max-w-[13rem] md:max-w-none" sizes="(min-width: 1024px) 272px, (min-width: 768px) 240px, 208px" />
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Aki vezeti</p>
            <h2 className="mt-3 font-serif text-3xl leading-snug text-forest sm:text-4xl">A nevem Kardos Bálint.</h2>
            <p className="mt-4 max-w-2xl font-serif text-xl leading-relaxed text-ink">
              Jógaoktató és életmódorvoslás-alapú életmód-tanácsadó vagyok. A légzés és a meditáció ősi gyakorlatait tanítom, a
              jóga és a modern életmódorvoslás szemléletét ötvözve.
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
              Évekig dolgoztam nagy nyomás alatt, multinacionális környezetben, majd értékesítési és marketingvezetőként.
              A kiégést, a pánikbetegséget és a krónikus álmatlanságot is megtapasztaltam. 12 éves korom óta meditálok: ami
              gyerekként ösztönös menekülőút volt, mára tudatos, tudományosan megalapozott eszköztár lett.
            </p>
            <Link href="/rolam" className="mt-5 inline-flex items-center gap-1.5 text-forest underline decoration-gold/50 underline-offset-4 transition-colors duration-500 hover:decoration-gold">
              Az én történetem <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            </Link>
          </div>
        </div>

        <div className="mt-20">
          <SectionTitle eyebrow="Ami megkülönböztet" title="Két irányból nézem ugyanazt" />
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">
            A legtöbben vagy a jóga, vagy a tudomány felől közelítenek a légzéshez és a meditációhoz. Én mindkettő felől:
            jógaoktatóként és életmódorvoslás-alapú életmód-tanácsadóként is.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <GildedCard ornate className="p-7">
              <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">A jóga felől</p>
              <h3 className="mt-3 font-serif text-2xl text-forest">Ősi, kipróbált gyakorlatok</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                A légzés és a meditáció több ezer éves gyakorlatait Indiában tanultam, 500 órás jógaoktató-képzésen (RYT-500,
                Rudra YogPeeth Yoga Ashram, Rishikesh). Egyszerű, bárhol használható eszközök.
              </p>
            </GildedCard>
            <GildedCard ornate className="p-7">
              <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">Az életmódorvoslás felől</p>
              <h3 className="mt-3 font-serif text-2xl text-forest">Tudományos, holisztikus szemlélet</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                A LifestylePro Academy Lifestyle Medicine Consultant képzésén tanultam meg, hogyan épül fel az egészséges élet
                az életmódorvoslás hat pillére mentén. Megmutatom, mi történik gyakorlás közben a testedben.
              </p>
            </GildedCard>
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-balance text-center font-serif text-2xl leading-snug text-forest">
            A kettő együtt adja az Upāya-módszert: ősi gyakorlatok misztifikálás nélkül, tudományos magyarázattal.
          </p>
          <Link
            href="/eletmod-terkep"
            data-umami-event="terkep-fooldal"
            className="mx-auto mt-10 flex max-w-3xl items-center justify-between gap-4 rounded-lg border border-gold/50 bg-paper p-6 transition-colors duration-300 hover:border-gold"
          >
            <span>
              <span className="block text-xs uppercase tracking-[0.16em] text-gold-ink">Ingyenes önfelmérés · 3 perc</span>
              <span className="mt-1 block font-serif text-xl text-forest">Életmód-térkép: hol állsz a hat pillér mentén?</span>
              <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                Tizennégy rövid kérdés, és rögtön látod az eredményed pókhálóábrán, pillérenként egy első lépéssel.
              </span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-gold-ink" aria-hidden />
          </Link>
        </div>
      </section>

      <CompassDivider className="my-20" />

      {/* A három szakasz */}
      <section data-reveal id="szakaszok" className="scroll-mt-24">
        <SectionTitle eyebrow="Mi van benne" title="Három szakasz: jelenlét, tudatosság, szabadság." />
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">
          Mindegyik szakasznak két része van. A <strong className="font-normal text-forest">tréning</strong> adja a
          tudást: rövid videók arról, mi zajlik benned, és mit tudsz tenni érte. Az{" "}
          <strong className="font-normal text-forest">integrációs program</strong> pedig segít mindezt beépíteni a
          hétköznapjaidba: 8 hét napi gyakorlással és heti beszámolóval. A 9. hét a lezárás.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {STAGES.map((s, i) => (
            <GildedCard key={s.key} ornate={i === 0} className="p-7">
              {i === 0 ? <Sprout className="h-10 w-10" /> : i === 1 ? <WindingPath className="h-10 w-10" /> : <DawnLandscape className="h-10 w-16" />}
              <p className="mt-5 text-xs uppercase tracking-[0.16em] text-gold-ink">{s.n}. szakasz</p>
              <h3 className="mt-2 font-serif text-2xl text-forest">{s.title}</h3>
              <p className="mt-2 text-sm text-forest">{s.access}</p>
              <p className="mt-4 text-sm uppercase tracking-[0.12em] text-ink-soft">Tréning</p>
              <p className="mt-1 text-[15px] text-ink-soft">{s.training}</p>
              <p className="mt-4 text-sm uppercase tracking-[0.12em] text-ink-soft">Integrációs program</p>
              <p className="mt-1 text-[15px] text-ink-soft">{s.integration}</p>
            </GildedCard>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-ink-soft">
          A következő szakasz magától jön: ahogy gyakorolsz és megírod a heti beszámolódat, a Tudatosság, majd a Szabadság
          díj nélkül megnyílik. Premium és VIP tagként a saját ritmusodban haladsz.
        </p>
      </section>

      <CompassDivider className="my-20" />

      {/* Tagsági szintek */}
      <section data-reveal id="tagsag" className="band scroll-mt-24 py-16">
        <SectionTitle eyebrow="Tagság" title="Három tagsági szint, átlátható áron" />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {MEMBERSHIPS.map((m, i) => (
            <GildedCard key={m.key} ornate={i === 1} className="flex flex-col p-8">
              <h3 className="font-serif text-2xl text-forest">{m.name}</h3>
              <p className="mt-3 font-serif text-3xl text-ink">
                {usd(m.monthlyUsd)} <span className="text-base text-ink-soft">/ hó</span>
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                kb. {formatHuf(approxHuf(m.monthlyUsd))} / hó. Évente {usd(m.yearlyUsd)}, 2 hónap ajándék.
              </p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {m.items.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-ink-soft">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.75} aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
              <SkoolCta
                className="mt-8"
                fullWidth
                note={false}
                label="Kipróbálom 7 napig ingyen"
                ariaLabel={`${m.name} tagság: kipróbálom 7 napig ingyen`}
                event={`skool-csatlakozas-${m.key}`}
              />
            </GildedCard>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-ink-soft">
          A Skoolon dollárban fizetsz; a forintösszeg tájékoztató jellegű, a pontos összeg az árfolyamtól függ. Mindhárom szint
          7 napig díjmentesen kipróbálható, utána havonta vagy évente megújul, és bármikor lemondható.
        </p>
      </section>

      <CompassDivider className="my-20" />

      {posts.length > 0 && (
        <>
          {/* Legfrissebb blogbejegyzések */}
          <section data-reveal aria-labelledby="blog-friss">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Blog</p>
                <h2 id="blog-friss" className="mt-2 text-balance font-serif text-3xl leading-snug text-forest">
                  Legfrissebb írásaim
                </h2>
              </div>
              <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-forest underline decoration-gold/50 underline-offset-4 hover:decoration-gold">
                Minden írás <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <BlogPostCard key={p.id} post={p} headingLevel="h3" />
              ))}
            </div>
          </section>

          <CompassDivider className="my-20" />
        </>
      )}

      {/* Gyakori kérdések */}
      <section data-reveal>
        <SectionTitle eyebrow="Gyakori kérdések" title="Amit érdemes tudni, mielőtt csatlakozol" />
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

      <CompassDivider className="my-20" />

      {/* Záró felhívás */}
      <section data-reveal className="pb-8 text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">{COMMUNITY.motto}</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
          Gyakoroljunk együtt.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-ink-soft">
          A változás nem a nagy áttörésekben dől el, hanem az apró, napi lépésekben: a nyugodtabb reggelekben, a
          tisztább döntésekben, a jobb alvásban. Ezeken dolgozunk együtt, nap mint nap.
        </p>
        <div className="mt-8 flex justify-center">
          <SkoolCta label="Kipróbálom a Skool-tagságot 7 napig ingyen" event="skool-csatlakozas-zaro" />
        </div>
        <p className="mx-auto mt-10 max-w-xl text-sm text-ink-soft">
          Ha előbb személyesen ismerkednél, gyere el egy{" "}
          <Link href="/nyilt-estek" className="text-forest underline decoration-gold/50 underline-offset-4">
            Nyílt Meditációs Estre
          </Link>{" "}
          Budapesten.
        </p>
      </section>

      {/* „Hol kezdjem?” (2026. december 10.): a záró felhívás után, annak, aki még nem csatlakozna; a nyitó rész alatt elvitte volna a figyelmet a fő ajánlatról. */}
      <div className="mt-16">
        <StartGuide />
      </div>

      <footer className="mt-16 border-t border-line pt-6 text-xs text-ink-soft">
        <p className="uppercase tracking-[0.16em] text-gold-ink">Források</p>
        <ul className="mt-2 space-y-1">
          <li>
            Balban, M. Y. és mtsai. (2023): Brief structured respiration practices enhance mood and reduce physiological arousal.
            Cell Reports Medicine, 4(1)
          </li>
          <li>
            Zaccaro, A. és mtsai. (2018): How Breath-Control Can Change Your Life: A Systematic Review on Psycho-Physiological
            Correlates of Slow Breathing. Frontiers in Human Neuroscience, 12, 353
          </li>
          <li>
            Goyal, M. és mtsai. (2014): Meditation Programs for Psychological Stress and Well-being: A Systematic Review and
            Meta-analysis. JAMA Internal Medicine, 174(3), 357-368
          </li>
          <li>
            Rusch, H. L. és mtsai. (2019): The effect of mindfulness meditation on sleep quality: a systematic review and
            meta-analysis of randomized controlled trials. Annals of the New York Academy of Sciences, 1445(1), 5-16
          </li>
        </ul>
      </footer>
    </main>
  );
}
