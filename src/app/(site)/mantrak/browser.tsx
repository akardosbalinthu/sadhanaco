"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search, TriangleAlert, X } from "lucide-react";
import type { StateId } from "@/types/meditation";
import type { MantraCard, MantraFormId, MantraGoalId, MantraModeId, MantraTraditionId } from "@/types/mantra";
import { DifficultyMeter } from "@/components/difficulty-meter";
import { STATE_ORDER, STATES } from "@/data/meditations/taxonomy";
import { FORMS, GOALS, MODES, STATE_HINTS, TRADITION_ORDER, TRADITIONS } from "@/data/mantras/taxonomy";

type Filters = {
  q: string;
  hagyomany: MantraTraditionId | "";
  forma: MantraFormId | "";
  mod: MantraModeId | "";
  cel: MantraGoalId | "";
  allapot: StateId | "";
};

const EMPTY: Filters = { q: "", hagyomany: "", forma: "", mod: "", cel: "", allapot: "" };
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

export function MantraBrowser({ cards }: { cards: MantraCard[] }) {
  const [f, setF] = useState<Filters>(EMPTY);

  // A szűrők a címsorban is megjelennek, így egy szűrt nézet megosztható és visszaléptethető.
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
    return cards.filter(
      (c) =>
        (!f.hagyomany || c.tradition === f.hagyomany) &&
        (!f.forma || c.forms.includes(f.forma)) &&
        (!f.mod || c.modes.includes(f.mod)) &&
        (!f.cel || c.goals.includes(f.cel)) &&
        (!f.allapot || c.states.includes(f.allapot)) &&
        terms.every((t) => c.search.includes(t)),
    );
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
          Válaszd ki, melyik állapot áll hozzád most a legközelebb. Megmutatom, milyen mantrák és milyen recitációs mód illik hozzá.
        </p>
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Állapot">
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
        {state && f.allapot && (
          <div className="mt-6 grid gap-5 rounded-lg border border-line bg-paper p-5 sm:grid-cols-2" aria-live="polite">
            <div>
              <p className="text-sm font-medium text-forest">Ilyenkor jellemző</p>
              <p className="mt-1 text-ink-soft">{state.feeling}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-forest">Ami segíthet</p>
              <p className="mt-1 text-ink-soft">{STATE_HINTS[f.allapot]}</p>
              {state.caution && (
                <p className="mt-4 flex gap-2 text-sm text-alert">
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>{state.caution}</span>
                </p>
              )}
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
          <span className="sr-only">Keresés a mantrák között</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" aria-hidden />
          <input
            type="search"
            value={f.q}
            onChange={(e) => set("q", e.target.value)}
            placeholder="Keresés névre, szövegre, hagyományra (pl. Óm, béke, Tárá, kírtan)"
            className="w-full rounded-lg border border-line bg-paper-deep/60 py-3 pl-10 pr-3.5 text-[15px] outline-none transition-colors duration-500 focus:border-gold"
          />
        </label>

        <div className="-mx-6 overflow-x-auto px-6 pb-1 sm:mx-0 sm:px-0">
          <div className="flex gap-2 sm:flex-wrap" role="group" aria-label="Hagyomány">
            <button type="button" aria-pressed={!f.hagyomany} onClick={() => set("hagyomany", "")} className={`${chipBase} whitespace-nowrap ${!f.hagyomany ? chipOn : chipOff}`}>
              Minden hagyomány
            </button>
            {TRADITION_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={f.hagyomany === id}
                onClick={() => set("hagyomany", f.hagyomany === id ? "" : id)}
                className={`${chipBase} whitespace-nowrap ${f.hagyomany === id ? chipOn : chipOff}`}
              >
                {TRADITIONS[id].short}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <label className="block text-sm text-ink-soft">
            Forma
            <select value={f.forma} onChange={(e) => set("forma", e.target.value as MantraFormId | "")} className={`${selectClass} mt-1`}>
              <option value="">Mind</option>
              {(Object.keys(FORMS) as MantraFormId[]).map((id) => (
                <option key={id} value={id}>
                  {FORMS[id].label}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm text-ink-soft">
            Recitáció módja
            <select value={f.mod} onChange={(e) => set("mod", e.target.value as MantraModeId | "")} className={`${selectClass} mt-1`}>
              <option value="">Mind</option>
              {(Object.keys(MODES) as MantraModeId[]).map((id) => (
                <option key={id} value={id}>
                  {MODES[id].label}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm text-ink-soft">
            Cél
            <select value={f.cel} onChange={(e) => set("cel", e.target.value as MantraGoalId | "")} className={`${selectClass} mt-1`}>
              <option value="">Mind</option>
              {(Object.keys(GOALS) as MantraGoalId[]).map((id) => (
                <option key={id} value={id}>
                  {GOALS[id]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-ink-soft">
          <p aria-live="polite">
            {results.length} mantra a {cards.length}-ból
            {state ? ` · ${state.label.toLowerCase()} állapothoz` : ""}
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
                    {TRADITIONS[c.tradition].letter}.{c.number} · {TRADITIONS[c.tradition].short}
                  </p>
                  <h3 className="mt-2 font-serif text-xl leading-snug text-forest">
                    <Link href={`/mantrak/${c.slug}`} className="after:absolute after:inset-0 after:rounded-lg">
                      {c.name}
                    </Link>
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-sm italic text-ink-soft">{c.originalText}</p>
                  <p className="mt-3 line-clamp-4 text-[15px] leading-relaxed text-ink-soft">{c.summary}</p>
                  <div className="mt-auto pt-4">
                    <DifficultyMeter value={c.difficulty} />
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-3 text-xs">
                    <span className="rounded-full border border-line px-2.5 py-1 text-ink-soft">{FORMS[c.forms[0]].label}</span>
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
