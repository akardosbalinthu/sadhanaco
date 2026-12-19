import { Check } from "lucide-react";
import { CompassDivider, SectionTitle } from "@/components/ornaments";
import { IntroSignupForm } from "@/components/intro-signup";
import { Portrait } from "@/components/portrait";
import { INTRO } from "@/lib/intro";
import { INTRO_LETTERS } from "@/lib/intro-letters";
import { faqLd, jsonLd, pageMeta } from "@/lib/seo";
import { LifestyleProLink, RudraLink } from "@/components/credential-links";

/**
 * Az ingyenes, 14 napos e-mailes bevezető saját értékesítő oldala (2026. december 5.), hirdetésekhez.
 * Egyetlen cél: a feliratkozás. A lábléc feliratkozó része és a kilépési ablak itt nem jelenik meg
 * (INTRO_HIDDEN_PATHS), mert az űrlap az oldal tetején és alján is ott van.
 */
export const metadata = pageMeta({
  title: "Légzés és meditáció kezdőknek: ingyenes 14 napos bevezető",
  description:
    "Ingyenes, 14 napos e-mailes bevezető: mozgás, légzés, meditáció, életmódorvoslási háttérrel. Naponta egy rövid levél és néhány perces feladat.",
  path: "/ingyenes",
  shareTitle: "A Jelenlét Alapjai: ingyenes, 14 napos e-mailes bevezető",
  shareDescription: "Mozgás, légzés, meditáció: naponta egy rövid levél, néhány perces feladattal. Előképzettség és eszköz nélkül.",
});

const FOR_YOU = [
  "Sokan számítanak rád, és közben egyre ritkábban jut időd magadra.",
  "Kipróbáltál már meditációs alkalmazást vagy videót, de pár nap után abbahagytad.",
  "Érdekel a légzés és a meditáció, csak nem tudod, hol kezdd.",
  "Érteni szeretnéd, mi történik a testedben gyakorlás közben.",
];

const HOW = [
  { title: "Feliratkozol", text: "Megadod a keresztneved és az e-mail-címed, aztán egy kattintással megerősíted a feliratkozást." },
  { title: "Naponta kapsz egy levelet", text: "Két héten át minden reggel egy rövid lecke. Mindegyik pár perc alatt elolvasható." },
  { title: "Elvégzed a pár perces feladatot", text: "Nem kell hozzá eszköz vagy előképzettség. A végére minden alap a helyére kerül." },
];

const FAQ = [
  {
    q: "Tényleg ingyenes?",
    a: "Igen, teljesen díjmentes, és nem kérek hozzá bankkártyát. A leckékben a tanulás áll a középpontban; két levél végén egy rövid utóiratban jelzem, hol gyakorolhatsz velem élőben. Az utolsó levélben elmondom, hogyan léphetsz tovább: személyesen a Bevezetés a Jelenlétbe egynapos Tréningen vagy egy Meditációs Esten, online az Upāya Társaságban. Ezek csak lehetőségek, semmire nem köteleznek.",
  },
  {
    q: "Mikor érkeznek a levelek?",
    a: "Az első levél azonnal megérkezik, amint megerősítetted a feliratkozást. A többi két héten át minden reggel 6 órakor jön, a te helyi időd szerint, így reggel már ott vár a postafiókodban.",
  },
  {
    q: "Mennyi időt igényel?",
    a: "Naponta egy rövid levél és néhány perces feladat. A legtöbb feladat 1 és 8 perc között van, az utolsó napokban 10, majd 15 percre nő: a végére összeállítod a saját, nagyjából 15 perces napi gyakorlásodat.",
  },
  {
    q: "Kell hozzá tapasztalat?",
    a: "Nem. Kifejezetten azoknak készült, akik most ismerkednek a jógával, a légzőgyakorlatokkal és a meditációval. A mozgásos feladatok széken ülve vagy állva is elvégezhetők.",
  },
  {
    q: "Miben más, mint egy meditációs alkalmazás?",
    a: "Nem rögtön egy hosszú meditációval kezdünk. A jóga sorrendjét követjük: előbb átmozgatjuk a testet, aztán a légzéssel foglalkozunk, és csak utána jön a meditáció. Minden lépésnél elmondom, mit mond róla az életmódorvoslás, és közben felépítjük, ami a rendszeres gyakorláshoz kell: egy helyet, egy időpontot és egy kényelmes ülést.",
  },
  {
    q: "Kérdezhetek közben?",
    a: "Igen. Minden levélre válaszolhatsz, és minden választ én olvasok el.",
  },
  {
    q: "Le tudok iratkozni?",
    a: "Igen, minden levél alján van egy leiratkozó link, egy kattintással működik. Az e-mail-címedet csak a bevezető leveleihez használom, kivéve, ha a feliratkozáskor külön kéred a későbbi leveleket is.",
  },
  {
    q: "Ez terápia?",
    a: "Nem. A bevezető életmód- és stresszkezelési tananyag, nem orvosi vagy pszichológiai kezelés, és nem is helyettesíti azt.",
  },
];

/** Melyik napon érkezik a levél (az első a megerősítéskor, utána minden reggel 6:00-kor, helyi idő szerint). */
function dayLabel(i: number) {
  return i === 0 ? "Azonnal" : `${i}. nap`;
}

function SignupCard({ source, id }: { source: string; id?: string }) {
  return (
    <div id={id} className="scroll-mt-24 rounded-2xl border border-line bg-paper px-5 py-5 shadow-sm sm:px-8 sm:py-8">
      <p className="font-serif text-xl leading-snug text-forest sm:text-2xl">Kérem a {INTRO.days} leckét</p>
      {/* Telefonon rövid marad, hogy a küldés gomb görgetés nélkül is látsszon (a részletek a cím fölött és lejjebb állnak). */}
      <p className="mt-1 text-[15px] leading-snug text-ink-soft">Díjmentes, és bármikor leiratkozhatsz.</p>
      <div className="mt-3 sm:mt-5">
        <IntroSignupForm source={source} />
      </div>
    </div>
  );
}

export default function FreeIntroPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqLd(FAQ)) }} />
      {/* Nyitó rész: magyarázat balra, űrlap jobbra. Telefonon előbb a magyarázat (mit kapsz, hogyan működik), utána az űrlap
          (2026. december 13., Bálint kérése: a cím alatt azonnal megjelenő űrlapnál nem derült ki, mire iratkozik fel a látogató). */}
      <section className="grid gap-8 pb-16 pt-8 sm:pt-10 lg:min-h-[calc(100svh-6rem)] lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14 lg:pb-12 lg:pt-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">
            Ingyenes e-mailes bevezető · {INTRO.days} nap, {INTRO.days} lecke
          </p>
          <h1 className="mt-2 text-balance font-serif text-[1.85rem] leading-tight text-forest sm:mt-3 sm:text-5xl">
            {INTRO.name}: kezdd az elején, lépésről lépésre.
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink sm:font-serif sm:text-2xl sm:leading-snug">
            Ingyenes, kéthetes bevezető a légzéshez és a meditációhoz, e-mailben. Feliratkozás után {INTRO.days} napon át minden reggel
            kapsz tőlem egy rövid levelet, benne néhány perces feladattal.
          </p>
          <p className="mt-4 max-w-xl text-ink-soft sm:text-lg">
            A jóga sorrendjében haladunk: előbb átmozgatjuk a testet, aztán a légzés jön, végül a meditáció. Mindegyikhez elmondom,
            mit mond róla az életmódorvoslás. Két hét múlva lesz egy saját, rövid napi gyakorlásod.
          </p>
          <ul className="mt-6 max-w-xl space-y-2.5 text-ink">
            {["Nem kell hozzá előképzettség vagy eszköz", "Naponta 1 és 15 perc között, fokozatosan növelve", "Minden levélre válaszolhatsz, és a válaszodat én magam olvasom el"].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <Check className="mt-1.5 h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.75} aria-hidden />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <SignupCard source="/ingyenes#fent" />
      </section>

      {/* Kinek szól */}
      <section data-reveal className="pb-20">
        <SectionTitle eyebrow="Kinek szól" title="Neked szól, ha magadra ismersz:" />
        <ul className="mt-8 grid max-w-4xl gap-4 sm:grid-cols-2">
          {FOR_YOU.map((t) => (
            <li key={t} className="flex items-start gap-3 rounded-lg bg-paper-deep/70 px-5 py-4 text-ink">
              <Check className="mt-1 h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.75} aria-hidden />
              <span className="leading-relaxed">{t}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft">
          A legtöbben ott akadnak el, hogy rögtön egy húszperces meditációval kezdenek, és a harmadik napon feladják. Ez a
          bevezető azt építi fel, ami előtte kell. Ha az alapok megvannak, a gyakorlatok sokkal könnyebben mennek.
        </p>
      </section>

      <CompassDivider className="mb-20" />

      {/* A levelek */}
      <section data-reveal className="pb-20">
        <SectionTitle eyebrow="Mit kapsz" title={`A ${INTRO.days} lecke, egymásra épülve`} />
        <ol className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
          {INTRO_LETTERS.slice(0, INTRO.days + 1).map((l, i) => (
            <li key={l.subject} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
              <span className="text-sm uppercase tracking-[0.12em] text-gold-ink sm:pt-1">{dayLabel(i)}</span>
              <span>
                <span className="block font-serif text-lg text-forest">{l.subject}</span>
                <span className="mt-0.5 block text-ink-soft">{l.preview}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Hogyan működik */}
      <section data-reveal className="pb-20">
        <SectionTitle eyebrow="Hogyan működik" title="Három egyszerű lépés" />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {HOW.map((s, i) => (
            <div key={s.title} className="rounded-lg bg-paper-deep/70 px-5 py-5">
              <p className="font-serif text-3xl text-gold-ink">{i + 1}.</p>
              <p className="mt-2 font-serif text-lg text-forest">{s.title}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <CompassDivider className="mb-20" />

      {/* Ki vagyok */}
      <section data-reveal className="grid items-center gap-10 pb-20 sm:grid-cols-[14rem_1fr] lg:grid-cols-[16rem_1fr]">
        <Portrait className="max-w-[12rem] sm:max-w-none" sizes="(min-width: 1024px) 256px, 224px" />
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Ki írja a leveleket</p>
          <h2 className="mt-2 text-balance font-serif text-3xl leading-snug text-forest">A nevem Kardos Bálint.</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Jógaoktató (RYT-500, <RudraLink>Rishikesh</RudraLink>) és életmódorvoslás-alapú életmód-tanácsadó (Lifestyle Medicine Consultant,{" "}
            <LifestyleProLink>LifestylePro</LifestyleProLink>) vagyok. A légzés és a meditáció ősi
            gyakorlatait az életmódorvoslás szemléletével tanítom: minden gyakorlatnál elmagyarázom, mi történik közben a testedben.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Ezt a bevezetőt azoknak írtam, akik szeretnének elkezdeni, de még nem tudják, hol. Azokat az alapokat adja, amelyekre minden
            későbbi gyakorlás épülhet: a Tréningen, egy Meditációs Esten vagy otthon, egyedül is.
          </p>
        </div>
      </section>

      {/* Gyakori kérdések */}
      <section data-reveal className="pb-20">
        <SectionTitle eyebrow="Gyakori kérdések" title="Amit érdemes tudni" />
        <div className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
          {FAQ.map(({ q, a }) => (
            <details key={q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg text-forest">
                {q}
                <span className="text-gold-ink transition-transform duration-500 group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 text-ink-soft">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Záró felhívás */}
      <section data-reveal className="grid gap-8 pb-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
        <div>
          <h2 className="text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
            Az első levél a megerősítés után azonnal megérkezik.
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
            Két hét múlva lesz egy rövid átmozgató sorozatod, egy nyugtató légzésritmusod, egy kényelmes ülésed, és el tudsz ülni néhány
            percig nyugodtan. Erre épül a rendszeres gyakorlás.
          </p>
        </div>
        <SignupCard source="/ingyenes#lent" />
      </section>
    </main>
  );
}
