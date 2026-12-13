import type { Asana, AsanaCard, AsanaLevelId, Difficulty } from "@/types/asana";
import type { PlanAsana } from "@/lib/asana-planner";
import { normalizeSearch } from "@/data/breathwork";
import { allo } from "./allo";
import { ulo } from "./ulo";
import { tamasz } from "./tamasz";
import { fekvo } from "./fekvo";
import { allo2 } from "./allo2";
import { klasszikus } from "./klasszikus";
import { astanga } from "./astanga";
import { modern } from "./modern";
import { halado } from "./halado";
import { sequencesOf, stylesOf } from "./styles";
import { COMMON_NAMES } from "./common";
import { BREATH_GAZE } from "./breath-gaze";

/** A teljes gyűjtemény, sorszám szerint. */
export const ASANAS: Asana[] = [...allo, ...ulo, ...tamasz, ...fekvo, ...allo2, ...klasszikus, ...astanga, ...modern, ...halado]
  .map((a) => (COMMON_NAMES[a.slug] ? { ...a, common: COMMON_NAMES[a.slug] } : a))
  .map((a) => {
    const bg = BREATH_GAZE[a.slug];
    if (!bg) return a;
    const [entry, drishti, note] = bg;
    return { ...a, practice: { entry, exit: entry === "be" ? ("ki" as const) : ("be" as const), drishti, note } };
  })
  .sort((a, b) => a.number - b.number);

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
    common: a.common,
    international: a.international,
    category: a.category,
    difficulty: a.difficulty,
    level: asanaLevelOf(a.difficulty),
    styles: stylesOf(a),
    sequences: sequencesOf(a.slug),
    goals: a.goals,
    areas: a.areas,
    summary: a.summary,
    pose: a.pose,
    cautionLevel: a.contraindications.level,
    risks: a.contraindications.risks,
    search: normalizeSearch([a.name, ...(a.common ?? []), a.original, a.international, ...a.synonyms, a.summary, ...a.history.texts, ...a.indications].join(" ")),
  };
}

/** Az ászana változatai (amelyeknek ez az alapformája). */
export function variantsOf(slug: string): Asana[] {
  return ASANAS.filter((a) => a.variantOf === slug);
}

/** A gyakorlástervező könnyített adatai (a kliensnek kulcspontok nélkül). */
export function planAsanas(withKeyPoints: boolean): PlanAsana[] {
  return ASANAS.map((a) => ({
    slug: a.slug,
    name: a.name,
    common: a.common,
    category: a.category,
    difficulty: a.difficulty,
    goals: a.goals,
    areas: a.areas,
    risks: a.contraindications.risks,
    caution: a.contraindications.level,
    pose: a.pose,
    keyPoints: withKeyPoints ? a.form.keyPoints : [],
    practice: withKeyPoints ? a.practice : undefined,
  }));
}
