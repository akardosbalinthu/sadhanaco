/**
 * A jógastílusok ellenőrzése: npx tsx scripts/check-yoga-styles.ts [várt darabszám]
 * Hangnem, egyedi slugok, kötelező mezők, belső linkek, és hogy vitatott ügyek ne szerepeljenek.
 */
import { existsSync } from "node:fs";
import { YOGA_STYLES, STYLE_GOALS, STYLE_TEMPOS } from "../src/data/yoga-styles";

const errors: string[] = [];
const BANNED = /bikram|choudhury|per\b|perek|visszaél|botrány|vád|zaklat/i;
function walk(v: unknown, path: string) {
  if (typeof v === "string") {
    if (/[–—]/.test(v)) errors.push(`${path}: gondolatjel`);
    if (/\s-\s/.test(v)) errors.push(`${path}: gondolatjelként használt kötőjel`);
    if (/nemcsak|nem csak/i.test(v)) errors.push(`${path}: „nemcsak… hanem”`);
    if (/gyógy[íi]t|meggyógy/i.test(v)) errors.push(`${path}: gyógyítási ígéret`);
    if (BANNED.test(v)) errors.push(`${path}: vitatott ügyre utaló szó: ${v.match(BANNED)![0]}`);
  } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, `${path}.${k}`);
}
walk(YOGA_STYLES, "styles");
const expected = Number(process.argv[2] ?? 0);
if (expected && YOGA_STYLES.length !== expected) errors.push(`darabszám: ${YOGA_STYLES.length}, várt: ${expected}`);
const seen = new Set<string>();
for (const s of YOGA_STYLES) {
  if (seen.has(s.slug)) errors.push(`${s.slug}: ismétlődő slug`);
  seen.add(s.slug);
  if (!(s.tempo in STYLE_TEMPOS)) errors.push(`${s.slug}: ismeretlen tempó`);
  for (const g of s.goals) if (!(g in STYLE_GOALS)) errors.push(`${s.slug}: ismeretlen cél ${g}`);
  if (!s.goals.length) errors.push(`${s.slug}: nincs cél`);
  for (const l of s.links ?? []) {
    const path = l.href.split(/[?#]/)[0];
    const dir = `src/app/(site)${path}`;
    const dyn = path.split("/").slice(0, -1).join("/");
    if (!existsSync(dir) && !existsSync(`src/app/(site)${dyn}/[slug]`)) errors.push(`${s.slug}: nem létező link: ${l.href}`);
  }
}
for (const e of errors) console.log(`HIBA ${e}`);
console.log(`${YOGA_STYLES.length} stílus, ${errors.length} hiba`);
process.exit(errors.length ? 1 : 0);
