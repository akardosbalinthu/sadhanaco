import Link from "next/link";
import { planAsanas } from "@/data/asanas";
import { AsanaFigure } from "@/components/asana-figure";
import { shortName } from "@/components/plan-view";
import { PaperBox, SheetToolbar } from "@/components/sheet-toolbar";
import { buildPlan, decodeAnswers, formatHold, GOAL_OPTIONS, WEEKDAYS } from "@/lib/asana-planner";
import { verifyPlanCode } from "@/lib/plan-link";

export const metadata = { title: "Az ászanaterved (nyomtatható lap) · Kardos Bálint" };

/**
 * Tömör, nyomtatható ászanaterv: gyakorlásonként egy oldal, kis rajzokkal, kitartási időkkel, és a heti beosztás kipipálható
 * négyzetekkel. A biztonsági tanácsok és a részletes tudnivalók a teljes tervben vannak; erre a lap is utal.
 */
export default async function PlanSheet({ searchParams }: { searchParams: Promise<{ k?: string; s?: string }> }) {
  const { k = "", s = "" } = await searchParams;
  const answers = verifyPlanCode(k, s) ? decodeAnswers(k) : null;
  const plan = answers ? buildPlan(planAsanas(true), answers) : null;
  if (!answers || !plan || plan.blocked) {
    return (
      <p className="leading-relaxed text-ink-soft">
        Ez a link nem érvényes. <Link href="/asanak/tervezo" className="text-forest underline">Új terv készítése</Link>
      </p>
    );
  }
  const flagged = answers.flags.length > 0;
  return (
    <main className="text-ink">
      <SheetToolbar back={`/asanak/tervezo/terv?k=${k}&s=${encodeURIComponent(s)}`} backLabel="Vissza a teljes tervhez" />
      {plan.sessions.map((sess, si) => (
        <section key={sess.id} className={si > 0 ? "mt-10 break-before-page print:mt-0" : ""}>
          <header className="flex items-baseline justify-between gap-4 border-b-2 border-forest pb-2">
            <h1 className="font-serif text-2xl text-forest">
              {sess.title} <span className="text-base text-ink-soft">· kb. {sess.minutes} perc</span>
            </h1>
            <p className="text-xs text-ink-soft">{GOAL_OPTIONS[answers.goal].label} · akardosbalint.hu</p>
          </header>
          {si === 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]">
              <span className="text-ink-soft">A hét:</span>
              {plan.week.map((d, i) => (
                <span key={WEEKDAYS[i]} className="inline-flex items-center gap-1.5">
                  <PaperBox /> {WEEKDAYS[i]}: {d ?? "pihenő"}
                </span>
              ))}
            </div>
          )}
          {sess.phases.map((ph) => (
            <div key={ph.id} className="mt-2.5 break-inside-avoid">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-ink">
                {ph.title}
                {ph.rounds ? ` · ${ph.rounds} kör` : ""}
              </h2>
              <ol className="mt-1 grid grid-cols-4 gap-1.5">
                {ph.items.map((it, i) => (
                  <li key={`${it.asana.slug}-${i}`} className="flex items-center gap-1.5 rounded border border-line/80 p-1">
                    <AsanaFigure pose={it.asana.pose} title={it.asana.name} size="xs" className="h-10 w-11 shrink-0" />
                    <span className="min-w-0 text-[11px] leading-tight">
                      <span className="block font-medium text-forest">{shortName(it.asana.name)}</span>
                      {!ph.rounds && <span className="block text-ink-soft">{formatHold(it)}</span>}
                      {it.notes.length > 0 && <span className="block text-alert">módosítsd, lásd a tervet</span>}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
          <p className="mt-4 text-[11px] leading-relaxed text-ink-soft">
            Egy légzés kb. 5-6 másodperc. Fájdalomig soha ne menj el; ha egy helyzet kellemetlen, hagyd ki vagy válaszd a könnyebb
            változatát.
            {flagged ? " A megjelölt panaszaidhoz tartozó biztonsági tanácsokat a teljes terv elején találod; gyakorlás előtt olvasd el." : ""}
          </p>
        </section>
      ))}
    </main>
  );
}
