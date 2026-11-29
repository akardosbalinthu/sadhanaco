import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CompassDivider, GildedCard, SectionTitle } from "@/components/ornaments";
import { DawnLandscape, Sprout, WindingPath } from "@/components/illustrations";
import { approxHuf, COMMUNITY, formatUsd, innerCircleUnlockUsd, LIBRARY, STAGES, TIERS, UNLOCK } from "@/lib/community";
import { SkoolCta } from "@/components/skool-cta";
import { formatHuf } from "@/lib/site";

export const metadata = {
  title: "Sādhana Társaság · Kardos Bálint",
  description:
    "Havidíjas online közösség azoknak, akik nyomás alatt is nyugodtak szeretnének maradni: három szakasz – jelenlét, tudatosság, szabadság – tréningekkel, integrációs programokkal és élő gyakorlással.",
};

// A fő ígéret (2026. november 28-án jóváhagyott szöveg).
const PROMISES = [
  "bármilyen helyzetben néhány perc alatt megnyugtasd magad,",
  "kipihentebben ébredj, mint valaha,",
  "nyugodt fejjel dönts akkor is, amikor nagy a nyomás,",
  "fókuszáltabban és eredményesebben dolgozz.",
];

const SITUATIONS = [
  "Holnap fontos prezentációd van, és már előző este érzed a feszültséget.",
  "Tárgyalás közben elönt a feszültség. Aztán hazafelé jut eszedbe, mit kellett volna mondanod.",
  "Este otthon vagy, de gondolatban még mindig a munkánál jársz.",
  "Hajnali 3-kor felébredsz, és a teendőid listáján jár az eszed.",
];

const FAQ = [
  {
    q: "Mennyi időt igényel?",
    a: "Napi rövid gyakorlással indulsz, amelyet fokozatosan mélyítünk. Úgy építettem fel, hogy egy zsúfolt hétbe is beleférjen.",
  },
  {
    q: "Hogyan nyílik meg a következő szakasz?",
    a: `Belépéskor a Jelenlét – a tréning és az integrációs program – azonnal elérhető. A Tudatosság és a Szabadság is díj nélkül nyílik meg, a közösségi aktivitásod alapján, automatikusan. Ha rendszeresen részt veszel a közösségben, mire a tananyagban odaérsz, az aktivitásod jellemzően már elég lesz hozzá. Fizetni csak akkor kell, ha nem szeretnél addig várni: ilyenkor egy szakasz egyszeri ${formatUsd(UNLOCK.priceUsd)} díjjal azonnal megnyitható (a Belső Kör tagjainak ${formatUsd(innerCircleUnlockUsd())}).`,
  },
  {
    q: "Mit jelent a közösségi aktivitás?",
    a: "Azt, hogy aktívan részt veszel: megosztod, mi működött a héten és min akadtál el, kérdezel, hozzászólsz. Ha ez hasznos a többieknek, visszajelzést kapsz rá. Nem verseny – a részvétel számít.",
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
    a: "Nem. A Társaság életmód- és stresszkezelési közösség – nem orvosi vagy pszichológiai kezelés, és nem is helyettesíti azt. Ha kezelés alatt állsz, a gyakorlást azzal együtt, kiegészítésként érdemes végezni.",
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
          <p className="text-xs uppercase tracking-[0.18em] text-gold">
            {COMMUNITY.name} · {COMMUNITY.motto}
          </p>
          <h1 className="mt-5 text-balance font-serif text-4xl leading-tight text-forest sm:text-5xl">
            Vedd újra a kezedbe az életed irányítását.{" "}
            <span className="mt-3 block text-3xl text-ink sm:text-4xl">Az út az idegrendszered fejlesztésén át vezet.</span>
          </h1>
          <p className="mt-8 font-serif text-xl text-ink">A Társaságban lépésről lépésre eléred, hogy:</p>
          <ul className="mt-4 space-y-2.5">
            {PROMISES.map((p) => (
              <li key={p} className="flex items-start gap-3 text-lg text-ink-soft">
                <Check className="mt-1.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} aria-hidden />
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-xl leading-relaxed text-ink-soft">
            A Sādhana Társaság havidíjas online közösség a Skoolon: tréningek, integrációs programok, heti élő közös
            gyakorlás – és emberek, akik ugyanezen az úton járnak. Azoknak szól, akik nyomás alatt is nyugodtak szeretnének
            maradni.
          </p>
          <JoinButton className="mt-8" />
        </div>
        <DawnLandscape className="mx-auto w-full max-w-md opacity-90 lg:max-w-none" />
      </section>

      {/* Ismerős helyzetek */}
      <section className="grid gap-12 lg:grid-cols-2">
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
            Az idegrendszered azt teszi, amire a tartós nyomás megtanította: készenlétben marad – akkor is, amikor már nem
            lenne rá szükség.
          </p>
          <p className="text-ink">
            A jó hír, hogy amit megtanult, azt át is tudja tanulni. Ehhez két dolog kell: rendszeres gyakorlás és egy
            közösség, amelyben nem egyedül haladsz.
          </p>
        </div>
      </section>

      <CompassDivider className="my-20" />

      {/* A három szakasz */}
      <section id="szakaszok" className="scroll-mt-24">
        <SectionTitle eyebrow="Mi van benne" title="Három szakasz: jelenlét, tudatosság, szabadság." />
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">
          Mindegyik szakasznak két része van. A <strong className="font-normal text-forest">tréning</strong> adja a
          tudást: rövid videók arról, mi zajlik benned, és mit tudsz tenni érte. Az{" "}
          <strong className="font-normal text-forest">integrációs program</strong> pedig segít mindezt beépíteni a
          hétköznapjaidba – 8 hét napi gyakorlással és heti beszámolóval. A 9. hét a lezárás.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {STAGES.map((s, i) => (
            <GildedCard key={s.key} ornate={i === 0} className="p-7">
              {i === 0 ? <Sprout className="h-10 w-10" /> : i === 1 ? <WindingPath className="h-10 w-10" /> : <DawnLandscape className="h-10 w-16" />}
              <p className="mt-5 text-xs uppercase tracking-[0.16em] text-gold">{s.n}. szakasz</p>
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
              {formatHuf(approxHuf(innerCircleUnlockUsd()))}). Ez nem kötelező – csak gyorsítás.
            </p>
          </div>
        </div>
      </section>

      <CompassDivider className="my-20" />

      {/* Folyamatosan elérhető */}
      <section>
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
      <section id="tagsag" className="scroll-mt-24">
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
                    <Check className="mt-1 h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} aria-hidden />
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

      {/* Az alap */}
      <section className="max-w-3xl">
        <SectionTitle eyebrow="Az alap" title="Tudományos keret, ősi gyakorlatok" />
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
          <p>
            Az alap az idegtudomány és az életmód-orvostan. Ezt egészíti ki a jóga több ezer éves, gyakorlati tudása. Mindig
            tudod, mit miért csinálsz.
          </p>
          <p>
            <strong className="font-normal text-forest">Miért Sādhana?</strong> A szádhana szanszkrit szó, jelentése:
            rendszeres, elkötelezett gyakorlás. A nyugalom ugyanis nem egyszeri nagy élmény, hanem napról napra, apró
            lépésekből épül. Ebben segít a közösség.
          </p>
        </div>
        <div className="mt-8 rounded-lg bg-paper-deep/70 px-5 py-4">
          <p className="font-serif text-lg text-forest">Amit a kutatás mutat</p>
          <p className="mt-1 text-[15px] text-ink-soft">
            Egy 2023-as Stanford-vizsgálatban a legjobban teljesítő légzőgyakorlat napi 5 percben, egy hónapon át végezve
            mérhetően javította a résztvevők hangulatát, és csökkentette a nyugalmi légzésszámukat. Nem csodaszer, de jól
            mutatja: néhány perc rendszeres gyakorlás is számít.
          </p>
        </div>
      </section>

      <CompassDivider className="my-20" />

      {/* Rólam */}
      <section className="grid max-w-3xl items-start gap-8 sm:grid-cols-[auto_1fr]">
        <Image
          src="/images/rolam/portre.webp"
          alt="Kardos Bálint portréja"
          width={500}
          height={499}
          sizes="128px"
          className="h-28 w-28 rounded-full border border-gold/40 bg-white object-cover sm:h-32 sm:w-32"
        />
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Aki vezeti</p>
          <h2 className="mt-3 font-serif text-2xl leading-snug text-forest sm:text-3xl">A nevem Kardos Bálint.</h2>
          <p className="mt-4 font-serif text-xl leading-relaxed text-ink">
            Jógaoktató és holisztikus életmód-tanácsadó vagyok. Fő témám az idegrendszer fejlesztése légzésszabályozással
            és meditációval.
          </p>
          <p className="mt-5 text-ink-soft">
            Évekig dolgoztam nagy nyomás alatt – a gyári műszakoktól a szabadúszó online marketingmenedzseri munkáig.
            Csapatokat vezettem határidők és megtérülési mutatók szorításában, és a kiégést is megtapasztaltam. Közben 12 éves korom óta
            meditálok. Ami gyerekként ösztönös menekülőút volt, abból mára tudatos, tudományosan megalapozott eszköztár
            lett.
          </p>
          <div className="mt-5 rounded-lg bg-paper-deep/70 px-5 py-4">
            <p className="text-xs uppercase tracking-[0.16em] text-gold">Végzettségeim</p>
            <ul className="mt-2 space-y-1 text-[15px] text-ink-soft">
              <li>Életmód-tanácsadó (Lifestyle Medicine Consultant, LifestylePro Academy)</li>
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
      <section>
        <SectionTitle eyebrow="Gyakori kérdések" title="Amit érdemes tudni, mielőtt csatlakozol" />
        <div className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
          {FAQ.map(({ q, a }) => (
            <details key={q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg text-forest">
                {q}
                <span className="text-gold transition-transform duration-500 group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 text-ink-soft">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <CompassDivider className="my-20" />

      {/* Záró felhívás */}
      <section className="pb-8 text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">{COMMUNITY.motto}</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
          Gyakoroljunk együtt.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-ink-soft">
          A változás nem a nagy áttörésekben dől el, hanem az apró, napi lépésekben – a nyugodtabb reggelekben, a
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
        <p className="uppercase tracking-[0.16em] text-gold">Forrás</p>
        <p className="mt-2">
          Balban, M. Y. és mtsai. (2023): Brief structured respiration practices enhance mood and reduce physiological
          arousal. Cell Reports Medicine, 4(1)
        </p>
      </footer>
    </main>
  );
}
