"use client";

import { useEffect, useRef, useState } from "react";
import { buttonPrimary, buttonSecondary } from "@/components/ornaments";

/**
 * „Lélegezz velem egy percet”: egyperces, vezetett légzés a weboldalon.
 * 6 légzés, mindegyik 4 mp belégzés és 6 mp kilégzés (a kör ugyanebben az ütemben tágul és szűkül).
 * Csak kattintásra indul, hang nincs, és bármikor megállítható. Csökkentett mozgásnál a kör nem mozog,
 * csak a felirat vált.
 */
const INHALE = 4;
const EXHALE = 6;
const ROUNDS = 6;

type Phase = "idle" | "in" | "out" | "done";

export function BreathingPractice() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [round, setRound] = useState(0);
  const timers = useRef<number[]>([]);

  const clear = () => {
    for (const t of timers.current) window.clearTimeout(t);
    timers.current = [];
  };
  useEffect(() => clear, []);

  const start = () => {
    clear();
    const step = (r: number) => {
      if (r >= ROUNDS) {
        setPhase("done");
        return;
      }
      setRound(r + 1);
      setPhase("in");
      timers.current.push(window.setTimeout(() => setPhase("out"), INHALE * 1000));
      timers.current.push(window.setTimeout(() => step(r + 1), (INHALE + EXHALE) * 1000));
    };
    step(0);
  };
  const stop = () => {
    clear();
    setPhase("idle");
    setRound(0);
  };

  const running = phase === "in" || phase === "out";
  const scale = phase === "in" ? 1 : 0.62;
  const duration = phase === "in" ? INHALE : EXHALE;

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64" aria-hidden>
        <div className="absolute inset-0 rounded-full border border-gold/30" />
        <div
          className="absolute inset-3 rounded-full border border-moss/25 bg-moss/15"
          style={{
            transform: `scale(${running ? scale : 0.62})`,
            transition: `transform ${running ? duration : 1.2}s ease-in-out`,
          }}
        />
        <div className="relative font-serif text-2xl text-forest">
          {phase === "in" ? "Belégzés" : phase === "out" ? "Kilégzés" : phase === "done" ? "Köszönöm" : "Egy perc"}
        </div>
      </div>

      <p className="mt-6 min-h-[3rem] max-w-md text-ink-soft" aria-live="polite">
        {phase === "idle" &&
          "Ülj kényelmesen, és kövesd a kört: tágul, amikor belélegzel, és szűkül, amikor kifújod a levegőt. A kilégzés kicsit hosszabb."}
        {running && `${round}. légzés a ${ROUNDS}-ból – ${phase === "in" ? "lassan be, az orrodon át" : "lassan ki, hosszabban"}`}
        {phase === "done" &&
          "Köszönöm, hogy rászántál egy percet. Figyeld meg, mi változott. A Társaságban minden nap gyakorolunk – hosszabban és mélyebben."}
      </p>

      <div className="mt-6">
        {running ? (
          <button type="button" onClick={stop} className={buttonSecondary}>
            Befejezem
          </button>
        ) : (
          <button type="button" onClick={start} className={buttonPrimary}>
            {phase === "done" ? "Még egy perc" : "Lélegezz velem egy percet"}
          </button>
        )}
      </div>
    </div>
  );
}
