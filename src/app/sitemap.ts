import type { MetadataRoute } from "next";
import { resolvedSiteUrl } from "@/lib/site";
import { createPublicClient } from "@/lib/supabase/public";
import { MEDITATIONS } from "@/data/meditations";
import { BREATHWORKS } from "@/data/breathwork";
import { ASANAS } from "@/data/asanas";
import { MANTRAS } from "@/data/mantras";
import { GLOSSARY } from "@/data/glossary";
import { LIFESTYLE_PILLARS, LIFESTYLE_TOPICS, pillarById } from "@/data/lifestyle";
import { MYTHS } from "@/data/myths";
import { CLASSIC_TEXTS } from "@/data/texts";
import { RESEARCH } from "@/data/research";
import { trainingPath } from "@/lib/training-path";
import { REVISIONS } from "@/data/revisions";

/**
 * A nyilvános, keresőben megjelenő oldalak. A lastModified az oldal utolsó lényeges tartalmi változása.
 * A Tudástár gyűjteményeinél és segédoldalainál a dátum a `REVISIONS` listából jön (`revisedOn`), így egy helyen kell
 * frissíteni (audit, 2026. december 14.); az itt álló dátum csak a többi oldalra vonatkozik, és a módosítással együtt írandó át.
 */
const PAGES: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  lastModified: string;
}[] = [
  { path: "/", priority: 1, changeFrequency: "weekly", lastModified: "2026-12-14" },
  { path: "/ingyenes", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-12" },
  { path: "/elo-esemenyek", priority: 0.8, changeFrequency: "weekly", lastModified: "2026-12-14" },
  { path: "/upaya-tarsasag", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-14" },
  { path: "/ut", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-14" },
  { path: "/rolam", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-14" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly", lastModified: "2026-12-08" },
  { path: "/tudastar", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-14" },
  { path: "/tudastar/modszertan", priority: 0.5, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/tudastar/ules", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/tudastar/napi-osszeallitas", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/tudastar/bizonyitekterkep", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/tudastar/segitseg", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/tudastar/jogastilusok", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/tudastar/hagyomanyok", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/tudastar/ki-kicsoda", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/tudastar/olvasolista", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/tudastar/meroeszkozok", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/tudastar/hrv-meres", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/tudastar/oktatovalasztas", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/tudastar/idovonal", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/fogalomtar", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/kutatastar", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/eletmodorvoslas", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/eletmodorvoslas/ajanlasok", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/tevhitek", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/klasszikus-szovegek", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/asanak", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/asanak/csoportok", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/asanak/tervezo", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-10" },
  { path: "/eletmod-terkep", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/legzestechnikak", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/legzestechnikak/iranyzatok", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/meditaciok", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/meditaciok/hagyomanyok", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/mantrak", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/mantrak/hagyomanyok", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/kapcsolat", priority: 0.5, changeFrequency: "yearly", lastModified: "2026-12-14" },
  { path: "/sajto", priority: 0.4, changeFrequency: "yearly", lastModified: "2026-12-14" },
  { path: "/aszf", priority: 0.2, changeFrequency: "yearly", lastModified: "2026-12-12" },
  { path: "/adatkezeles", priority: 0.2, changeFrequency: "yearly", lastModified: "2026-12-14" },
  { path: "/impresszum", priority: 0.2, changeFrequency: "yearly", lastModified: "2026-12-14" },
];

// Óránként frissül, hogy az új Meditációs Estek is bekerüljenek.
export const revalidate = 3600;

/** A gyűjtemény vagy Tudástár-oldal utolsó tartalmi átdolgozása: a leghosszabb illeszkedő `REVISIONS`-útvonal dátuma. */
function revisedOn(path: string): string | undefined {
  return REVISIONS.filter((r) => path === r.href || path.startsWith(`${r.href}/`)).sort((a, b) => b.href.length - a.href.length)[0]?.date;
}

/** A rögzített és a `REVISIONS` szerinti dátum közül a későbbi. */
function latest(...dates: (string | undefined)[]): string {
  return dates.filter((d): d is string => Boolean(d)).sort().at(-1)!;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = resolvedSiteUrl().replace(/\/$/, "");
  const pages: MetadataRoute.Sitemap = PAGES.map((p) => ({
    url: p.path === "/" ? `${base}/` : `${base}${p.path}`,
    lastModified: latest(p.lastModified, revisedOn(p.path)),
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));

  // A meghirdetett Meditációs Estek saját oldalai (Event strukturált adattal). Hiba esetén a lista nélkül is működik.
  let events: MetadataRoute.Sitemap = [];
  try {
    const { data } = await createPublicClient().rpc("public_open_evenings");
    events = (data ?? []).map((e) => ({ url: `${base}/nyilt-estek/${e.id}`, changeFrequency: "weekly" as const, priority: 0.6 }));
    // Az egynapos tréningek saját oldalai.
    const { data: trainings } = await createPublicClient().rpc("public_trainings");
    events.push(...(trainings ?? []).map((t) => ({ url: `${base}${trainingPath(t.id)}`, changeFrequency: "weekly" as const, priority: 0.8 })));
  } catch {
    events = [];
  }
  // A közzétett blogbejegyzések.
  let posts: MetadataRoute.Sitemap = [];
  try {
    const { data } = await createPublicClient().from("blog_posts").select("slug, updated_at").order("published_at", { ascending: false });
    posts = (data ?? []).map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.updated_at, changeFrequency: "monthly" as const, priority: 0.6 }));
    // A bloglista dátuma a legutóbb módosított bejegyzésé (audit, 3. kör), ha az későbbi a rögzítettnél.
    const latest = (data ?? []).map((p) => p.updated_at).sort().at(-1);
    const blogRow = pages.find((r) => r.url === `${base}/blog`);
    if (blogRow && latest && new Date(latest) > new Date(blogRow.lastModified as string)) blogRow.lastModified = latest;
  } catch {
    posts = [];
  }
  // A Meditációk Gyűjteménye adatlapjai (statikusak).
  const meditations: MetadataRoute.Sitemap = MEDITATIONS.map((m) => ({
    url: `${base}/meditaciok/${m.slug}`,
    lastModified: revisedOn("/meditaciok"),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));
  const asanas: MetadataRoute.Sitemap = ASANAS.map((a) => ({
    url: `${base}/asanak/${a.slug}`,
    lastModified: revisedOn("/asanak"),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));
  const breathworks: MetadataRoute.Sitemap = BREATHWORKS.map((b) => ({
    url: `${base}/legzestechnikak/${b.slug}`,
    lastModified: revisedOn("/legzestechnikak"),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));
  const mantras: MetadataRoute.Sitemap = MANTRAS.map((m) => ({
    url: `${base}/mantrak/${m.slug}`,
    lastModified: revisedOn("/mantrak"),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));
  const glossary: MetadataRoute.Sitemap = GLOSSARY.map((g) => ({
    url: `${base}/fogalomtar/${g.slug}`,
    lastModified: revisedOn("/fogalomtar"),
    changeFrequency: "yearly" as const,
    priority: 0.4,
  }));
  const research: MetadataRoute.Sitemap = RESEARCH.map((r) => ({
    url: `${base}/kutatastar/${r.slug}`,
    lastModified: revisedOn("/kutatastar"),
    changeFrequency: "yearly" as const,
    priority: 0.4,
  }));
  const lifestyle: MetadataRoute.Sitemap = [
    ...LIFESTYLE_PILLARS.map((p) => `/eletmodorvoslas/${p.slug}`),
    ...LIFESTYLE_TOPICS.map((t) => `/eletmodorvoslas/${pillarById(t.pillar).slug}/${t.slug}`),
    ...MYTHS.map((m) => `/tevhitek/${m.slug}`),
    ...CLASSIC_TEXTS.map((t) => `/klasszikus-szovegek/${t.slug}`),
  ].map((path) => ({ url: `${base}${path}`, lastModified: revisedOn(path) ?? "2026-12-13", changeFrequency: "yearly" as const, priority: 0.5 }));
  return [...pages, ...posts, ...asanas, ...breathworks, ...meditations, ...mantras, ...glossary, ...research, ...lifestyle, ...events];
}
