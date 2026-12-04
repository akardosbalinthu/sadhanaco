import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CompassDivider, GildedCard, SectionTitle } from "@/components/ornaments";
import { DawnLandscape, Sprout, WindingPath } from "@/components/illustrations";
import { approxHuf, COMMUNITY, LIBRARY, MEMBERSHIPS, STAGES } from "@/lib/community";
import { SkoolCta } from "@/components/skool-cta";
import { Portrait } from "@/components/portrait";
import { BreathingPractice } from "@/components/breathing-practice";
import { formatHuf } from "@/lib/site";

export const metadata = {
  title: "Upāya Társaság · Kardos Bálint",
  description:
    "Ősi légző- és meditációs gyakorlatok, az életmódorvoslás szemével. Havidíjas online közösség három szakasszal (jelenlét, tudatosság, szabadság), tréningekkel, integrációs programokkal és élő közös gyakorlással.",
};

// A fő ígéret (2026. november 28-án jóváhagyott szöveg).
// Előny + az előny előnye: mit kapsz, és mit jelent ez az életedben.
const PROMISES = [
  {
    benefit: "bármilyen helyzetben néhány perc alatt megnyugtasd magad",
    deeper: "így a fontos pillanatokban is önmagad vagy, és nem a feszültség beszél helyetted.",
  },
  {
    benefit: "kipihentebben ébredj, mint valaha",
    deeper: "így a napot energiával kezded, nem túléléssel.",
  },
  {
    benefit: "este valóban ki tudj kapcsolni",
    deeper: "így a szeretteiddel tényleg együtt vagy, fejben is.",
  },
  {
    benefit: "ritkábban reagálj túl",
    deeper: "így a kapcsolataid nem a stressz árát fizetik meg.",
  },
  {
    benefit: "nyugodt fejjel dönts akkor is, amikor nagy a nyomás",
    deeper: "így olyan döntéseket hozol, amelyeket később sem bánsz meg.",
  },
  {
    benefit: "fókuszáltabban és eredményesebben dolgozz",
    deeper: "így előbb végzel, és marad időd és erőd arra, ami igazán fontos.",
  },
];

// A nyitó rész három pontja: mit kapsz, amikor csatlakozol.
const HERO_POINTS = [
  "Az alapoktól felépített tananyag légzésről és meditációról",
  "Heti élő közös gyakorlás online",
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
    text: "Heti élő közös gyakorlás és emberek, akik ugyanezen az úton járnak. Így akkor is folytatod, amikor nehezebb.",
  },
];

// A Társaság ritmusa (2026. december 4.): a törzsanyag (docs/tananyag.md) és a tagság elemei alapján.
const WEEK = [
  {
    when: "Minden nap",
    text: "Reggel és este rövid gyakorlás a saját tempódban. A hét néhány napján hosszabb, elmélyültebb ülés.",
  },
  {
    when: "Hetente",
    text: "Élő közös gyakorlás online, és egy rövid beszámoló az integrációs programban arról, mi működött.",
  },
  {
    when: "Havonta",
    text: "Kérdezz-felelek és egy közös túra. Premiumban konzultációs nap és extra online workshop is.",
  },
  {
    when: "Negyedévente",
    text: "Társasági Találkozó Budapesten, ahol személyesen is együtt gyakorlunk és beszélgetünk.",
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
    a: "A Standardban benne van a Jelenlét szakasz, a közösség, a heti élő gyakorlás, a havi kérdezz-felelek, az ászana-videótár, a recepttár, a havi közös túra és a negyedéves Társasági Találkozó. A Premiumban ezen felül havonta egy konzultációs napon 25 perces egyéni konzultációra foglalhatsz időpontot, a kérdezz-felelek alkalmon élőben kérdezhetsz, részt vehetsz a havi extra online workshopon, és a további szakaszok a saját ritmusodban nyílnak meg. A VIP-ben kéthetente 55 perces egyéni alkalmon dolgozunk együtt, egy 90 perces első alkalmon közösen kijelölt célok és gyakorlási terv mentén, és hétköznap közvetlenül is írhatsz nekem.",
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
    a: "Igen. A Standard és a Premium havonta és évente is fizethető. Az éves díj 10 havi díjnak felel meg, vagyis 2 hónapot ajándékba kapsz: a Standard évente $270, a Premium évente $890. A VIP csak éves tagságként érhető el, $2 970-ért.",
  },
  {
    q: "Ki lehet próbálni?",
    a: "A Standard és a Premium 7 napig díjmentesen kipróbálható. Ha ezalatt lemondod, nem fizetsz semmit. A VIP-re a próbaidő nem érvényes. Ha bizonytalan vagy, érdemes a Standarddal vagy a Premiummal kezdened, és később váltanod.",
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
    q: "Terápia ez?",
    a: "Nem. A Társaság életmód- és stresszkezelési közösség, nem orvosi vagy pszichológiai kezelés, és nem is helyettesíti azt. Ez a Premium és a VIP egyéni alkalmaira is vonatkozik. Ha kezelés alatt állsz, a gyakorlást azzal együtt, kiegészítésként érdemes végezni.",
  },
];

/** Dolláros ár ezres tagolással: $27, $2 970. */
function usd(n: number): string {
  return "$" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function JoinButton({ className = "" }: { className?: string }) {
  return <SkoolCta className={className} />;
}

export default function HomePage() {
  return (
    <main>
      {/* Nyitó rész */}
      <section className="grid items-center gap-12 pb-20 pt-8 sm:pb-24 sm:pt-12 lg:items-start lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 className="text-balance font-serif text-4xl leading-tight text-forest sm:text-5xl">
            Ősi jógikus gyakorlatok modern tudományos alapon.
          </h1>
          <p className="mt-5 max-w-xl font-serif text-2xl leading-snug text-ink">
            Azonnal használható légzéstechnikák és meditációs eszközök a túlterhelt hétköznapokra.
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink">
            Helytállsz a munkában, a párkapcsolatodban és a baráti körödben is. Napközben bírod a nyomást, aztán hajnali 3‑kor a
            plafont bámulod, reggel kimerülten kelsz, és egyre rövidebb a türelmed. Ez azért van, mert a tested túl régóta van
            folyamatos riadóállapotban.
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink">
            Ezt a riadót a légzéseddel le tudod csendesíteni. Az Upāya Társaságban megtanítom, hogyan: lépésről lépésre, napi
            rövid gyakorlással, egy közösségben, ahol nem egyedül csinálod.
          </p>
          <ul className="mt-5 max-w-xl space-y-2">
            {HERO_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-ink">
                <Check className="mt-1.5 h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.75} aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <SkoolCta className="mt-8" label="Kipróbálom 7 napig ingyen" note={false} />
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
            A Társaság a Skoolon működik, egy egyszerű online közösségi felületen, amelyet telefonról és számítógépről is
            elérsz. A próbaidő után a tagság havonta megújul, és bármikor lemondható.
          </p>
        </div>
        <Portrait priority className="max-w-[17rem] sm:max-w-xs lg:max-w-sm" sizes="(min-width: 1024px) 384px, 320px" />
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
            szívverésed lassul, és a tested a megnyugvás felé billen. Ezt nem kell elhinned: lejjebb{" "}
            <a href="#egy-perc" className="text-forest underline decoration-gold/50 underline-offset-4 hover:decoration-gold">
              egy perc alatt ki is próbálhatod
            </a>
            .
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

          <SkoolCta className="mt-10" label="Kipróbálom 7 napig ingyen" note={false} />
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
            Ha az első héten úgy érzed, nem neked való, a Skoolon egy kattintással lemondod, és nem fizetsz semmit.
          </p>
          <p className="mt-12 font-serif text-xl text-ink">Az is számít, kitől tanulsz. Hadd mutatkozzam be.</p>
        </div>
      </section>

      {/* Rövid szakmai bemutatkozás */}
      <section data-reveal>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Aki vezeti</p>
          <h2 className="mt-3 font-serif text-3xl leading-snug text-forest sm:text-4xl">A nevem Kardos Bálint.</h2>
          <p className="mt-4 max-w-2xl font-serif text-xl leading-relaxed text-ink">
            Jógaoktató és életmódorvoslás-alapú életmód-tanácsadó vagyok. A légzés és a meditáció ősi gyakorlatait tanítom, a jóga
            és a modern életmódorvoslás szemével egyszerre.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-lg bg-paper-deep/70 px-5 py-4">
              <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">Jóga · légzés és meditáció</p>
              <p className="mt-2 font-serif text-lg text-forest">Jógaoktató, RYT-500</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">
                500 órás képzés a Rudra YogPeeth Yoga Ashramban, Rishikeshben. Itt tanultam meg a légzés és a meditáció
                tanítását. 12 éves korom óta meditálok.
              </p>
            </div>
            <div className="rounded-lg bg-paper-deep/70 px-5 py-4">
              <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">Életmódorvoslás</p>
              <p className="mt-2 font-serif text-lg text-forest">Életmódorvoslás-alapú életmód-tanácsadó</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">
                Lifestyle Medicine Consultant képzés a LifestylePro Academy szervezésében. Itt tanultam meg, hogyan épül
                fel az egészséges élet az életmódorvoslás hat pillére mentén.
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-2xl leading-relaxed text-ink-soft">
            Évekig dolgoztam nagy nyomás alatt: nemzetközi multinacionális környezetben, majd online marketing- és
            értékesítési projekteken, többek között értékesítési és marketingvezetőként. Csapatokat vezettem határidők
            szorításában, és a kiégést, a pánikbetegséget és a krónikus álmatlanságot (inszomniát) is megtapasztaltam. A meditáció gyerekként
            ösztönös menekülőút volt számomra, mára tudatos, tudományosan megalapozott eszköztár lett.
          </p>
          <Link href="/rolam" className="mt-5 inline-flex items-center gap-1.5 text-forest underline decoration-gold/50 underline-offset-4 transition-colors duration-500 hover:decoration-gold">
            Az én történetem <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          </Link>
        </div>
      </section>

      {/* Ami megkülönböztet: Kelet és Nyugat */}
      <section data-reveal className="mt-24">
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
              A légzés és a meditáció több ezer éves gyakorlatait Indiában, Rishikeshben tanultam. Egyszerű, bárhol
              használható eszközök, amelyek generációk óta segítenek megnyugodni és jelen lenni.
            </p>
          </GildedCard>
          <GildedCard ornate className="p-7">
            <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">Az életmódorvoslás felől</p>
            <h3 className="mt-3 font-serif text-2xl text-forest">Tudományos, holisztikus szemlélet</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              Megmutatom, mi történik gyakorlás közben a testedben, és hogyan erősíti a légzés és a meditáció az
              egészséges életmód többi pillérét, az alvástól a kapcsolataidig.
            </p>
          </GildedCard>
        </div>
        <p className="mt-8 max-w-3xl font-serif text-xl leading-relaxed text-ink">
          A kettő együtt adja az Upāya-módszert: ősi gyakorlatok misztifikálás nélkül, tudományos magyarázattal. Nem kell hinned
          semmiben: megérted, miért működik, és a saját testeden érzed a pozitív hatásait.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg bg-paper-deep/70 px-5 py-4">
            <p className="font-serif text-lg text-forest">Amit a kutatás mutat</p>
            <p className="mt-1 text-[15px] text-ink-soft">
              Egy 2023-as Stanford-vizsgálatban a legjobban teljesítő légzőgyakorlat napi 5 percben, egy hónapon át végezve
              mérhetően javította a résztvevők hangulatát, és csökkentette a nyugalmi légzésszámukat. Nem csodaszer, de jól
              mutatja: néhány perc rendszeres gyakorlás is számít.
            </p>
          </div>
          <div className="rounded-lg bg-paper-deep/70 px-5 py-4">
            <p className="font-serif text-lg text-forest">Miért Upāya?</p>
            <p className="mt-1 text-[15px] text-ink-soft">
              Az upāya szanszkrit szó, jelentése: ügyes eszköz, vagyis olyan módszer, amely segít eljutni a célig. A
              Társaságban ilyen eszközöket kapsz: egyszerű, kipróbált gyakorlatokat, amelyekkel a nyugalom napról napra, apró
              lépésekből épül.
            </p>
          </div>
        </div>
      </section>

      {/* Kipróbálható élmény: egy perc vezetett légzés */}
      <section data-reveal id="egy-perc" className="band mt-20 scroll-mt-24 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Próbáld ki most</p>
          <h2 className="mt-3 text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">Egy perc, csak neked.</h2>
        </div>
        <div className="mt-10">
          <BreathingPractice />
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
          A sorrend mindig ugyanaz: előbb a tréning, aztán az integrációs program, és csak utána jön a következő szakasz.
          A közösségben pedig a tapasztalatainkat osztjuk meg egymással, nem tanácsokat.
        </p>
        <div className="mt-8 grid max-w-3xl gap-5 sm:grid-cols-2">
          <div className="rounded-lg border border-gold/40 bg-paper-deep/70 px-5 py-4">
            <p className="font-serif text-lg text-forest">Díj nélkül, közösségi aktivitással</p>
            <p className="mt-1 text-[15px] text-ink-soft">
              A Tudatosság és a Szabadság díj nélkül nyílik meg, automatikusan, amikor a közösségben eléred a szükséges
              szintet. Premium és VIP tagságban az aktivitástól függetlenül, a saját ritmusodban nyílnak meg.
            </p>
          </div>
          <div className="rounded-lg border border-gold/40 bg-paper-deep/70 px-5 py-4">
            <p className="font-serif text-lg text-forest">Magától megnyílik, ha gyakorolsz</p>
            <p className="mt-1 text-[15px] text-ink-soft">
              Az aktivitás a gyakorlásod természetes része: a heti beszámolóid, a megosztott tapasztalataid és a
              hozzászólásaid. Külön teendőd nincs vele. Ha végigcsinálod az integrációs programot, a szakasz időben
              megnyílik.
            </p>
          </div>
        </div>
      </section>

      <CompassDivider className="my-20" />

      {/* Egy hét a Társaságban */}
      <section data-reveal>
        <SectionTitle eyebrow="A ritmus" title="Napról napra, hónapról hónapra" />
        <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {WEEK.map(({ when, text }) => (
            <li key={when} className="border-t border-gold/30 pt-5">
              <p className="font-serif text-xl text-forest">{when}</p>
              <p className="mt-2 text-[15px] text-ink-soft">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <CompassDivider className="my-20" />

      {/* Folyamatosan elérhető */}
      <section data-reveal>
        <SectionTitle eyebrow="Ami mindig ott van" title="A szakaszok mellett" />
        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {LIBRARY.map(({ title, text }) => (
            <div key={title} className="border-t border-gold/30 pt-5">
              <h3 className="font-serif text-xl text-forest">{title}</h3>
              <p className="mt-2 text-[15px] text-ink-soft">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <CompassDivider className="my-20" />

      {/* Tagsági szintek */}
      <section data-reveal id="tagsag" className="band scroll-mt-24 py-16">
        <SectionTitle eyebrow="Tagság" title="Három tagsági szint, átlátható áron" />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {MEMBERSHIPS.map((m, i) => (
            <GildedCard key={m.key} ornate={i === 1} className="flex flex-col p-8">
              <h3 className="font-serif text-2xl text-forest">{m.name}</h3>
              {m.monthlyUsd !== null ? (
                <>
                  <p className="mt-3 font-serif text-3xl text-ink">
                    {usd(m.monthlyUsd)} <span className="text-base text-ink-soft">/ hó</span>
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">
                    kb. {formatHuf(approxHuf(m.monthlyUsd))} / hó. Évente {usd(m.yearlyUsd)}, 2 hónap ajándék.
                  </p>
                </>
              ) : (
                <>
                  <p className="mt-3 font-serif text-3xl text-ink">
                    {usd(m.yearlyUsd)} <span className="text-base text-ink-soft">/ év</span>
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">
                    kb. {formatHuf(approxHuf(m.yearlyUsd))} / év. Csak éves tagság, próbaidő nélkül.
                  </p>
                </>
              )}
              <ul className="mt-6 flex-1 space-y-2.5">
                {m.items.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-ink-soft">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.75} aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
            </GildedCard>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-ink-soft">
          A Skoolon dollárban fizetsz; a forintösszeg tájékoztató jellegű, a pontos összeg az árfolyamtól függ. A Standard és
          a Premium 7 napig díjmentesen kipróbálható, utána havonta vagy évente megújul, és bármikor lemondható. A VIP éves
          tagság, próbaidő nélkül.
        </p>
        <JoinButton className="mt-8" />
      </section>

      <CompassDivider className="my-20" />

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
          <JoinButton />
        </div>
        <p className="mx-auto mt-10 max-w-xl text-sm text-ink-soft">
          Ha előbb személyesen ismerkednél, gyere el egy{" "}
          <Link href="/nyilt-estek" className="text-forest underline decoration-gold/50 underline-offset-4">
            Nyílt Meditációs Estre
          </Link>{" "}
          Budapesten.
        </p>
      </section>

      <footer className="mt-16 border-t border-line pt-6 text-xs text-ink-soft">
        <p className="uppercase tracking-[0.16em] text-gold-ink">Forrás</p>
        <p className="mt-2">
          Balban, M. Y. és mtsai. (2023): Brief structured respiration practices enhance mood and reduce physiological
          arousal. Cell Reports Medicine, 4(1)
        </p>
      </footer>
    </main>
  );
}
