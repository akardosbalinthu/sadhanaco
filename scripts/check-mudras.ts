/**
 * A Mudrák és bandhák ellenőrzése: npx tsx scripts/check-mudras.ts [várt darabszám]
 * Hangnem, slugok, kötelező bandha-ellenjavallatok, óvatossági szintek (uddijána és mahá legalább fokozott,
 * a bandhás légzésvisszatartás magas), a bandhák nem tartalmaznak végrehajtási lépéseket, források és kapcsolódó lapok.
 */
import { BANDHA_CONTRAINDICATIONS, MUDRAS } from "../src/data/mudras";
import { findResearchHits, getResearch } from "../src/data/research";
import { getAsana } from "../src/data/asanas";
import { getBreathwork } from "../src/data/breathwork";
import { getMeditation } from "../src/data/meditations";

const errors: string[] = [];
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
walk(MUDRAS, "mudras");

const expected = Number(process.argv[2] ?? 0);
if (expected && MUDRAS.length !== expected) errors.push(`darabszám: ${MUDRAS.length}, várt: ${expected}`);

const RANK = { alap: 0, fokozott: 1, magas: 2 } as const;
const MIN_LEVEL: Record<string, keyof typeof RANK> = { "uddijana-bandha": "magas", "maha-bandha": "magas", "maha-mudra": "magas", "khecsari-mudra": "magas" };
const STEP_WORDS = /\b(húzd|szívd|nyomd|tartsd|engedd el|lélegezz|lazítsd)\b/i;

const slugs = new Set<string>();
for (const m of MUDRAS) {
  const e = (msg: string) => errors.push(`${m.slug}: ${msg}`);
  if (!/^[a-z0-9-]+$/.test(m.slug)) e("hibás slug");
  if (slugs.has(m.slug)) e("ismétlődő slug");
  slugs.add(m.slug);
  if (!m.sources.length) e("nincs forrás");
  if (m.summary.length > 260) e(`túl hosszú összefoglaló (${m.summary.length})`);
  if (!m.contraindications.items.length) e("nincs óvatossági tétel");
  if (m.kind === "bandha") {
    for (const c of BANDHA_CONTRAINDICATIONS) if (m.slug !== "dzsihva-bandha" && !m.contraindications.items.includes(c)) e(`hiányzó kötelező ellenjavallat: ${c}`);
    if (!m.form.startsWith("Érintett testtáj")) e("a bandha formaleírása csak az érintett testtájat adhatja meg");
    if (STEP_WORDS.test(m.form) || STEP_WORDS.test(m.summary)) e("végrehajtási utasításnak tűnő szöveg a bandhán");
    if (m.slug !== "dzsihva-bandha" && m.contraindications.level === "alap") e("a bandha óvatossági szintje legalább fokozott");
    if (m.slug !== "dzsihva-bandha" && !m.contraindications.items.some((x) => /tanárral/i.test(x))) e("hiányzik a „tanárral tanulandó” tétel");
  }
  const min = MIN_LEVEL[m.slug];
  if (min && RANK[m.contraindications.level] < RANK[min]) e(`az óvatossági szint legalább ${min}`);
  if (/visszatart/.test(m.form + m.summary) && m.contraindications.level !== "magas" && m.kind !== "fej") {
    if (/bandha|zár/.test(m.form + m.summary)) e("bandhás légzésvisszatartás: a szint „magas” kell legyen");
  }
  const cited = new Set(findResearchHits([m.science.body, m.history].join("\n")).map((h) => h.slug));
  for (const s of cited) if (!getResearch(s)) e(`ismeretlen kutatás: ${s}`);
  for (const r of m.related ?? []) {
    const item = r.kind === "legzes" ? getBreathwork(r.slug) : r.kind === "meditacio" ? getMeditation(r.slug) : getAsana(r.slug);
    if (!item) e(`hiányzó kapcsolódó adatlap: ${r.kind}/${r.slug}`);
    else if (RANK[item.contraindications.level] > RANK[m.contraindications.level] + 1) e(`a kapcsolódó ${r.slug} jóval kockázatosabb, mint a mudrá`);
  }
}
// a légzéstechnikák mahá bandha adatlapja ugyanazt a szintet kapja
const mb = getBreathwork("maha-bandha");
if (mb && mb.contraindications.level !== "magas") errors.push("breathwork/maha-bandha: a bandhás légzésvisszatartás szintje „magas”");

if (errors.length) {
  console.error(`${errors.length} hiba:\n` + errors.map((x) => `  ${x}`).join("\n"));
  process.exit(1);
}
const by = MUDRAS.reduce<Record<string, number>>((a, m) => ((a[m.kind] = (a[m.kind] ?? 0) + 1), a), {});
console.log(`OK: ${MUDRAS.length} tétel`, by);
