import type { Mantra, MantraCard } from "@/types/mantra";
import { vedikus } from "./vedikus";
import { joga } from "./joga";
import { hindu } from "./hindu";
import { vaisnava } from "./vaisnava";
import { szikh } from "./szikh";
import { dzsain } from "./dzsain";
import { theravada } from "./theravada";
import { tibeti } from "./tibeti";
import { keletazsiai } from "./keletazsiai";

/** A teljes gyűjtemény, sorszám szerint. */
export const MANTRAS: Mantra[] = [...vedikus, ...joga, ...hindu, ...vaisnava, ...szikh, ...dzsain, ...theravada, ...tibeti, ...keletazsiai].sort(
  (a, b) => a.number - b.number,
);

const BY_SLUG = new Map(MANTRAS.map((m) => [m.slug, m]));

export function getMantra(slug: string): Mantra | undefined {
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

export function toCard(m: Mantra): MantraCard {
  return {
    slug: m.slug,
    number: m.number,
    name: m.name,
    international: m.international,
    tradition: m.tradition,
    forms: m.forms,
    modes: m.modes,
    goals: m.goals,
    states: m.states,
    difficulty: m.difficulty,
    summary: m.summary,
    originalText: m.original.text,
    search: normalizeSearch(
      [m.name, m.original.text, m.international, ...m.synonyms, m.lineage, m.summary, m.text.translation, ...m.history.figures, ...m.history.texts].join(" "),
    ),
  };
}
