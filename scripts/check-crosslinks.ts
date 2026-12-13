/** A négy enciklopédia közti kapcsolatok ellenőrzése: npx tsx scripts/check-crosslinks.ts */
import { CROSSLINKS, type CrossRef } from "../src/data/crosslinks";
import { BREATHWORKS } from "../src/data/breathwork";
import { MEDITATIONS } from "../src/data/meditations";
import { MANTRAS } from "../src/data/mantras";
import { ASANAS, getAsana } from "../src/data/asanas";
import { crosslinksFor, isSupervisedBreath, resolveRef } from "../src/lib/crosslinks";
import { getBreathwork } from "../src/data/breathwork";
import { getMeditation } from "../src/data/meditations";
import { getMantra } from "../src/data/mantras";

const errors: string[] = [];
const diff = (r: CrossRef) => {
  const [k, s] = r.split(":");
  return (k === "a" ? getAsana(s) : k === "b" ? getBreathwork(s) : k === "m" ? getMeditation(s) : getMantra(s))?.difficulty ?? 0;
};
const seen = new Set<string>();
for (const [a, b, reason] of CROSSLINKS) {
  const id = `${a} ↔ ${b}`;
  if (!resolveRef(a)) errors.push(`${id}: ismeretlen ${a}`);
  if (!resolveRef(b)) errors.push(`${id}: ismeretlen ${b}`);
  if (a.slice(0, 1) === b.slice(0, 1)) errors.push(`${id}: azonos gyűjteményen belüli pár`);
  const key = [a, b].sort().join("|");
  if (seen.has(key)) errors.push(`${id}: ismétlődő pár`);
  seen.add(key);
  if (reason.length < 30 || reason.length > 140) errors.push(`${id}: az indoklás 30–140 karakter legyen (${reason.length})`);
  if (!reason.endsWith(".")) errors.push(`${id}: az indoklás ponttal záruljon`);
  if (/[–—]| - /.test(reason)) errors.push(`${id}: gondolatjel az indoklásban`);
  if (/\bnem\s?csak\b|\bne csak\b/i.test(reason)) errors.push(`${id}: „nemcsak … hanem” szerkezet`);
  const [da, db] = [diff(a), diff(b)];
  if ((da <= 2 && db >= 4) || (db <= 2 && da >= 4)) errors.push(`${id}: kezdő (1-2) és haladó (4-5) tétel párban (${da}/${db})`);
}

// Ászana-, meditáció- és mantraoldalon nem jelenhet meg felügyeletet igénylő légzéstechnika.
for (const ref of [...ASANAS.map((a) => `a:${a.slug}`), ...MEDITATIONS.map((m) => `m:${m.slug}`), ...MANTRAS.map((m) => `t:${m.slug}`)] as CrossRef[])
  for (const i of crosslinksFor(ref, "b")) if (isSupervisedBreath(i.slug)) errors.push(`${ref}: magas kockázatú légzéstechnika (${i.slug})`);

// A régi, egyirányú mezők minden kapcsolata szerepeljen a térképben.
const has = (a: CrossRef, b: CrossRef) => seen.has([a, b].sort().join("|"));
for (const b of BREATHWORKS) if (b.meditation && !has(`b:${b.slug}`, `m:${b.meditation}`)) errors.push(`hiányzik: b:${b.slug} ↔ m:${b.meditation}`);
for (const t of MANTRAS) {
  if (t.meditation && !has(`t:${t.slug}`, `m:${t.meditation}`)) errors.push(`hiányzik: t:${t.slug} ↔ m:${t.meditation}`);
  if (t.breathwork && !has(`t:${t.slug}`, `b:${t.breathwork}`)) errors.push(`hiányzik: t:${t.slug} ↔ b:${t.breathwork}`);
}

const pages = [...ASANAS.map((x) => `a:${x.slug}`), ...BREATHWORKS.map((x) => `b:${x.slug}`), ...MEDITATIONS.map((x) => `m:${x.slug}`), ...MANTRAS.map((x) => `t:${x.slug}`)] as CrossRef[];
const linked = pages.filter((p) => (["a", "b", "m", "t"] as const).some((k) => k !== p[0] && crosslinksFor(p, k).length > 0)).length;

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${CROSSLINKS.length} pár, ${linked}/${pages.length} adatlapon van kapcsolódó blokk.`);
