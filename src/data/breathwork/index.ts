import type { BreathCard, BreathLevelId, Breathwork, Difficulty } from "@/types/breathwork";
import { hatha } from "./hatha";
import { kundalini } from "./kundalini";
import { tibeti } from "./tibeti";
import { taoista } from "./taoista";
import { szufi } from "./szufi";
import { klinikai } from "./klinikai";
import { szomatikus } from "./szomatikus";
import { katarzis } from "./katarzis";
import { sport } from "./sport";

/** A teljes gyűjtemény, sorszám szerint. */
export const BREATHWORKS: Breathwork[] = [...hatha, ...kundalini, ...tibeti, ...taoista, ...szufi, ...klinikai, ...szomatikus, ...katarzis, ...sport].sort(
  (a, b) => a.number - b.number,
);

const BY_SLUG = new Map(BREATHWORKS.map((b) => [b.slug, b]));

export function getBreathwork(slug: string): Breathwork | undefined {
  return BY_SLUG.get(slug);
}

/** Kisbetűs, ékezet és diakritika nélküli alak a kereséshez. */
export function normalizeSearch(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function levelOf(d: Difficulty): BreathLevelId {
  return d <= 2 ? "kezdo" : d === 3 ? "kozephalado" : "halado";
}

export { cycleSeconds, describeSteps, formatSeconds } from "./format";

export function toCard(b: Breathwork): BreathCard {
  return {
    slug: b.slug,
    number: b.number,
    name: b.name,
    international: b.international,
    school: b.school,
    effects: b.effects,
    difficulty: b.difficulty,
    level: levelOf(b.difficulty),
    goals: b.goals,
    states: b.states,
    summary: b.summary,
    originalText: b.original.text,
    ratio: b.rhythm.ratio,
    steps: b.rhythm.steps,
    rate: b.rhythm.rate,
    cautionLevel: b.contraindications.level,
    risks: b.contraindications.risks,
    search: normalizeSearch(
      [b.name, b.original.text, b.international, ...b.synonyms, b.lineage, b.summary, ...b.history.figures, ...b.history.texts, ...b.indications].join(" "),
    ),
  };
}
