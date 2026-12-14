/**
 * A Kutatástár ellenőrzése: npx tsx scripts/check-research.ts [várt darabszám]
 * Slugok, azonosítók (DOI, PubMed), hangnemszabályok; minden tételt idéz legalább egy adatlap; az adatlapok
 * „Szerző és mtsai, év” alakú hivatkozásai közül melyik nem talál tételt (figyelmeztetés, kézi átnézésre);
 * visszavont vagy azonosíthatatlan források nem szerepelhetnek.
 */
import { RESEARCH, STUDY_TYPES, RESEARCH_TOPICS, findResearchHits } from "../src/data/research";
import { RESEARCH_SUBJECTS } from "../src/data/research/subjects";
import { ASANAS } from "../src/data/asanas";
import { BREATHWORKS } from "../src/data/breathwork";
import { MEDITATIONS } from "../src/data/meditations";
import { MANTRAS } from "../src/data/mantras";
import { GLOSSARY } from "../src/data/glossary";
import { MYTHS } from "../src/data/myths";
import { CLASSIC_TEXTS } from "../src/data/texts";
import { LIFESTYLE_PILLARS, LIFESTYLE_TOPICS } from "../src/data/lifestyle";
import { EVIDENCE_CELLS } from "../src/data/evidence-map";
import { HELP_DIFFICULTIES } from "../src/data/help";
import { HRV_GUIDE } from "../src/data/hrv-guide";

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

/** Visszavont vagy nem azonosítható források: egyik adatlapon sem szerepelhetnek. */
const BANNED: { re: RegExp; why: string }[] = [
  { re: /Brooks\s+és\s+(?:mtsai|munkatársai)[^)]{0,20}2016/u, why: "Brooks és mtsai (2016) visszavont cikk" },
  { re: /Shetkar/u, why: "Shetkar és mtsai (2017) nem azonosítható" },
  { re: /Eyerman/u, why: "Eyerman (2013) nem lektorált, nem azonosítható forrás" },
];

const expected = Number(process.argv[2] ?? 0);
if (expected && RESEARCH.length !== expected) errors.push(`darabszám: ${RESEARCH.length}, várt: ${expected}`);

walk(
  RESEARCH.map(({ finding, limits, authors, n }) => ({ finding, limits, authors, n })),
  "research",
);

const slugs = new Set<string>();
for (const r of RESEARCH) {
  const e = (msg: string) => errors.push(`${r.slug}: ${msg}`);
  if (!/^[a-z0-9-]+-\d{4}[a-z]?$/.test(r.slug)) e("hibás slug");
  if (!r.slug.includes(String(r.year))) e("a slug évszáma eltér");
  if (slugs.has(r.slug)) e("ismétlődő slug");
  slugs.add(r.slug);
  if (!r.doi && !r.pmid) e("nincs DOI és PubMed-azonosító");
  if (r.doi && !/^10\.\d{4,9}\/\S+$/.test(r.doi)) e(`hibás DOI: ${r.doi}`);
  if (r.pmid && !/^\d{5,9}$/.test(r.pmid)) e(`hibás PubMed-azonosító: ${r.pmid}`);
  if (!(r.type in STUDY_TYPES)) e(`ismeretlen típus: ${r.type}`);
  if (!(r.topic in RESEARCH_TOPICS)) e(`ismeretlen téma: ${r.topic}`);
  if (r.finding.length < 60) e("túl rövid eredmény");
  if (r.limits.length < 25) e("túl rövid korlát");
  if (!r.cite.length) e("nincs hivatkozási alak");
  if (r.year < 1900 || r.year > 2026) e("valószínűtlen évszám");
  if (/\.$/.test(r.title)) e("a cím ponttal végződik");
}

function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => strings(v, out));
  return out;
}

const docs = [
  ...ASANAS.map((x) => ({ id: `a:${x.slug}`, texts: strings(x) })),
  ...BREATHWORKS.map((x) => ({ id: `b:${x.slug}`, texts: strings(x) })),
  ...MEDITATIONS.map((x) => ({ id: `m:${x.slug}`, texts: strings(x) })),
  ...MANTRAS.map((x) => ({ id: `t:${x.slug}`, texts: strings(x) })),
  ...GLOSSARY.map((x) => ({ id: `f:${x.slug}`, texts: strings(x) })),
  ...LIFESTYLE_PILLARS.map((x) => ({ id: `e:${x.slug}`, texts: strings([x.intro, x.myths, x.yoga]) })),
  ...LIFESTYLE_TOPICS.map((x) => ({ id: `e:${x.slug}`, texts: strings([x.short, x.body, x.steps, x.help ?? ""]) })),
  ...MYTHS.map((x) => ({ id: `h:${x.slug}`, texts: [x.short, x.body] })),
  ...CLASSIC_TEXTS.map((x) => ({ id: `s:${x.slug}`, texts: strings(x) })),
  { id: "segitseg", texts: strings(HELP_DIFFICULTIES) },
  { id: "hrv-meres", texts: strings(HRV_GUIDE) },
];

const cited = new Map<string, number>(RESEARCH.map((r) => [r.slug, 0]));
/** „Szerző (és mtsai / és Társszerző), év” alakú hivatkozás az adatlapokon. */
const CITE = /(?<![\p{L}])(\p{Lu}[\p{L}'’-]+(?:(?:,\s*|\s+és\s+)\p{Lu}[\p{L}'’-]+)*(?:\s+(?:és|&)\s+(?:mtsai\.?|munkatársai|társai))?)(?:\s*\(|,\s*|\s+)((?:19|20)\d{2})(?![\d])/gu;
/** Nem kutatásra utaló, nagybetűs szó + évszám (könyvcím, intézmény, név születési évvel stb.). */
const NOT_RESEARCH = /^(?:A|Az|Egy|Ez|Kr|Kb|Pl|Lásd)$/u;
/** Szándékosan nem a Kutatástárba tartozó hivatkozások (könyv, nem indexelt folyóirat) és téves találatok, indoklással. */
const IGNORE: Record<string, string> = {
  "Zubek 1969": "könyv (Sensory deprivation: fifteen years of research), DOI és PubMed-azonosító nélkül",
  "Greyson 1993": "Journal of Transpersonal Psychology, nem indexelt folyóirat",
  "DNS 1990": "időszak (1990-2000-es évek), nem hivatkozás",
  "FDA-engedély 2002": "esemény évszáma, nem hivatkozás",
  "Jellemanalízis 1933": "könyvcím",
  "Barre, USA 1975": "helyszín és alapítási év",
  "MBSR 1979": "a program indulási éve",
};
const unmatched = new Map<string, string[]>();

for (const d of docs) {
  for (const t of d.texts) {
    for (const b of BANNED) if (b.re.test(t)) errors.push(`${d.id}: ${b.why}`);
    const hits = findResearchHits(t);
    for (const h of hits) cited.set(h.slug, (cited.get(h.slug) ?? 0) + 1);
    for (const m of t.matchAll(CITE)) {
      const name = m[1];
      if (NOT_RESEARCH.test(name)) continue;
      // Csak a tipikus hivatkozási alakok: „X és mtsai, év”, „X és Y (év)”, „(X, év)”, „; X, év”.
      const coauthored = /\sés\s/u.test(name);
      const before = t.slice(Math.max(0, m.index! - 2), m.index!);
      if (!coauthored && !/(?:\(|;\s)$/.test(before)) continue;
      const yearAt = m.index! + m[0].lastIndexOf(m[2]);
      const covered = hits.some((h) => h.start <= yearAt && h.end >= yearAt + 4);
      if (!covered) {
        const key = `${name} ${m[2]}`;
        if (key in IGNORE) continue;
        unmatched.set(key, [...(unmatched.get(key) ?? []), d.id]);
      }
    }
  }
}

// A bizonyítéktérkép cellái slug szerint hivatkoznak.
for (const c of EVIDENCE_CELLS) for (const s of c.sources) if (cited.has(s)) cited.set(s, cited.get(s)! + 1);

for (const [slug, count] of cited) if (count === 0) errors.push(`${slug}: egyik adatlap sem idézi`);
for (const [key, ids] of unmatched) warnings.push(`azonosítatlan hivatkozás: ${key} (${[...new Set(ids)].join(", ")})`);

// Témamegjelölés (a böngészőcím eleje, audit, 5. kör): minden tételhez egy, rövid, a házi szabályok szerint.
walk(RESEARCH_SUBJECTS, "RESEARCH_SUBJECTS");
const researchSlugs = new Set(RESEARCH.map((r) => r.slug));
for (const r of RESEARCH) {
  const s = RESEARCH_SUBJECTS[r.slug];
  if (!s) errors.push(`${r.slug}: nincs témamegjelölés (src/data/research/subjects.ts)`);
  else if (s.length > 40) errors.push(`${r.slug}: túl hosszú témamegjelölés (${s.length} karakter)`);
}
for (const k of Object.keys(RESEARCH_SUBJECTS)) if (!researchSlugs.has(k)) errors.push(`RESEARCH_SUBJECTS.${k}: nincs ilyen kutatás`);

for (const w of warnings) console.log(`FIGYELMEZTETÉS ${w}`);
for (const e of errors) console.log(`HIBA ${e}`);
console.log(`\n${RESEARCH.length} tétel, ${[...cited.values()].reduce((a, b) => a + b, 0)} hivatkozás, ${errors.length} hiba, ${warnings.length} figyelmeztetés`);
process.exit(errors.length ? 1 : 0);
