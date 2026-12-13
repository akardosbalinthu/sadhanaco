"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, Square } from "lucide-react";
import type { RhythmStep } from "@/types/breathwork";

const PHASE_LABEL = { be: "Belégzés", bent: "Tartás", ki: "Kilégzés", kint: "Tartás" } as const;
/** A kör mérete fázisonként: belégzésre kitágul, kilégzésre összehúzódik, tartásnál marad. */
const SCALE = { be: 1, bent: 1, ki: 0.42, kint: 0.42 } as const;
const MINUTES = [1, 3, 5] as const;
/** Rövidített tartás felső határa (mp): a szív- és érrendszeri, illetve várandós gyakorlóknak szóló adatlapi módosítás. */
const SHORT_HOLD = 2;
/** Gyorsabb számolásnál a fázisok aránya megmarad, a hosszuk 60%-ra rövidül. */
const FAST_FACTOR = 0.6;

type HoldMode = "teljes" | "rovid" | "nincs";
type Run = { index: number; cycle: number; stepEnd: number; sessionEnd: number };

const isHold = (s: RhythmStep) => s.kind === "bent" || s.kind === "kint";
const round = (n: number) => Math.max(1, Math.round(n * 10) / 10);
const sec = (n: number) => String(n).replace(".", ",");

/**
 * Animált légzésütemező. Csak a biztonsági nyilatkozat elfogadása után indítható, hangot nem ad.
 * Az adag technikára szabott: ismétlésszámhoz kötött technikánál (pl. 4-7-8) körszám, egyébként perc; a végén magától leáll,
 * kört nem vág félbe. Tartásos ritmusnál a tartás rövidíthető vagy elhagyható, ahogy az adatlapok a kizáró okoknál előírják.
 * Csökkentett mozgás beállításnál a kör nem mozog, csak a felirat és a visszaszámlálás vált.
 */
export function BreathPacer({ steps, cycles, fastCount = false }: { steps: RhythmStep[]; cycles?: number[]; fastCount?: boolean }) {
  const hasHold = steps.some(isHold);
  const byCycles = Boolean(cycles?.length);
  const doses: number[] = byCycles ? cycles! : [...MINUTES];
  // Tartásos ritmusnál az alapértelmezés a legrövidebb adag (1 perc), egyébként 3 perc.
  const [dose, setDose] = useState<number>(byCycles ? cycles![0] : hasHold ? 1 : 3);
  const [holdMode, setHoldMode] = useState<HoldMode>("teljes");
  const [fast, setFast] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [run, setRun] = useState<Run | null>(null);
  const [paused, setPaused] = useState(false);
  const [now, setNow] = useState(0);
  const [done, setDone] = useState(false);
  const [reduced, setReduced] = useState(false);
  const pauseLeft = useRef<{ step: number; session: number } | null>(null);

  /** A ténylegesen követett ritmus a választott módosításokkal. */
  const plan = useMemo(() => {
    let list = steps.map((s) => ({ ...s, seconds: fast ? round(s.seconds * FAST_FACTOR) : s.seconds }));
    if (holdMode === "rovid") list = list.map((s) => (isHold(s) ? { ...s, seconds: Math.min(s.seconds, SHORT_HOLD) } : s));
    if (holdMode === "nincs") list = list.filter((s) => !isHold(s));
    return list;
  }, [steps, fast, holdMode]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const start = () => {
    const t = performance.now();
    setDone(false);
    setPaused(false);
    setNow(t);
    setRun({ index: 0, cycle: 0, stepEnd: t + plan[0].seconds * 1000, sessionEnd: byCycles ? Infinity : t + dose * 60_000 });
  };

  const stop = useCallback((finished: boolean) => {
    setRun(null);
    setPaused(false);
    pauseLeft.current = null;
    setDone(finished);
  }, []);

  const togglePause = () => {
    if (!run) return;
    const t = performance.now();
    if (!paused) {
      pauseLeft.current = { step: run.stepEnd - t, session: run.sessionEnd - t };
      setPaused(true);
    } else if (pauseLeft.current) {
      setRun({ ...run, stepEnd: t + pauseLeft.current.step, sessionEnd: t + pauseLeft.current.session });
      pauseLeft.current = null;
      setPaused(false);
      setNow(t);
    }
  };

  useEffect(() => {
    if (!run || paused) return;
    const id = window.setInterval(() => {
      const t = performance.now();
      setNow(t);
      if (t < run.stepEnd) return;
      const nextIndex = (run.index + 1) % plan.length;
      const cycle = nextIndex === 0 ? run.cycle + 1 : run.cycle;
      // A kör végén állunk le (ciklust nem vágunk félbe): körszámnál az adag elérésekor, percnél az idő leteltekor.
      if (nextIndex === 0 && (byCycles ? cycle >= dose : t >= run.sessionEnd)) {
        stop(true);
        return;
      }
      setRun({ ...run, index: nextIndex, cycle, stepEnd: run.stepEnd + plan[nextIndex].seconds * 1000 });
    }, 100);
    return () => window.clearInterval(id);
  }, [run, paused, plan, stop, byCycles, dose]);

  const step = run ? plan[run.index] : null;
  const scale = step ? SCALE[step.kind] : SCALE.ki;
  const remaining = run ? Math.max(0, Math.ceil((paused && pauseLeft.current ? pauseLeft.current.step : run.stepEnd - now) / 1000)) : 0;
  const sessionLeft = run && !byCycles ? Math.max(0, (paused && pauseLeft.current ? pauseLeft.current.session : run.sessionEnd - now) / 1000) : 0;
  const animate = step && !paused && !reduced && (step.kind === "be" || step.kind === "ki");
  const cycleText = plan.map((s) => `${PHASE_LABEL[s.kind].toLowerCase()} ${sec(s.seconds)}`).join(", ");

  const chip = (on: boolean) =>
    `inline-flex min-h-10 cursor-pointer items-center rounded-full border px-3.5 transition-colors duration-300 ${
      on ? "border-forest bg-forest text-paper" : "border-line hover:border-gold"
    }`;

  return (
    <section aria-labelledby="utemezo" className="rounded-xl border border-line bg-paper-deep/40 p-5 sm:p-7">
      <h2 id="utemezo" className="font-serif text-2xl text-forest">
        Légzésütemező
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        A kör ennek a technikának a kezdő szintű ritmusát követi: belégzésre kitágul, kilégzésre összehúzódik, tartásnál megáll.
        Hang nincs, a választott adag végén magától leáll.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        Ülve vagy fekve gyakorolj. Az első egy-két percben a tested még hozzászokik a ritmushoz: ha bármelyik fázis
        erőltetett, állítsd le, és lélegezz a saját tempódban.
      </p>

      <div className="mt-6 grid items-center gap-6 sm:grid-cols-[minmax(0,15rem)_1fr]">
        <div className="relative mx-auto flex aspect-square w-48 items-center justify-center sm:w-56" aria-hidden>
          <span className="absolute inset-0 rounded-full border border-line" />
          <span
            className="absolute inset-0 rounded-full border-2 border-moss/60 bg-moss/15"
            style={{
              transform: `scale(${scale})`,
              transitionProperty: "transform",
              transitionTimingFunction: "cubic-bezier(0.37, 0, 0.63, 1)",
              transitionDuration: animate && step ? `${step.seconds}s` : "0.4s",
            }}
          />
          <span className="relative text-center">
            <span className="block font-serif text-2xl text-forest">{step ? PHASE_LABEL[step.kind] : done ? "Kész" : "Kész állsz?"}</span>
            {step && <span className="block text-3xl tabular-nums text-ink">{remaining}</span>}
          </span>
        </div>

        <div className="space-y-4">
          <p className="sr-only" aria-live="polite">
            {step ? `${step.label ?? PHASE_LABEL[step.kind]}, ${sec(step.seconds)} másodperc` : ""}
          </p>
          {step && run && (
            <p className="text-sm text-ink-soft">
              {step.label ? <span className="text-forest">{step.label} · </span> : null}
              {byCycles
                ? `Kör: ${run.cycle + 1} / ${dose}`
                : `Hátralévő idő: ${Math.floor(sessionLeft / 60)}:${String(Math.floor(sessionLeft % 60)).padStart(2, "0")}`}
              {paused ? " · szünetel" : ""}
            </p>
          )}
          {done && !run && (
            <p className="text-sm text-ink-soft">Maradj még néhány légzésnyit a saját, természetes ritmusodban, mielőtt felállsz.</p>
          )}

          {!run && (
            <>
              <fieldset className="text-sm text-ink-soft">
                <legend className="mb-1.5">{byCycles ? "Körök száma" : "Időtartam"}</legend>
                <div className="flex flex-wrap gap-2">
                  {doses.map((d, i) => (
                    <label key={d} className={chip(dose === d)}>
                      <input type="radio" name="adag" value={d} checked={dose === d} onChange={() => setDose(d)} className="sr-only" />
                      {byCycles ? `${d} kör${i === 0 ? " (kezdő)" : ""}` : `${d} perc`}
                    </label>
                  ))}
                </div>
              </fieldset>

              {hasHold && (
                <fieldset className="text-sm text-ink-soft">
                  <legend className="mb-1.5">Tartás</legend>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        ["teljes", "Az adatlap szerint"],
                        ["rovid", `Rövidebb (legfeljebb ${SHORT_HOLD} mp)`],
                        ["nincs", "Tartás nélkül"],
                      ] as [HoldMode, string][]
                    ).map(([id, label]) => (
                      <label key={id} className={chip(holdMode === id)}>
                        <input type="radio" name="tartas" value={id} checked={holdMode === id} onChange={() => setHoldMode(id)} className="sr-only" />
                        {label}
                      </label>
                    ))}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed">
                    Ha magas a vérnyomásod, szívbetegséggel élsz, várandós vagy, vagy a tartás légszomjat kelt, válaszd a
                    rövidebb tartást vagy a tartás nélküli változatot.
                  </p>
                </fieldset>
              )}

              {fastCount && (
                <label className="flex items-start gap-3 text-sm text-ink-soft">
                  <input type="checkbox" checked={fast} onChange={(e) => setFast(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-forest" />
                  <span>Gyorsabb számolás: az arány marad, a fázisok rövidebbek. Kezdőknek ajánlott.</span>
                </label>
              )}

              <p className="text-xs text-ink-soft">Egy kör: {cycleText} mp.</p>

              <label className="flex gap-3 text-sm leading-relaxed text-ink">
                <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-forest" />
                <span>
                  Elolvastam a fenti kontraindikációkat, egyik kizáró ok sem vonatkozik rám, ülve vagy fekve gyakorlok, nem
                  vízben és nem járművezetés közben. Ha szédülést, zsibbadást, légszomjat, mellkasi panaszt vagy rossz közérzetet
                  érzek, azonnal abbahagyom, és visszatérek a természetes légzéshez.
                </span>
              </label>
            </>
          )}

          <div className="flex flex-wrap gap-2">
            {!run ? (
              <button
                type="button"
                onClick={start}
                disabled={!accepted || plan.length === 0}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-forest bg-forest px-5 text-sm font-medium text-paper transition-colors duration-300 hover:bg-forest/85 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Play className="h-4 w-4" aria-hidden /> {done ? "Újraindítás" : "Indítás"}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={togglePause}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-forest/40 px-5 text-sm text-forest transition-colors duration-300 hover:border-forest"
                >
                  {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />} {paused ? "Folytatás" : "Szünet"}
                </button>
                <button
                  type="button"
                  onClick={() => stop(false)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-5 text-sm text-ink-soft transition-colors duration-300 hover:border-alert hover:text-alert"
                >
                  <Square className="h-4 w-4" aria-hidden /> Leállítás
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
