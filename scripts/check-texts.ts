/**
 * A Klasszikus szövegek kalauzának ellenőrzése: npx tsx scripts/check-texts.ts 8
 * Hangnem, kötelező mezők, a hivatkozott adatlapok léte, hosszabb idézet tilalma, fejezetkalauz.
 */
import { CLASSIC_TEXTS, TEXT_TRADITION_ORDER } from "../src/data/texts";
import { getAsana } from "../src/data/asanas";
import { SEQUENCES } from "../src/data/asanas/styles";
import { getBreathwork } from "../src/data/breathwork";
import { getMeditation } from "../src/data/meditations";
import { getMudra } from "../src/data/mudras";
import { getGlossaryEntry } from "../src/data/glossary";

const expected = Number(process.argv[2] ?? CLASSIC_TEXTS.length);
const errors: string[] = [];
const err = (id: string, m: string) => errors.push(`${id}: ${m}`);

if (CLASSIC_TEXTS.length !== expected) errors.push(`darabszám: ${CLASSIC_TEXTS.length}, várt: ${expected}`);
const slugs = new Set<string>();
for (const t of CLASSIC_TEXTS) {
  if (slugs.has(t.slug)) err(t.slug, "ismétlődő slug");
  slugs.add(t.slug);
  if (!TEXT_TRADITION_ORDER.includes(t.tradition)) err(t.slug, "ismeretlen hagyomány");
  const texts = [t.title, t.author, t.period, t.summary, t.origin, t.structure, t.reading, ...t.chapters.flatMap((c) => [c.title, c.summary]), ...t.builtOn.map((r) => r.note), ...t.editions.flatMap((e) => [e.label, e.note])];
  for (const s of texts) {
    if (/[–—]/.test(s)) err(t.slug, `gondolatjel: ${s.slice(0, 60)}`);
    if (/\s-\s/.test(s)) err(t.slug, `kötőjel gondolatjelként: ${s.slice(0, 60)}`);
    if (/nemcsak|nem csak/i.test(s)) err(t.slug, `„nemcsak” szerkezet: ${s.slice(0, 60)}`);
    if (/gyógy[íi]t|meggyógy/i.test(s)) err(t.slug, `gyógyítási ígéret: ${s.slice(0, 60)}`);
    if (/Társaság|Upāya/.test(s)) err(t.slug, "a Társaság programja nem szerepelhet");
    // hosszabb szó szerinti idézet tilalma: idézőjeles rész legfeljebb 80 karakter
    for (const q of s.match(/„[^”]*”/g) ?? []) if (q.length > 80) err(t.slug, `hosszú idézet: ${q.slice(0, 60)}`);
  }
  if (t.summary.length < 80 || t.summary.length > 320) err(t.slug, `összefoglaló hossza: ${t.summary.length}`);
  if (t.chapters.length < 3) err(t.slug, "a fejezetkalauz legalább 3 tételes legyen");
  if (t.builtOn.length < 2) err(t.slug, "legalább 2 ráépülő adatlap kell");
  if (t.editions.length < 1) err(t.slug, "legalább 1 ajánlott kiadás kell");
  if (!Number.isInteger(t.year) || t.year < -1500 || t.year > 2000) err(t.slug, `hibás év: ${t.year}`);
  for (const r of t.builtOn) {
    const ok =
      r.kind === "legzes" ? getBreathwork(r.slug)
      : r.kind === "meditacio" ? getMeditation(r.slug)
      : r.kind === "aszana" ? getAsana(r.slug)
      : r.kind === "mudra" ? getMudra(r.slug)
      : r.kind === "fogalom" ? getGlossaryEntry(r.slug)
      : r.slug in SEQUENCES;
    if (!ok) err(t.slug, `hiányzó adatlap: ${r.kind}/${r.slug}`);
  }
  const keys = t.builtOn.map((r) => `${r.kind}/${r.slug}`);
  if (new Set(keys).size !== keys.length) err(t.slug, "ismétlődő ráépülő adatlap");
}
if (errors.length) {
  console.error(`${errors.length} hiba:\n` + errors.map((x) => `  ${x}`).join("\n"));
  process.exit(1);
}
console.log(`OK: ${CLASSIC_TEXTS.length} klasszikus szöveg, ${CLASSIC_TEXTS.reduce((n, t) => n + t.chapters.length, 0)} fejezetösszefoglaló, ${CLASSIC_TEXTS.reduce((n, t) => n + t.builtOn.length, 0)} ráépülő adatlap`);
