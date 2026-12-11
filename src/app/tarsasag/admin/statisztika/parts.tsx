import Link from "next/link";
import { tp } from "@/lib/site";
import { change, fmtNum, PERIODS, type Period } from "@/lib/admin-stats";

/** Az admin statisztika szerveroldali építőelemei (2026. december 11.). */

export const base = () => tp("/admin/statisztika");

/** A statisztika alrészei. */
export function StatsNav({ current, period }: { current: string; period: Period }) {
  const q = periodQuery(period);
  const items = [
    { href: "", label: "Weboldal" },
    { href: "/blog", label: "Blog" },
    { href: "/levelek", label: "Levelek" },
  ];
  return (
    <nav className="mb-8 flex flex-wrap gap-2 text-sm" aria-label="Statisztika részei">
      {items.map((i) => (
        <Link
          key={i.href}
          href={`${base()}${i.href}${q}`}
          aria-current={current === i.href ? "page" : undefined}
          className={`rounded-full border px-4 py-1.5 transition-colors duration-300 ${current === i.href ? "border-forest bg-forest text-paper" : "border-line text-ink-soft hover:border-gold"}`}
        >
          {i.label}
        </Link>
      ))}
    </nav>
  );
}

export function periodQuery(p: Period, extra: Record<string, string> = {}) {
  const q = new URLSearchParams(extra);
  if (p.key === "egyedi") {
    const d = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Budapest" }).format(new Date(iso));
    q.set("tol", d(p.from));
    q.set("ig", d(new Date(Date.parse(p.to) - 1).toISOString()));
  } else if (p.key !== "30") {
    q.set("n", p.key);
  }
  const s = q.toString();
  return s ? `?${s}` : "";
}

/** Időszakválasztó: gyors gombok és egyedi dátumtartomány (GET űrlap, JavaScript nélkül is működik). */
export function PeriodPicker({ period, path, extra = {} }: { period: Period; path: string; extra?: Record<string, string> }) {
  const d = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Budapest" }).format(new Date(iso));
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-wrap gap-1.5 text-xs">
        {PERIODS.map((p) => {
          const active = period.key === p.key;
          const q = new URLSearchParams(extra);
          if (p.key !== "30") q.set("n", p.key);
          const s = q.toString();
          return (
            <Link
              key={p.key}
              href={`${path}${s ? `?${s}` : ""}`}
              aria-current={active ? "true" : undefined}
              className={`rounded-md border px-3 py-1.5 transition-colors duration-300 ${active ? "border-forest text-forest" : "border-line text-ink-soft hover:border-gold"}`}
            >
              {p.label}
            </Link>
          );
        })}
      </div>
      <form method="get" action={path} className="flex flex-wrap items-end gap-2 text-xs">
        {Object.entries(extra).map(([k, v]) => (
          <input key={k} type="hidden" name={k} value={v} />
        ))}
        <label className="flex flex-col gap-1 text-ink-soft">
          Ettől
          <input type="date" name="tol" defaultValue={d(period.from)} className="rounded-md border border-line bg-paper-deep/60 px-2 py-1 text-sm text-ink" />
        </label>
        <label className="flex flex-col gap-1 text-ink-soft">
          Eddig
          <input type="date" name="ig" defaultValue={d(new Date(Date.parse(period.to) - 1).toISOString())} className="rounded-md border border-line bg-paper-deep/60 px-2 py-1 text-sm text-ink" />
        </label>
        <button type="submit" className="rounded-md border border-forest px-3 py-1.5 text-forest hover:border-gold">
          Mutasd
        </button>
      </form>
    </div>
  );
}

/** Mutatószám előző időszakhoz mért változással. upGood: a növekedés jó-e (a visszafordulásnál nem). */
export function StatTile({
  label,
  value,
  now,
  prev,
  upGood = true,
  hint,
}: {
  label: string;
  value: string;
  now?: number | null;
  prev?: number | null;
  upGood?: boolean;
  hint?: string;
}) {
  const c = change(now, prev);
  const good = c == null || c === 0 ? null : (c > 0) === upGood;
  return (
    <div className="rounded-lg border border-line bg-paper p-4">
      <p className="text-xs text-ink-soft">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-forest">{value}</p>
      {c != null ? (
        <p className={`mt-1 text-xs ${good == null ? "text-ink-soft" : good ? "text-moss" : "text-alert"}`}>
          <span aria-hidden>{c > 0 ? "▲" : c < 0 ? "▼" : "●"}</span> {c > 0 ? "+" : ""}
          {c}% <span className="text-ink-soft">az előző időszakhoz képest</span>
        </p>
      ) : (
        hint && <p className="mt-1 text-xs text-ink-soft">{hint}</p>
      )}
    </div>
  );
}

/** Rangsorolt lista vízszintes sávokkal (a szám a sáv végén). */
export function BarList({
  rows,
  empty = "Ebben az időszakban nincs adat.",
  limit = 10,
  unit,
}: {
  rows: { label: React.ReactNode; n: number; href?: string; note?: string; key?: string }[];
  empty?: string;
  limit?: number;
  unit?: string;
}) {
  if (!rows.length) return <p className="text-sm text-ink-soft">{empty}</p>;
  const max = Math.max(...rows.map((r) => r.n), 1);
  const shown = rows.slice(0, limit);
  const rest = rows.slice(limit);
  const row = (r: (typeof rows)[number], i: number) => (
    <li key={r.key ?? i} className="relative py-1.5 text-sm">
      <span className="absolute inset-y-1 left-0 rounded-r-[4px] bg-moss-tint" style={{ width: `${Math.max(1, (r.n / max) * 100)}%` }} aria-hidden />
      <span className="relative flex items-baseline justify-between gap-3 px-2">
        <span className="min-w-0 [overflow-wrap:anywhere]">
          {r.href ? (
            <Link href={r.href} className="text-forest hover:underline">
              {r.label}
            </Link>
          ) : (
            r.label
          )}
          {r.note && <span className="ml-2 text-xs text-ink-soft">{r.note}</span>}
        </span>
        <span className="shrink-0 tabular-nums text-ink">
          {fmtNum(r.n)}
          {unit ? (unit === "%" ? "%" : ` ${unit}`) : ""}
        </span>
      </span>
    </li>
  );
  return (
    <div>
      <ul>{shown.map(row)}</ul>
      {rest.length > 0 && (
        <details className="mt-2 text-sm">
          <summary className="cursor-pointer text-ink-soft">További {rest.length} sor</summary>
          <ul className="mt-1">{rest.map((r, i) => row(r, i + limit))}</ul>
        </details>
      )}
    </div>
  );
}

export function Panel({ title, children, note, className = "" }: { title: string; children: React.ReactNode; note?: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-lg border border-line p-5 ${className}`}>
      <h3 className="font-serif text-lg text-forest">{title}</h3>
      {note && <p className="mt-1 text-xs leading-relaxed text-ink-soft">{note}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}
