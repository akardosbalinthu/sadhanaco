import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CompassDivider, GildedCard, SectionTitle } from "@/components/ornaments";
import { DawnLandscape, Sprout, WindingPath } from "@/components/illustrations";
import { approxHuf, COMMUNITY, formatUsd, innerCircleUnlockUsd, LIBRARY, STAGES, TIERS, UNLOCK } from "@/lib/community";
import { SkoolCta } from "@/components/skool-cta";
import { Portrait } from "@/components/portrait";
import { BreathingPractice } from "@/components/breathing-practice";
import { formatHuf } from "@/lib/site";

export const metadata = {
  title: "Sādhana Társaság · Kardos Bálint",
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

const SITUATIONS = [
  "Holnap fontos prezentációd van, és már előző este érzed a feszültséget.",
  "Tárgyalás közben elönt a feszültség. Aztán hazafelé jut eszedbe, mit kellett volna mondanod.",
  "Este otthon vagy, de gondolatban még mindig a munkánál jársz.",
  "Hajnali 3‑kor felébredsz, és a teendőid listáján jár az eszed.",
];

// Egy hét ritmusa – a törzsanyag (docs/tananyag.md) és a tagság elemei alapján.
const WEEK = [
  {
    when: "Minden nap",
    text: "Reggel és este rövid gyakorlás a saját tempódban, a tananyagod szerint. A hét néhány napján hosszabb, elmélyültebb ülés.",
  },
  {
    when: "Hetente",
    text: "Élő közös gyakorlás online, és egy rövid beszámoló a közösségben arról, mi működött, és min akadtál el.",
  },
  {
    when: "Havonta",
    text: "Élő kérdezz-felelek, amelynek a felvételét minden tag megkapja. A Belső Kör tagjainak konzultációs nap is.",
  },
];

const FAQ = [
  {
    q: "Mennyi időt igényel?",
    a: "Napi rövid gyakorlással indulsz, amelyet fokozatosan mélyítünk. Úgy építettem fel, hogy egy zsúfolt hétbe is beleférjen.",
  },
  {
    q: "Hogyan nyílik meg a következő szakasz?",
    a: `Belépéskor a Jelenlét (a tréning és az integrációs program) azonnal elérhető. A Tudatosság és a Szabadság is díj nélkül nyílik meg, a közösségi aktivitásod alapján, automatikusan. Ha rendszeresen részt veszel a közösségben, mire a tananyagban odaérsz, az aktivitásod jellemzően már elég lesz hozzá. Fizetni csak akkor kell, ha nem szeretnél addig várni: ilyenkor egy szakasz egyszeri ${formatUsd(UNLOCK.priceUsd)} díjjal azonnal megnyitható (a Belső Kör tagjainak ${formatUsd(innerCircleUnlockUsd())}).`,
  },
  {
    q: "Mit jelent a közösségi aktivitás?",
    a: "Azt, hogy aktívan részt veszel: megosztod, mi működött a héten és min akadtál el, kérdezel, hozzászólsz. Ha ez hasznos a többieknek, visszajelzést kapsz rá. Nem verseny: a részvétel számít.",
  },
  {
    q: "Mi a különbség a két tagsági szint között?",
    a: "A társasági tagságban benne van az első szakasz, a közösség, a heti élő gyakorlás, az ászana-videótár, a recepttár és a havi kérdezz-felelek felvétele. A Belső Körben ezen felül havonta egy konzultációs napon 55 perces egyéni konzultációra foglalhatsz időpontot, és élőben részt vehetsz a kérdezz-felelek alkalmon, ahol kérdezhetsz is. Ha pedig nem szeretnél a közösségi aktivitásra várni, a további szakaszokat egyenként $49-ért azonnal megnyithatod.",
  },
  {
    q: "Miért dollárban fizetek?",
    a: "A közösség a Skoolon működik, amely dollárban számláz. A forintos összeg tájékoztató jellegű, a pontos díj az aktuális árfolyamtól függ.",
  },
  {
    q: "Lemondhatom bármikor?",
    a: "Igen. A tagság havonta megújul, és a Skoolon bármikor lemondhatod. A kifizetett hónap végéig a hozzáférésed megmarad.",
  },
  {
    q: "Ki lehet próbálni?",
    a: "Igen, 7 napig díjmentesen. Ha ezalatt lemondod, nem fizetsz semmit.",
  },
  {
    q: "Kell hozzá előzetes tapasztalat?",
    a: "Nem szükséges. A Jelenlét az alapoktól indul; ha már gyakorolsz, arra is tudsz építeni.",
  },
  {
    q: "Terápia ez?",
    a: "Nem. A Társaság életmód- és stresszkezelési közösség, nem orvosi vagy pszichológiai kezelés, és nem is helyettesíti azt. Ha kezelés alatt állsz, a gyakorlást azzal együtt, kiegészítésként érdemes végezni.",
  },
];

function JoinButton({ className = "" }: { className?: string }) {
  return <SkoolCta className={className} />;
}

export default function HomePage() {
  return (
    <main>
      {/* Nyitó rész */}
      <section className="grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 className="text-balance font-serif text-4xl leading-tight text-forest sm:text-5xl">
            Ősi jógikus gyakorlatok modern tudományos alapon.
          </h1>
          <p className="mt-5 max-w-xl font-serif text-2xl leading-snug text-ink">
            Légző- és meditációs gyakorlatok a túlterhelt hétköznapokra. Úgy tanítom őket, hogy pontosan értsd, mi
            történik közben a testedben.
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink">
            Mindenkiért helytállsz: a munkában, otthon, a családban. Napközben bírod a nyomást, aztán hajnali 3‑kor a
            plafont bámulod, reggel kimerülten kelsz, és egyre rövidebb a türelmed. Ilyenkor a tested túl régóta működik
            riadóállapotban.
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
            A jó hír, hogy van megoldás. Jógaoktatóként a jóga több ezer éves légző- és meditációs
            gyakorlatait tanítom. Életmódorvoslás-alapú életmód-tanácsadóként a modern kutatások felől is megmutatom, mit
            tesznek ezek a testeddel, és hogyan épülnek be egy egészséges, kiteljesedett életbe. Így gyakorlás közben
            azt is érted, mi történik, és az életminőséged is javul.
          </p>
          <p className="mt-8 font-serif text-xl text-ink">
            A Sādhana Társaságban napi légzőgyakorlással és meditációval lépésről lépésre eléred, hogy:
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
          <p className="mt-8 max-w-xl leading-relaxed text-ink-soft">
            Havidíjas online közösség a Skoolon: napi légzőgyakorlás és meditáció, tréningek, integrációs programok, heti
            élő közös gyakorlás. És emberek, akik ugyanezen az úton járnak.
          </p>
          <JoinButton className="mt-8" />
        </div>
        <Portrait priority className="max-w-[18rem] sm:max-w-xs lg:max-w-sm" sizes="(min-width: 1024px) 384px, 288px" />
      </section>

      {/* Ismerős helyzetek */}
      <section data-reveal className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Ismerős?" title="Amikor a nyomás veled megy haza" />
          <ul className="mt-8 space-y-3">
            {SITUATIONS.map((t) => (
              <li key={t} className="flex items-start gap-3 text-lg text-ink">
                <span className="mt-3 h-px w-5 shrink-0 bg-gold" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4 self-end text-lg leading-relaxed text-ink-soft">
          <p>
            Az idegrendszered azt teszi, amire a tartós nyomás megtanította: készenlétben marad, akkor is, amikor már nem
            lenne rá szükség.
          </p>
          <p className="text-ink">
            Amit megtanult, azt át is tudja tanulni, és ennek a legközvetlenebb útja a légzés és a meditáció. Ehhez két
            dolog kell: rendszeres gyakorlás és egy közösség, amelyben nem egyedül haladsz.
          </p>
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
              A légzés és a meditáció több ezer éves gyakorlatait Indiában, Rishikeshben tanultam (RYT-500). Egyszerű,
              bárhol használható eszközök, amelyek generációk óta segítenek megnyugodni és összeszedetten jelen lenni.
            </p>
          </GildedCard>
          <GildedCard className="p-7">
            <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">Az életmódorvoslás felől</p>
            <h3 className="mt-3 font-serif text-2xl text-forest">Tudományos, holisztikus szemlélet</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              Az életmódorvoslás hat pillére (a táplálkozás, a mozgás, az alvás, a stresszkezelés, a kapcsolatok és a
              káros szerek kerülése) mentén segítek egészséges, kiteljesedett életet élni. Megmutatom, mi történik
              gyakorlás közben a testedben, és hogyan erősíti a légzés és a meditáció a többi pillért.
            </p>
          </GildedCard>
        </div>
        <p className="mt-8 max-w-3xl font-serif text-xl leading-relaxed text-ink">
          A kettő együtt adja a módszert: ősi gyakorlatok misztifikálás nélkül, tudományos magyarázattal. Nem kell hinned
          semmiben: megérted, miért működik, és a saját testeden érzed.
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
            <p className="font-serif text-lg text-forest">Miért Sādhana?</p>
            <p className="mt-1 text-[15px] text-ink-soft">
              A szádhana szanszkrit szó, jelentése: rendszeres, elkötelezett gyakorlás. A nyugalom ugyanis nem egyszeri nagy
              élmény, hanem napról napra, apró lépésekből épül. Ebben segít a közösség.
            </p>
          </div>
        </div>
      </section>

      {/* Kipróbálható élmény: egy perc vezetett légzés */}
      <section data-reveal className="band mt-20 py-16">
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
              A Tudatosság és a Szabadság is díj nélkül nyílik meg. Ha rendszeresen részt veszel a közösségben, mire a
              tananyagban odaérsz, az aktivitásod jellemzően már elég lesz ahhoz, hogy a következő szakasz automatikusan
              megnyíljon.
            </p>
          </div>
          <div className="rounded-lg bg-paper-deep/70 px-5 py-4">
            <p className="font-serif text-lg text-forest">Ha nem szeretnél várni</p>
            <p className="mt-1 text-[15px] text-ink-soft">
              A szakaszt egyszeri díjjal azonnal megnyithatod: egyenként {formatUsd(UNLOCK.priceUsd)} (kb.{" "}
              {formatHuf(approxHuf(UNLOCK.priceUsd))}), a Belső Kör tagjainak {formatUsd(innerCircleUnlockUsd())} (kb.{" "}
              {formatHuf(approxHuf(innerCircleUnlockUsd()))}). Ez nem kötelező, csak gyorsítás.
            </p>
          </div>
        </div>
      </section>

      <CompassDivider className="my-20" />

      {/* Egy hét a Társaságban */}
      <section data-reveal>
        <SectionTitle eyebrow="A ritmus" title="Így néz ki egy hét a Társaságban" />
        <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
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
        <SectionTitle eyebrow="Tagság" title="Két tagsági szint, átlátható áron" />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {TIERS.map((t, i) => (
            <GildedCard key={t.key} ornate={i === 1} className="flex flex-col p-8">
              <h3 className="font-serif text-2xl text-forest">{t.name}</h3>
              <p className="mt-3 font-serif text-3xl text-ink">
                ${t.priceUsd} <span className="text-base text-ink-soft">/ hó</span>
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                kb. {formatHuf(approxHuf(t.priceUsd))} / hó
              </p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {t.items.map((x) => (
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
          A Skoolon dollárban fizetsz; a forintösszeg tájékoztató jellegű, a pontos összeg az árfolyamtól függ. 7 napig
          díjmentesen kipróbálhatod, utána havonta megújul, és bármikor lemondható. A 2. és a 3. szakasz közösségi
          aktivitással díj nélkül nyílik meg; egyszeri díjjal csak akkor fizetsz, ha nem szeretnél addig várni.
        </p>
        <JoinButton className="mt-8" />
      </section>

      <CompassDivider className="my-20" />

      {/* Rólam */}
      <section data-reveal className="grid max-w-3xl items-start gap-8 sm:grid-cols-[auto_1fr]">
        <Image
          src="/images/rolam/termeszet.webp"
          alt="Kardos Bálint fehér ingben, a szabadban"
          width={909}
          height={909}
          sizes="(min-width: 640px) 192px, 160px"
          className="h-40 w-40 rounded-2xl border border-line object-cover sm:h-48 sm:w-48"
        />
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Aki vezeti</p>
          <h2 className="mt-3 font-serif text-2xl leading-snug text-forest sm:text-3xl">A nevem Kardos Bálint.</h2>
          <p className="mt-4 font-serif text-xl leading-relaxed text-ink">
            Jógaoktató és holisztikus életmód-tanácsadó vagyok. A légzés és a meditáció ősi gyakorlatait tanítom, a jóga
            és a modern életmódorvoslás szemével egyszerre.
          </p>
          <p className="mt-5 text-ink-soft">
            Évekig dolgoztam nagy nyomás alatt, a gyári műszakoktól a szabadúszó online marketingmenedzseri munkáig.
            Csapatokat vezettem határidők és megtérülési mutatók szorításában, és a kiégést is megtapasztaltam. Közben 12 éves korom óta
            meditálok. Ami gyerekként ösztönös menekülőút volt, abból mára tudatos, tudományosan megalapozott eszköztár
            lett.
          </p>
          <div className="mt-5 rounded-lg bg-paper-deep/70 px-5 py-4">
            <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">Végzettségeim</p>
            <ul className="mt-2 space-y-1 text-[15px] text-ink-soft">
              <li>Életmódorvoslás-alapú életmód-tanácsadó (LifestylePro Academy)</li>
              <li>Jógaoktató (RYT-500, Rudra YogPeeth Yoga Ashram, Rishikesh)</li>
            </ul>
          </div>
          <Link href="/rolam" className="mt-5 inline-flex items-center gap-1.5 text-forest underline decoration-gold/50 underline-offset-4 transition-colors duration-500 hover:decoration-gold">
            Az én történetem <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          </Link>
        </div>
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
