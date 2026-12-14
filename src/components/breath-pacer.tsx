"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Moon, Pause, Play, Square } from "lucide-react";
import type { PacerDose, RhythmStep } from "@/types/breathwork";
import { useModalFocus } from "@/lib/use-modal-focus";

const PHASE_LABEL = { be: "Belégzés", bent: "Tartás", ki: "Kilégzés", kint: "Tartás" } as const;
/** A kör mérete fázisonként: belégzésre kitágul, kilégzésre összehúzódik, tartásnál marad. */
const SCALE = { be: 1, bent: 1, ki: 0.42, kint: 0.42 } as const;
/** Alapértelmezett adagolás, ha az adatlap nem ad meg sajátot. */
const DEFAULT_DOSE: PacerDose = { unit: "perc", options: [1, 3, 5, 10], default: 3 };
/** Hangjelzés fázisonként: belégzésnél magasabb, kilégzésnél mélyebb, tartásnál halk, rövid hang. */
const TONE = { be: { f: 432, d: 0.9 }, ki: { f: 324, d: 0.9 }, bent: { f: 384, d: 0.35 }, kint: { f: 384, d: 0.35 } } as const;
const VIBRATE = { be: [60], ki: [30, 80, 30], bent: [15], kint: [15] } as const;

type WakeLock = { release: () => Promise<void> };

type Run = { index: number; stepEnd: number; sessionEnd: number; cycle: number };

/**
 * Animált légzésütemező. Csak a biztonsági nyilatkozat elfogadása után indítható, a választott idő vagy körszám végén magától leáll.
 * Az adagolás technikánként jön az adatlapról (`rhythm.dose`), hogy az ütemező ne lépje túl a kezdő ajánlást
 * (szakmai lektori audit, 2026. december 12.).
 * Csökkentett mozgás beállításnál a kör nem mozog, csak a felirat és a visszaszámlálás vált.
 * Nem kötelező kiegészítők (alapból kikapcsolva): halk hangjelzés és rezgés fázisváltáskor (csukott szemmel is követhető),
 * esti mód (sötét, teljes képernyős nézet). Futás közben a képernyő nem alszik el, ha a böngésző támogatja.
 */
export function BreathPacer({ steps, dose = DEFAULT_DOSE, advanced = false }: { steps: RhythmStep[]; dose?: PacerDose; advanced?: boolean }) {
  const [accepted, setAccepted] = useState(false);
  const [amount, setAmount] = useState<number>(dose.default);
  const cycleSeconds = steps.reduce((sum, s) => sum + s.seconds, 0);
  const byCycles = dose.unit === "kor";
  const [run, setRun] = useState<Run | null>(null);
  const [paused, setPaused] = useState(false);
  const [now, setNow] = useState(0);
  const [done, setDone] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [sound, setSound] = useState(false);
  const [vibrate, setVibrate] = useState(false);
  const [canVibrate, setCanVibrate] = useState(false);
  const [dim, setDim] = useState(false);
  const pauseLeft = useRef<{ step: number; session: number } | null>(null);
  const audio = useRef<AudioContext | null>(null);
  const nightPanel = useRef<HTMLDivElement>(null);
  // Esti módban a teljes képernyős nézet modális: a fókusz benne marad, kilépéskor visszatér (audit, 2026. december 14.).
  useModalFocus(dim && run !== null, nightPanel);
  const wake = useRef<WakeLock | null>(null);

  useEffect(() => setCanVibrate(typeof navigator !== "undefined" && "vibrate" in navigator), []);

  const cue = useCallback(
    (kind: RhythmStep["kind"]) => {
      if (sound && audio.current) {
        const ctx = audio.current;
        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = TONE[kind].f;
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.07, t + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + TONE[kind].d);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + TONE[kind].d + 0.05);
      }
      if (vibrate && canVibrate) navigator.vibrate([...VIBRATE[kind]]);
    },
    [sound, vibrate, canVibrate],
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const start = () => {
    // a hangot csak felhasználói mozdulatra lehet elindítani, ezért itt hozzuk létre
    if (sound && !audio.current) {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (Ctx) audio.current = new Ctx();
    }
    void audio.current?.resume();
    const t = performance.now();
    setDone(false);
    setPaused(false);
    setNow(t);
    // Körszámnál a munkamenet pontosan a megadott számú teljes ciklus (a kerekítés miatt egy hajszállal rövidebb).
    const sessionMs = byCycles ? (amount * cycleSeconds - 0.05) * 1000 : amount * 60_000;
    setRun({ index: 0, stepEnd: t + steps[0].seconds * 1000, sessionEnd: t + sessionMs, cycle: 1 });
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

  // fázisváltáskor jelzés (hang, rezgés), ha be van kapcsolva
  const index = run?.index ?? -1;
  useEffect(() => {
    if (index >= 0 && !paused) cue(steps[index].kind);
    // csak a fázis váltásakor szóljon, a beállítások módosítása ne indítson jelzést
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, run?.stepEnd]);

  // futás közben a képernyő ne aludjon el (ahol a böngésző támogatja); szünetben és leállításkor elengedjük
  const running = Boolean(run) && !paused;
  useEffect(() => {
    if (!running) return;
    let cancelled = false;
    const nav = navigator as Navigator & { wakeLock?: { request: (t: "screen") => Promise<WakeLock> } };
    const acquire = () =>
      nav.wakeLock
        ?.request("screen")
        .then((l) => {
          if (cancelled) void l.release();
          else wake.current = l;
        })
        .catch(() => {});
    void acquire();
    const onVis = () => document.visibilityState === "visible" && void acquire();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVis);
      void wake.current?.release().catch(() => {});
      wake.current = null;
    };
  }, [running]);

  // esti módban az Esc kilép a teljes képernyős nézetből (a futás nem áll le)
  useEffect(() => {
    if (!dim || !run) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDim(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dim, run]);

  useEffect(() => () => void audio.current?.close().catch(() => {}), []);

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
      setRun({ ...run, index: nextIndex, stepEnd: run.stepEnd + steps[nextIndex].seconds * 1000, cycle: nextIndex === 0 ? run.cycle + 1 : run.cycle });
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
        {byCycles ? " A választott számú kör után" : " A választott idő végén"} magától leáll; hosszabbra nem állítható, mint az
        adatlap kezdő ajánlása. Ha csukott szemmel gyakorolnál, kérhetsz halk hangjelzést vagy rezgést a fázisok
        váltásakor.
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
              {byCycles ? `Kör: ${run?.cycle ?? 1}/${amount} · ` : ""}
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
                <legend className="mb-1.5">{byCycles ? "Körök száma" : "Időtartam"}</legend>
                <div className="flex flex-wrap gap-2">
                  {dose.options.map((m) => (
                    <label
                      key={m}
                      className={`inline-flex min-h-10 cursor-pointer items-center rounded-full border px-3.5 transition-colors duration-300 ${
                        amount === m ? "border-forest bg-forest text-paper" : "border-line hover:border-gold"
                      }`}
                    >
                      <input type="radio" name="adag" value={m} checked={amount === m} onChange={() => setAmount(m)} className="sr-only" />
                      {m} {byCycles ? "kör" : "perc"}
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset className="text-sm text-ink-soft">
                <legend className="mb-1.5">Kiegészítők</legend>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  <label className="inline-flex min-h-10 cursor-pointer items-center gap-2">
                    <input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} className="h-5 w-5 accent-forest" />
                    Halk hangjelzés
                  </label>
                  {canVibrate && (
                    <label className="inline-flex min-h-10 cursor-pointer items-center gap-2">
                      <input type="checkbox" checked={vibrate} onChange={(e) => setVibrate(e.target.checked)} className="h-5 w-5 accent-forest" />
                      Rezgés
                    </label>
                  )}
                  <label className="inline-flex min-h-10 cursor-pointer items-center gap-2">
                    <input type="checkbox" checked={dim} onChange={(e) => setDim(e.target.checked)} className="h-5 w-5 accent-forest" />
                    Esti mód (sötét, teljes képernyő)
                  </label>
                </div>
              </fieldset>
              <label className="flex gap-3 text-sm leading-relaxed text-ink">
                <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
                <span>
                  Elolvastam az adatlap kontraindikációit, egyik kizáró ok sem vonatkozik rám, és az ütemezőt nem vízben és nem
                  járművezetés közben használom (vezetés közben a képernyőt figyelni is veszélyes), hanem ülve vagy fekve gyakorlok. Ha szédülést, zsibbadást, légszomjat, mellkasi panaszt vagy rossz
                  közérzetet érzek, azonnal abbahagyom, és visszatérek a természetes légzéshez.
                  {advanced
                    ? " Tudom, hogy ez haladó technika: csak akkor gyakorlom egyedül, ha az alaplégzések már biztosan mennek, és a tartás közben sem kapkodok levegő után."
                    : ""}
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
                <button
                  type="button"
                  onClick={() => setDim(true)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-5 text-sm text-ink-soft transition-colors duration-300 hover:border-forest hover:text-forest"
                >
                  <Moon className="h-4 w-4" aria-hidden /> Esti mód
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {dim && run && step && (
        <div
          ref={nightPanel}
          role="dialog"
          aria-modal="true"
          aria-label="Légzésütemező, esti mód"
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-10 bg-[#101512] px-6 text-[#B9B2A0]"
        >
          <div className="relative flex aspect-square w-64 items-center justify-center sm:w-80" aria-hidden>
            <span className="absolute inset-0 rounded-full border border-[#2A322C]" />
            <span
              className="absolute inset-0 rounded-full border border-[#8C7A4E]/60 bg-[#8C7A4E]/10"
              style={{
                transform: `scale(${scale})`,
                transitionProperty: "transform",
                transitionTimingFunction: "cubic-bezier(0.37, 0, 0.63, 1)",
                transitionDuration: animate ? `${step.seconds}s` : "0.4s",
              }}
            />
            <span className="relative text-center">
              <span className="block font-serif text-2xl">{PHASE_LABEL[step.kind]}</span>
              <span className="block text-3xl tabular-nums opacity-80">{remaining}</span>
            </span>
          </div>
          <p className="text-sm opacity-70">
            {Math.floor(sessionLeft / 60)}:{String(Math.floor(sessionLeft % 60)).padStart(2, "0")}
            {paused ? " · szünetel" : ""}
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            <button type="button" onClick={togglePause} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#3A443C] px-5 hover:border-[#8C7A4E]">
              {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />} {paused ? "Folytatás" : "Szünet"}
            </button>
            <button type="button" onClick={() => stop(false)} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#3A443C] px-5 hover:border-[#8C7A4E]">
              <Square className="h-4 w-4" aria-hidden /> Leállítás
            </button>
            <button type="button" onClick={() => setDim(false)} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#3A443C] px-5 hover:border-[#8C7A4E]">
              <Moon className="h-4 w-4" aria-hidden /> Kilépés az esti módból
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
