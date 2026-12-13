import "server-only";
import { findGlossaryHits, GLOSSARY } from "@/data/glossary";
import { ASANAS } from "@/data/asanas";
import { BREATHWORKS } from "@/data/breathwork";
import { MEDITATIONS } from "@/data/meditations";
import { MANTRAS } from "@/data/mantras";
import { nameParts } from "@/lib/seo";

export type GlossaryUse = { href: string; name: string; collection: string };

function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => strings(v, out));
  return out;
}

let cache: Map<string, GlossaryUse[]> | null = null;

/** Melyik adatlap szövegében fordul elő az egyes fogalom (buildkor egyszer számolva, az automatikus linkelés mintáival). */
export function glossaryUsage(): Map<string, GlossaryUse[]> {
  if (cache) return cache;
  const map = new Map<string, GlossaryUse[]>(GLOSSARY.map((g) => [g.slug, []]));
  const sources: { items: { slug: string; name: string }[]; base: string; collection: string }[] = [
    { items: ASANAS, base: "/asanak", collection: "Ászana" },
    { items: BREATHWORKS, base: "/legzestechnikak", collection: "Légzéstechnika" },
    { items: MEDITATIONS, base: "/meditaciok", collection: "Meditáció" },
    { items: MANTRAS, base: "/mantrak", collection: "Mantra" },
  ];
  for (const { items, base, collection } of sources) {
    for (const item of items) {
      const text = strings(item).join("\n");
      const found = new Set(findGlossaryHits(text).map((h) => h.slug));
      for (const slug of found) map.get(slug)?.push({ href: `${base}/${item.slug}`, name: nameParts(item.name).base, collection });
    }
  }
  cache = map;
  return map;
}
