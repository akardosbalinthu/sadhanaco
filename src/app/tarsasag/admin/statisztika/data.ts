import "server-only";
import { EMPTY_STATS, type Period, type SiteStats } from "@/lib/admin-stats";
import type { requireAdmin } from "@/lib/admin";

type Db = Awaited<ReturnType<typeof requireAdmin>>["supabase"];

/** A weboldal statisztikája egy időszakra (admin_site_stats); hiba esetén üres, hogy az oldal akkor is megjelenjen. */
export async function siteStats(db: Db, from: string, to: string, filter: { path?: string; prefix?: string } = {}) {
  const { data, error } = await db.rpc("admin_site_stats", {
    p_from: from,
    p_to: to,
    p_path: filter.path ?? null,
    p_prefix: filter.prefix ?? null,
  });
  return { stats: { ...EMPTY_STATS, ...((data as unknown as Partial<SiteStats>) ?? {}) } as SiteStats, failed: Boolean(error) };
}

/** Az időszak és az előző, ugyanolyan hosszú időszak statisztikája együtt. */
export async function siteStatsWithPrev(db: Db, p: Period, filter: { path?: string; prefix?: string } = {}) {
  const [now, prev] = await Promise.all([siteStats(db, p.from, p.to, filter), siteStats(db, p.prevFrom, p.prevTo, filter)]);
  return { now: now.stats, prev: prev.stats, failed: now.failed };
}

/** Egy esemény címkéi (pl. kimenő linkek, keresett szavak) a statisztikából. */
export const labelsOf = (s: SiteStats, name: string) =>
  s.event_labels.filter((e) => e.name === name).map((e) => ({ k: e.label, n: e.n }));

/** A napi sor kiegészítése az üres napokkal. */
export function fillDays(days: string[], daily: SiteStats["daily"]) {
  const m = new Map(daily.map((d) => [d.d, d]));
  return days.map((d) => {
    const r = m.get(d);
    return { d, values: { visitors: r?.visitors ?? 0, sessions: r?.sessions ?? 0, views: r?.views ?? 0 } };
  });
}
