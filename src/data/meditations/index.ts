import type { Difficulty, LevelId, Meditation, MeditationCard } from "@/types/meditation";
import { theravada } from "./theravada";
import { mahajanaZen } from "./mahajana-zen";
import { tibeti } from "./tibeti";
import { bon } from "./bon";
import { hinduJoga } from "./hindu-joga";
import { dzsain } from "./dzsain";
import { szikh } from "./szikh";
import { osho } from "./osho";
import { taoista } from "./taoista";
import { szufi } from "./szufi";
import { kereszteny } from "./kereszteny";
import { kabbala } from "./kabbala";
import { szekularis } from "./szekularis";

/** A teljes gyűjtemény, sorszám szerint. */
export const MEDITATIONS: Meditation[] = [
  ...theravada,
  ...mahajanaZen,
  ...tibeti,
  ...bon,
  ...hinduJoga,
  ...dzsain,
  ...szikh,
  ...osho,
  ...taoista,
  ...szufi,
  ...kereszteny,
  ...kabbala,
  ...szekularis,
].sort((a, b) => a.number - b.number);

const BY_SLUG = new Map(MEDITATIONS.map((m) => [m.slug, m]));

export function getMeditation(slug: string): Meditation | undefined {
  return BY_SLUG.get(slug);
}

/** Kisbetűs, ékezet nélküli alak a kereséshez (a páli, szanszkrit diakritikákat is lecsupaszítja). */
export function normalizeSearch(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/** A háromfokozatú szint az 1–5-ös nehézségből: 1–2 kezdő, 3 középhaladó, 4–5 haladó. */
export function levelOf(d: Difficulty): LevelId {
  return d <= 2 ? "kezdo" : d === 3 ? "kozephalado" : "halado";
}

/** A kliensoldali kereső könnyített adata: a teljes adatlap nem kerül a böngészőbe. */
export function toCard(m: Meditation): MeditationCard {
  return {
    slug: m.slug,
    number: m.number,
    name: m.name,
    international: m.international,
    tradition: m.tradition,
    lineage: m.lineage,
    categories: m.categories,
    difficulty: m.difficulty,
    level: levelOf(m.difficulty),
    requiresInitiation: m.requiresInitiation,
    intense: m.intense,
    goals: m.goals,
    states: m.states,
    summary: m.summary,
    originalText: m.original.text,
    cautionLevel: m.contraindications.level,
    search: normalizeSearch(
      [m.name, m.original.text, m.international, m.lineage, m.summary, ...m.history.figures, ...m.history.texts, ...m.indications].join(" "),
    ),
  };
}
