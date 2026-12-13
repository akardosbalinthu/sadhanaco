"use client";

import { useState } from "react";

/**
 * Az admin statisztika grafikonjai (2026. december 11.). Egy adatsor egy színnel (moha), vékony jelölők,
 * halk rács, egérrel és billentyűzettel is olvasható értékek; minden grafikon alatt táblázatos nézet.
 */

const fmt = (n: number) => new Intl.NumberFormat("hu-HU").format(n);
const dayLabel = (d: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("hu-HU", { ...opts, timeZone: "UTC" }).format(
    new Date(`${d}T12:00:00Z`),
  );

/** Kerek tengelyértékek 0-tól. */
function ticks(max: number): number[] {
  if (max <= 0) return [0];
  const raw = max / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step =
    [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw;
  const out: number[] = [];
  for (let v = 0; v <= max + step * 0.001; v += step)
    out.push(Math.round(v * 100) / 100);
  if (out[out.length - 1] < max) out.push(out[out.length - 1] + step);
  return out;
}

export type TrendPoint = { d: string; values: Record<string, number> };

/** Napi oszlopdiagram mérőszám-választóval (egyszerre egy mérőszám, így egy tengely). */
export function TrendChart({
  points,
  metrics,
  height = 220,
}: {
  points: TrendPoint[];
  metrics: { key: string; label: string }[];
  height?: number;
}) {
  const [metric, setMetric] = useState(metrics[0].key);
  const [hover, setHover] = useState<number | null>(null);
  const [table, setTable] = useState(false);
  const values = points.map((p) => p.values[metric] ?? 0);
  const max = Math.max(1, ...values);
  const t = ticks(max);
  const top = t[t.length - 1];
  const W = 760;
  const padL = 40;
  const padB = 26;
  const plotW = W - padL - 8;
  const plotH = height - padB - 10;
  const slot = plotW / Math.max(points.length, 1);
  const barW = Math.max(2, Math.min(24, slot - 2));
  const avg = values.length
    ? values.reduce((a, b) => a + b, 0) / values.length
    : 0;
  const y = (v: number) => 10 + plotH - (v / top) * plotH;
  const labelEvery = Math.ceil(points.length / 8);
  const current = metrics.find((m) => m.key === metric)!;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
        {metrics.map((m) => (
          <button
            key={m.key}
            type="button"
            onClick={() => setMetric(m.key)}
            aria-pressed={metric === m.key}
            className={`rounded-full border px-3 py-1 transition-colors duration-300 ${metric === m.key ? "border-forest bg-forest text-paper" : "border-line text-ink-soft hover:border-gold"}`}
          >
            {m.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setTable((v) => !v)}
          className="ml-auto text-ink-soft underline decoration-gold/50 underline-offset-4"
        >
          {table ? "Grafikon" : "Táblázat"}
        </button>
      </div>
      {table ? (
        <div className="max-h-80 overflow-auto rounded-md border border-line">
          <table className="w-full text-sm tabular-nums">
            <thead className="sticky top-0 bg-paper-deep text-left text-xs text-ink-soft">
              <tr>
                <th className="px-3 py-2 font-normal">Nap</th>
                {metrics.map((m) => (
                  <th key={m.key} className="px-3 py-2 text-right font-normal">
                    {m.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {points.map((p) => (
                <tr key={p.d} className="border-t border-line">
                  <td className="px-3 py-1.5">
                    {dayLabel(p.d, {
                      month: "short",
                      day: "numeric",
                      weekday: "short",
                    })}
                  </td>
                  {metrics.map((m) => (
                    <td key={m.key} className="px-3 py-1.5 text-right">
                      {fmt(p.values[m.key] ?? 0)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        // Telefonon vízszintesen görgethető, hogy a feliratok olvashatók maradjanak.
        <div className="-mx-1 overflow-x-auto px-1">
          <div className="relative min-w-[600px]">
            <svg
              viewBox={`0 0 ${W} ${height}`}
              className="w-full"
              role="img"
              aria-label={`${current.label} naponta, átlag ${fmt(Math.round(avg))}`}
              onMouseLeave={() => setHover(null)}
            >
              {t.map((v) => (
                <g key={v}>
                  <line
                    x1={padL}
                    x2={W - 8}
                    y1={y(v)}
                    y2={y(v)}
                    className="stroke-line"
                    strokeWidth={1}
                  />
                  <text
                    x={padL - 6}
                    y={y(v) + 4}
                    textAnchor="end"
                    className="fill-ink-soft text-[10px] tabular-nums"
                  >
                    {v >= 10000 ? `${Math.round(v / 1000)}e` : fmt(v)}
                  </text>
                </g>
              ))}
              {points.map((p, i) => {
                const v = values[i];
                const x = padL + i * slot + (slot - barW) / 2;
                const h = Math.max(0, (v / top) * plotH);
                const r = Math.min(4, barW / 2, h);
                return (
                  <g key={p.d}>
                    {h > 0 && (
                      <path
                        d={`M${x},${y(0)} V${y(v) + r} Q${x},${y(v)} ${x + r},${y(v)} H${x + barW - r} Q${x + barW},${y(v)} ${x + barW},${y(v) + r} V${y(0)} Z`}
                        className={hover === i ? "fill-moss" : "fill-moss/85"}
                      />
                    )}
                    <rect
                      x={padL + i * slot}
                      y={10}
                      width={slot}
                      height={plotH}
                      fill="transparent"
                      tabIndex={0}
                      aria-label={`${dayLabel(p.d, { month: "short", day: "numeric" })}: ${fmt(v)}`}
                      onMouseEnter={() => setHover(i)}
                      onFocus={() => setHover(i)}
                      onBlur={() => setHover(null)}
                    />
                    {(i % labelEvery === 0 || points.length <= 8) && (
                      <text
                        x={padL + i * slot + slot / 2}
                        y={height - 8}
                        textAnchor="middle"
                        className="fill-ink-soft text-[10px]"
                      >
                        {dayLabel(
                          p.d,
                          points.length > 60
                            ? { month: "short" }
                            : { month: "numeric", day: "numeric" },
                        )}
                      </text>
                    )}
                  </g>
                );
              })}
              {points.length > 2 && avg > 0 && (
                <g>
                  <line
                    x1={padL}
                    x2={W - 8}
                    y1={y(avg)}
                    y2={y(avg)}
                    className="stroke-ink-soft"
                    strokeWidth={1.5}
                    strokeDasharray="6 4"
                  />
                  <text
                    x={W - 10}
                    y={y(avg) - 4}
                    textAnchor="end"
                    className="fill-ink-soft text-[10px]"
                  >
                    átlag {fmt(Math.round(avg * 10) / 10)}
                  </text>
                </g>
              )}
            </svg>
            {hover != null && points[hover] && (
              <div
                className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-md border border-line bg-paper px-3 py-2 text-xs shadow-sm"
                style={{
                  left: `${((padL + hover * slot + slot / 2) / W) * 100}%`,
                }}
              >
                <p className="font-medium text-forest">
                  {dayLabel(points[hover].d, {
                    month: "long",
                    day: "numeric",
                    weekday: "long",
                  })}
                </p>
                {metrics.map((m) => (
                  <p
                    key={m.key}
                    className={`tabular-nums ${m.key === metric ? "text-ink" : "text-ink-soft"}`}
                  >
                    {m.label}: {fmt(points[hover].values[m.key] ?? 0)}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/** Hét napjai × órák hőtérkép (egy szín világostól sötétig). */
export function HeatMap({
  cells,
}: {
  cells: { dow: number; h: number; n: number }[];
}) {
  const [hover, setHover] = useState<{
    dow: number;
    h: number;
    n: number;
  } | null>(null);
  const days = ["H", "K", "Sze", "Cs", "P", "Szo", "V"];
  const dayFull = [
    "hétfő",
    "kedd",
    "szerda",
    "csütörtök",
    "péntek",
    "szombat",
    "vasárnap",
  ];
  const map = new Map(cells.map((c) => [`${c.dow}-${c.h}`, c.n]));
  const max = Math.max(1, ...cells.map((c) => c.n));
  const step = (n: number) =>
    n === 0 ? 0 : Math.min(5, Math.ceil((n / max) * 5));
  const OP = [
    "",
    "opacity-15",
    "opacity-30",
    "opacity-50",
    "opacity-75",
    "opacity-100",
  ];
  return (
    <div>
      <div className="overflow-x-auto">
        <div
          className="grid min-w-[560px] gap-[2px]"
          style={{ gridTemplateColumns: "2.5rem repeat(24, minmax(0, 1fr))" }}
        >
          <span />
          {Array.from({ length: 24 }, (_, h) => (
            <span key={h} className="text-center text-[10px] text-ink-soft">
              {h % 3 === 0 ? h : ""}
            </span>
          ))}
          {days.map((d, di) => (
            <div key={d} className="contents">
              <span className="pr-1 text-right text-[11px] leading-5 text-ink-soft">
                {d}
              </span>
              {Array.from({ length: 24 }, (_, h) => {
                const n = map.get(`${di + 1}-${h}`) ?? 0;
                const s = step(n);
                return (
                  <span
                    key={h}
                    tabIndex={0}
                    aria-label={`${dayFull[di]} ${h} óra: ${fmt(n)} megtekintés`}
                    onMouseEnter={() => setHover({ dow: di, h, n })}
                    onFocus={() => setHover({ dow: di, h, n })}
                    onMouseLeave={() => setHover(null)}
                    className="relative h-5 rounded-[3px] bg-paper-deep"
                  >
                    {s > 0 && (
                      <span
                        className={`absolute inset-0 rounded-[3px] bg-moss ${OP[s]}`}
                      />
                    )}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-ink-soft">
        <span className="flex items-center gap-1">
          kevés
          {OP.slice(1).map((o) => (
            <span
              key={o}
              className="relative inline-block h-3 w-4 rounded-[2px] bg-paper-deep"
            >
              <span className={`absolute inset-0 rounded-[2px] bg-moss ${o}`} />
            </span>
          ))}
          sok
        </span>
        <span className="tabular-nums" aria-live="polite">
          {hover
            ? `${dayFull[hover.dow]}, ${hover.h}:00 és ${hover.h + 1}:00 között: ${fmt(hover.n)} megtekintés`
            : "Vidd az egeret egy cellára a pontos számért."}
        </span>
      </div>
    </div>
  );
}
