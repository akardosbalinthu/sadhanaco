import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { articleDates } from "@/data/revisions";

/**
 * Oktatói képesítések és oktatóválasztás (Tudástár, 2026. december 13.): mit jelentenek a jóga- és meditációoktatói
 * megnevezések, és mit érdemes megkérdezni egy oktatótól. Semleges, egyetlen iskolát vagy szervezetet sem ajánl és nem
 * minősít. A Yoga Alliance adatai a szervezet 2025-ös szabványaiból (yogaalliance.org) származnak.
 */
export const metadata = pageMeta({
  title: "Jógaoktatói képesítések és oktatóválasztás",
  description: "Mit jelent az RYT-200, az RYT-500 vagy az E-RYT? Kell-e végzettség a jógaoktatáshoz, és mit kérdezz meg egy oktatótól, mielőtt elkezded?",
  path: "/tudastar/oktatovalasztas",
});

const CREDENTIALS: { term: string; text: string }[] = [
  {
    term: "RYT 200",
    text: "Legalább 200 órás, a Yoga Alliance-nál regisztrált iskolában (RYS) elvégzett oktatóképzés. A legtöbb oktatói pálya ezzel indul.",
  },
  {
    term: "RYT 500",
    text: "500 órás képzés: egyetlen 500 órás program, vagy egy 200 órás alapképzés és egy 300 órás haladó képzés együtt.",
  },
  {
    term: "E-RYT 200 és E-RYT 500",
    text: "A képzés mellé igazolt tanítási tapasztalat: az E-RYT 200-hoz legalább két év és 1000 tanítási óra, az E-RYT 500-hoz legalább négy év és 2000 tanítási óra az alapképzés után.",
  },
  {
    term: "Továbbképzés",
    text: "A regisztrált oktatóknak háromévente 75 óra továbbképzést kell igazolniuk (30 óra képzést és 45 óra tanítást).",
  },
];

const QUESTIONS: string[] = [
  "Mióta gyakorolsz, és mióta tanítasz?",
  "Hol, milyen hosszú képzésen tanultál, és milyen irányzatban?",
  "Kérdezel az egészségi állapotomról az első óra előtt?",
  "Mit javasolsz, ha valamelyik helyzet nekem nem megy, vagy fáj?",
  "Hány fős a csoport, és jut-e idő személyes visszajelzésre?",
  "Kérsz hozzájárulást, mielőtt kézzel igazítasz a testtartásomon?",
  "Van tapasztalatod a helyzetemben (például várandósság, sérülés utáni időszak, krónikus betegség)?",
];

const SIGNS: string[] = [
  "Gyógyulást ígér, vagy az orvosi kezelés elhagyására biztat.",
  "A fájdalmon át is továbbmenni kér, vagy kineveti, ha valaki kihagy egy gyakorlatot.",
  "Kezdőket haladó légzés- vagy meditációs technikába visz előkészítés és biztonsági tájékoztatás nélkül.",
  "Nyomást gyakorol: drága, hosszú elköteleződést sürget, vagy elvárja, hogy más tanárokat ne keress.",
  "Kérdésre nem válaszol, vagy a végzettségéről nem szívesen beszél.",
];

export default function TeacherGuidePage() {
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            ...articleDates("/tudastar/oktatovalasztas"),
            headline: "Jógaoktatói képesítések és oktatóválasztás",
            url: absoluteUrl("/tudastar/oktatovalasztas"),
            inLanguage: "hu-HU",
            isPartOf: { "@type": "CollectionPage", name: "Tudástár", url: absoluteUrl("/tudastar") },
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Oktatói képesítések és oktatóválasztás">
        <p>
          A jóga- és meditációoktatók mellett sokféle betűszó áll: RYT, E-RYT, mindfulness-tréner. Itt leírom, mit jelentenek ezek a
          megnevezések, mit nem, és mit érdemes megkérdezni egy oktatótól, mielőtt elkezdesz nála gyakorolni.
        </p>
        <p>Az oldal egyetlen iskolát vagy szervezetet sem ajánl és nem minősít.</p>
      </PageHeader>

      <div className="mt-6 max-w-3xl">
        <section aria-labelledby="magyarorszag" className="mt-12">
          <h2 id="magyarorszag" className="font-serif text-2xl text-forest">
            Kell-e végzettség a jógaoktatáshoz?
          </h2>
          <div className="mt-4 space-y-3 leading-relaxed text-ink-soft">
            <p>
              A jógaoktatásnak nincs egységes nemzetközi szabályozása. Magyarországon a Magyar Jógaoktatók Szövetsége tájékoztatása
              szerint a jógaoktatás nem szerepel az államilag elismert szakképesítések között, ezért a képzések magánszervezésűek, és
              a hosszuk, a tartalmuk és a megnevezésük képzőhelyenként eltér. A szakmai szervezetek a nemzetközileg elterjedt 200
              órát tekintik az alapképzés minimumának.
            </p>
            <p>
              Ez a gyakorlatban azt jelenti, hogy az „oktató” megnevezés önmagában keveset árul el. Érdemes megkérdezni, hol, milyen
              hosszú képzésen és milyen irányzatban tanult valaki, és mennyi tanítási tapasztalata van. A jogi kérdésekben (például
              vállalkozás indításakor) mindig a hatályos jogszabályok és a hivatalos szervek tájékoztatása az irányadó.
            </p>
          </div>
        </section>

        <section aria-labelledby="yoga-alliance" className="mt-12">
          <h2 id="yoga-alliance" className="font-serif text-2xl text-forest">
            Mit jelent az RYT és az E-RYT?
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">
            A legismertebb nemzetközi megnevezéseket a Yoga Alliance adja, egy amerikai nonprofit szervezet, amely nyilvántartja a
            szabványainak megfelelő képzőhelyeket (RYS) és az ott végzett oktatókat (RYT). Nyilvántartás, nem hatóság: a
            regisztráció a megfelelő képzés elvégzését igazolja, nem személyes vizsgát.
          </p>
          <dl className="mt-5 space-y-4">
            {CREDENTIALS.map((c) => (
              <div key={c.term} className="border-l-2 border-gold/50 pl-4">
                <dt className="font-medium text-forest">{c.term}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{c.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            Forrás: a Yoga Alliance 2025-ös szabványai. A követelmények időnként változnak; a pontos, aktuális feltételeket a
            szervezet oldalán találod.
          </p>
        </section>

        <section aria-labelledby="mas" className="mt-12">
          <h2 id="mas" className="font-serif text-2xl text-forest">
            Más minősítések
          </h2>
          <div className="mt-4 space-y-3 leading-relaxed text-ink-soft">
            <p>
              Egyes jógairányzatok saját, többszintű minősítést adnak, amelyhez vizsga és évek gyakorlása tartozik (ilyen például az
              Iyengar-jóga). Ezek nem feltétlenül jelennek meg a Yoga Alliance megnevezéseiben, mégis alapos felkészülést jelezhetnek.
            </p>
            <p>
              A klinikai meditációs programoknak, például az{" "}
              <Link href="/meditaciok/mbsr" className={linkClass}>
                MBSR
              </Link>
              -nek, az{" "}
              <Link href="/meditaciok/mbct" className={linkClass}>
                MBCT
              </Link>
              -nek és az{" "}
              <Link href="/meditaciok/msc" className={linkClass}>
                MSC
              </Link>
              -nek saját, többlépcsős oktatóképzése van, amelyet a programot kidolgozó intézmények és az általuk elismert
              képzőhelyek tartanak. A „mindfulness-tréner” vagy „meditációoktató” megnevezés önmagában nem jelzi, melyiket végezte
              el valaki.
            </p>
            <p>
              Az egészségügyi szakmák (orvos, pszichológus, gyógytornász) képesítése ezektől eltér: ezek szabályozott, államilag
              elismert végzettségek. Ha egészségi panasz miatt keresel gyakorlást, a kezelőorvosod vagy gyógytornászod tud
              segíteni abban, mi biztonságos neked.
            </p>
          </div>
        </section>

        <section aria-labelledby="kerdesek" className="mt-12">
          <h2 id="kerdesek" className="font-serif text-2xl text-forest">
            Mit kérdezz meg egy oktatótól?
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink-soft marker:text-gold">
            {QUESTIONS.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Egy jó oktató ezekre szívesen válaszol. A végzettség fontos, de legalább annyit számít, hogy figyel-e rád, és hogyan
            érzed magad az órán.
          </p>
        </section>

        <section aria-labelledby="ovatossag" className="mt-12">
          <h2 id="ovatossag" className="font-serif text-2xl text-forest">
            Mikor legyél óvatos?
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink-soft marker:text-gold">
            {SIGNS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Ha bármelyik gyakorlás közben vagy után tartósan rosszul érzed magad, a{" "}
            <Link href="/tudastar/segitseg" className={linkClass}>
              Mikor kérj segítséget?
            </Link>{" "}
            oldalon találod, kihez fordulhatsz. A stílusok közti választásban a{" "}
            <Link href="/tudastar/jogastilusok" className={linkClass}>
              Jógastílusok
            </Link>{" "}
            oldal segít.
          </p>
        </section>

        <p className="mt-12 text-sm leading-relaxed text-ink-soft">
          Az oldal tájékoztató jellegű, nem jogi és nem orvosi tanács. Ellenőrizve: 2026. december 13.
        </p>
      </div>
      <EncyclopediaFeedback collection="Oktatói képesítések" />
    </main>
  );
}
