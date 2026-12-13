/**
 * Az olvasólista ellenőrzése: npx tsx scripts/check-reading.ts [várt darabszám]
 * Hangnemszabályok, egyedi címek, az ingyenes link csak a MEK-re mutathat, a kapcsolódó belső oldal létezik.
 */
import { existsSync } from "node:fs";
import { READING_CATEGORIES, READING_LIST } from "../src/data/reading-list";
import { getMeditation } from "../src/data/meditations";
import { getClassicText } from "../src/data/texts";
import { getLifestylePillar } from "../src/data/lifestyle";

const errors: string[] = [];
const expected = Number(process.argv[2] ?? 0);
if (expected && READING_LIST.length !== expected) errors.push(`darabszám: ${READING_LIST.length}, várt: ${expected}`);
const titles = new Set<string>();
for (const b of READING_LIST) {
  const e = (m: string) => errors.push(`${b.title}: ${m}`);
  if (titles.has(b.title)) e("ismétlődő cím");
  titles.add(b.title);
  if (!(b.category in READING_CATEGORIES)) e("ismeretlen kategória");
  for (const t of [b.title, b.author, b.translator ?? "", b.publisher, b.year, b.note]) {
    if (/[–—]/.test(t)) e(`gondolatjel: ${t.slice(0, 40)}`);
    if (/\s-\s/.test(t)) e("gondolatjelként használt kötőjel");
    if (/nemcsak|nem csak/i.test(t)) e("„nemcsak… hanem” szerkezet");
    if (/gyógy[íi]t/i.test(t)) e("gyógyítási ígéret");
  }
  if (b.free && !/^https:\/\/mek\.oszk\.hu\/\d{5}\/\d{5}\/$/.test(b.free)) e("az ingyenes link csak MEK-cím lehet");
  if (b.related) {
    const [path, hash] = b.related.href.split("#");
    const p = path.split("/").filter(Boolean);
    const ok =
      (p[0] === "meditaciok" && p.length === 2 && !!getMeditation(p[1])) ||
      (p[0] === "klasszikus-szovegek" && p.length === 2 && !!getClassicText(p[1])) ||
      (p[0] === "eletmodorvoslas" && p.length === 2 && !!getLifestylePillar(p[1])) ||
      (p.length <= 2 && existsSync(`src/app/(site)/${p.join("/")}/page.tsx`));
    if (!ok) e(`nem létező kapcsolódó oldal: ${b.related.href}`);
    void hash;
  }
}
for (const err of errors) console.error(`HIBA ${err}`);
console.log(`${READING_LIST.length} tétel, ${errors.length} hiba`);
if (errors.length) process.exit(1);
