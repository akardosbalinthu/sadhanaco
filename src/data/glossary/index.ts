/**
 * A Fogalomtár (2026. december 13.): tudományos és hagyományos fogalmak, automatikus linkeléssel az adatlapok szövegében.
 * Ellenőrzés: npx tsx scripts/check-glossary.ts
 */
import type { GlossaryCategory, GlossaryEntry } from "@/types/glossary";
import { ELETTAN } from "./elettan";
import { ELME } from "./elme";
import { JOGA } from "./joga";
import { HAGYOMANYOK } from "./hagyomanyok";
import { ANATOMIA } from "./anatomia";
import { ELETMOD } from "./eletmod";

export const GLOSSARY: GlossaryEntry[] = [...ELETTAN, ...ANATOMIA, ...ELME, ...ELETMOD, ...JOGA, ...HAGYOMANYOK];

export const GLOSSARY_CATEGORIES: Record<GlossaryCategory, { label: string; group: "tudomany" | "hagyomany" }> = {
  elettan: { label: "Élettan", group: "tudomany" },
  idegtudomany: { label: "Idegtudomány", group: "tudomany" },
  pszichologia: { label: "Pszichológia", group: "tudomany" },
  kutatas: { label: "Kutatásmódszertan", group: "tudomany" },
  anatomia: { label: "Anatómia", group: "tudomany" },
  eletmod: { label: "Életmódorvoslás", group: "tudomany" },
  joga: { label: "Jóga", group: "hagyomany" },
  buddhista: { label: "Buddhista hagyomány", group: "hagyomany" },
  taoista: { label: "Taoista hagyomány", group: "hagyomany" },
  abrahami: { label: "Zsidó, keresztény és szúfi hagyomány", group: "hagyomany" },
  "dzsain-szikh": { label: "Dzsain és szikh hagyomány", group: "hagyomany" },
};

export const GLOSSARY_CATEGORY_ORDER: GlossaryCategory[] = ["elettan", "idegtudomany", "pszichologia", "kutatas", "anatomia", "eletmod", "joga", "buddhista", "dzsain-szikh", "taoista", "abrahami"];

const bySlug = new Map(GLOSSARY.map((g) => [g.slug, g]));

export function getGlossaryEntry(slug: string): GlossaryEntry | undefined {
  return bySlug.get(slug);
}

/** A mintaleírás reguláris kifejezéssé alakítva („szó*”: szótő bármilyen raggal; „szó”: egész szó, kötőjeles raggal; „re:…”: nyers minta). */
export function patternSource(p: string): string {
  if (p.startsWith("re:")) return p.slice(3);
  const esc = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+");
  if (p.endsWith("*")) return `${esc(p.slice(0, -1))}\\p{L}*`;
  return `${esc(p)}(?:-\\p{L}+)?(?![\\p{L}\\p{N}])`;
}

/** Egy szócikk összes mintája egyetlen kifejezésben; szó elején illeszkedik, szó belsejében soha. */
const regexCache = new Map<string, RegExp>();

export function entryRegex(g: GlossaryEntry): RegExp {
  const hit = regexCache.get(g.slug);
  if (hit) return hit;
  const re = new RegExp(`(?<![\\p{L}\\p{N}])(?:${g.match.map(patternSource).join("|")})`, "giu");
  regexCache.set(g.slug, re);
  return re;
}

export type GlossaryHit = { start: number; end: number; slug: string };

/**
 * Az összes találat egy szövegben, átfedés nélkül: azonos kezdőpontnál a hosszabb nyer (pl. „pránájáma” a „prána” előtt).
 * Az átfedések feloldása a link döntése előtt történik, így egy már linkelt fogalom szava sem darabolódik szét.
 */
export function findGlossaryHits(text: string, entries: GlossaryEntry[] = GLOSSARY): GlossaryHit[] {
  const all: GlossaryHit[] = [];
  for (const g of entries) {
    for (const m of text.matchAll(entryRegex(g))) {
      if (m.index !== undefined && m[0].length) all.push({ start: m.index, end: m.index + m[0].length, slug: g.slug });
    }
  }
  all.sort((a, b) => a.start - b.start || b.end - a.end);
  const out: GlossaryHit[] = [];
  let pos = 0;
  for (const h of all) {
    if (h.start < pos) continue;
    out.push(h);
    pos = h.end;
  }
  return out;
}
