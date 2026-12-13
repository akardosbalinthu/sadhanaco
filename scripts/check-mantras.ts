/**
 * A Mantrák Enciklopédiája adatainak ellenőrzése: npx tsx scripts/check-mantras.ts [várt darabszám]
 * Sorszámok, egyedi slugok, hivatkozások (rokon mantra, meditáció, légzéstechnika), kötelező mezők
 * és a hangnemszabályok (nincs gondolatjel, nincs „nemcsak… hanem”).
 */
import { MANTRAS } from "../src/data/mantras";
import { MEDITATIONS } from "../src/data/meditations";
import { BREATHWORKS } from "../src/data/breathwork";

const expected = Number(process.argv[2] ?? 77);
const errors: string[] = [];
const slugs = new Set<string>();
const meditationSlugs = new Set(MEDITATIONS.map((m) => m.slug));
const breathSlugs = new Set(BREATHWORKS.map((b) => b.slug));

function walk(value: unknown, path: string, slug: string) {
  if (typeof value === "string") {
    if (/[–—]/.test(value)) errors.push(`${slug} ${path}: gondolatjel (– vagy —)`);
    if (/\s-\s/.test(value)) errors.push(`${slug} ${path}: gondolatjelként használt kötőjel`);
    if (/nemcsak|nem csak|ne csak/i.test(value)) errors.push(`${slug} ${path}: „nemcsak… hanem” szerkezet`);
    if (!value.trim()) errors.push(`${slug} ${path}: üres szöveg`);
  } else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}[${i}]`, slug));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) walk(v, `${path}.${k}`, slug);
}

MANTRAS.forEach((m, i) => {
  if (m.number !== i + 1) errors.push(`${m.slug}: sorszám ${m.number}, várt ${i + 1}`);
  if (slugs.has(m.slug)) errors.push(`${m.slug}: ismétlődő slug`);
  if (!/^[a-z0-9-]+$/.test(m.slug)) errors.push(`${m.slug}: hibás slug`);
  slugs.add(m.slug);
  if (m.text.lines.length !== m.text.pronunciation.length) errors.push(`${m.slug}: a sorok és a kiejtés száma eltér`);
  if (m.text.words.length < 1) errors.push(`${m.slug}: nincs szómagyarázat`);
  if (m.openness.trim().length < 80) errors.push(`${m.slug}: túl rövid nyitottsági indoklás`);
  if (m.indications.length < 3) errors.push(`${m.slug}: kevés javallat`);
  if (m.cautions.items.length < 2) errors.push(`${m.slug}: kevés óvintézkedés`);
  if (m.science.mechanisms.length < 2) errors.push(`${m.slug}: kevés mechanizmus`);
  if (m.goals.length === 0 || m.states.length === 0 || m.forms.length === 0 || m.modes.length === 0) errors.push(`${m.slug}: hiányzó cél, állapot, forma vagy mód`);
  if (m.meditation && !meditationSlugs.has(m.meditation)) errors.push(`${m.slug}: ismeretlen meditáció: ${m.meditation}`);
  if (m.breathwork && !breathSlugs.has(m.breathwork)) errors.push(`${m.slug}: ismeretlen légzéstechnika: ${m.breathwork}`);
  walk(m, "", m.slug);
});
for (const m of MANTRAS) {
  for (const r of m.related ?? []) {
    if (!slugs.has(r)) errors.push(`${m.slug}: ismeretlen rokon slug: ${r}`);
    if (r === m.slug) errors.push(`${m.slug}: önmagára hivatkozik`);
  }
}
if (MANTRAS.length !== expected) errors.push(`darabszám: ${MANTRAS.length}, várt ${expected}`);

console.log(`${MANTRAS.length} adatlap, ${errors.length} hiba`);
for (const e of errors) console.log(" · " + e);
process.exit(errors.length ? 1 : 0);
