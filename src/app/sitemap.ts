import type { MetadataRoute } from "next";
import { resolvedSiteUrl } from "@/lib/site";
import { createPublicClient } from "@/lib/supabase/public";
import { MEDITATIONS } from "@/data/meditations";
import { BREATHWORKS } from "@/data/breathwork";
import { MANTRAS } from "@/data/mantras";

/** A nyilvános, keresőben megjelenő oldalak. A lastModified az oldal utolsó lényeges tartalmi változása. */
const PAGES: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  lastModified: string;
}[] = [
  { path: "/", priority: 1, changeFrequency: "weekly", lastModified: "2026-12-07" },
  { path: "/ingyenes", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-07" },
  { path: "/nyilt-estek", priority: 0.8, changeFrequency: "weekly", lastModified: "2026-12-07" },
  { path: "/rolam", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-07" },
  { path: "/tudastar", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-07" },
  { path: "/legzestechnikak", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-07" },
  { path: "/legzestechnikak/iranyzatok", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-07" },
  { path: "/meditaciok", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-07" },
  { path: "/meditaciok/hagyomanyok", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-07" },
  { path: "/mantrak", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-07" },
  { path: "/mantrak/hagyomanyok", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-07" },
  { path: "/aszf", priority: 0.2, changeFrequency: "yearly", lastModified: "2026-12-04" },
  { path: "/adatkezeles", priority: 0.2, changeFrequency: "yearly", lastModified: "2026-12-07" },
  { path: "/impresszum", priority: 0.2, changeFrequency: "yearly", lastModified: "2026-11-25" },
];

// Óránként frissül, hogy az új Nyílt Estek is bekerüljenek.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = resolvedSiteUrl().replace(/\/$/, "");
  const pages: MetadataRoute.Sitemap = PAGES.map((p) => ({
    url: p.path === "/" ? `${base}/` : `${base}${p.path}`,
    lastModified: p.lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));

  // A meghirdetett Nyílt Estek saját oldalai (Event strukturált adattal). Hiba esetén a lista nélkül is működik.
  let events: MetadataRoute.Sitemap = [];
  try {
    const { data } = await createPublicClient().rpc("public_open_evenings");
    events = (data ?? []).map((e) => ({ url: `${base}/nyilt-estek/${e.id}`, changeFrequency: "weekly" as const, priority: 0.6 }));
  } catch {
    events = [];
  }
  // A Világ Meditációs Enciklopédiája adatlapjai (statikusak).
  const meditations: MetadataRoute.Sitemap = MEDITATIONS.map((m) => ({
    url: `${base}/meditaciok/${m.slug}`,
    lastModified: "2026-12-07",
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));
  const breathworks: MetadataRoute.Sitemap = BREATHWORKS.map((b) => ({
    url: `${base}/legzestechnikak/${b.slug}`,
    lastModified: "2026-12-07",
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));
  const mantras: MetadataRoute.Sitemap = MANTRAS.map((m) => ({
    url: `${base}/mantrak/${m.slug}`,
    lastModified: "2026-12-07",
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));
  return [...pages, ...breathworks, ...meditations, ...mantras, ...events];
}
