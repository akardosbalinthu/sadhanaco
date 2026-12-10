import "server-only";
import { MEDITATIONS, normalizeSearch } from "@/data/meditations";
import { TRADITIONS } from "@/data/meditations/taxonomy";
import { BREATHWORKS } from "@/data/breathwork";
import { SCHOOLS } from "@/data/breathwork/taxonomy";
import { MANTRAS } from "@/data/mantras";
import { ASANAS } from "@/data/asanas";
import { CATEGORIES as ASANA_CATEGORIES } from "@/data/asanas/taxonomy";
import { TRADITIONS as MANTRA_TRADITIONS } from "@/data/mantras/taxonomy";
import type { KnowledgeItem } from "@/lib/knowledge-search";

/** A négy enciklopédia keresőindexe (a Tudástár keresője és a fejléc keresője közösen használja). */
export function knowledgeItems(): KnowledgeItem[] {
  return [
  ...ASANAS.map((a) => ({
    kind: "a" as const,
    slug: a.slug,
    name: a.name,
    international: a.common ? `${a.common.join(", ")} · ${a.international}` : a.international,
    group: ASANA_CATEGORIES[a.category].short,
    search: normalizeSearch([a.name, ...(a.common ?? []), a.original, a.international, ...a.synonyms, ASANA_CATEGORIES[a.category].label].join(" ")),
  })),
  ...BREATHWORKS.map((b) => ({
    kind: "b" as const,
    slug: b.slug,
    name: b.name,
    international: b.international,
    group: SCHOOLS[b.school].short,
    search: normalizeSearch([b.name, b.original.text, b.international, ...b.synonyms, b.lineage, SCHOOLS[b.school].label].join(" ")),
  })),
  ...MEDITATIONS.map((m) => ({
    kind: "m" as const,
    slug: m.slug,
    name: m.name,
    international: m.international,
    group: TRADITIONS[m.tradition].short,
    search: normalizeSearch([m.name, m.original.text, m.international, m.lineage, TRADITIONS[m.tradition].label].join(" ")),
  })),
  ...MANTRAS.map((m) => ({
    kind: "t" as const,
    slug: m.slug,
    name: m.name,
    international: m.international,
    group: MANTRA_TRADITIONS[m.tradition].short,
    search: normalizeSearch([m.name, m.original.text, m.international, ...m.synonyms, m.lineage, MANTRA_TRADITIONS[m.tradition].label].join(" ")),
  })),
  ];
}
