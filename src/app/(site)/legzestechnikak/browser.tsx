"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search, TriangleAlert, Waves, X } from "lucide-react";
import type { BreathCard, BreathEffectId, BreathGoalId, BreathLevelId, BreathSchoolId, BreathStateId } from "@/types/breathwork";
import { DifficultyMeter } from "@/components/difficulty-meter";
import { RhythmBar } from "@/components/breath-rhythm";
import { lowerFirst } from "@/data/breathwork/format";
import { EFFECTS, GOALS, LEVELS, RISKS, SCHOOL_ORDER, SCHOOLS, STATE_ORDER, STATES } from "@/data/breathwork/taxonomy";

type Filters = {
  q: string;
  iranyzat: BreathSchoolId | "";
  hatas: BreathEffectId | "";
  szint: BreathLevelId | "";
  cel: BreathGoalId | "";
  allapot: BreathStateId | "";
};

const EMPTY: Filters = { q: "", iranyzat: "", hatas: "", szint: "", cel: "", allapot: "" };
const KEYS = Object.keys(EMPTY) as (keyof Filters)[];

/** Ugyanaz a normalizálás, mint a szerveren: kisbetű, ékezet és diakritika nélkül. */
function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

const selectClass =
  "w-full appearance-none rounded-lg border border-line bg-paper-deep/60 px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors duration-500 focus:border-gold";
const chipBase = "inline-flex min-h-10 items-center rounded-full border px-3.5 text-sm transition-colors duration-300";
const chipOn = "border-forest bg-forest text-paper";
const chipOff = "border-line text-ink-soft hover:border-gold hover:text-forest";

export function BreathworkBrowser({ cards }: { cards: BreathCard[] }) {
  const [f, setF] = useState<Filters>(EMPTY);

  // A szűrők a címsorban is megjelennek: a szűrt nézet megosztható.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const next = { ...EMPTY };
    for (const k of KEYS) {
      const v = p.get(k);
      if (v) (next as Record<string, string>)[k] = v;
    }
    setF(next);
  }, []);

  useEffect(() => {
    const p = new URLSearchParams();
    for (const k of KEYS) if (f[k]) p.set(k, f[k]);
    const qs = p.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [f]);

  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => setF((prev) => ({ ...prev, [k]: v }));

  const results = useMemo(() => {
    const terms = normalize(f.q).split(" ").filter(Boolean);
    const list = cards.filter(
      (c) =>
        (!f.iranyzat || c.school === f.iranyzat) &&
        (!f.hatas || c.effects.includes(f.hatas)) &&
        (!f.szint || c.level === f.szint) &&
        (!f.cel || c.goals.includes(f.cel)) &&
        (!f.allapot || c.states.includes(f.allapot)) &&
        // Állapot szerinti ajánlásnál a felügyeletet igénylő tételek nem jelennek meg (szakmai lektori audit, 2026. december 12.).
        (!f.allapot || c.cautionLevel !== "magas") &&
        terms.every((t) => c.search.includes(t)),
    );
    // Állapot szerinti ajánlásnál a kíméletesebb, egyszerűbb technikák kerülnek előre.
    return f.allapot ? [...list].sort((a, b) => a.difficulty - b.difficulty || a.number - b.number) : list;
  }, [cards, f]);

  const active = KEYS.some((k) => f[k]);
  const state = f.allapot ? STATES[f.allapot] : null;

  return (
    <div className="space-y-12">
      {/* Állapot alapú ajánló */}
      <section aria-labelledby="ajanlo" className="rounded-xl border border-line bg-paper-deep/50 p-5 sm:p-7">
        <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Ajánló</p>
        <h2 id="ajanlo" className="mt-2 font-serif text-2xl text-forest sm:text-3xl">
          Hogy vagy most?
        </h2>
        <p className="mt-2 max-w-2xl text-ink-soft">
          Válaszd ki, melyik helyzet áll hozzád most a legközelebb. Megmutatom, milyen légzés illik hozzá, és miért; a
          találatok közül a legegyszerűbbek kerülnek előre.
        </p>
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Aktuális állapot">
          {STATE_ORDER.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={f.allapot === id}
              onClick={() => set("allapot", f.allapot === id ? "" : id)}
              className={`${chipBase} py-1.5 text-left ${f.allapot === id ? chipOn : chipOff}`}
            >
              {STATES[id].label}
            </button>
          ))}
        </div>
        {state && (
          <div className="mt-6 grid gap-5 rounded-lg border border-line bg-paper p-5 sm:grid-cols-2" aria-live="polite">
            <div>
              <p className="text-sm font-medium text-forest">Ilyenkor jellemző</p>
              <p className="mt-1 text-ink-soft">{state.feeling}</p>
              <p className="mt-4 text-sm font-medium text-forest">Ami segíthet</p>
              <p className="mt-1 text-ink-soft">{state.direction}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-forest">Miért?</p>
              <p className="mt-1 text-ink-soft">{state.why}</p>
              {state.caution && (
                <p className="mt-4 flex gap-2 text-sm text-alert">
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>{state.caution}</span>
                </p>
              )}
              <p className="mt-4 text-sm text-ink-soft">
                Ennél az ajánlónál a felügyeletet igénylő technikák nem jelennek meg. A „Fokozott óvatosság” jelölésűek erősebb
                hatásúak: csak akkor válaszd őket, ha már jól ismered őket, és most nem vagy túlterhelt állapotban.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Keresés és szűrés */}
      <section aria-labelledby="kereses" className="space-y-5">
        <h2 id="kereses" className="sr-only">
          Keresés és szűrés
        </h2>
        <label className="relative block">
          <span className="sr-only">Keresés a légzéstechnikák között</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" aria-hidden />
          <input
            type="search"
            value={f.q}
            onChange={(e) => set("q", e.target.value)}
            placeholder="Keresés névre, szinonimára, célra (pl. dobozlégzés, box breathing, alvás)"
            className="w-full rounded-lg border border-line bg-paper-deep/60 py-3 pl-10 pr-3.5 text-[15px] outline-none transition-colors duration-500 focus:border-gold"
          />
        </label>

        <div className="-mx-6 overflow-x-auto px-6 pb-1 sm:mx-0 sm:px-0">
          <div className="flex gap-2 sm:flex-wrap" role="group" aria-label="Irányzat">
            <button type="button" aria-pressed={!f.iranyzat} onClick={() => set("iranyzat", "")} className={`${chipBase} whitespace-nowrap ${!f.iranyzat ? chipOn : chipOff}`}>
              Minden irányzat
            </button>
            {SCHOOL_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={f.iranyzat === id}
                onClick={() => set("iranyzat", f.iranyzat === id ? "" : id)}
                className={`${chipBase} whitespace-nowrap ${f.iranyzat === id ? chipOn : chipOff}`}
              >
                {SCHOOLS[id].short}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <label className="block text-sm text-ink-soft">
            Élettani hatás
            <select value={f.hatas} onChange={(e) => set("hatas", e.target.value as BreathEffectId | "")} className={`${selectClass} mt-1`}>
              <option value="">Mind</option>
              {(Object.keys(EFFECTS) as BreathEffectId[]).map((id) => (
                <option key={id} value={id}>
                  {EFFECTS[id].label}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm text-ink-soft">
            Nehézségi szint
            <select value={f.szint} onChange={(e) => set("szint", e.target.value as BreathLevelId | "")} className={`${selectClass} mt-1`}>
              <option value="">Mind</option>
              {(Object.keys(LEVELS) as BreathLevelId[]).map((id) => (
                <option key={id} value={id}>
                  {LEVELS[id].label} ({LEVELS[id].range})
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm text-ink-soft">
            Cél
            <select value={f.cel} onChange={(e) => set("cel", e.target.value as BreathGoalId | "")} className={`${selectClass} mt-1`}>
              <option value="">Mind</option>
              {(Object.keys(GOALS) as BreathGoalId[]).map((id) => (
                <option key={id} value={id}>
                  {GOALS[id]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-ink-soft">
          <p aria-live="polite">
            {results.length} technika a {cards.length}-ból
            {state ? ` · ${lowerFirst(state.label)}` : ""}
          </p>
          {active && (
            <button type="button" onClick={() => setF(EMPTY)} className="inline-flex min-h-10 items-center gap-1.5 text-forest hover:text-gold-ink">
              <X className="h-4 w-4" aria-hidden /> Szűrők törlése
            </button>
          )}
        </div>
      </section>

      {/* Találatok */}
      <section aria-label="Találatok">
        {results.length === 0 ? (
          <p className="rounded-lg border border-line p-6 text-ink-soft">
            Ezekkel a feltételekkel nincs találat. Próbálj kevesebb szűrőt, vagy egy másik kifejezést.
          </p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((c) => (
              <li key={c.slug}>
                <article className="group relative flex h-full flex-col rounded-lg border border-line bg-paper p-5 transition-colors duration-500 hover:border-gold/60">
                  <p className="text-xs uppercase tracking-[0.14em] text-gold-ink">
                    {SCHOOLS[c.school].letter}.{c.number} · {SCHOOLS[c.school].short}
                  </p>
                  <h3 className="mt-2 font-serif text-xl leading-snug text-forest">
                    <Link href={`/legzestechnikak/${c.slug}`} className="after:absolute after:inset-0 after:rounded-lg">
                      {c.name}
                    </Link>
                  </h3>
                  <p className="mt-0.5 text-sm italic text-ink-soft">{c.originalText}</p>
                  <p className="mt-3 line-clamp-4 text-[15px] leading-relaxed text-ink-soft">{c.summary}</p>
                  <div className="mt-auto space-y-3 pt-4">
                    {c.steps ? (
                      <RhythmBar steps={c.steps} ratio={c.ratio} />
                    ) : (
                      <p className="flex items-center gap-1.5 text-xs text-ink-soft">
                        <Waves className="h-3.5 w-3.5 text-moss" aria-hidden /> {c.rate}
                      </p>
                    )}
                    <DifficultyMeter value={c.difficulty} />
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-3 text-xs">
                    <span className="rounded-full border border-line px-2.5 py-1 text-ink-soft">{EFFECTS[c.effects[0]].short}</span>
                    {c.cautionLevel === "magas" && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-alert/40 px-2.5 py-1 text-alert">
                        <TriangleAlert className="h-3 w-3" aria-hidden /> Felügyeletet igényel
                      </span>
                    )}
                    {c.cautionLevel === "fokozott" && (
                      <span className="rounded-full border border-alert/30 px-2.5 py-1 text-alert">Fokozott óvatosság</span>
                    )}
                    {c.cautionLevel !== "magas" && c.risks.includes("hiperventillacio") && (
                      <span className="rounded-full border border-alert/30 px-2.5 py-1 text-alert">{RISKS.hiperventillacio.label}</span>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
