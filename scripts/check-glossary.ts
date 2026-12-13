/**
 * A Fogalomtár ellenőrzése: npx tsx scripts/check-glossary.ts [várt darabszám]
 * Slugok, rokon fogalmak, linkelési minták (fordulnak, a címszóra illeszkednek, nem ütköznek), előfordulás a gyűjteményekben,
 * a vitatott fogalmaknál kötelező „Mit tudunk és mit nem” rész, hangnemszabályok.
 */
import { GLOSSARY, entryRegex, findGlossaryHits, patternSource } from "../src/data/glossary";
import { ASANAS } from "../src/data/asanas";
import { BREATHWORKS } from "../src/data/breathwork";
import { MEDITATIONS } from "../src/data/meditations";
import { MANTRAS } from "../src/data/mantras";
import { MYTHS } from "../src/data/myths";
import { CLASSIC_TEXTS } from "../src/data/texts";
import { LIFESTYLE_PILLARS, LIFESTYLE_TOPICS } from "../src/data/lifestyle";

const errors: string[] = [];
const warnings: string[] = [];

function walk(value: unknown, path: string) {
  if (typeof value === "string") {
    if (/[–—]/.test(value)) errors.push(`${path}: gondolatjel (– vagy —)`);
    if (/\s-\s/.test(value)) errors.push(`${path}: gondolatjelként használt kötőjel`);
    if (/nemcsak|nem csak/i.test(value)) errors.push(`${path}: „nemcsak… hanem” szerkezet`);
    if (/gyógy[íi]t|meggyógy/i.test(value)) errors.push(`${path}: gyógyítási ígéret`);
    if (!value.trim()) errors.push(`${path}: üres szöveg`);
  } else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}[${i}]`));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) walk(v, `${path}.${k}`);
}

/** Vitatott vagy gyakran túlzó állításokkal övezett fogalmak: náluk kötelező a „Mit tudunk és mit nem” rész. */
const DISPUTED = ["polivagalis-modell", "vagusideg", "hrv", "csakra", "kundalini", "prana", "nadi", "alapertelmezett-halozat", "nitrogen-monoxid", "mindfulness", "csi"];

/** Szándékosan nem linkelt vagy a gyűjteményekben (még) elő nem forduló fogalmak, indoklással. */
const NO_OCCURRENCE_OK: Record<string, string> = {
  "tolerancia-ablak": "minden meditációs adatlap „Ha túl sok lesz” blokkjában szerepel (komponensszöveg, nem adat)",
  bizonyitekszint: "minden adatlap bizonyítékszint-jelölése erre utal (komponensszöveg, nem adat)",
  "keresztcsonti-csipoizulet": "önálló anatómiai alapfogalom; az adatlapok a keresztcsontot említik, az ízületet nem",
  fascia: "önálló anatómiai alapfogalom a nyújtásról szóló kérdésekhez",
  hipermobilitas: "önálló anatómiai alapfogalom; a túlnyújtás kockázatához",
  "ortosztatikus-hipotenzio": "önálló élettani alapfogalom; a fordított és a hosszú álló helyzetek utáni szédüléshez",
  alvashigienia: "életmódorvoslási alapfogalom; az alvás pillérének szövege körülírja",
  kronotipus: "életmódorvoslási alapfogalom az alvás pilléréhez",
  alkoholegyseg: "életmódorvoslási alapfogalom; a szövegek grammban és pohárban írnak",
};

const expected = Number(process.argv[2] ?? 0);
if (expected && GLOSSARY.length !== expected) errors.push(`darabszám: ${GLOSSARY.length}, várt: ${expected}`);

walk(GLOSSARY, "glossary");

const slugs = new Set<string>();
const terms = new Set<string>();
for (const g of GLOSSARY) {
  const e = (msg: string) => errors.push(`${g.slug}: ${msg}`);
  if (!/^[a-z0-9-]+$/.test(g.slug)) e("hibás slug");
  if (slugs.has(g.slug)) e("ismétlődő slug");
  slugs.add(g.slug);
  const t = g.term.toLocaleLowerCase("hu");
  if (terms.has(t)) e("ismétlődő címszó");
  terms.add(t);
  if (g.short.length < 40) e("túl rövid meghatározás");
  if (g.short.length > 320) e(`túl hosszú meghatározás (${g.short.length})`);
  if (g.body.length < 100) e("túl rövid kifejtés");
  if (!g.match.length) e("nincs linkelési minta");
  if (g.related.includes(g.slug)) e("önmagára hivatkozik");
  if (DISPUTED.includes(g.slug) && !g.known) e("vitatott fogalom: hiányzik a „Mit tudunk és mit nem” rész");
  for (const p of g.match) {
    try {
      new RegExp(patternSource(p), "u");
    } catch {
      e(`hibás minta: ${p}`);
    }
  }
  try {
    const re = entryRegex(g);
    const names = [g.term, ...(g.original ? [g.original] : []), ...g.synonyms];
    if (!names.some((n) => [...n.matchAll(re)].length)) e("a minták egyik névre sem illeszkednek");
  } catch {
    e("a minták nem fordulnak");
  }
}
for (const g of GLOSSARY) for (const r of g.related) if (!slugs.has(r)) errors.push(`${g.slug}: ismeretlen rokon fogalom: ${r}`);

// Ütközés: egy fogalom címszava ne linkeljen egy másik fogalomra (pl. „prána” a „pránájáma” belsejében).
for (const g of GLOSSARY) {
  const hits = findGlossaryHits(g.term);
  const other = hits.find((h) => h.slug !== g.slug && h.start === 0 && h.end === g.term.length);
  if (other) errors.push(`${g.slug}: a címszó teljes egészében egy másik fogalomra linkel: ${other.slug}`);
}

// Előfordulás a gyűjteményekben (ugyanaz a logika, mint a szócikk „Hol fordul elő” listájánál).
function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => strings(v, out));
  return out;
}
const counts = new Map(GLOSSARY.map((g) => [g.slug, 0]));
for (const item of [...ASANAS, ...BREATHWORKS, ...MEDITATIONS, ...MANTRAS]) {
  const found = new Set(findGlossaryHits(strings(item).join("\n")).map((h) => h.slug));
  for (const s of found) counts.set(s, (counts.get(s) ?? 0) + 1);
}
// A „Hol fordul elő” lista a klasszikus szövegeket, az életmódorvoslási lapokat és a tévhiteket is figyeli (src/lib/glossary-usage.ts).
const otherDocs = [
  ...CLASSIC_TEXTS.map((t) => strings([t.origin, t.structure, t.reading, ...t.chapters.map((c) => c.summary)])),
  ...LIFESTYLE_PILLARS.map((p) => strings([p.intro, p.myths, p.yoga])),
  ...LIFESTYLE_TOPICS.map((t) => strings([t.short, t.body, t.steps, t.help ?? ""])),
  ...MYTHS.map((m) => [m.short, m.body]),
];
for (const doc of otherDocs) {
  for (const s of new Set(findGlossaryHits(doc.join("\n")).map((h) => h.slug))) counts.set(s, (counts.get(s) ?? 0) + 1);
}
for (const [slug, n] of counts) {
  if (n === 0 && !(slug in NO_OCCURRENCE_OK)) warnings.push(`${slug}: egyetlen adatlapon sem fordul elő`);
}

// Gyanúsan sok előfordulás: a minta valószínűleg túl tág.
const total = ASANAS.length + BREATHWORKS.length + MEDITATIONS.length + MANTRAS.length;
for (const [slug, n] of counts) if (n > total * 0.6) warnings.push(`${slug}: ${n}/${total} adatlapon fordul elő, ellenőrizd a mintát`);

for (const w of warnings) console.warn(`FIGYELEM ${w}`);
for (const e of errors) console.error(`HIBA ${e}`);
const top = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([s, n]) => `${s} ${n}`).join(", ");
console.log(`${GLOSSARY.length} fogalom, ${errors.length} hiba, ${warnings.length} figyelmeztetés. Leggyakoribb: ${top}`);
process.exit(errors.length ? 1 : 0);
