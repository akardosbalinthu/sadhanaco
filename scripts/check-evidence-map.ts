/**
 * A bizonyítéktérkép ellenőrzése: npx tsx scripts/check-evidence-map.ts
 * Minden forrás létezik a Kutatástárban, cellánként legalább egy összefoglaló elemzés (metaanalízis, szisztematikus
 * áttekintés vagy irányelv / ernyő-áttekintés), nincs ismétlődő cella, és a szövegek a hangnemszabályokat követik.
 */
import { EVIDENCE_CELLS, EVIDENCE_LEVELS, EVIDENCE_OUTCOMES, EVIDENCE_PRACTICES } from "../src/data/evidence-map";
import { getResearch } from "../src/data/research";

const errors: string[] = [];
const outcomes = new Set(EVIDENCE_OUTCOMES.map((o) => o.id));
const practices = new Set(EVIDENCE_PRACTICES.map((p) => p.id));
const seen = new Set<string>();
const text = (t: string, where: string) => {
  if (/[–—]/.test(t)) errors.push(`${where}: gondolatjel`);
  if (/\s-\s/.test(t)) errors.push(`${where}: gondolatjelként használt kötőjel`);
  if (/nemcsak|nem csak/i.test(t)) errors.push(`${where}: „nemcsak… hanem”`);
  if (/gyógy[íi]t|meggyógy/i.test(t)) errors.push(`${where}: gyógyítási ígéret`);
};
for (const c of EVIDENCE_CELLS) {
  const id = `${c.outcome}×${c.practice}`;
  if (seen.has(id)) errors.push(`${id}: ismétlődő cella`);
  seen.add(id);
  if (!outcomes.has(c.outcome)) errors.push(`${id}: ismeretlen panasz`);
  if (!practices.has(c.practice)) errors.push(`${id}: ismeretlen gyakorlattípus`);
  if (!(c.level in EVIDENCE_LEVELS)) errors.push(`${id}: ismeretlen szint`);
  if (!c.sources.length) errors.push(`${id}: nincs forrás`);
  const rs = c.sources.map((s) => {
    const r = getResearch(s);
    if (!r) errors.push(`${id}: ismeretlen forrás: ${s}`);
    return r;
  });
  if (!rs.some((r) => r && (r.type === "metaanalizis" || r.type === "szisztematikus" || r.type === "attekintes")))
    errors.push(`${id}: nincs összefoglaló elemzés a források között`);
  if (c.level === "erosebb" && !rs.some((r) => r?.type === "metaanalizis")) errors.push(`${id}: „erősebb” szinthez metaanalízis kell`);
  text(c.summary, id);
}
for (const o of EVIDENCE_OUTCOMES) if (!EVIDENCE_CELLS.some((c) => c.outcome === o.id)) errors.push(`${o.id}: üres sor`);
for (const e of errors) console.log(`HIBA ${e}`);
console.log(`${EVIDENCE_CELLS.length} cella, ${errors.length} hiba`);
process.exit(errors.length ? 1 : 0);
