/**
 * Az admin áttekintő számításai: időszakok, előző időszakhoz mért változás és
 * idősoros vödrözés Budapest-idő szerint. Tiszta függvények, adatbázis nélkül,
 * így szerveren és tesztben is ugyanúgy futnak.
 */

const TZ = "Europe/Budapest";
const DAY = 86_400_000;

export type RangeKey = "7" | "30" | "90" | "osszes";
export type Range = { key: RangeKey; label: string; days: number | null; compareLabel: string };

export const RANGES: Range[] = [
  { key: "7", label: "7 nap", days: 7, compareLabel: "az előző 7 naphoz képest" },
  { key: "30", label: "30 nap", days: 30, compareLabel: "az előző 30 naphoz képest" },
  { key: "90", label: "90 nap", days: 90, compareLabel: "az előző 90 naphoz képest" },
  { key: "osszes", label: "Összes", days: null, compareLabel: "" },
];

export function parseRange(v: string | undefined | null): Range {
  return RANGES.find((r) => r.key === v) ?? RANGES[1];
}

/** Az aktuális és az előző, ugyanolyan hosszú időszak határai (ms). „Összes” esetén nincs előző. */
export function windows(range: Range, now = Date.now()) {
  if (range.days == null) return { from: -Infinity, to: now, prevFrom: null as number | null, prevTo: null as number | null };
  const from = now - range.days * DAY;
  return { from, to: now, prevFrom: from - range.days * DAY, prevTo: from };
}

export const ts = (iso: string | null | undefined) => (iso ? Date.parse(iso) : NaN);
export const within = (iso: string | null | undefined, from: number, to: number) => {
  const t = ts(iso);
  return t >= from && t < to;
};

/** Változás: darabszámnál százalékban, aránynál százalékpontban. */
export type Delta = { kind: "pct" | "pp" | "abs"; value: number } | null;

export function pctDelta(cur: number, prev: number | null): Delta {
  if (prev == null) return null;
  if (prev === 0) return cur === 0 ? { kind: "pct", value: 0 } : { kind: "abs", value: cur };
  return { kind: "pct", value: Math.round(((cur - prev) / prev) * 100) };
}

export function ppDelta(cur: number | null, prev: number | null): Delta {
  if (cur == null || prev == null) return null;
  return { kind: "pp", value: Math.round((cur - prev) * 100) };
}

export const ratio = (n: number, of: number) => (of > 0 ? n / of : null);

const nf = new Intl.NumberFormat("hu-HU", { useGrouping: "always" });
export const num = (n: number) => nf.format(Math.round(n));
export const pctText = (r: number | null) => (r == null ? "–" : `${Math.round(r * 100)}%`);

// ---------------------------------------------------------------------------
// Vödrözés (napi / heti / havi), Budapest-idő szerinti naptári napokra
// ---------------------------------------------------------------------------

export type Grain = "day" | "week" | "month";

const dayKeyFmt = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });
/** ISO időpont → Budapest-naptári nap „ÉÉÉÉ-HH-NN” alakban. */
export const dayKey = (t: number) => dayKeyFmt.format(new Date(t));

const parseKey = (k: string) => {
  const [y, m, d] = k.split("-").map(Number);
  return Date.UTC(y, m - 1, d || 1, 12);
};
const keyOfUtc = (t: number) => new Date(t).toISOString().slice(0, 10);

function weekKey(day: string) {
  const t = parseKey(day);
  const dow = (new Date(t).getUTCDay() + 6) % 7; // hétfő = 0
  return keyOfUtc(t - dow * DAY);
}
const monthKey = (day: string) => day.slice(0, 7);

const fmtShort = new Intl.DateTimeFormat("hu-HU", { timeZone: "UTC", month: "short", day: "numeric" });
const fmtFull = new Intl.DateTimeFormat("hu-HU", { timeZone: "UTC", year: "numeric", month: "short", day: "numeric" });
const fmtMonth = new Intl.DateTimeFormat("hu-HU", { timeZone: "UTC", year: "numeric", month: "short" });

export type Bucket = { key: string; label: string; title: string; value: number };

export function grainFor(range: Range): Grain {
  if (range.days == null) return "month";
  return range.days > 31 ? "week" : "day";
}

export const GRAIN_LABEL: Record<Grain, string> = { day: "napi bontás", week: "heti bontás", month: "havi bontás" };

/**
 * Pontok (időpont + érték) összegzése egymást követő vödrökbe. Az üres vödrök is
 * megjelennek (0), hogy az idősor ne torzuljon. „Összes” esetén a legkorábbi
 * ponttól indul, legalább hat hónapot mutatva.
 */
export function bucketize(points: { at: string | null | undefined; value?: number }[], range: Range, now = Date.now()): Bucket[] {
  const grain = grainFor(range);
  const keyOf = (t: number) => {
    const d = dayKey(t);
    return grain === "day" ? d : grain === "week" ? weekKey(d) : monthKey(d);
  };

  let startDay: string;
  if (range.days != null) {
    startDay = dayKey(now - (range.days - 1) * DAY);
  } else {
    const times = points.map((p) => ts(p.at)).filter((t) => !Number.isNaN(t));
    const earliest = times.length ? Math.min(...times) : now;
    const sixMonths = parseKey(dayKey(now)) - 150 * DAY;
    startDay = dayKey(Math.min(earliest, sixMonths));
  }

  const keys: string[] = [];
  const endDay = dayKey(now);
  if (grain === "month") {
    let [y, m] = startDay.split("-").map(Number);
    const [ey, em] = endDay.split("-").map(Number);
    while (y < ey || (y === ey && m <= em)) {
      keys.push(`${y}-${String(m).padStart(2, "0")}`);
      m += 1;
      if (m > 12) {
        m = 1;
        y += 1;
      }
    }
  } else {
    const step = grain === "day" ? DAY : 7 * DAY;
    const first = grain === "day" ? startDay : weekKey(startDay);
    for (let t = parseKey(first); keyOfUtc(t) <= endDay; t += step) keys.push(keyOfUtc(t));
  }

  const sums = new Map(keys.map((k) => [k, 0]));
  const minT = parseKey(startDay) - DAY;
  for (const p of points) {
    const t = ts(p.at);
    if (Number.isNaN(t) || t < minT || t > now) continue;
    const k = keyOf(t);
    if (sums.has(k)) sums.set(k, sums.get(k)! + (p.value ?? 1));
  }

  return keys.map((k) => {
    const t = parseKey(k);
    if (grain === "month") return { key: k, label: fmtMonth.format(t), title: fmtMonth.format(t), value: sums.get(k)! };
    if (grain === "week") {
      const end = t + 6 * DAY;
      return { key: k, label: fmtShort.format(t), title: `${fmtFull.format(t)}–${fmtShort.format(end)}`, value: sums.get(k)! };
    }
    return { key: k, label: fmtShort.format(t), title: fmtFull.format(t), value: sums.get(k)! };
  });
}

/** Szép felső tengelyérték (1, 2, 5 × 10^n), hogy a rácsvonal kerek számra essen. */
export function niceMax(n: number) {
  if (n <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(n));
  for (const m of [1, 2, 5, 10]) if (m * p >= n) return m * p;
  return 10 * p;
}

// ---------------------------------------------------------------------------
// A bevezető feliratkozási forrásai
// ---------------------------------------------------------------------------

/** Rövid forrásnév a feliratkozás helyéből (pl. „/meditaciok#exit” → „Meditációk · kilépési ablak”). */
export function sourceLabel(src: string | null) {
  if (!src) return "Ismeretlen";
  const [path, anchor] = src.split("#");
  const page =
    path === "/"
      ? "Főoldal"
      : path.startsWith("/asanak")
      ? "Ászanák"
      : path.startsWith("/eletmod-terkep")
        ? "Életmód-térkép"
        : path.startsWith("/meditaciok")
        ? "Meditációk"
        : path.startsWith("/legzestechnikak")
          ? "Légzéstechnikák"
          : path.startsWith("/mantrak")
            ? "Mantrák"
            : path.startsWith("/tudastar")
              ? "Tudástár"
              : path.startsWith("/ingyenes")
                ? "/ingyenes"
                : path.startsWith("/blog")
                  ? "Blog"
                  : path;
  const where =
    anchor === "exit" ? "kilépési ablak" : anchor === "bevezeto" ? "lábléc" : anchor === "fent" || anchor === "lent" ? "űrlap" : (anchor ?? "");
  return where ? `${page} · ${where}` : page;
}

/** Forrás szerinti összesítés csökkenő sorrendben; a hosszú farok „Egyéb” lesz. */
export function topSources(sources: (string | null)[], limit = 6) {
  const counts = new Map<string, number>();
  for (const s of sources) {
    const page = sourceLabel(s).split(" · ")[0];
    counts.set(page, (counts.get(page) ?? 0) + 1);
  }
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  if (sorted.length <= limit) return sorted.map(([label, value]) => ({ label, value }));
  const head = sorted.slice(0, limit - 1).map(([label, value]) => ({ label, value }));
  const rest = sorted.slice(limit - 1).reduce((n, [, v]) => n + v, 0);
  return [...head, { label: "Egyéb", value: rest }];
}
