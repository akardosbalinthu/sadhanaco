/**
 * A Kutatástár (2026. december 13.): az adatlapokon idézett kutatások, azonosítva.
 * Ellenőrzés: npx tsx scripts/check-research.ts
 */
import type { ResearchEntry, ResearchTopic, StudyType } from "@/types/research";
import { RESEARCH_LEGZES } from "./legzes";
import { RESEARCH_MEDITACIO } from "./meditacio";
import { RESEARCH_EGYEB } from "./egyeb";
import { RESEARCH_ELETMOD } from "./eletmod";

export const RESEARCH: ResearchEntry[] = [...RESEARCH_LEGZES, ...RESEARCH_MEDITACIO, ...RESEARCH_EGYEB, ...RESEARCH_ELETMOD];

export const STUDY_TYPES: Record<StudyType, { label: string; description: string }> = {
  metaanalizis: { label: "Metaanalízis", description: "Több vizsgálat eredményeinek statisztikai összesítése." },
  szisztematikus: { label: "Szisztematikus áttekintés", description: "Előre rögzített módszerrel összegyűjtött és értékelt vizsgálatok, statisztikai összesítés nélkül vagy azzal együtt." },
  rct: { label: "Randomizált kontrollált vizsgálat", description: "A résztvevőket véletlenszerűen osztják be a vizsgált és a kontrollcsoportba." },
  kontrollalt: { label: "Kontrollált vizsgálat", description: "Van összehasonlító csoport, de a beosztás nem véletlenszerű." },
  kiserleti: { label: "Élettani kísérlet", description: "Mérés kontrollált laboratóriumi helyzetben, többnyire kis létszámmal, rövid hatásokra." },
  megfigyeleses: { label: "Megfigyeléses vizsgálat", description: "A résztvevőket beavatkozás nélkül vagy kontrollcsoport nélkül követik; ok-okozati következtetésre nem alkalmas." },
  esettanulmany: { label: "Esettanulmány", description: "Egy vagy néhány személy részletes leírása." },
  kvalitativ: { label: "Kvalitatív vizsgálat", description: "Interjúkon, beszámolókon alapuló feltáró vizsgálat." },
  attekintes: { label: "Áttekintés", description: "Szakirodalmi összefoglaló vagy elméleti tanulmány, saját mérés nélkül." },
};

export const RESEARCH_TOPICS: Record<ResearchTopic, string> = {
  legzes: "Légzés",
  meditacio: "Meditáció és mindfulness",
  hang: "Hang, mantra és ének",
  mozgas: "Mozgás és testhelyzet",
  elettan: "Élettan és biztonság",
  eletmod: "Életmódorvoslás",
};

export const RESEARCH_TOPIC_ORDER: ResearchTopic[] = ["legzes", "meditacio", "hang", "mozgas", "elettan", "eletmod"];

const bySlug = new Map(RESEARCH.map((r) => [r.slug, r]));

export function getResearch(slug: string): ResearchEntry | undefined {
  return bySlug.get(slug);
}

/** „Goyal és mtsai (2014)” */
export function citationLabel(r: ResearchEntry): string {
  return `${r.authors} (${r.year})`;
}

const regexCache = new Map<string, RegExp>();

/**
 * A szöveges hivatkozás mintája. Két alak:
 * 1. közvetlen: szerzőnév, opcionális társszerzők („és mtsai”, „és Pickkers”, „Hölzel és Posner”), majd az évszám
 *    zárójelben, vessző után vagy szóközzel (ragozva is: „2014-ben”, „2024-es”); ilyenkor a név és az év együtt linkelődik;
 * 2. távoli: az évszám előtt folyóiratnév vagy másik évszám áll („(2013, Cerebral Cortex; 2014, …”, „2010 és 2018”),
 *    vagy forráslista-tétel („Kox és mtsai: Cím (PNAS, 2014)”); ilyenkor csak az évszám linkelődik.
 */
export function citeRegex(r: ResearchEntry): RegExp {
  const hit = regexCache.get(r.slug);
  if (hit) return hit;
  const esc = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+");
  const names = r.cite.map(esc).join("|");
  const co = "(?:(?:,\\s*|\\s+(?:és|&)\\s+)(?:mtsai\\.?|munkatársai|társai|kollégái|\\p{Lu}[\\p{L}'’-]+))*";
  const lead = `(?<![\\p{L}])(?:${names})${co}`;
  const y = `${r.year}(?![\\d])`;
  const far = [
    "\\s*\\([^()]{0,90}?[,;]\\s*",
    "(?:\\s*\\(|,\\s*|\\s+)(?:\\d{4}[a-z]?(?:,\\s*|\\s+és\\s+))+",
    ":\\s[^\\n]{3,300}?\\((?:[^()]{0,90}?,\\s*)?",
  ].join("|");
  const re = new RegExp(`${lead}(?:\\s*\\(|,\\s*|\\s+)${y}(?:-\\p{L}+)?|(?<=${lead}(?:${far}))${y}`, "gu");
  regexCache.set(r.slug, re);
  return re;
}

/** Ha két kutatás ugyanarra a szövegrészre illik (azonos szerző és év), a közelben említett folyóirat dönt. */
function journalKey(j: string): string {
  return j.toLowerCase().replace(/^the\s+/, "").split(/[:(]/)[0].trim();
}

export type ResearchHit = { start: number; end: number; slug: string };

export function findResearchHits(text: string): ResearchHit[] {
  const bySpan = new Map<string, ResearchHit[]>();
  for (const r of RESEARCH) {
    // Gyors előszűrés (audit, 5. kör): a minta csak ott illeszkedhet, ahol az évszám és legalább egy szerzőnév első szava
    // szerepel; ezek nélkül a drága reguláris kifejezést le sem futtatjuk. Az eredmény ugyanaz, a build sokkal gyorsabb.
    if (!text.includes(String(r.year)) || !r.cite.some((c) => text.includes(c.split(" ")[0]))) continue;
    for (const m of text.matchAll(citeRegex(r))) {
      if (m.index === undefined) continue;
      const h = { start: m.index, end: m.index + m[0].length, slug: r.slug };
      const k = `${h.start}:${h.end}`;
      bySpan.set(k, [...(bySpan.get(k) ?? []), h]);
    }
  }
  const all: ResearchHit[] = [];
  for (const hits of bySpan.values()) {
    if (hits.length === 1) {
      all.push(hits[0]);
      continue;
    }
    const near = text.slice(Math.max(0, hits[0].start - 120), hits[0].end + 120).toLowerCase();
    const pick = hits.find((h) => near.includes(journalKey(getResearch(h.slug)!.journal))) ?? hits[0];
    all.push(pick);
  }
  return all.sort((a, b) => a.start - b.start || b.end - a.end);
}
