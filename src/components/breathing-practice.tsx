"use client";

import { useEffect, useRef, useState } from "react";
import { buttonPrimary, buttonSecondary } from "@/components/ornaments";
import { track } from "@/components/analytics";

/**
 * „Lélegezz velem egy percet”: egyperces, vezetett légzés a weboldalon.
 * 6 légzés, mindegyik 4 mp belégzés és 6 mp kilégzés. A kör folyamatosan (képkockánként) tágul és szűkül,
 * a közepén a hátralévő másodpercek látszanak. Indul a gombbal és a körre kattintva is; hang nincs, bármikor
 * megállítható. Csökkentett mozgásnál a kör nem mozog, csak a felirat és a számláló vált.
 */
const INHALE = 4;
const EXHALE = 6;
const ROUNDS = 6;
const CYCLE = INHALE + EXHALE;
const MIN_SCALE = 0.62;

type Phase = "idle" | "in" | "out" | "done";

// Lágy, szinuszos gyorsulás és lassulás, hogy a mozgás ne legyen darabos.
const ease = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;

export function BreathingPractice() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [round, setRound] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const circle = useRef<HTMLDivElement>(null);
  const raf = useRef<number | null>(null);
  const reduced = useRef(false);

  const setScale = (s: number) => {
    if (circle.current) circle.current.style.transform = `scale(${reduced.current ? MIN_SCALE : s})`;
  };

  const cancel = () => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    raf.current = null;
  };
  useEffect(() => cancel, []);

  const start = () => {
    cancel();
    track("legzogyakorlat-inditas");
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    let last = "";
    const tick = (now: number) => {
      const elapsed = (now - t0) / 1000;
      if (elapsed >= ROUNDS * CYCLE) {
        setScale(MIN_SCALE);
        setPhase("done");
        track("legzogyakorlat-befejezve");
        raf.current = null;
        return;
      }
      const r = Math.floor(elapsed / CYCLE);
      const inCycle = elapsed - r * CYCLE;
      const inhaling = inCycle < INHALE;
      const progress = inhaling ? inCycle / INHALE : (inCycle - INHALE) / EXHALE;
      const left = Math.ceil(inhaling ? INHALE - inCycle : CYCLE - inCycle);
      setScale(
        inhaling ? MIN_SCALE + (1 - MIN_SCALE) * ease(progress) : 1 - (1 - MIN_SCALE) * ease(progress),
      );
      // A React-állapot csak másodpercenként változik; a kör mozgása közvetlenül, képkockánként frissül.
      const key = `${r}-${inhaling}-${left}`;
      if (key !== last) {
        last = key;
        setRound(r + 1);
        setPhase(inhaling ? "in" : "out");
        setSecondsLeft(left);
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const stop = () => {
    cancel();
    setScale(MIN_SCALE);
    setPhase("idle");
    setRound(0);
  };

  const running = phase === "in" || phase === "out";

  return (
    <div className="flex flex-col items-center text-center">
      <button
        type="button"
        onClick={running ? undefined : start}
        aria-label={running ? undefined : phase === "done" ? "Még egy perc" : "Lélegezz velem egy percet"}
        tabIndex={running ? -1 : 0}
        className={`relative flex h-56 w-56 items-center justify-center rounded-full sm:h-64 sm:w-64 ${
          running ? "cursor-default" : "cursor-pointer"
        }`}
      >
        <div aria-hidden className="absolute inset-0 rounded-full border border-gold/30" />
        <div
          ref={circle}
          aria-hidden
          className={`absolute inset-3 rounded-full border border-moss/25 bg-moss/15 will-change-transform ${
            running ? "" : "transition-transform duration-1000 ease-in-out"
          }`}
          style={{ transform: `scale(${MIN_SCALE})` }}
        />
        <div aria-hidden className="relative flex flex-col items-center">
          <span className="font-serif text-2xl text-forest">
            {phase === "in" ? "Belégzés" : phase === "out" ? "Kilégzés" : phase === "done" ? "Köszönöm" : "Egy perc"}
          </span>
          {running ? (
            <span className="mt-1 font-serif text-4xl tabular-nums text-forest">{secondsLeft}</span>
          ) : (
            phase === "idle" && <span className="mt-1 text-sm text-ink-soft">Kattints az indításhoz</span>
          )}
        </div>
      </button>

      <p className="mt-6 max-w-md text-ink-soft" aria-live="polite">
        {phase === "idle" &&
          `Ülj kényelmesen, és kövesd a kört: ${INHALE} másodpercig lassan belélegzel, közben a kör tágul, majd ${EXHALE} másodpercig hosszabban kifújod a levegőt, közben szűkül. Végig az orrodon át lélegezz, erőltetés nélkül: halkan, hang nélkül, hagyd, hogy a légzés magától, passzívan áramoljon. Összesen ${ROUNDS} kör, mindegyikben egy belégzés és egy kilégzés.`}
        {running &&
          `${round}. kör a ${ROUNDS}-ból: ${
            phase === "in" ? `belégzés ${INHALE} másodpercig, az orrodon át` : `kilégzés ${EXHALE} másodpercig, az orrodon át, erőltetés nélkül`
          }`}
      </p>

      {phase === "done" && (
        <div role="status" className="max-w-lg space-y-3 text-left leading-relaxed text-ink-soft sm:text-center">
          <p className="font-serif text-xl text-forest">Hogy érzed most magad?</p>
          <p>
            Figyeld meg egy pillanatig a légzésed, a vállad, az arcod. Lehet, hogy kicsit lassabb, nyugodtabb lett
            minden. Az is rendben van, ha még alig érzel különbséget.
          </p>
          <p>
            Ami történt: kilégzéskor a szívverés természetes módon kissé lassul, belégzéskor gyorsul. Ha a kilégzés
            hosszabb, mint a belégzés, a test egyre inkább a megnyugvás irányába billen. Ezért lehet hatása már egyetlen
            percnek is, és ezért segít ez az egyszerű ritmus egy feszült helyzet előtt vagy elalvás előtt.
          </p>
          <p>A Társaságban minden nap gyakorolunk, hosszabban és mélyebben, hogy bármikor elő tudd venni.</p>
        </div>
      )}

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
