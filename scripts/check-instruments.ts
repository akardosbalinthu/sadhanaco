/**
 * A Mérőeszközök kalauzának ellenőrzése: npx tsx scripts/check-instruments.ts
 * Hangnemszabályok, egyedi azonosítók, forrás (DOI vagy PMID), és hogy pontozás vagy határérték ne kerüljön a szövegbe.
 */
import { existsSync } from "node:fs";
import { INSTRUMENTS } from "../src/data/instruments";
import { getGlossaryEntry } from "../src/data/glossary";
import { getMeditation } from "../src/data/meditations";
import { getLifestylePillar } from "../src/data/lifestyle";

const errors: string[] = [];
const slugs = new Set<string>();
for (const i of INSTRUMENTS) {
  const e = (m: string) => errors.push(`${i.slug}: ${m}`);
  if (slugs.has(i.slug)) e("ismétlődő slug");
  slugs.add(i.slug);
  if (!i.source.doi && !i.source.pmid) e("nincs DOI vagy PMID");
  for (const t of [i.hu, i.measures, i.items, i.period, i.use, i.note ?? ""]) {
    if (/[–—]/.test(t)) e(`gondolatjel: ${t.slice(0, 40)}`);
    if (/\s-\s/.test(t)) e("gondolatjelként használt kötőjel");
    if (/nemcsak|nem csak/i.test(t)) e("„nemcsak… hanem” szerkezet");
    if (/gyógy[íi]t/i.test(t)) e("gyógyítási ígéret");
    if (/ponthatár|határérték|pont felett|pont alatt|\d+\s*pont/i.test(t)) e(`pontozás vagy határérték: ${t.slice(0, 50)}`);
  }
  if (i.related) {
    const p = i.related.href.split("/").filter(Boolean);
    const ok =
      (p[0] === "fogalomtar" && p.length === 2 && !!getGlossaryEntry(p[1])) ||
      (p[0] === "meditaciok" && p.length === 2 && !!getMeditation(p[1])) ||
      (p[0] === "eletmodorvoslas" && p.length === 2 && !!getLifestylePillar(p[1])) ||
      (p.length <= 2 && existsSync(`src/app/(site)/${p.join("/")}/page.tsx`));
    if (!ok) e(`nem létező kapcsolódó oldal: ${i.related.href}`);
  }
}
for (const err of errors) console.error(`HIBA ${err}`);
console.log(`${INSTRUMENTS.length} mérőeszköz, ${errors.length} hiba`);
if (errors.length) process.exit(1);
