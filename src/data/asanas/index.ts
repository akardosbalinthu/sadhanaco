import type { Asana, AsanaCard, AsanaLevelId, Difficulty } from "@/types/asana";
import { normalizeSearch } from "@/data/breathwork";
import { allo } from "./allo";
import { ulo } from "./ulo";
import { tamasz } from "./tamasz";
import { fekvo } from "./fekvo";

/** A teljes gyűjtemény, sorszám szerint. */
export const ASANAS: Asana[] = [...allo, ...ulo, ...tamasz, ...fekvo].sort((a, b) => a.number - b.number);

const BY_SLUG = new Map(ASANAS.map((a) => [a.slug, a]));

export function getAsana(slug: string): Asana | undefined {
  return BY_SLUG.get(slug);
}

export function asanaLevelOf(d: Difficulty): AsanaLevelId {
  return d <= 2 ? "kezdo" : d === 3 ? "kozephalado" : "halado";
}

export function toAsanaCard(a: Asana): AsanaCard {
  return {
    slug: a.slug,
    number: a.number,
    name: a.name,
    international: a.international,
    category: a.category,
    difficulty: a.difficulty,
    level: asanaLevelOf(a.difficulty),
    goals: a.goals,
    areas: a.areas,
    summary: a.summary,
    pose: a.pose,
    cautionLevel: a.contraindications.level,
    risks: a.contraindications.risks,
    search: normalizeSearch([a.name, a.original, a.international, ...a.synonyms, a.summary, ...a.history.texts, ...a.indications].join(" ")),
  };
}
