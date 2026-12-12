import Link from "next/link";
import { Lock, TriangleAlert } from "lucide-react";
import { AsanaFigure } from "@/components/asana-figure";
import { RISKS } from "@/data/asanas/taxonomy";
import { DRISHTI } from "@/data/asanas/breath-gaze";
import { EXTRA_FLAG_TEXT, formatHold, type PlannerFlagId, type Session } from "@/lib/asana-planner";

/** Rövid név: a zárójeles szanszkrit név nélkül. */
export function shortName(name: string): string {
  return name.replace(/\s*\(.*\)$/, "");
}

/**
 * Egy gyakorlás (A, B vagy C) szakaszonként, rajzokkal.
 * `locked`: előnézet a tervezőben (a kitartási idők és a tudnivalók csak a teljes tervben látszanak).
 */
export function SessionView({ session, locked = false }: { session: Session; locked?: boolean }) {
  return (
    <div className="space-y-6">
      {session.phases.map((ph) => (
        <section key={ph.id} aria-label={ph.title} className="rounded-lg border border-line bg-paper p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-serif text-lg text-forest">{ph.title}</h4>
            {ph.rounds && <p className="text-sm text-gold-ink">{ph.rounds} kör</p>}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{ph.description}</p>
          <ol className={ph.rounds ? "mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8" : "mt-4 grid gap-3 sm:grid-cols-2"}>
            {ph.items.map((it, i) =>
              ph.rounds ? (
                <li key={`${it.asana.slug}-${i}`} className="text-center">
                  <AsanaFigure pose={it.asana.pose} title={it.asana.name} size="xs" className="mx-auto h-14 w-16" />
                  <span className="mt-1 block text-xs leading-snug text-ink-soft">
                    {i + 1}. {shortName(it.asana.name)}
                  </span>
                </li>
              ) : (
                <li key={`${it.asana.slug}-${i}`} className="flex gap-3 rounded-md border border-line/70 p-3">
                  <AsanaFigure pose={it.asana.pose} title={it.asana.name} size="sm" className="h-20 w-24 shrink-0" />
                  <div className="min-w-0 text-sm leading-relaxed">
                    <Link href={`/asanak/${it.asana.slug}`} className="font-medium text-forest underline decoration-gold/40 underline-offset-4 hover:text-gold-ink">
                      {shortName(it.asana.name)}
                    </Link>
                    {it.asana.common && <span className="text-ink-soft"> ({it.asana.common[0]})</span>}
                    {locked ? (
                      <p className="mt-1 flex items-center gap-1 text-ink-soft/80">
                        <Lock className="h-3 w-3" aria-hidden /> Részletes információk a teljes tervben
                      </p>
                    ) : (
                      <>
                        <p className="mt-0.5 text-gold-ink">{formatHold(it)}</p>
                        {it.asana.practice && (
                          <p className="mt-0.5 text-ink-soft">
                            Belépés {it.asana.practice.entry === "be" ? "belégzéssel" : "kilégzéssel"} · tekintet: {DRISHTI[it.asana.practice.drishti].name}
                          </p>
                        )}
                        {it.asana.keyPoints.slice(0, 2).map((k) => (
                          <p key={k} className="mt-1 text-ink-soft">
                            {k}
                          </p>
                        ))}
                      </>
                    )}
                    {it.notes.length > 0 && (
                      <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-alert">
                        <TriangleAlert className="h-3 w-3 shrink-0" aria-hidden />
                        {it.notes.map((n) => (
                          <span key={n} className="rounded-full border border-alert/40 px-2 py-0.5" title={RISKS[n].text}>
                            {RISKS[n].label}: lásd a biztonsági tanácsot
                          </span>
                        ))}
                      </p>
                    )}
                  </div>
                </li>
              ),
            )}
          </ol>
        </section>
      ))}
    </div>
  );
}

/** A megjelölt panaszokhoz tartozó általános tanácsok és a mindenkinek szóló biztonsági keret. */
export function SafetyBox({ flags }: { flags: PlannerFlagId[] }) {
  return (
    <aside className="flex gap-3 rounded-lg border border-alert/30 bg-paper-deep/50 p-5 text-sm leading-relaxed text-ink-soft">
      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-alert" aria-hidden />
      <div className="space-y-2">
        <p>
          A terv ismeretterjesztő célú javaslat az enciklopédia adataiból, nem orvosi tanács, és nem helyettesíti a képzett
          oktatót. Ami fáj, szédít vagy elakasztja a légzésed, azt hagyd ki. A felügyeletet igénylő (fordított és haladó)
          helyzetek nem kerülnek a tervbe.
        </p>
        {flags.length > 0 && (
          <>
            <p>A megjelölt panaszaid miatt az erősebben terhelő helyzeteket kihagytam; a megmaradtaknál erre figyelj:</p>
            <ul className="list-disc space-y-1 pl-5">
              {flags.map((f) => {
                const t = f === "sziv" || f === "csont" ? EXTRA_FLAG_TEXT[f] : f in RISKS ? RISKS[f as keyof typeof RISKS] : null;
                return t ? (
                  <li key={f}>
                    <strong className="font-medium text-ink">{t.label}:</strong> {t.text}
                  </li>
                ) : null;
              })}
            </ul>
            <p>Sérülés, gerinc- vagy ízületi betegség, magas vérnyomás esetén mielőtt elkezded, egyeztess az orvosoddal.</p>
          </>
        )}
      </div>
    </aside>
  );
}
