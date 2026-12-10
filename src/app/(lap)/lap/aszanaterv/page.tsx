import Link from "next/link";
import { planAsanas } from "@/data/asanas";
import { AsanaFigure } from "@/components/asana-figure";
import { shortName } from "@/components/plan-view";
import { PaperBox, SheetToolbar } from "@/components/sheet-toolbar";
import { buildPlan, decodeAnswers, GOAL_OPTIONS, type PlanItem } from "@/lib/asana-planner";
import { verifyPlanCode } from "@/lib/plan-link";

export const metadata = { title: "Az ászanaterved (nyomtatható lap) · Kardos Bálint" };

const DAYS = ["H", "K", "Sze", "Cs", "P", "Szo", "V"];

/** Rövid, a matrac mellől is egy pillantással olvasható kitartás. */
function holdText(it: PlanItem): string {
  if (it.reps) return `${it.reps} ismétlés`;
  const t = it.hold >= 120 ? `${Math.round(it.hold / 60)} perc` : `${it.hold} mp`;
  return `${t} · kb. ${it.breaths} légzés`;
}

function AlertMark() {
  return (
    <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-alert text-[10px] font-semibold leading-none text-alert" aria-hidden>
      !
    </span>
  );
}

/**
 * Tömör ászanaterv a matrac mellé (2026. december 10., átdolgozva): gyakorlásonként egy lap. Képernyőn, telefonon egy
 * oszlopban, nagy betűvel és folyamatos sorszámozással olvasható; papíron három oszlopban fér egy A4-es oldalra. A panaszok
 * miatt módosítandó helyzeteket egy kis jel mutatja, a magyarázat a lap alján és a teljes tervben van.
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
  return (
    <main className="text-ink">
      <SheetToolbar back={`/asanak/tervezo/terv?k=${k}&s=${encodeURIComponent(s)}`} backLabel="Vissza a teljes tervhez" />
      {plan.sessions.map((sess, si) => {
        let step = 0;
        const count = sess.phases.reduce((n, ph) => n + (ph.rounds ? 1 : ph.items.length), 0);
        const anyNote = sess.phases.some((ph) => ph.items.some((it) => it.notes.length > 0));
        return (
          <section key={sess.id} className={si > 0 ? "mt-16 break-before-page print:mt-0" : ""} aria-labelledby={`gyakorlas-${sess.id}`}>
            <header className="border-b-2 border-forest pb-3 print:pb-1.5">
              <p className="text-[11px] uppercase tracking-[0.16em] text-gold-ink">Ászanaterv · akardosbalint.hu</p>
              <h1 id={`gyakorlas-${sess.id}`} className="mt-1 font-serif text-3xl leading-tight text-forest print:mt-0 print:text-xl">
                {sess.title}
              </h1>
              <p className="mt-1 text-sm text-ink-soft print:text-xs">
                kb. {sess.minutes} perc · {count} lépés · {GOAL_OPTIONS[answers.goal].label}
              </p>
            </header>

            {si === 0 && (
              <div className="mt-4 break-inside-avoid print:mt-2">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-ink">Heti beosztás</h2>
                <ol className="mt-2 grid max-w-md grid-cols-7 gap-1.5 print:max-w-lg print:gap-1">
                  {plan.week.map((d, i) => (
                    <li
                      key={DAYS[i]}
                      className={`flex flex-col items-center gap-1 rounded-md border py-1.5 text-center print:flex-row print:justify-center print:gap-1 print:py-0.5 ${d ? "border-forest/40" : "border-line/70 text-ink-soft"}`}
                    >
                      <span className="text-[11px] text-ink-soft">{DAYS[i]}</span>
                      <span className={`text-sm leading-none ${d ? "font-semibold text-forest" : ""}`}>{d ?? "·"}</span>
                      {d ? <PaperBox /> : <span className="h-4" aria-hidden />}
                    </li>
                  ))}
                </ol>
                <p className="mt-1.5 text-xs text-ink-soft print:hidden">A betű a gyakorlást jelöli, a pont a pihenőnapot. Pipáld ki, amit elvégeztél.</p>
              </div>
            )}

            {sess.phases.map((ph) => {
              if (ph.rounds) {
                step += 1;
                return (
                  <div key={ph.id} className="mt-6 break-inside-avoid print:mt-1.5">
                    <h2 className="flex items-baseline gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-ink">
                      <span className="text-forest">{step}.</span> {ph.title}
                      <span className="font-normal normal-case tracking-normal text-ink-soft">· {ph.rounds} kör, egy légzés egy mozdulat</span>
                    </h2>
                    <ol className="mt-2 grid grid-cols-4 gap-x-1.5 gap-y-2 rounded-lg border border-line/80 p-2 sm:grid-cols-8 print:mt-1 print:gap-y-1 print:p-1">
                      {ph.items.map((it, i) => (
                        <li key={`${it.asana.slug}-${i}`} className="flex flex-col items-center text-center">
                          <AsanaFigure pose={it.asana.pose} title={it.asana.name} size="xs" className="h-11 w-12 print:h-8 print:w-10" />
                          <span className="mt-0.5 text-[11px] leading-tight text-ink-soft">
                            {shortName(it.asana.name)}
                            {it.notes.length > 0 && <span className="ml-0.5 align-middle"><AlertMark /></span>}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                );
              }
              return (
                <div key={ph.id} className="mt-6 print:mt-1 print:break-inside-avoid">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-ink print:text-[9.5px]">{ph.title}</h2>
                  <ol className="mt-2 grid grid-cols-1 gap-2 print:mt-1 sm:grid-cols-2 print:grid-cols-4 print:gap-1">
                    {ph.items.map((it, i) => {
                      step += 1;
                      return (
                        <li
                          key={`${it.asana.slug}-${i}`}
                          className="flex break-inside-avoid items-center gap-3 rounded-lg border border-line/80 p-2 print:gap-1.5 print:rounded print:p-0.5"
                        >
                          <span className="w-5 shrink-0 text-right font-serif text-lg leading-none text-gold-ink print:w-3.5 print:text-xs">{step}</span>
                          <AsanaFigure pose={it.asana.pose} title={it.asana.name} size="xs" className="h-14 w-16 shrink-0 print:h-8 print:w-9" />
                          <span className="min-w-0 flex-1 leading-snug print:leading-tight">
                            <span className="block font-medium text-forest print:text-[11px]">
                              {shortName(it.asana.name)}
                              {it.notes.length > 0 && (
                                <>
                                  {" "}
                                  <span className="ml-0.5 inline-block align-[-2px]">
                                    <AlertMark />
                                  </span>
                                  <span className="sr-only">(a panaszod miatt módosítsd, lásd a teljes tervet)</span>
                                </>
                              )}
                            </span>
                            <span className="block text-sm text-ink-soft print:text-[10px]">
                              {holdText(it)}
                              {it.sided && <span className="block text-xs text-gold-ink print:text-[9.5px] print:leading-tight">mindkét oldalra</span>}
                            </span>
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              );
            })}

            <div className="mt-6 space-y-1.5 border-t border-line pt-3 text-xs leading-relaxed text-ink-soft print:mt-2 print:pt-1.5 print:text-[10.5px]">
              {anyNote && (
                <p className="flex items-start gap-1.5">
                  <AlertMark />
                  <span>A jelölt helyzeteket a megadott panaszod miatt módosítsd. Hogy hogyan, azt a teljes terv elején találod; gyakorlás előtt olvasd el.</span>
                </p>
              )}
              <p>Egy légzés kb. 5-6 másodperc. Fájdalomig soha ne menj el; ha egy helyzet kellemetlen, hagyd ki, vagy válaszd a könnyebb változatát.</p>
            </div>
          </section>
        );
      })}
    </main>
  );
}
