/**
 * A Ki kicsoda ellenőrzése: npx tsx scripts/check-people.ts [várt darabszám]
 * Slugok, belső linkek (az adatlap létezik), hangnemszabályok, tiltott témák (vitatott ügyek nem kerülhetnek bele).
 */
import { PEOPLE, PERSON_FAMILIES } from "../src/data/people";
import { getMeditation } from "../src/data/meditations";
import { getBreathwork } from "../src/data/breathwork";
import { getClassicText } from "../src/data/texts";
import { getGlossaryEntry } from "../src/data/glossary";
import { RESEARCH } from "../src/data/research";
import { isSequenceId } from "../src/data/asanas/styles";
import { existsSync } from "node:fs";

const errors: string[] = [];
const expected = Number(process.argv[2] ?? 0);
if (expected && PEOPLE.length !== expected) errors.push(`darabszám: ${PEOPLE.length}, várt: ${expected}`);

const BANNED = /botrány|(?<![\p{L}])vád|(?<![\p{L}])per(?:t|ben|e)?(?![\p{L}])|zaklat|visszaél|bebörtönöz|elítél|szekta|osho|yogi bhajan|bikram|pattabhi|wim hof/iu;
const slugs = new Set<string>();
for (const p of PEOPLE) {
  const e = (m: string) => errors.push(`${p.slug}: ${m}`);
  if (!/^[a-z0-9-]+$/.test(p.slug)) e("hibás slug");
  if (slugs.has(p.slug)) e("ismétlődő slug");
  slugs.add(p.slug);
  if (!(p.family in PERSON_FAMILIES)) e("ismeretlen család");
  for (const t of [p.name, p.years, p.role, p.bio, ...p.links.map((l) => l.label)]) {
    if (/[–—]/.test(t)) e(`gondolatjel: ${t.slice(0, 40)}`);
    if (/\s-\s/.test(t)) e(`gondolatjelként használt kötőjel: ${t.slice(0, 40)}`);
    if (/nemcsak|nem csak/i.test(t)) e("„nemcsak… hanem” szerkezet");
    if (/gyógy[íi]t/i.test(t)) e("gyógyítási ígéret");
    if (BANNED.test(t)) e(`tiltott téma gyanúja: ${t.slice(0, 50)}`);
  }
  if (p.bio.split(/[.!?](\s|$)/).filter((s) => s.trim().length > 3).length > 3) e("legfeljebb 3 mondat");
  if (p.links.length === 0) e("nincs link");
  for (const l of p.links) {
    const [path, query] = l.href.split("?");
    const parts = path.split("/").filter(Boolean);
    const ok =
      (parts[0] === "meditaciok" && parts.length === 2 && !!getMeditation(parts[1])) ||
      (parts[0] === "legzestechnikak" && parts.length === 2 && !!getBreathwork(parts[1])) ||
      (parts[0] === "klasszikus-szovegek" && parts.length === 2 && !!getClassicText(parts[1])) ||
      (parts[0] === "fogalomtar" && parts.length === 2 && !!getGlossaryEntry(parts[1])) ||
      (parts[0] === "kutatastar" && parts.length === 2 && RESEARCH.some((r) => r.slug === parts[1])) ||
      (path === "/asanak" && !!query && isSequenceId(query.replace("sorozat=", ""))) ||
      (!query && parts.length <= 2 && existsSync(`src/app/(site)/${parts.join("/")}/page.tsx`));
    if (!ok) e(`nem létező link: ${l.href}`);
  }
}
for (const err of errors) console.error(`HIBA ${err}`);
console.log(`${PEOPLE.length} személy, ${errors.length} hiba`);
if (errors.length) process.exit(1);
