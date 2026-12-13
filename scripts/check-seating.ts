/**
 * Az „Ülés és kellékek” oldal adatainak ellenőrzése: npx tsx scripts/check-seating.ts
 * Slugok, ászana-hivatkozások, kötelező mezők, a választó hivatkozásai, biztonsági szabályok és hangnemszabályok.
 */
import { SEATING_MODES, SEATING_PAGE_INTRO, SEATING_PRINCIPLES, SEATING_PROPS, SEATING_SITUATIONS, SEATING_TEXT } from "../src/data/seating";
import { getAsana } from "../src/data/asanas";

const errors: string[] = [];

function walk(value: unknown, path: string) {
  if (typeof value === "string") {
    if (/[–—]/.test(value)) errors.push(`${path}: gondolatjel (– vagy —)`);
    if (/\s-\s/.test(value)) errors.push(`${path}: gondolatjelként használt kötőjel`);
    if (/nemcsak|nem csak|ne csak/i.test(value)) errors.push(`${path}: „nemcsak… hanem” szerkezet`);
    if (/gyógy[íi]t|meggyógy/i.test(value)) errors.push(`${path}: gyógyítási ígéret`);
    if (!value.trim()) errors.push(`${path}: üres szöveg`);
  } else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}[${i}]`));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) walk(v, `${path}.${k}`);
}

walk({ SEATING_TEXT, SEATING_PAGE_INTRO, SEATING_PRINCIPLES, SEATING_MODES, SEATING_PROPS, SEATING_SITUATIONS }, "seating");

const anchors = new Set<string>();
const modes = new Set<string>();
for (const item of [...SEATING_MODES, ...SEATING_PROPS, ...SEATING_SITUATIONS]) {
  if (!/^[a-z0-9-]+$/.test(item.slug)) errors.push(`${item.slug}: hibás slug (csak ékezet nélküli kisbetű, szám, kötőjel)`);
  if (anchors.has(item.slug)) errors.push(`${item.slug}: ismétlődő horgony az oldalon`);
  anchors.add(item.slug);
}

for (const m of SEATING_MODES) {
  const e = (msg: string) => errors.push(`${m.slug}: ${msg}`);
  modes.add(m.slug);
  if (m.goodFor.length < 1) e("nincs „Kinek való”");
  if (m.props.length < 1) e("nincs kellék");
  if (m.watch.length < 1) e("nincs „Mire figyelj”");
  if (m.avoidIf.length < 1) e("nincs „Mikor válassz mást”");
  if (m.asana && !getAsana(m.asana)) e(`ismeretlen ászana: ${m.asana}`);
  // A lótusz, a félig lótusz és a hős ülés térdterhelése miatt legalább fokozott óvatosság, és a térdsérülés kizáró ok.
  if (["lotusz", "felig-lotusz", "hos-ules"].includes(m.slug)) {
    if (m.caution === "alap") e("legalább fokozott óvatosság kell");
    if (!m.avoidIf.some((t) => /térd/i.test(t))) e("hiányzik a térdsérülés mint kizáró ok");
  }
  if (m.caution === "magas") e("magas kockázatú ülésmód nem szerepelhet");
}

for (const s of SEATING_SITUATIONS) {
  for (const slug of [...s.recommended, ...s.avoid]) if (!modes.has(slug)) errors.push(`${s.slug}: ismeretlen ülésmód: ${slug}`);
  if (!s.recommended.length) errors.push(`${s.slug}: nincs ajánlott ülésmód`);
  if (s.recommended.some((r) => s.avoid.includes(r))) errors.push(`${s.slug}: ugyanaz ajánlott és kerülendő is`);
  // Panasz vagy életszakasz mellé csak alap óvatosságú ülésmódot ajánlunk.
  for (const r of s.recommended) {
    const m = SEATING_MODES.find((x) => x.slug === r);
    if (m && m.caution !== "alap") errors.push(`${s.slug}: nem alap óvatosságú ajánlás: ${r}`);
  }
}

// A szék minden helyzetben jó választás: ha egy helyzet kerülendőnek jelölné, az hiba.
if (SEATING_SITUATIONS.some((s) => s.avoid.includes("szek"))) errors.push("a szék nem lehet kerülendő");
// Várandósságnál a hosszú hanyatt fekvésre figyelmeztetni kell.
const lying = SEATING_MODES.find((m) => m.slug === "fekve");
if (!lying?.avoidIf.some((t) => /várandós/i.test(t) && /oldal/i.test(t))) errors.push("fekve: hiányzik a várandóssági (oldalfekvés) figyelmeztetés");

console.log(`${SEATING_MODES.length} ülésmód, ${SEATING_PROPS.length} kellék, ${SEATING_SITUATIONS.length} helyzet, ${errors.length} hiba`);
for (const e of errors) console.log(` · ${e}`);
process.exit(errors.length ? 1 : 0);
