import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { MEDITATIONS } from "@/data/meditations";
import { CATEGORIES, TRADITION_ORDER, TRADITIONS } from "@/data/meditations/taxonomy";
import { DifficultyMeter } from "@/components/difficulty-meter";
import { PageHeader, linkClass } from "@/components/ornaments";
import { pageMeta } from "@/lib/seo";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";

export const metadata = pageMeta({
  title: "A meditáció hagyományvonalai: a théravádától a klinikai mindfulnessig · A Világ Meditációs Enciklopédiája",
  description:
    "Tizenegy kontemplatív hagyomány térképe: eredet, földrajz, jellegzetes módszerek, és az egyes hagyományok meditációs technikái nehézség szerint.",
  path: "/meditaciok/hagyomanyok",
});

export default function TraditionsPage() {
  return (
    <main className="py-16">
      <PageHeader eyebrow="Tudástár · A Világ Meditációs Enciklopédiája" eyebrowHref="/meditaciok" title="A hagyományvonalak térképe">
        <p>
          A világ meditációs technikái nem légüres térben születtek: mindegyik egy hagyomány kérdéseire felel, a
          saját fogalmaival. Itt hagyományonként látod, honnan erednek, mi jellemzi őket, és milyen technikák tartoznak
          hozzájuk.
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
          const items = MEDITATIONS.filter((m) => m.tradition === t);
          const cats = [...new Set(items.flatMap((m) => m.categories.slice(0, 1)))];
          return (
            <section key={t} id={t} aria-labelledby={`${t}-cim`} className="scroll-mt-28">
              <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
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
                  {cats.length > 0 && (
                    <p className="mt-4 text-sm text-ink-soft">
                      Jellemző módszerek: {cats.map((c) => CATEGORIES[c].label.replace(/ \(.*\)$/, "").toLowerCase()).join(", ")}.
                    </p>
                  )}
                  <Link href={`/meditaciok?hagyomany=${t}`} className={`${linkClass} mt-4 inline-block text-sm`}>
                    Szűrés erre a hagyományra
                  </Link>
                </div>
                <ul className="divide-y divide-line rounded-lg border border-line">
                  {items.map((m) => (
                    <li key={m.slug}>
                      <Link
                        href={`/meditaciok/${m.slug}`}
                        className="flex items-center justify-between gap-4 px-4 py-3 transition-colors duration-300 hover:bg-paper-deep/60"
                      >
                        <span>
                          <span className="text-forest">
                            {m.number}. {m.name}
                          </span>
                          <span className="block text-sm italic text-ink-soft">{m.original.text}</span>
                        </span>
                        <span className="flex shrink-0 items-center gap-3">
                          {m.contraindications.level === "magas" && (
                            <TriangleAlert className="h-4 w-4 text-alert" aria-label="Felügyeletet igényel" />
                          )}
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
      <EncyclopediaFeedback collection={"A Világ Meditációs Enciklopédiája · hagyományok"} />
    </main>
  );
}
