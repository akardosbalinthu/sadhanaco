/**
 * A Tévhitek ellenőrzése: npx tsx scripts/check-myths.ts [várt darabszám]
 * Hangnem, slugok, ítélet, források (léteznek, és a szövegben idézve vannak), kapcsolódó lapok létezése.
 */
import { MYTHS } from "../src/data/myths";
import { findResearchHits, getResearch } from "../src/data/research";
import { getAsana } from "../src/data/asanas";
import { getBreathwork } from "../src/data/breathwork";
import { getMeditation } from "../src/data/meditations";
import { getMantra } from "../src/data/mantras";
import { getGlossaryEntry } from "../src/data/glossary";

const errors: string[] = [];
function walk(value: unknown, path: string) {
  if (typeof value === "string") {
    if (/[–—]/.test(value)) errors.push(`${path}: gondolatjel (– vagy —)`);
    if (/\s-\s/.test(value)) errors.push(`${path}: gondolatjelként használt kötőjel`);
    if (/nemcsak|nem csak/i.test(value)) errors.push(`${path}: „nemcsak… hanem” szerkezet`);
    if (/gyógy[íi]t|meggyógy/i.test(value)) errors.push(`${path}: gyógyítási ígéret`);
    if (!value.trim()) errors.push(`${path}: üres szöveg`);
  } else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}[${i}]`));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) walk(v, `${path}.${k}`);
}
walk(MYTHS, "myths");

const expected = Number(process.argv[2] ?? 0);
if (expected && MYTHS.length !== expected) errors.push(`darabszám: ${MYTHS.length}, várt: ${expected}`);

const slugs = new Set<string>();
for (const m of MYTHS) {
  const e = (msg: string) => errors.push(`${m.slug}: ${msg}`);
  if (!/^[a-z0-9-]+$/.test(m.slug)) e("hibás slug");
  if (slugs.has(m.slug)) e("ismétlődő slug");
  slugs.add(m.slug);
  if (/[?.]$/.test(m.claim)) e("az állítás végén ne legyen írásjel");
  if (m.short.length > 320) e(`túl hosszú ítélet (${m.short.length})`);
  if (m.body.length < 250) e("túl rövid magyarázat");
  if (!m.research.length) e("nincs forrás a Kutatástárból");
  const cited = new Set(findResearchHits(m.body).map((h) => h.slug));
  for (const s of m.research) {
    if (!getResearch(s)) e(`ismeretlen kutatás: ${s}`);
    else if (!cited.has(s)) e(`a(z) ${s} kutatás a szövegben nincs idézve`);
  }
  for (const s of cited) if (!m.research.includes(s)) e(`a szövegben idézett ${s} hiányzik a forráslistából`);
  for (const l of m.links ?? []) {
    const ok =
      l.kind === "legzes" ? getBreathwork(l.slug) : l.kind === "meditacio" ? getMeditation(l.slug) : l.kind === "aszana" ? getAsana(l.slug) : l.kind === "mantra" ? getMantra(l.slug) : getGlossaryEntry(l.slug);
    if (!ok) e(`hiányzó kapcsolódó lap: ${l.kind}/${l.slug}`);
  }
}
if (errors.length) {
  console.error(`${errors.length} hiba:\n` + errors.map((x) => `  ${x}`).join("\n"));
  process.exit(1);
}
const by = MYTHS.reduce<Record<string, number>>((a, m) => ((a[m.verdict] = (a[m.verdict] ?? 0) + 1), a), {});
console.log(`OK: ${MYTHS.length} tévhit`, by);
