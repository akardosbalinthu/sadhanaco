import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { GLOSSARY, GLOSSARY_CATEGORIES, GLOSSARY_CATEGORY_ORDER } from "@/data/glossary";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";

/** Fogalomtár (2026. december 13.): az adatlapok szakkifejezései röviden, kategóriák szerint. */
export const metadata = pageMeta({
  title: "Fogalomtár: légzés, meditáció, jóga és idegtudomány",
  description: `${GLOSSARY.length} fogalom röviden és érthetően: vagusideg, HRV, pránájáma, szati, fascia, alváshigiénia és a többi szakkifejezés, kiejtési útmutatóval.`,
  path: "/fogalomtar",
});

/** A szanszkrit nevek magyar átírása (ugyanaz a szabály, mint a gyűjtemények neveinél, 2026. december 13.). */
const TRANSLIT: { iast: string; hu: string; example: string }[] = [
  { iast: "ā, ī, ū", hu: "á, í, ú", example: "prāṇāyāma → pránájáma" },
  { iast: "e, o", hu: "é, ó (a szanszkritban mindig hosszú)", example: "trikoṇāsana → trikónászana" },
  { iast: "s", hu: "sz", example: "siddhāsana → sziddhászana" },
  { iast: "ś, ṣ", hu: "s", example: "śavāsana → savászana, uṣṭrāsana → ustrászana" },
  { iast: "c", hu: "cs", example: "cakra → csakra" },
  { iast: "j", hu: "dzs", example: "jānu → dzsánu" },
  { iast: "y", hu: "j", example: "yoga → jóga" },
  { iast: "ṛ", hu: "ri", example: "vṛkṣāsana → vrikszászana" },
  { iast: "kṣ", hu: "ksz", example: "vṛkṣa → vriksza" },
  { iast: "jñ", hu: "dzsny", example: "jñāna → dzsnyána" },
  { iast: "ṭ, ḍ, ṇ", hu: "t, d, n", example: "daṇḍa → danda" },
  { iast: "ṃ, ḥ", hu: "m, h", example: "oṃ → óm" },
];

const GROUPS = [
  { id: "tudomany", title: "Tudomány" },
  { id: "hagyomany", title: "Hagyomány" },
] as const;

export default function GlossaryPage() {
  const sorted = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term, "hu"));
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "DefinedTermSet",
            name: "Fogalomtár",
            url: absoluteUrl("/fogalomtar"),
            inLanguage: "hu-HU",
            hasDefinedTerm: sorted.map((g) => ({
              "@type": "DefinedTerm",
              name: g.term,
              description: g.short,
              url: absoluteUrl(`/fogalomtar/${g.slug}`),
            })),
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Fogalomtár">
        <p>
          A Tudástár adatlapjai sok szakkifejezést használnak az élettanból, az anatómiából, az idegtudományból, az életmódorvoslásból és a meditációs hagyományokból. Itt
          mindegyiknek rövid, érthető meghatározását találod, és azt is, hol fordul elő. Ahol egy fogalom körül túlzó állítások keringenek,
          külön leírom, mit tudunk róla és mit nem.
        </p>
        <p>Az adatlapokon a fogalom első előfordulása pontozott aláhúzással ide mutat.</p>
      </PageHeader>

      <nav aria-label="Kategóriák" className="mt-10 max-w-3xl text-sm">
        <ul className="flex flex-wrap gap-x-6 gap-y-1 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
          {GLOSSARY_CATEGORY_ORDER.map((c) => (
            <li key={c}>
              <a href={`#${c}`} className={linkClass}>
                {GLOSSARY_CATEGORIES[c].label}
              </a>
            </li>
          ))}
          <li>
            <a href="#kiejtes" className={linkClass}>
              Kiejtés és átírás
            </a>
          </li>
        </ul>
      </nav>

      {GROUPS.map((group) => (
        <section key={group.id} aria-labelledby={`csoport-${group.id}`} className="mt-14">
          <h2 id={`csoport-${group.id}`} className="font-serif text-3xl text-forest">
            {group.title}
          </h2>
          {GLOSSARY_CATEGORY_ORDER.filter((c) => GLOSSARY_CATEGORIES[c].group === group.id).map((c) => {
            const entries = sorted.filter((g) => g.category === c);
            return (
              <section key={c} id={c} aria-labelledby={`kat-${c}`} className="mt-10 scroll-mt-24">
                <h3 id={`kat-${c}`} className="font-serif text-2xl text-forest">
                  {GLOSSARY_CATEGORIES[c].label}
                </h3>
                <dl className="mt-5 grid max-w-4xl gap-x-10 gap-y-5 sm:grid-cols-2">
                  {entries.map((g) => (
                    <div key={g.slug}>
                      <dt>
                        <Link href={`/fogalomtar/${g.slug}`} className={`${linkClass} inline-flex min-h-6 items-center font-medium`}>
                          {g.term}
                        </Link>
                        {g.original && <span className="ml-2 text-sm italic text-ink-soft">{g.original}</span>}
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{g.short}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            );
          })}
        </section>
      ))}

      <section id="kiejtes" aria-labelledby="kiejtes-cim" className="mt-16 max-w-3xl scroll-mt-24">
        <h2 id="kiejtes-cim" className="font-serif text-3xl text-forest">
          Kiejtés és átírás
        </h2>
        <div className="mt-4 space-y-3 leading-relaxed text-ink-soft">
          <p>
            A szanszkrit és a páli szavakat a nemzetközi szakirodalom a tudományos átírással (IAST) írja, ékezetes és pontozott betűkkel. A
            Tudástár a neveket ebből magyar helyesírással írja át, hogy úgy olvasd ki, ahogy nagyjából hangzanak. Az eredeti alak minden
            adatlapon ott áll a magyar név mellett.
          </p>
          <p>
            Az átírás egyszerűsít: a szanszkrit több hangot megkülönböztet, mint a magyar (például a pontozott ṭ és ḍ a nyelv hátrahajlított
            helyzetével képzett t és d). Az összetett mássalhangzókban (bh, dh, th) a h-t is ejtsd, enyhe kilégzéssel.
          </p>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">A szanszkrit átírás szabályai</caption>
            <thead>
              <tr className="border-b border-forest/20 text-forest">
                <th scope="col" className="py-2 pr-4 font-medium">
                  Tudományos átírás
                </th>
                <th scope="col" className="py-2 pr-4 font-medium">
                  Magyarul
                </th>
                <th scope="col" className="py-2 font-medium">
                  Példa
                </th>
              </tr>
            </thead>
            <tbody>
              {TRANSLIT.map((r) => (
                <tr key={r.iast} className="border-b border-forest/10 align-top">
                  <td className="py-2 pr-4 font-medium italic">{r.iast}</td>
                  <td className="py-2 pr-4">{r.hu}</td>
                  <td className="py-2 text-ink-soft">{r.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-ink-soft">
          A páli szavaknál ugyanezek a szabályok érvényesek (például ānāpānasati → ánápánaszati). A régóta meghonosodott alakok maradnak:
          jóga, mantra, csakra.
        </p>
      </section>

      <EncyclopediaFeedback collection="Fogalomtár" />
    </main>
  );
}
