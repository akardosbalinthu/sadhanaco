import "server-only";
import { findGlossaryHits, GLOSSARY } from "@/data/glossary";
import { findResearchHits, RESEARCH } from "@/data/research";
import { ASANAS } from "@/data/asanas";
import { BREATHWORKS } from "@/data/breathwork";
import { MEDITATIONS } from "@/data/meditations";
import { MANTRAS } from "@/data/mantras";
import { MYTHS } from "@/data/myths";
import { CLASSIC_TEXTS } from "@/data/texts";
import { LIFESTYLE_PILLARS, LIFESTYLE_TOPICS, pillarById } from "@/data/lifestyle";
import { HRV_GUIDE } from "@/data/hrv-guide";
import { nameParts } from "@/lib/seo";

export type GlossaryUse = { href: string; name: string; collection: string };

function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => strings(v, out));
  return out;
}

type Doc = { text: string; use: GlossaryUse };
let docs: Doc[] | null = null;

/** A gyűjtemény-adatlapok és az életmódorvoslási lapok teljes szövege (buildkor egyszer összeállítva). */
function collectionDocs(): Doc[] {
  if (docs) return docs;
  const sources: { items: { slug: string; name: string }[]; base: string; collection: string }[] = [
    { items: ASANAS, base: "/asanak", collection: "Ászana" },
    { items: BREATHWORKS, base: "/legzestechnikak", collection: "Légzéstechnika" },
    { items: MEDITATIONS, base: "/meditaciok", collection: "Meditáció" },
    { items: MANTRAS, base: "/mantrak", collection: "Mantra" },
  ];
  docs = [
    ...sources.flatMap(({ items, base, collection }) =>
      items.map((item) => ({ text: strings(item).join("\n"), use: { href: `${base}/${item.slug}`, name: nameParts(item.name).base, collection } })),
    ),
    ...CLASSIC_TEXTS.map((t) => ({
      text: strings([t.origin, t.structure, t.reading, ...t.chapters.map((c) => c.summary)]).join("\n"),
      use: { href: `/klasszikus-szovegek/${t.slug}`, name: t.title, collection: "Klasszikus szöveg" },
    })),
    ...LIFESTYLE_PILLARS.map((p) => ({
      text: strings([p.intro, p.myths, p.yoga]).join("\n"),
      use: { href: `/eletmodorvoslas/${p.slug}`, name: p.name, collection: "Életmódorvoslás" },
    })),
    ...LIFESTYLE_TOPICS.map((t) => ({
      text: strings([t.short, t.body, t.steps, t.help ?? ""]).join("\n"),
      use: { href: `/eletmodorvoslas/${pillarById(t.pillar).slug}/${t.slug}`, name: t.title, collection: "Életmódorvoslás" },
    })),
    {
      text: HRV_GUIDE.map((s) => s.body).join("\n"),
      use: { href: "/tudastar/hrv-meres", name: "HRV-mérés okosórával és gyűrűvel", collection: "Útmutató" },
    },
    ...MYTHS.map((m) => ({
      text: [m.short, m.body].join("\n"),
      use: { href: `/tevhitek/${m.slug}`, name: m.claim, collection: "Tévhitek" },
    })),
  ];
  return docs;
}

function usage(slugs: string[], hits: (text: string) => { slug: string }[]): Map<string, GlossaryUse[]> {
  const map = new Map<string, GlossaryUse[]>(slugs.map((s) => [s, []]));
  for (const d of collectionDocs()) {
    for (const slug of new Set(hits(d.text).map((h) => h.slug))) map.get(slug)?.push(d.use);
  }
  return map;
}

let glossaryCache: Map<string, GlossaryUse[]> | null = null;
let researchCache: Map<string, GlossaryUse[]> | null = null;

/** Melyik adatlap szövegében fordul elő az egyes fogalom (az automatikus linkelés mintáival). */
export function glossaryUsage(): Map<string, GlossaryUse[]> {
  return (glossaryCache ??= usage(GLOSSARY.map((g) => g.slug), findGlossaryHits));
}

/** Melyik adatlap idézi az egyes kutatást (a szöveges hivatkozás mintájával). */
export function researchUsage(): Map<string, GlossaryUse[]> {
  return (researchCache ??= usage(RESEARCH.map((r) => r.slug), findResearchHits));
}
