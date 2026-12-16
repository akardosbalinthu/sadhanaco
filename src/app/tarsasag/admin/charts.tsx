import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { niceMax, num, type Bucket, type Delta } from "@/lib/admin-metrics";

/**
 * Az admin áttekintő könnyű, függőség nélküli diagramjai. Szerveroldalon
 * renderelődnek (nincs kliensoldali JS); a súgó CSS-sel, egérrel és
 * billentyűzettel (Tab) is előjön. Egy diagram = egy adatsor, egy tengely.
 */

// ---------------------------------------------------------------------------
// KPI-kártya
// ---------------------------------------------------------------------------

function DeltaLine({ delta, compareLabel, goodWhenUp = true }: { delta: Delta; compareLabel: string; goodWhenUp?: boolean }) {
  if (!delta) return <p className="mt-2 text-xs text-ink-soft">{compareLabel || "a teljes időszak"}</p>;
  const v = delta.value;
  const up = v > 0;
  const flat = v === 0;
  const good = flat ? null : up === goodWhenUp;
  const Icon = flat ? Minus : up ? ArrowUpRight : ArrowDownRight;
  const sign = up ? "+" : v < 0 ? "−" : "±";
  const abs = Math.abs(v);
  const text =
    delta.kind === "pct" ? `${sign}${num(abs)}%` : delta.kind === "pp" ? `${sign}${num(abs)} százalékpont` : `${sign}${num(abs)}`;
  const tone = good == null ? "text-ink-soft" : good ? "text-moss" : "text-alert";
  return (
    <p className="mt-2 flex items-center gap-1 text-xs text-ink-soft">
      <Icon aria-hidden className={`h-3.5 w-3.5 shrink-0 ${tone}`} />
      <span className={tone}>{text}</span>
      <span>{delta.kind === "abs" ? "· az előző időszakban nem volt" : compareLabel}</span>
    </p>
  );
}

export function Kpi({
  label,
  value,
  hint,
  delta,
  compareLabel,
  href,
  goodWhenUp,
}: {
  label: string;
  value: string;
  hint?: string;
  delta: Delta;
  compareLabel: string;
  href?: string;
  goodWhenUp?: boolean;
}) {
  const body = (
    <>
      <p className="text-xs uppercase tracking-[0.14em] text-ink-soft">{label}</p>
      <p className="mt-2 font-serif text-3xl leading-none text-forest tabular-nums">{value}</p>
      <DeltaLine delta={delta} compareLabel={compareLabel} goodWhenUp={goodWhenUp} />
      {hint && <p className="mt-1 text-xs text-ink-soft">{hint}</p>}
    </>
  );
  const cls = "block rounded-lg border border-line bg-paper px-4 py-4";
  return href ? (
    <Link href={href} className={`${cls} transition-colors duration-300 hover:border-gold`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

// ---------------------------------------------------------------------------
// Idősoros oszlopdiagram
// ---------------------------------------------------------------------------

export function BarChart({
  buckets,
  label,
  unit,
  format = num,
  empty = "Ebben az időszakban nincs adat.",
}: {
  buckets: Bucket[];
  label: string;
  unit: string;
  format?: (n: number) => string;
  empty?: string;
}) {
  const total = buckets.reduce((n, b) => n + b.value, 0);
  const max = niceMax(Math.max(...buckets.map((b) => b.value), 0));
  const n = buckets.length;
  const ticks = n <= 1 ? [0] : [0, Math.floor((n - 1) / 2), n - 1];

  return (
    <figure>
      <figcaption className="sr-only">{label}</figcaption>
      {total === 0 ? (
        <div className="flex h-44 items-center justify-center rounded-md border border-dashed border-line text-sm text-ink-soft">{empty}</div>
      ) : (
        <div className="grid grid-cols-[auto_1fr] gap-x-2">
          {/* Y tengely: csak a csúcs és a fele, visszafogottan */}
          <div className="relative h-44 w-10 text-right text-[11px] tabular-nums text-ink-soft" aria-hidden>
            <span className="absolute right-0 top-0 -translate-y-1/2">{format(max)}</span>
            <span className="absolute right-0 top-1/2 -translate-y-1/2">{format(max / 2)}</span>
            <span className="absolute bottom-0 right-0 translate-y-1/2">0</span>
          </div>
          <div className="relative h-44">
            <div className="absolute inset-x-0 top-0 border-t border-dashed border-line" aria-hidden />
            <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-line" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 border-t border-ink-soft/40" aria-hidden />
            <ol className="relative flex h-full items-end gap-[2px]" aria-label={label}>
              {buckets.map((b, i) => {
                const h = (b.value / max) * 100;
                const align = i < n * 0.2 ? "left-0" : i > n * 0.8 ? "right-0" : "left-1/2 -translate-x-1/2";
                return (
                  <li
                    key={b.key}
                    tabIndex={0}
                    aria-label={`${b.title}: ${format(b.value)} ${unit}`}
                    className="group relative flex h-full min-w-0 flex-1 cursor-default items-end outline-none"
                  >
                    {/* A célterület az egész oszlop, nem csak a sáv */}
                    <span className="absolute inset-0 rounded-sm transition-colors duration-200 group-hover:bg-moss-tint/60 group-focus-visible:bg-moss-tint/60" />
                    <span
                      className="relative w-full rounded-t-[4px] bg-moss transition-opacity duration-200 group-hover:opacity-80"
                      style={{ height: b.value > 0 ? `max(${h}%, 2px)` : 0 }}
                    />
                    <span
                      role="tooltip"
                      className={`pointer-events-none absolute bottom-full z-10 mb-2 hidden whitespace-nowrap rounded-md border border-line bg-paper px-2.5 py-1.5 text-xs shadow-sm group-hover:block group-focus-visible:block ${align}`}
                    >
                      <span className="block text-ink-soft">{b.title}</span>
                      <span className="block font-medium text-forest tabular-nums">
                        {format(b.value)} {unit}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
          <div />
          <div className="relative mt-1.5 h-4 text-[11px] text-ink-soft" aria-hidden>
            {ticks.map((i) => (
              <span
                key={i}
                className={`absolute whitespace-nowrap ${i === 0 ? "left-0" : i === n - 1 ? "right-0" : "-translate-x-1/2"}`}
                style={i !== 0 && i !== n - 1 ? { left: `${((i + 0.5) / n) * 100}%` } : undefined}
              >
                {buckets[i].label}
              </span>
            ))}
          </div>
        </div>
      )}
      {total > 0 && <TableView rows={buckets.map((b) => [b.title, `${format(b.value)} ${unit}`])} head={["Időszak", label]} />}
    </figure>
  );
}

/** A diagram adatai táblázatként (akadálymentesség, pontos értékek). */
export function TableView({ rows, head }: { rows: string[][]; head: string[] }) {
  return (
    <details className="mt-3 text-xs text-ink-soft">
      <summary className="cursor-pointer select-none hover:text-gold-ink">Adatok táblázatként</summary>
      <div className="mt-2 max-h-64 overflow-y-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-line">
              {head.map((h, i) => (
                <th key={h} className={`py-1 font-normal ${i > 0 ? "text-right" : ""}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-b border-line/50">
                {r.map((c, i) => (
                  <td key={i} className={`py-1 tabular-nums ${i > 0 ? "text-right text-forest" : ""}`}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

// ---------------------------------------------------------------------------
// Vízszintes sávok (tölcsér, források)
// ---------------------------------------------------------------------------

export function HBars({
  items,
  funnel = false,
  unit = "fő",
}: {
  items: { label: string; value: number; note?: string; href?: string }[];
  /** Tölcsérnél az első lépéshez viszonyított arány is megjelenik. */
  funnel?: boolean;
  unit?: string;
}) {
  const max = Math.max(...items.map((i) => i.value), 1);
  const first = items[0]?.value ?? 0;
  return (
    <ol className="space-y-3">
      {items.map((it, idx) => {
        const share = funnel && idx > 0 && first > 0 ? Math.round((it.value / first) * 100) : null;
        const row = (
          <>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="text-forest">{it.label}</span>
              <span className="tabular-nums text-ink-soft">
                <span className="text-forest">{num(it.value)}</span> {unit}
                {share != null && <span className="ml-1.5">({share}%)</span>}
              </span>
            </div>
            <div className="mt-1.5 h-2 rounded-full bg-paper-deep" aria-hidden>
              <div className="h-2 rounded-full bg-moss" style={{ width: `${it.value > 0 ? Math.max((it.value / max) * 100, 1.5) : 0}%` }} />
            </div>
            {it.note && <p className="mt-1 text-xs text-ink-soft">{it.note}</p>}
          </>
        );
        return (
          <li key={it.label}>
            {it.href ? (
              <Link href={it.href} className="block rounded-md transition-colors duration-300 hover:bg-paper-deep/60">
                {row}
              </Link>
            ) : (
              row
            )}
          </li>
        );
      })}
    </ol>
  );
}

// ---------------------------------------------------------------------------
// Telítettség-mérő (kapacitás)
// ---------------------------------------------------------------------------

export function Meter({ used, capacity }: { used: number; capacity: number | null }) {
  if (!capacity) return <span className="text-xs text-ink-soft">{num(used)} hely foglalt · korlátlan</span>;
  const r = Math.min(used / capacity, 1);
  const full = used >= capacity;
  return (
    <span className="flex min-w-36 items-center gap-2">
      <span
        className="h-1.5 flex-1 rounded-full bg-paper-deep"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={capacity}
        aria-valuenow={used}
        aria-label="Foglalt helyek"
      >
        <span className={`block h-1.5 rounded-full ${full ? "bg-gold" : "bg-moss"}`} style={{ width: `${r * 100}%` }} />
      </span>
      <span className="whitespace-nowrap text-xs tabular-nums text-ink-soft">
        {num(used)}/{num(capacity)}
        {full && <span className="ml-1 text-gold-ink">megtelt</span>}
      </span>
    </span>
  );
}

// ---------------------------------------------------------------------------
// Szakaszkeret
// ---------------------------------------------------------------------------

export function Panel({
  title,
  sub,
  action,
  children,
  className = "",
}: {
  title: string;
  sub?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-lg border border-line bg-paper p-5 ${className}`}>
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div>
          <h2 className="font-serif text-xl text-forest">{title}</h2>
          {sub && <p className="mt-0.5 text-xs text-ink-soft">{sub}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
