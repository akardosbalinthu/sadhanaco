"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Square } from "lucide-react";
import type { RhythmStep } from "@/types/breathwork";

const PHASE_LABEL = { be: "Belégzés", bent: "Tartás", ki: "Kilégzés", kint: "Tartás" } as const;
/** A kör mérete fázisonként: belégzésre kitágul, kilégzésre összehúzódik, tartásnál marad. */
const SCALE = { be: 1, bent: 1, ki: 0.42, kint: 0.42 } as const;
const MINUTES = [1, 3, 5] as const;

type Run = { index: number; stepEnd: number; sessionEnd: number };

/**
 * Animált légzésütemező. Csak a biztonsági nyilatkozat elfogadása után indítható, a választott idő
 * leteltével magától leáll, hangot nem ad. Csökkentett mozgás beállításnál a kör nem mozog, csak a felirat és a visszaszámlálás vált.
 */
export function BreathPacer({ steps }: { steps: RhythmStep[] }) {
  const [accepted, setAccepted] = useState(false);
  const [minutes, setMinutes] = useState<(typeof MINUTES)[number]>(3);
  const [run, setRun] = useState<Run | null>(null);
  const [paused, setPaused] = useState(false);
  const [now, setNow] = useState(0);
  const [done, setDone] = useState(false);
  const [reduced, setReduced] = useState(false);
  const pauseLeft = useRef<{ step: number; session: number } | null>(null);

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
    setRun({ index: 0, stepEnd: t + steps[0].seconds * 1000, sessionEnd: t + minutes * 60_000 });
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
      const nextIndex = (run.index + 1) % steps.length;
      // A kör végén, ha lejárt az idő, leállunk (ciklust nem vágunk félbe).
      if (nextIndex === 0 && t >= run.sessionEnd) {
        stop(true);
        return;
      }
      setRun({ ...run, index: nextIndex, stepEnd: run.stepEnd + steps[nextIndex].seconds * 1000 });
    }, 100);
    return () => window.clearInterval(id);
  }, [run, paused, steps, stop]);

  const step = run ? steps[run.index] : null;
  const scale = step ? SCALE[step.kind] : SCALE.ki;
  const remaining = run ? Math.max(0, Math.ceil(((paused && pauseLeft.current ? pauseLeft.current.step : run.stepEnd - now) / 1000))) : 0;
  const sessionLeft = run ? Math.max(0, (paused && pauseLeft.current ? pauseLeft.current.session : run.sessionEnd - now) / 1000) : 0;
  const animate = step && !paused && !reduced && (step.kind === "be" || step.kind === "ki");

  return (
    <section aria-labelledby="utemezo" className="rounded-xl border border-line bg-paper-deep/40 p-5 sm:p-7">
      <h2 id="utemezo" className="font-serif text-2xl text-forest">
        Légzésütemező
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        A kör ennek a technikának a kezdő szintű ritmusát követi: belégzésre kitágul, kilégzésre összehúzódik, tartásnál megáll.
        Hang nincs, a választott idő végén magától leáll.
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
          <p className="sr-only" aria-live="assertive">
            {step ? `${step.label ?? PHASE_LABEL[step.kind]}, ${step.seconds} másodperc` : ""}
          </p>
          {step && (
            <p className="text-sm text-ink-soft">
              {step.label ? <span className="text-forest">{step.label} · </span> : null}
              Hátralévő idő: {Math.floor(sessionLeft / 60)}:{String(Math.floor(sessionLeft % 60)).padStart(2, "0")}
              {paused ? " · szünetel" : ""}
            </p>
          )}
          {done && !run && (
            <p className="text-sm text-ink-soft">Maradj még néhány légzésnyit a saját, természetes ritmusodban, mielőtt felállsz.</p>
          )}

          {!run && (
            <>
              <fieldset className="text-sm text-ink-soft">
                <legend className="mb-1.5">Időtartam</legend>
                <div className="flex gap-2">
                  {MINUTES.map((m) => (
                    <label
                      key={m}
                      className={`inline-flex min-h-10 cursor-pointer items-center rounded-full border px-3.5 transition-colors duration-300 ${
                        minutes === m ? "border-forest bg-forest text-paper" : "border-line hover:border-gold"
                      }`}
                    >
                      <input type="radio" name="perc" value={m} checked={minutes === m} onChange={() => setMinutes(m)} className="sr-only" />
                      {m} perc
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="flex gap-3 text-sm leading-relaxed text-ink">
                <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-forest" />
                <span>
                  Elolvastam az adatlap kontraindikációit, egyik kizáró ok sem vonatkozik rám, és nem vízben, nem járművezetés
                  közben gyakorlok. Ha szédülést, zsibbadást, légszomjat, mellkasi panaszt vagy rossz közérzetet érzek,
                  azonnal abbahagyom, és visszatérek a természetes légzéshez.
                </span>
              </label>
            </>
          )}

          <div className="flex flex-wrap gap-2">
            {!run ? (
              <button
                type="button"
                onClick={start}
                disabled={!accepted}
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
