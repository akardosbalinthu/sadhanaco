import Link from "next/link";
import { BookOpen, ShieldCheck } from "lucide-react";
import { MANTRAS, toCard } from "@/data/mantras";
import { EXCLUDED, PRONUNCIATION_KEY, TRADITION_ORDER, TRADITIONS } from "@/data/mantras/taxonomy";
import { PageHeader, linkClass } from "@/components/ornaments";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { MantraBrowser } from "./browser";
import { EncyclopediaBasics } from "@/components/encyclopedia-basics";
import { MANTRA_BASICS } from "@/data/encyclopedia-basics";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";

export const metadata = pageMeta({
  title: `A Világ Mantraenciklopédiája: ${MANTRAS.length} nyílt mantra, ${TRADITION_ORDER.length} hagyomány · Kardos Bálint`,
  description:
    "Védikus békefohászok, kírtanok, szikh, dzsain és buddhista recitációk: szöveg, kiejtés, jelentés, eredet és kutatások. Csak átadás nélkül is mondható, nyílt mantrák, köztük a Tina Turner által énekeltek is.",
  path: "/mantrak",
  shareTitle: "A Világ Mantraenciklopédiája · Kardos Bálint",
});

export default function MantraEncyclopediaPage() {
  const cards = MANTRAS.map(toCard);
  const counts = new Map(TRADITION_ORDER.map((t) => [t, MANTRAS.filter((m) => m.tradition === t).length]));

  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "A Világ Mantraenciklopédiája",
            url: absoluteUrl("/mantrak"),
            inLanguage: "hu-HU",
            author: { "@id": absoluteUrl("/#balint") },
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: MANTRAS.length,
              itemListElement: MANTRAS.map((m, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: absoluteUrl(`/mantrak/${m.slug}`),
                name: m.name,
              })),
            },
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title={"A Világ Mantra\u00ADenciklopédiája"}>
        <p>
          {MANTRAS.length} mantra {TRADITION_ORDER.length} hagyományból, a védikus békefohászoktól a kírtanokon át a
          szikh, dzsain és buddhista recitációkig. Minden adatlapon megtalálod a mantra szövegét, magyar kiejtését,
          szavankénti jelentését, eredetét, és azt, mit mond róla a mai kutatás. Itt vannak azok a mantrák is, amelyeket
          Tina Turner felvételei tettek ismertté nyugaton (keress rá a nevére).
        </p>
        <p>
          A gyűjteménybe csak nyílt mantrák kerültek: olyanok, amelyeket a saját hagyományuk beavatás és személyes
          átadás nélkül is mindenkinek tanít.
        </p>
      </PageHeader>

      <aside className="mt-8 flex max-w-3xl gap-3 rounded-lg border border-line bg-paper-deep/50 p-4 text-sm leading-relaxed text-ink-soft">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden />
        <p>
          Az enciklopédia ismeretterjesztő célú: nem vallási tanítás, és nem helyettesíti a hagyományok képzett
          tanítóit vagy az orvosi, pszichológiai ellátást. A mantrák élő vallási hagyományok részei; az adatlapok
          azt is leírják, hogyan lehet őket tisztelettel használni.
        </p>
      </aside>

      <EncyclopediaBasics {...MANTRA_BASICS} />

      <div className="mt-14">
        <MantraBrowser cards={cards} />
      </div>

      <section className="mt-20 max-w-3xl space-y-5" aria-labelledby="modszertan">
        <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Módszertan</p>
        <h2 id="modszertan" className="font-serif text-3xl text-forest">
          Mi számít nyílt mantrának?
        </h2>
        <div className="space-y-4 leading-relaxed text-ink-soft">
          <p>
            Sok hagyományban a mantrát a tanító adja át a tanítványnak, beavatás (díksá, felhatalmazás) keretében. Ezeket
            a mantrákat tiszteletből nem közlöm. A gyűjteménybe az került, amit a saját hagyománya nyilvánosan,
            mindenkinek tanít: templomokban, közös recitációkon, kírtanokon, nyitott jógaórákon énekelnek, és a
            hagyomány elismert tanítói szerint átadás nélkül is mondható.
          </p>
          <p>
            Minden adatlapon külön szakasz indokolja, miért nyílt az adott mantra. Ahol a hagyományon belül eltérnek a
            vélemények, a mantra kimaradt. Néhány ismert példa és a kimaradás oka:
          </p>
        </div>
        <ul className="divide-y divide-line rounded-lg border border-line">
          {EXCLUDED.map((e) => (
            <li key={e.name} className="p-4">
              <p className="text-forest">{e.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{e.reason}</p>
            </li>
          ))}
        </ul>
        <p className="text-sm leading-relaxed text-ink-soft">
          A kimaradás nem értékítélet és nem azt jelenti, hogy ezek a mantrák veszélyesek: a saját hagyományuk köti
          őket tanítóhoz. Ha ezek érdekelnek, a hagyomány képzett tanítójánál érdemes érdeklődni.
        </p>
      </section>

      <section id="kiejtes" className="mt-20 max-w-3xl scroll-mt-28 space-y-5" aria-labelledby="kiejtes-cim">
        <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Kiejtés</p>
        <h2 id="kiejtes-cim" className="font-serif text-3xl text-forest">
          Kiejtési kulcs
        </h2>
        <p className="leading-relaxed text-ink-soft">
          Az adatlapokon a szöveget tudományos átírásban és magyar kiejtés szerint is megadom. A szanszkrit és a páli
          átírás legfontosabb jelei:
        </p>
        <dl className="grid gap-x-6 gap-y-2 rounded-lg border border-line p-5 sm:grid-cols-[12rem_1fr]">
          {PRONUNCIATION_KEY.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="font-serif italic text-forest">{k}</dt>
              <dd className="text-ink-soft">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm leading-relaxed text-ink-soft">
          A hagyományok szerint a figyelem és a szándék fontosabb a tökéletes kiejtésnél. A gurmukhí, kínai és japán
          szövegeknél az adatlap a magyar átírást külön is megadja.
        </p>
      </section>

      <section className="mt-20" aria-labelledby="hagyomanyok">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Áttekintés</p>
            <h2 id="hagyomanyok" className="mt-2 font-serif text-3xl text-forest">
              A hagyományok
            </h2>
          </div>
          <Link href="/mantrak/hagyomanyok" className={`${linkClass} inline-flex items-center gap-1.5`}>
            <BookOpen className="h-4 w-4" aria-hidden /> A hagyományok részletes térképe
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TRADITION_ORDER.map((t) => (
            <li key={t}>
              <Link
                href={`/mantrak/hagyomanyok#${t}`}
                className="flex h-full items-baseline gap-3 rounded-lg border border-line p-4 transition-colors duration-500 hover:border-gold/60"
              >
                <span className="font-serif text-2xl text-gold-ink">{TRADITIONS[t].letter}</span>
                <span>
                  <span className="block text-forest">{TRADITIONS[t].short}</span>
                  <span className="text-sm text-ink-soft">{counts.get(t)} mantra</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <EncyclopediaFeedback collection={"A Világ Mantraenciklopédiája"} />
    </main>
  );
}
