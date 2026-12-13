/**
 * Az Idővonal ellenőrzése: npx tsx scripts/check-timeline.ts
 * Minden esemény létező Tudástár-lapra mutat; a kutatás és a klasszikus szöveg éve egyezik a forráséval; az adatlapra
 * mutató eseménynél a megjelenített évszám (vagy évszázad) és a megnevezett személyek szerepelnek az adatlap szövegében.
 */
import { TIMELINE, TIMELINE_TRADITION_ORDER } from "../src/data/timeline";
import { getBreathwork } from "../src/data/breathwork";
import { getMeditation } from "../src/data/meditations";
import { getGlossaryEntry } from "../src/data/glossary";
import { CLASSIC_TEXTS } from "../src/data/texts";
import { RESEARCH } from "../src/data/research";

const errors: string[] = [];
const strings = (x: unknown): string[] =>
  typeof x === "string" ? [x] : Array.isArray(x) ? x.flatMap(strings) : x && typeof x === "object" ? Object.values(x).flatMap(strings) : [];
const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Nevek, amelyek az eseményszövegben vannak, de az adatlapon más alakban (indoklással). */
const NAME_OK = new Set(["Kr", "Az", "A", "Egy", "Isten", "Japánban", "Kínában", "Tibetbe", "Tibetben", "Japánba", "Burmában", "Srí", "Lankán", "Indiából", "Indiában", "Londonban", "Montréalban", "Konyában", "Chicagóban", "Worcesterben", "Tiruvannámalaiban", "Han", "Tang", "Szung", "Csen", "Szent", "Szovjetunióban", "Jézus", "Korán", "Buddha", "Óm", "Mahábhárata", "Science", "JAMA", "Internal", "Medicine", "Institute", "HeartMath", "MBSR", "MBCT", "EEG", "Plum", "Village", "Quanzhen", "Kínai", "Egészségügyi", "Csikung", "Szövetség", "Athosz", "Ki", "Bihari", "Jógaiskolában", "Egyesült", "Államokban", "Ábrahám", "Palamasz", "Gergely", "Loyolai", "Ignác", "Lelkigyakorlatok", "Breszlovi", "Értekezés"]);

for (const e of TIMELINE) {
  const id = `${e.year} ${e.title}`;
  if (!TIMELINE_TRADITION_ORDER.includes(e.tradition)) errors.push(`${id}: ismeretlen hagyomány`);
  for (const s of [e.title, e.body, e.label ?? ""]) {
    if (/[–—]/.test(s) || /\s-\s/.test(s)) errors.push(`${id}: gondolatjel`);
    if (/nemcsak|nem csak/i.test(s)) errors.push(`${id}: „nemcsak” szerkezet`);
    if (/gyógy[íi]t|meggyógy/i.test(s)) errors.push(`${id}: gyógyítási ígéret`);
  }
  const { kind, slug } = e.ref;
  if (kind === "kutatas") {
    const r = RESEARCH.find((x) => x.slug === slug);
    if (!r) errors.push(`${id}: hiányzó kutatás: ${slug}`);
    else if (r.year !== e.year || e.label) errors.push(`${id}: a kutatás éve ${r.year}, címke nélkül kell`);
    continue;
  }
  if (kind === "szoveg") {
    const t = CLASSIC_TEXTS.find((x) => x.slug === slug);
    if (!t) errors.push(`${id}: hiányzó szöveg: ${slug}`);
    else if (Math.abs(t.year - e.year) > 1 || e.label) errors.push(`${id}: a szöveg éve ${t.year}, címke nélkül kell`);
    continue;
  }
  const item = kind === "legzes" ? getBreathwork(slug) : kind === "meditacio" ? getMeditation(slug) : getGlossaryEntry(slug);
  if (!item) {
    errors.push(`${id}: hiányzó adatlap: ${kind}/${slug}`);
    continue;
  }
  const text = fold(strings(item).join(" "));
  const shown = e.label ?? String(e.year);
  for (const n of shown.match(/\d+/g) ?? []) if (!text.includes(n)) errors.push(`${id}: a(z) „${n}” nem szerepel az adatlapon (${slug})`);
  for (const w of `${e.title} ${e.body}`.match(/\p{Lu}[\p{L}-]+/gu) ?? []) {
    if (NAME_OK.has(w)) continue;
    const stem = fold(w).slice(0, Math.max(4, w.length - 3));
    if (!text.includes(stem)) errors.push(`${id}: a(z) „${w}” nem szerepel az adatlapon (${slug})`);
  }
}
if (TIMELINE.length < 70) errors.push(`kevés esemény: ${TIMELINE.length}`);
if (errors.length) {
  console.error(`${errors.length} hiba:\n` + errors.map((x) => `  ${x}`).join("\n"));
  process.exit(1);
}
console.log(`OK: ${TIMELINE.length} esemény, ${TIMELINE_TRADITION_ORDER.map((t) => `${t} ${TIMELINE.filter((e) => e.tradition === t).length}`).join(", ")}`);
