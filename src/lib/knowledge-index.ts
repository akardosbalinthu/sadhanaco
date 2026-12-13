import "server-only";
import { MEDITATIONS, normalizeSearch } from "@/data/meditations";
import { TRADITIONS } from "@/data/meditations/taxonomy";
import { BREATHWORKS } from "@/data/breathwork";
import { SCHOOLS } from "@/data/breathwork/taxonomy";
import { MANTRAS } from "@/data/mantras";
import { ASANAS } from "@/data/asanas";
import { CATEGORIES as ASANA_CATEGORIES } from "@/data/asanas/taxonomy";
import { TRADITIONS as MANTRA_TRADITIONS } from "@/data/mantras/taxonomy";
import { SEATING_MODES, SEATING_PROPS } from "@/data/seating";
import { GLOSSARY, GLOSSARY_CATEGORIES } from "@/data/glossary";
import { RESEARCH, STUDY_TYPES, citationLabel } from "@/data/research";
import { LIFESTYLE_PILLARS, LIFESTYLE_TOPICS, pillarById } from "@/data/lifestyle";
import { MYTHS, MYTH_CATEGORIES, MYTH_VERDICTS } from "@/data/myths";
import { MUDRAS, MUDRA_KINDS } from "@/data/mudras";
import { CLASSIC_TEXTS, TEXT_TRADITIONS } from "@/data/texts";
import type { KnowledgeItem } from "@/lib/knowledge-search";

/** A Tudástár keresőindexe: a négy enciklopédia és a segédoldalak tételei (a Tudástár keresője és a fejléc keresője közösen használja). */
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
  ...GLOSSARY.map((g) => ({
    kind: "f" as const,
    slug: g.slug,
    name: g.term,
    international: g.original ?? g.synonyms[0] ?? "",
    group: GLOSSARY_CATEGORIES[g.category].label,
    search: normalizeSearch([g.term, g.original ?? "", ...g.synonyms].join(" ")),
  })),
  ...RESEARCH.map((r) => ({
    kind: "k" as const,
    slug: r.slug,
    name: citationLabel(r),
    international: r.title,
    group: STUDY_TYPES[r.type].label,
    search: normalizeSearch([r.authors, String(r.year), r.title, r.journal].join(" ")),
  })),
  ...LIFESTYLE_PILLARS.map((p) => ({
    kind: "e" as const,
    slug: p.slug,
    name: p.name,
    international: "Az életmódorvoslás pillére",
    group: "Pillér",
    search: normalizeSearch([p.name, p.tagline, "életmódorvoslás életmód"].join(" ")),
  })),
  ...LIFESTYLE_TOPICS.map((t) => ({
    kind: "e" as const,
    slug: t.slug,
    href: `/eletmodorvoslas/${pillarById(t.pillar).slug}/${t.slug}`,
    name: t.title,
    international: pillarById(t.pillar).name,
    group: pillarById(t.pillar).name,
    search: normalizeSearch([t.title, pillarById(t.pillar).name, "életmódorvoslás"].join(" ")),
  })),
  ...MUDRAS.map((m) => ({
    kind: "d" as const,
    slug: m.slug,
    name: m.name,
    international: m.international,
    group: MUDRA_KINDS[m.kind].label,
    search: normalizeSearch([m.name, m.original.text, m.international, ...m.synonyms, "mudra bandha"].join(" ")),
  })),
  ...CLASSIC_TEXTS.map((t) => ({
    kind: "s" as const,
    slug: t.slug,
    name: t.title,
    international: t.international,
    group: TEXT_TRADITIONS[t.tradition].label,
    search: normalizeSearch([t.title, t.original.text, t.international, t.author, "klasszikus szöveg"].join(" ")),
  })),
  ...MYTHS.map((m) => ({
    kind: "h" as const,
    slug: m.slug,
    name: `Igaz-e, hogy ${m.claim.charAt(0).toLowerCase()}${m.claim.slice(1)}?`,
    international: MYTH_VERDICTS[m.verdict].label,
    group: MYTH_CATEGORIES[m.category],
    search: normalizeSearch([m.claim, "tévhit igaz-e", MYTH_CATEGORIES[m.category]].join(" ")),
  })),
  ...SEATING_MODES.map((m) => ({
    kind: "u" as const,
    slug: m.slug,
    href: `/tudastar/ules#${m.slug}`,
    name: m.name,
    international: m.synonyms[0] ?? "",
    group: "Ülésmód",
    search: normalizeSearch([m.name, ...m.synonyms, "ülés ülésmód"].join(" ")),
  })),
  ...SEATING_PROPS.map((p) => ({
    kind: "u" as const,
    slug: p.slug,
    href: `/tudastar/ules#${p.slug}`,
    name: p.name,
    international: p.synonyms[0] ?? "",
    group: "Kellék",
    search: normalizeSearch([p.name, ...p.synonyms, "kellék"].join(" ")),
  })),
  ];
}
