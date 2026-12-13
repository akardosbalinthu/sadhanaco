"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { DAILY_STATES, DAILY_STATE_ORDER, MOMENTS, pickForDay, todayKey, type DailyPick, type DailyPools, type DailyStateId, type Moment } from "@/lib/daily-mix";

function Card({ eyebrow, pick, note }: { eyebrow: string; pick: DailyPick; note?: string }) {
  return (
    <li className="rounded-lg border border-line bg-paper p-5">
      <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">{eyebrow}</p>
      <Link href={pick.href} className="mt-1 inline-flex min-h-11 items-center gap-1.5 font-serif text-xl text-forest underline decoration-gold/50 underline-offset-4 hover:decoration-gold">
        {pick.name} <ArrowRight className="size-4" aria-hidden />
      </Link>
      <p className="text-sm leading-relaxed text-ink-soft">{pick.summary}</p>
      {note && <p className="mt-2 text-xs text-ink-soft">{note}</p>}
    </li>
  );
}

/** A napi összeállítás: állapot és napszak választása, a nap javaslata (napon belül állandó). */
export function DailyMix({ pools }: { pools: DailyPools }) {
  const [state, setState] = useState<DailyStateId | null>(null);
  const [moment, setMoment] = useState<Moment>("reggel");
  const [day, setDay] = useState<string | null>(null);

  useEffect(() => {
    const now = new Date();
    setDay(todayKey(now));
    setMoment(now.getHours() >= 14 ? "este" : "reggel");
  }, []);

  const momentsFor = (s: DailyStateId) => Object.keys(pools[s]) as Moment[];
  const activeMoment = state && !momentsFor(state).includes(moment) ? momentsFor(state)[0] : moment;
  const set = state && day ? pools[state][activeMoment] : undefined;
  const salt = `${state}|${activeMoment}`;
  const breath = set ? pickForDay(set.breath, day!, `${salt}|b`) : null;
  const meditation = set ? pickForDay(set.meditation, day!, `${salt}|m`) : null;
  const mantra = set ? pickForDay(set.mantra, day!, `${salt}|t`) : null;

  return (
    <div className="mt-10 max-w-4xl">
      <fieldset>
        <legend className="font-serif text-2xl text-forest">Hogy vagy most?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {DAILY_STATE_ORDER.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={state === s}
              onClick={() => setState(s)}
              className={`min-h-11 rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${state === s ? "border-forest bg-forest text-paper" : "border-line text-ink hover:border-gold/60"}`}
            >
              {DAILY_STATES[s].label}
            </button>
          ))}
        </div>
      </fieldset>

      {state && (
        <fieldset className="mt-6">
          <legend className="text-sm text-ink-soft">Napszak</legend>
          <div className="mt-2 flex gap-2">
            {(Object.keys(MOMENTS) as Moment[]).map((m) => {
              const available = momentsFor(state).includes(m);
              return (
                <button
                  key={m}
                  type="button"
                  disabled={!available}
                  aria-pressed={activeMoment === m}
                  onClick={() => setMoment(m)}
                  className={`min-h-11 rounded-full border px-4 py-2 text-sm transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-40 ${activeMoment === m ? "border-forest bg-forest text-paper" : "border-line text-ink hover:border-gold/60"}`}
                >
                  {MOMENTS[m]}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {state && set && (
        <section aria-live="polite" aria-labelledby="mai" className="mt-10">
          <h2 id="mai" className="font-serif text-3xl text-forest">
            A mai javaslat: {MOMENTS[activeMoment].toLowerCase()}
          </h2>
          <p className="mt-2 leading-relaxed text-ink-soft">{DAILY_STATES[state].direction}</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {set.asanaHref && (
              <li className="rounded-lg border border-line bg-paper p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">1. Mozgás</p>
                <Link href={set.asanaHref} className="mt-1 inline-flex min-h-11 items-center gap-1.5 font-serif text-xl text-forest underline decoration-gold/50 underline-offset-4 hover:decoration-gold">
                  Ászanasorozat a tervezőből <ArrowRight className="size-4" aria-hidden />
                </Link>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Az ászana-gyakorlástervező előre kitöltve erre a napszakra és célra; a szintedet és az idődet te adod meg.
                </p>
              </li>
            )}
            {breath && <Card eyebrow="2. Légzés" pick={breath} />}
            {meditation && <Card eyebrow="3. Meditáció" pick={meditation} />}
            {mantra && <Card eyebrow="Ha szeretnéd: mantra" pick={mantra} />}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-ink-soft">
            A javaslat ma egész nap ugyanaz, holnap újat kapsz. Minden adatlapon olvasd el az óvatossági részt, mielőtt kipróbálod; ha
            valami kellemetlen, hagyd abba, és térj vissza a természetes légzéshez.
          </p>
        </section>
      )}
    </div>
  );
}
