import type { BreathCard, BreathLevelId, Breathwork, Difficulty, RhythmStep } from "@/types/breathwork";
import { hatha } from "./hatha";
import { kundalini } from "./kundalini";
import { tibeti } from "./tibeti";
import { taoista } from "./taoista";
import { klinikai } from "./klinikai";
import { szomatikus } from "./szomatikus";
import { katarzis } from "./katarzis";
import { sport } from "./sport";
import { PHASES } from "./taxonomy";

/** A teljes gyűjtemény, sorszám szerint. */
export const BREATHWORKS: Breathwork[] = [...hatha, ...kundalini, ...tibeti, ...taoista, ...klinikai, ...szomatikus, ...katarzis, ...sport].sort(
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

/** Másodperc szép magyar alakban: 5,5 mp. */
export function formatSeconds(s: number): string {
  return `${String(Math.round(s * 10) / 10).replace(".", ",")} mp`;
}

/** „Belégzés: 4 mp | Tartás: 4 mp | Kilégzés: 4 mp | Tartás: 4 mp” */
export function describeSteps(steps: RhythmStep[]): string {
  return steps.map((s) => `${s.label ?? PHASES[s.kind].label}: ${formatSeconds(s.seconds)}`).join(" | ");
}

export function cycleSeconds(steps: RhythmStep[]): number {
  return steps.reduce((sum, s) => sum + s.seconds, 0);
}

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
