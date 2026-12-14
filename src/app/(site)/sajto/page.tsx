import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Mail } from "lucide-react";
import { CompassDivider, GildedCard, PageHeader, SectionTitle, buttonPrimary, linkClass } from "@/components/ornaments";
import { ASANAS } from "@/data/asanas";
import { BREATHWORKS } from "@/data/breathwork";
import { MEDITATIONS } from "@/data/meditations";
import { MANTRAS } from "@/data/mantras";
import { RESEARCH } from "@/data/research";
import { GLOSSARY } from "@/data/glossary";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { CopyButton } from "./copy-button";

export const metadata = pageMeta({
  title: "Sajtó és együttműködés · Kardos Bálint",
  description:
    "Újságíróknak, szerkesztőknek és jógaiskoláknak: bemutatkozás, letölthető fotók, témák a stresszről, az alvásról és a légzésről, és a Tudástár mint forrás.",
  path: "/sajto",
});

const ENTRIES = ASANAS.length + BREATHWORKS.length + MEDITATIONS.length + MANTRAS.length;

const SHORT_BIO =
  "Kardos Bálint jógaoktató (RYT-500, Rishikesh) és életmódorvoslás-alapú életmód-tanácsadó (LifestylePro Academy). 2009 óta meditál, Budapesten Meditációs Esteket és egynapos Tréningeket tart, és a légzés- és meditációs gyakorlatokat az életmódorvoslás szemével tanítja.";

const LONG_BIO = [
  "Kardos Bálint jógaoktató és életmódorvoslás-alapú életmód-tanácsadó. 2009 óta meditál: tizennégy évesen magától kezdte, ha nyugalomra volt szüksége, becsukta a szemét, és a légzésére figyelve elszámolt százig. 2011-ben kezdett el tanulni a buddhizmusról és a keleti hagyományokról, és ekkor kezdte olvasni a szent könyveket is, köztük a Bibliát, a Koránt és a Bhagavad-gítát.",
  "Az első jógaóráján 2016-ban vett részt. 2021 és 2023 eleje között maga is megküzdött a krónikus álmatlansággal és a pánikbetegséggel: ekkor, 2022-ben végezte el az első kifejezetten légzéstechnikai műhelyfoglalkozást. 2020 óta foglalkozik egészséges életmóddal, elsősorban táplálkozással: néhány évig séfként dolgozott, öt országban, több mint hatvan eseményen, részben jótékonysági vacsorákon főzött több mint ezer embernek. 2023 februárja óta gyakorolja az Energy of Consciousness (ECO) önismereti módszereit.",
  `2026-ban elvégezte a LifestylePro Academy életmódorvoslás-alapú életmód-tanácsadói képzését, majd Indiában, a rishikeshi Rudra YogPeeth Yoga Ashramban egy 500 órás jógaoktatói képzést (RYT-500). Budapesten Meditációs Esteket és egynapos Tréningeket tart, online pedig az Upāya Társaságban tanít. Ingyenes, magyar nyelvű Tudástárat ír és gondoz ${ENTRIES} ászana-, légzés-, meditáció- és mantra-adatlappal, kutatási háttérrel és ellenjavallatokkal.`,
];

const PHOTOS = [
  {
    src: "/images/rolam/portre-feher-ing.webp",
    file: "kardos-balint-portre-allo.webp",
    alt: "Kardos Bálint fehér ingben, a szabadban (álló kép)",
    label: "Álló portré",
    w: 1200,
    h: 1500,
  },
  {
    src: "/images/rolam/termeszet.webp",
    file: "kardos-balint-portre-negyzetes.webp",
    alt: "Kardos Bálint fehér ingben, mosolyogva, zöld háttér előtt (négyzetes kép)",
    label: "Négyzetes portré",
    w: 909,
    h: 909,
  },
];

/** Témák, amelyekről szívesen nyilatkozom: mindegyikhez egy meglévő, részletes írás tartozik. */
const TOPICS: { title: string; text: string; href: string; link: string }[] = [
  {
    title: "Stressz és krónikus túlterheltség",
    text: "Milyen jeleket küld a test, mielőtt kimerülünk, és mit lehet tenni a hétköznapokban.",
    href: "/blog/kronikus-stressz-tunetei",
    link: "Krónikus stressz: tünetek és út vissza a nyugalomhoz",
  },
  {
    title: "Alvás és elalvás",
    text: "Miért nem jön az álom, amikor fáradtak vagyunk, és mi segíthet még aznap este.",
    href: "/blog/nem-tudok-elaludni",
    link: "Nem tudok elaludni: mit tehetsz ma este",
  },
  {
    title: "Légzés stresszes helyzetben",
    text: "A hosszabb kilégzés és a kíméletes légzőgyakorlatok élettana, és hogy mikor kell abbahagyni.",
    href: "/blog/legzogyakorlatok-stressz-szorongas-ellen",
    link: "Légzőgyakorlatok stressz és szorongás ellen",
  },
  {
    title: "Meditáció kezdőknek",
    text: "Miért elég néhány perccel kezdeni, és mi történik az első hetekben.",
    href: "/blog/hogyan-kezdj-el-meditalni",
    link: "Hogyan kezdj el meditálni?",
  },
  {
    title: "Az életmódorvoslás hat pillére",
    text: "Táplálkozás, mozgás, alvás, stresszkezelés, kapcsolatok és a káros szerek kerülése, kutatásokkal.",
    href: "/eletmodorvoslas",
    link: "Az életmódorvoslás hat pillére",
  },
  {
    title: "Tévhitek a jógáról, a légzésről és a meditációról",
    text: "Mi igaz a gyakran hallott állításokból, és mit mondanak róluk a kutatások.",
    href: "/tevhitek",
    link: "Tévhitek: igaz-e, hogy…?",
  },
];

const FACTS: [string, React.ReactNode | React.ReactNode[]][] = [
  [
    "Végzettség",
    [
      "Jógaoktató, 500 óra (RYT-500), Rudra YogPeeth Yoga Ashram, Rishikesh, 2026",
      "Életmódorvoslás-alapú életmód-tanácsadó (Lifestyle Medicine Consultant), LifestylePro Academy, 2026",
    ],
  ],
  [
    "Gyakorlás",
    [
      "2009 óta meditál",
      "2011 óta tanul a buddhizmusról és a keleti hagyományokról, ekkor kezdte olvasni a szent könyveket (Biblia, Korán, Bhagavad-gítá)",
      "Első jógaóra: 2016; első légzéstechnikai műhelyfoglalkozás: 2022",
      <>
        2023 óta gyakorolja az Energy of Consciousness (ECO) módszereit (
        <a href="https://ecokozosseg.hu" target="_blank" rel="noopener" className={linkClass}>
          ecokozosseg.hu
        </a>
        )
      </>,
    ],
  ],
  ["Életmód", "2020 óta foglalkozik egészséges életmóddal, elsősorban táplálkozással; séfként öt országban, több mint hatvan eseményen (részben jótékonysági vacsorákon) több mint ezer embernek főzött"],
  ["Élő alkalmak", "Meditációs Estek és egynapos Tréningek Budapesten"],
  ["Online", "Upāya Társaság, rendszeres gyakorlás közösségben"],
  ["Tudástár", `${ASANAS.length} ászana, ${BREATHWORKS.length} légzéstechnika, ${MEDITATIONS.length} meditáció, ${MANTRAS.length} mantra, ${RESEARCH.length} kutatás, ${GLOSSARY.length} fogalom`],
  ["Javasolt megnevezés", "Kardos Bálint jógaoktató és életmódorvoslás-alapú életmód-tanácsadó"],
];

/** Sajtó és együttműködés (2026. december 14., Bálint kérése): csak a láblécből és a Kapcsolatfelvétel oldalról érhető el. */
export default function PressPage() {
  return (
    <main className="py-16">
      <PageHeader eyebrow="Sajtó" title="Sajtó és együttműködés">
        <p>
          Újságíróknak, szerkesztőknek és podcastereknek, akik a stresszről, az alvásról, a légzésről vagy a meditációról
          írnak, és jógaiskoláknak, oktatóknak, akik megbízható magyar forrást keresnek. Itt minden egy helyen van, amire egy
          cikkhez vagy egy együttműködéshez szükséged lehet.
        </p>
      </PageHeader>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/kapcsolat?tema=sajto" className={buttonPrimary} data-track="sajto-kapcsolat">
          Írok neked
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <a href={`mailto:${SITE.email}?subject=Sajt%C3%B3megkeres%C3%A9s`} className={`${linkClass} inline-flex min-h-11 items-center gap-2 break-all px-2`} data-track="sajto-email">
          <Mail className="h-4 w-4 shrink-0" aria-hidden />
          {SITE.email}
        </a>
      </div>

      <CompassDivider className="my-14" />

      <section aria-labelledby="bemutatkozas">
        <SectionTitle eyebrow="Szabadon átvehető" title="Bemutatkozás" />
        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:items-start">
          <GildedCard>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 id="bemutatkozas" className="font-serif text-xl text-forest">
                Röviden, cikk végére
              </h3>
              <CopyButton text={SHORT_BIO} />
            </div>
            <p className="mt-4 leading-relaxed text-ink-soft">{SHORT_BIO}</p>
          </GildedCard>
          <GildedCard>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-serif text-xl text-forest">Bővebben</h3>
              <CopyButton text={LONG_BIO.join("\n\n")} />
            </div>
            <div className="mt-4 space-y-3 leading-relaxed text-ink-soft">
              {LONG_BIO.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <p className="mt-4 text-sm">
              A teljes történetem:{" "}
              <Link href="/rolam" className={linkClass}>
                Rólam
              </Link>
            </p>
          </GildedCard>
        </div>
      </section>

      <section aria-labelledby="tenyek" className="mt-16">
        <SectionTitle eyebrow="Ellenőrzött adatok" title="Röviden rólam" />
        <dl id="tenyek" className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
          {FACTS.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="text-sm text-gold-ink">{k}</dt>
              <dd className="space-y-1 text-ink">{Array.isArray(v) ? v.map((line, i) => <p key={i}>{line}</p>) : v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="fotok" className="mt-16">
        <SectionTitle eyebrow="Letölthető" title="Fotók" />
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
          A fotók a rólam szóló cikkekhez és bejelentésekhez szabadon felhasználhatók. Ha nagyobb felbontás vagy más
          képkivágás kell, írj, és küldöm.
        </p>
        <ul className="mt-8 grid max-w-3xl gap-6 sm:grid-cols-2">
          {PHOTOS.map((p) => (
            <li key={p.src}>
              <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(min-width: 640px) 384px, 90vw" className="aspect-[4/5] w-full rounded-2xl object-cover" />
              <a href={p.src} download={p.file} className={`${linkClass} mt-3 inline-flex min-h-11 items-center gap-2`} data-track="sajto-foto">
                <Download className="h-4 w-4" aria-hidden />
                {p.label} letöltése ({p.w}×{p.h} px)
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="temak" className="mt-16">
        <SectionTitle eyebrow="Témák" title="Amiről szívesen beszélek" />
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
          Írásban és online beszélgetésben is szívesen segítek. Ha határidőre dolgozol, írd meg a levélben, és ahhoz igazodom.
          Mindegyik témához tartozik egy részletes írásom, amelyből a háttér gyorsan átlátható.
        </p>
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((t) => (
            <li key={t.href} className="rounded-xl border border-line p-5">
              <h3 className="font-serif text-lg text-forest">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t.text}</p>
              <Link href={t.href} className={`${linkClass} mt-2 inline-flex min-h-11 items-center text-sm`}>
                {t.link}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 max-w-2xl rounded-lg border border-line px-5 py-4 text-sm leading-relaxed text-ink-soft">
          <h3 className="font-medium text-ink">Amiről nem nyilatkozom</h3>
          <p className="mt-2">
            Nem vagyok orvos, pszichológus vagy terapeuta, ezért diagnózisról, gyógyszerekről és betegségek kezeléséről nem
            nyilatkozom, és gyógyulást sem ígérek. Ilyen kérdésben szívesen elmondom, mikor érdemes orvoshoz vagy
            szakemberhez fordulni.
          </p>
        </div>
      </section>

      <CompassDivider className="my-14" />

      <section aria-labelledby="tudastar">
        <SectionTitle eyebrow="Jógaiskoláknak és oktatóknak" title="A Tudástár mint forrás" />
        <div className="mt-6 max-w-2xl space-y-4 leading-relaxed text-ink-soft">
          <p>
            A{" "}
            <Link href="/tudastar" className={linkClass}>
              Tudástár
            </Link>{" "}
            ingyenes, reklámmentes, magyar nyelvű gyűjtemény: {ASANAS.length} ászana anatómiával és rajzzal,{" "}
            {BREATHWORKS.length} légzéstechnika élettani magyarázattal és megállási szabályokkal, {MEDITATIONS.length} meditáció
            a világ hagyományaiból és {MANTRAS.length} nyílt mantra. Mellette a Kutatástár {RESEARCH.length} kutatással és a
            Fogalomtár {GLOSSARY.length} fogalommal. Minden adatlapon ott vannak az ellenjavallatok és a bizonyítékok
            szintje.
          </p>
          <p>
            Szabadon linkelheted, és ajánlhatod a hallgatóidnak vagy a tanítványaidnak háttéranyagként. Rövid részletet
            forrásmegjelöléssel idézhetsz; ha hosszabb szöveget vagy teljes adatlapot vennél át, előtte írj nekem.
          </p>
        </div>
        <GildedCard className="mt-8 max-w-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-serif text-lg text-forest">Javasolt hivatkozás</h3>
            <CopyButton text="Forrás: Kardos Bálint: Tudástár, https://akardosbalint.hu/tudastar" />
          </div>
          <p className="mt-3 text-ink-soft">Forrás: Kardos Bálint: Tudástár, akardosbalint.hu/tudastar</p>
        </GildedCard>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Ha hibát vagy hiányt találsz, minden adatlap alján van visszajelző űrlap, és a{" "}
          <Link href="/tudastar/modszertan" className={linkClass}>
            módszertani oldalon
          </Link>{" "}
          leírom, milyen forrásokra épül a gyűjtemény.
        </p>
      </section>

      <CompassDivider className="my-14" />

      <section aria-labelledby="irj" className="max-w-2xl">
        <h2 id="irj" className="font-serif text-3xl text-forest">
          Írj nekem
        </h2>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Cikkhez, interjúhoz, podcasthoz vagy együttműködéshez a legegyszerűbb, ha a kapcsolatfelvételi űrlapon írsz, vagy
          közvetlenül e-mailben. Minden levelet én olvasok el.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/kapcsolat?tema=sajto" className={buttonPrimary} data-track="sajto-kapcsolat-also">
            Írok neked
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </main>
  );
}
