import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { BREATHWORKS } from "@/data/breathwork";
import { lowerFirst } from "@/data/breathwork/format";
import { EFFECTS, SCHOOL_ORDER, SCHOOLS } from "@/data/breathwork/taxonomy";
import { DifficultyMeter } from "@/components/difficulty-meter";
import { PageHeader, linkClass } from "@/components/ornaments";
import { pageMeta } from "@/lib/seo";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";

export const metadata = pageMeta({
  title: "A légzéstechnikák irányzatai: a pránájámától a szabadtüdős merülésig · A Világ Légzéstechnikai Enciklopédiája",
  description:
    "Nyolc légzéstechnikai irányzat térképe: eredet, jellemző élettani hatások, és az egyes irányzatok technikái nehézség szerint.",
  path: "/legzestechnikak/iranyzatok",
});

export default function SchoolsPage() {
  return (
    <main className="py-16">
      <PageHeader eyebrow="Tudástár · A Világ Légzéstechnikai Enciklopédiája" eyebrowHref="/legzestechnikak" title="Az irányzatok térképe">
        <p>
          Ugyanaz a légzőrendszer, nyolc különböző kérdés: a jógi a figyelem befelé fordítását, a fizioterapeuta a
          diszfunkcionális légzés javítását, a búvár a hipoxia tűrését keresi. Itt irányzatonként látod, honnan erednek a
          technikák, mi jellemzi őket, és melyik milyen nehéz.
        </p>
      </PageHeader>

      <nav aria-label="Ugrás irányzatra" className="mt-10 flex flex-wrap gap-2">
        {SCHOOL_ORDER.map((s) => (
          <a
            key={s}
            href={`#${s}`}
            className="inline-flex min-h-10 items-center rounded-full border border-line px-3.5 text-sm text-ink-soft transition-colors duration-300 hover:border-gold hover:text-forest"
          >
            {SCHOOLS[s].letter} · {SCHOOLS[s].short}
          </a>
        ))}
      </nav>

      <div className="mt-14 space-y-16">
        {SCHOOL_ORDER.map((s) => {
          const sc = SCHOOLS[s];
          const items = BREATHWORKS.filter((b) => b.school === s);
          const effects = [...new Set(items.map((b) => b.effects[0]))];
          return (
            <section key={s} id={s} aria-labelledby={`${s}-cim`} className="scroll-mt-28">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <div className="min-w-0">
                  <p className="font-serif text-5xl text-gold-ink">{sc.letter}</p>
                  <h2 id={`${s}-cim`} className="mt-2 font-serif text-2xl leading-snug text-forest [overflow-wrap:anywhere] sm:text-3xl">
                    {sc.label}
                  </h2>
                  <dl className="mt-4 space-y-1 text-sm text-ink-soft">
                    <div>
                      <dt className="inline font-medium text-forest">Térség: </dt>
                      <dd className="inline">{sc.region}</dd>
                    </div>
                    <div>
                      <dt className="inline font-medium text-forest">Kor: </dt>
                      <dd className="inline">{sc.era}</dd>
                    </div>
                  </dl>
                  <p className="mt-4 leading-relaxed text-ink-soft">{sc.description}</p>
                  {effects.length > 0 && (
                    <p className="mt-4 text-sm text-ink-soft">
                      Jellemző hatások: {effects.map((e) => lowerFirst(EFFECTS[e].short)).join(", ")}.
                    </p>
                  )}
                  <Link href={`/legzestechnikak?iranyzat=${s}`} className={`${linkClass} mt-4 inline-block text-sm`}>
                    Szűrés erre az irányzatra
                  </Link>
                </div>
                <ul className="divide-y divide-line rounded-lg border border-line">
                  {items.map((b) => (
                    <li key={b.slug}>
                      <Link
                        href={`/legzestechnikak/${b.slug}`}
                        className="flex items-center justify-between gap-4 px-4 py-3 transition-colors duration-300 hover:bg-paper-deep/60"
                      >
                        <span className="min-w-0 [overflow-wrap:anywhere]">
                          <span className="text-forest">
                            {b.number}. {b.name}
                          </span>
                          <span className="block text-sm text-ink-soft">
                            <span className="italic">{b.original.text}</span> · {b.rhythm.ratio}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-3">
                          {b.contraindications.level === "magas" && (
                            <TriangleAlert className="h-4 w-4 text-alert" aria-label="Felügyeletet igényel" />
                          )}
                          <DifficultyMeter value={b.difficulty} />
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
      <EncyclopediaFeedback collection={"A Világ Légzéstechnikai Enciklopédiája · irányzatok"} />
    </main>
  );
}
