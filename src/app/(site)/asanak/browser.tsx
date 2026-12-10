"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search, TriangleAlert, X } from "lucide-react";
import type { AsanaCard, AsanaCategoryId, AsanaGoalId, AsanaLevelId, AsanaStyleId, AshtangaSeriesId, BodyAreaId } from "@/types/asana";
import { DifficultyMeter } from "@/components/difficulty-meter";
import { AsanaFigure } from "@/components/asana-figure";
import { AREAS, CATEGORIES, CATEGORY_ORDER, GOALS, LEVELS } from "@/data/asanas/taxonomy";
import { ASHTANGA_SERIES, STYLES, STYLE_ORDER } from "@/data/asanas/styles";

type Filters = { q: string; csoport: AsanaCategoryId | ""; szint: AsanaLevelId | ""; cel: AsanaGoalId | ""; testtaj: BodyAreaId | ""; hagyomany: AsanaStyleId | "" };

const EMPTY: Filters = { q: "", csoport: "", szint: "", cel: "", testtaj: "", hagyomany: "" };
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

export function AsanaBrowser({ cards }: { cards: AsanaCard[] }) {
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
        (!f.hagyomany || c.styles.includes(f.hagyomany)) &&
        (!f.csoport || c.category === f.csoport) &&
        (!f.szint || c.level === f.szint) &&
        (!f.cel || c.goals.includes(f.cel)) &&
        (!f.testtaj || c.areas.includes(f.testtaj)) &&
        terms.every((t) => c.search.includes(t)),
    );
    // Astanga-sorozatnál a gyakorlási sorrend szerint.
    if (f.hagyomany.startsWith("astanga-")) {
      const order = ASHTANGA_SERIES[f.hagyomany.slice(8) as AshtangaSeriesId].slugs;
      list.sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
    }
    return list;
  }, [cards, f]);

  const active = KEYS.some((k) => f[k]);

  return (
    <section aria-labelledby="kereses" className="space-y-8">
      <div className="space-y-5">
        <h2 id="kereses" className="sr-only">
          Keresés és szűrés
        </h2>
        <label className="relative block">
          <span className="sr-only">Keresés az ászanák között</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" aria-hidden />
          <input
            type="search"
            value={f.q}
            onChange={(e) => set("q", e.target.value)}
            placeholder="Keresés magyar, köznapi, szanszkrit vagy angol névre (pl. gyertya, Tree Pose, galamb)"
            className="w-full rounded-lg border border-line bg-paper-deep/60 py-3 pl-10 pr-3.5 text-[15px] outline-none transition-colors duration-500 focus:border-gold"
          />
        </label>

        <div className="-mx-6 overflow-x-auto px-6 pb-1 sm:mx-0 sm:px-0">
          <div className="flex gap-2 sm:flex-wrap" role="group" aria-label="Csoport">
            <button type="button" aria-pressed={!f.csoport} onClick={() => set("csoport", "")} className={`${chipBase} whitespace-nowrap ${!f.csoport ? chipOn : chipOff}`}>
              Minden csoport
            </button>
            {CATEGORY_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={f.csoport === id}
                onClick={() => set("csoport", f.csoport === id ? "" : id)}
                className={`${chipBase} whitespace-nowrap ${f.csoport === id ? chipOn : chipOff}`}
              >
                {CATEGORIES[id].short}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block text-sm text-ink-soft">
            Hagyomány
            <select value={f.hagyomany} onChange={(e) => set("hagyomany", e.target.value as AsanaStyleId | "")} className={`${selectClass} mt-1`}>
              <option value="">Mind</option>
              {STYLE_ORDER.map((id) => (
                <option key={id} value={id}>
                  {STYLES[id].label}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm text-ink-soft">
            Nehézségi szint
            <select value={f.szint} onChange={(e) => set("szint", e.target.value as AsanaLevelId | "")} className={`${selectClass} mt-1`}>
              <option value="">Mind</option>
              {(Object.keys(LEVELS) as AsanaLevelId[]).map((id) => (
                <option key={id} value={id}>
                  {LEVELS[id].label} ({LEVELS[id].range})
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm text-ink-soft">
            Cél
            <select value={f.cel} onChange={(e) => set("cel", e.target.value as AsanaGoalId | "")} className={`${selectClass} mt-1`}>
              <option value="">Mind</option>
              {(Object.keys(GOALS) as AsanaGoalId[]).map((id) => (
                <option key={id} value={id}>
                  {GOALS[id]}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm text-ink-soft">
            Testtáj
            <select value={f.testtaj} onChange={(e) => set("testtaj", e.target.value as BodyAreaId | "")} className={`${selectClass} mt-1`}>
              <option value="">Mind</option>
              {(Object.keys(AREAS) as BodyAreaId[]).map((id) => (
                <option key={id} value={id}>
                  {AREAS[id]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-ink-soft">
          <p aria-live="polite">
            {results.length} ászana a {cards.length}-ből
            {f.hagyomany.startsWith("astanga-") && " · a sorozat gyakorlási sorrendjében"}
          </p>
          {active && (
            <button type="button" onClick={() => setF(EMPTY)} className="inline-flex min-h-10 items-center gap-1.5 text-forest hover:text-gold-ink">
              <X className="h-4 w-4" aria-hidden /> Szűrők törlése
            </button>
          )}
        </div>
      </div>

      <div aria-label="Találatok">
        {results.length === 0 ? (
          <p className="rounded-lg border border-line p-6 text-ink-soft">Ezekkel a feltételekkel nincs találat. Próbálj kevesebb szűrőt, vagy egy másik kifejezést.</p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((c, i) => (
              <li key={c.slug}>
                <article className="group relative flex h-full flex-col rounded-lg border border-line bg-paper p-5 transition-colors duration-500 hover:border-gold/60">
                  <AsanaFigure pose={c.pose} title={c.name} size="sm" className="-mx-1 -mt-1 mb-3 h-36 w-full" />
                  <p className="text-xs uppercase tracking-[0.14em] text-gold-ink">
                    {f.hagyomany.startsWith("astanga-") ? `${i + 1}. a sorozatban` : c.number} · {CATEGORIES[c.category].short}
                  </p>
                  <h3 className="mt-2 font-serif text-xl leading-snug text-forest">
                    <Link href={`/asanak/${c.slug}`} className="after:absolute after:inset-0 after:rounded-lg">
                      {c.name}
                    </Link>
                  </h3>
                  {c.common && <p className="mt-1 text-sm text-forest">Köznapi nevén: {c.common.join(", ")}</p>}
                  <p className="mt-0.5 text-sm text-ink-soft">{c.international}</p>
                  <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-ink-soft">{c.summary}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
                    <DifficultyMeter value={c.difficulty} />
                    {c.cautionLevel === "magas" && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-alert/40 px-2.5 py-1 text-xs text-alert">
                        <TriangleAlert className="h-3 w-3" aria-hidden /> Felügyeletet igényel
                      </span>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
