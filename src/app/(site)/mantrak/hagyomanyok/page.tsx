import Link from "next/link";
import { MANTRAS } from "@/data/mantras";
import { TRADITION_ORDER, TRADITIONS } from "@/data/mantras/taxonomy";
import { DifficultyMeter } from "@/components/difficulty-meter";
import { PageHeader, linkClass } from "@/components/ornaments";
import { pageMeta } from "@/lib/seo";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";

export const metadata = pageMeta({
  title: "A mantrák hagyományai: a Védáktól a zenig · A Világ Mantraenciklopédiája",
  description:
    "Kilenc hagyomány térképe a védikus békefohászoktól a szikh, dzsain és buddhista recitációkig: eredet, földrajz, és az egyes hagyományok nyílt mantrái.",
  path: "/mantrak/hagyomanyok",
});

export default function MantraTraditionsPage() {
  return (
    <main className="py-16">
      <PageHeader eyebrow="Tudástár · A Világ Mantraenciklopédiája" eyebrowHref="/mantrak" title="A mantrák hagyományai">
        <p>
          Minden mantra egy élő hagyományból érkezik, a saját nyelvével, történetével és szokásaival. Itt hagyományonként
          látod, honnan erednek, mi jellemzi őket, és mely mantráik nyitottak mindenki számára.
        </p>
      </PageHeader>

      <nav aria-label="Ugrás hagyományra" className="mt-10 flex flex-wrap gap-2">
        {TRADITION_ORDER.map((t) => (
          <a
            key={t}
            href={`#${t}`}
            className="inline-flex min-h-10 items-center rounded-full border border-line px-3.5 text-sm text-ink-soft transition-colors duration-300 hover:border-gold hover:text-forest"
          >
            {TRADITIONS[t].letter} · {TRADITIONS[t].short}
          </a>
        ))}
      </nav>

      <div className="mt-14 space-y-16">
        {TRADITION_ORDER.map((t) => {
          const tr = TRADITIONS[t];
          const items = MANTRAS.filter((m) => m.tradition === t);
          return (
            <section key={t} id={t} aria-labelledby={`${t}-cim`} className="scroll-mt-28">
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <div>
                  <p className="font-serif text-5xl text-gold-ink">{tr.letter}</p>
                  <h2 id={`${t}-cim`} className="mt-2 font-serif text-3xl leading-snug text-forest">
                    {tr.label}
                  </h2>
                  <dl className="mt-4 space-y-1 text-sm text-ink-soft">
                    <div>
                      <dt className="inline font-medium text-forest">Térség: </dt>
                      <dd className="inline">{tr.region}</dd>
                    </div>
                    <div>
                      <dt className="inline font-medium text-forest">Kor: </dt>
                      <dd className="inline">{tr.era}</dd>
                    </div>
                  </dl>
                  <p className="mt-4 leading-relaxed text-ink-soft">{tr.description}</p>
                  <Link href={`/mantrak?hagyomany=${t}`} className={`${linkClass} mt-4 inline-block text-sm`}>
                    Szűrés erre a hagyományra
                  </Link>
                </div>
                <ul className="min-w-0 divide-y divide-line rounded-lg border border-line">
                  {items.map((m) => (
                    <li key={m.slug}>
                      <Link
                        href={`/mantrak/${m.slug}`}
                        className="flex items-center justify-between gap-4 px-4 py-3 transition-colors duration-300 hover:bg-paper-deep/60"
                      >
                        <span className="min-w-0">
                          <span className="text-forest">
                            {m.number}. {m.name}
                          </span>
                          <span className="block truncate text-sm italic text-ink-soft">{m.original.text}</span>
                        </span>
                        <span className="shrink-0">
                          <DifficultyMeter value={m.difficulty} />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>
      <EncyclopediaFeedback collection={"A Világ Mantraenciklopédiája · hagyományok"} />
    </main>
  );
}
