/**
 * A Meditációk Enciklopédiája adatainak ellenőrzése: npx tsx scripts/check-meditations.ts [várt darabszám]
 * Sorszámok, egyedi slugok, rokon hivatkozások, kötelező mezők és a hangnemszabályok (nincs gondolatjel, nincs „nemcsak… hanem”).
 */
import { MEDITATIONS } from "../src/data/meditations";

const expected = Number(process.argv[2] ?? 118);
const errors: string[] = [];
const slugs = new Set<string>();

function walk(value: unknown, path: string, slug: string) {
  if (typeof value === "string") {
    if (/[–—]/.test(value)) errors.push(`${slug} ${path}: gondolatjel (– vagy —)`);
    if (/\s-\s/.test(value)) errors.push(`${slug} ${path}: gondolatjelként használt kötőjel`);
    if (/nemcsak|ne csak/i.test(value)) errors.push(`${slug} ${path}: „nemcsak… hanem” szerkezet`);
    if (!value.trim()) errors.push(`${slug} ${path}: üres szöveg`);
  } else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}[${i}]`, slug));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) walk(v, `${path}.${k}`, slug);
}

MEDITATIONS.forEach((m, i) => {
  if (m.number !== i + 1) errors.push(`${m.slug}: sorszám ${m.number}, várt ${i + 1}`);
  if (slugs.has(m.slug)) errors.push(`${m.slug}: ismétlődő slug`);
  if (!/^[a-z0-9-]+$/.test(m.slug)) errors.push(`${m.slug}: hibás slug`);
  slugs.add(m.slug);
  if (m.indications.length < 3) errors.push(`${m.slug}: kevés javallat`);
  if (m.contraindications.items.length < 3) errors.push(`${m.slug}: kevés kontraindikáció`);
  if (m.science.mechanisms.length < 2) errors.push(`${m.slug}: kevés mechanizmus`);
  // Felügyeletet igénylő technikánál az állapotlista szándékosan üres lehet:
  // az állapot szerinti ajánló ezeket nem kínálja fel (szakmai lektori audit, 2026. december 12.).
  if (m.goals.length === 0) errors.push(`${m.slug}: hiányzó cél`);
  if (m.states.length === 0 && m.contraindications.level !== "magas") errors.push(`${m.slug}: hiányzó állapot`);
  walk(m, "", m.slug);
});
for (const m of MEDITATIONS) for (const r of m.related ?? []) if (!slugs.has(r)) errors.push(`${m.slug}: ismeretlen rokon slug: ${r}`);
if (MEDITATIONS.length !== expected) errors.push(`darabszám: ${MEDITATIONS.length}, várt ${expected}`);

const missingRelated = errors.filter((e) => e.includes("ismeretlen rokon")).length;
console.log(`${MEDITATIONS.length} adatlap, ${errors.length} hiba${missingRelated ? ` (ebből ${missingRelated} még nem létező rokon hivatkozás)` : ""}`);
for (const e of errors) console.log(" · " + e);
process.exit(errors.length ? 1 : 0);
