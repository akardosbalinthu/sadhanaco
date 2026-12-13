/**
 * Az életmódorvoslási lapok ellenőrzése: npx tsx scripts/check-lifestyle.ts [várt témaszám]
 * Hangnem, slugok, kutatáshivatkozások (léteznek, és a szövegben is idézve vannak), gyakorlási ajánlók
 * (kezdő, nem magas óvatosságú adatlap, legfeljebb 3), receptek (legfeljebb 6, allergénjelöléssel, egészségi ígéret nélkül).
 */
import { LIFESTYLE_DISCLAIMER, LIFESTYLE_PILLARS, LIFESTYLE_TOPICS, RECIPES } from "../src/data/lifestyle";
import { findResearchHits, getResearch } from "../src/data/research";
import { getAsana } from "../src/data/asanas";
import { getBreathwork } from "../src/data/breathwork";
import { getMeditation } from "../src/data/meditations";
import { PILLAR_PAGE, PILLARS } from "../src/lib/lifestyle-compass";
import { GUIDELINES } from "../src/data/lifestyle/guidelines";

const errors: string[] = [];

function walk(value: unknown, path: string) {
  if (typeof value === "string") {
    if (/[–—]/.test(value)) errors.push(`${path}: gondolatjel (– vagy —)`);
    if (/\s-\s/.test(value)) errors.push(`${path}: gondolatjelként használt kötőjel`);
    if (/nemcsak|nem csak/i.test(value)) errors.push(`${path}: „nemcsak… hanem” szerkezet`);
    if (/gyógy[íi]t|meggyógy|garant[áa]l/i.test(value)) errors.push(`${path}: gyógyítási ígéret`);
    if (/\borvos(?:ként|unk)\b|\bdoktor\b/i.test(value)) errors.push(`${path}: orvosnak nevezés gyanúja`);
    if (/\d\s*[–-]\s+\d|\d\s+-\d/.test(value)) errors.push(`${path}: tartomány szóközzel`);
    if (!value.trim()) errors.push(`${path}: üres szöveg`);
  } else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}[${i}]`));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) walk(v, `${path}.${k}`);
}

walk(LIFESTYLE_PILLARS, "pillars");
walk(LIFESTYLE_TOPICS, "topics");
walk(RECIPES, "recipes");
walk(GUIDELINES, "guidelines");
for (const g of GUIDELINES) {
  if (g.url && !/^https:\/\//.test(g.url)) errors.push(`guidelines: ${g.text.slice(0, 30)}: a link nem https`);
  if (g.year < 2010 || g.year > 2026) errors.push(`guidelines: ${g.text.slice(0, 30)}: gyanús évszám`);
}
walk(LIFESTYLE_DISCLAIMER, "disclaimer");
if (!/nem orvos/.test(LIFESTYLE_DISCLAIMER)) errors.push("disclaimer: hiányzik a „nem orvos” mondat");

const expected = Number(process.argv[2] ?? 0);
if (expected && LIFESTYLE_TOPICS.length !== expected) errors.push(`témaszám: ${LIFESTYLE_TOPICS.length}, várt: ${expected}`);

// pillérek: ugyanaz a hat, mint az Életmód-térképé, és a térkép linkje a pillérlapra mutat
const ids = PILLARS.map((p) => p.id);
if (LIFESTYLE_PILLARS.map((p) => p.id).join() !== ids.join()) errors.push("a pillérek sorrendje vagy köre eltér az Életmód-térképétől");
for (const p of LIFESTYLE_PILLARS) {
  const e = (msg: string) => errors.push(`pillér ${p.slug}: ${msg}`);
  if (PILLAR_PAGE[p.id] !== `/eletmodorvoslas/${p.slug}`) e("a PILLAR_PAGE link nem erre a lapra mutat");
  if (p.recommendations.length < 2) e("kevés ajánlás");
  if (p.recommendations.some((r) => !r.source.trim())) e("forrás nélküli ajánlás");
  if (!p.myths.length) e("nincs tévhit");
  if (!p.yoga.trim()) e("nincs jógakapcsolat");
  if (LIFESTYLE_TOPICS.filter((t) => t.pillar === p.id).length < 3) e("kevesebb mint 3 témalap");
  for (const s of p.research) if (!getResearch(s)) e(`ismeretlen kutatás: ${s}`);
  const own = [p.intro, p.yoga, ...p.myths.map((m) => m.answer), ...LIFESTYLE_TOPICS.filter((t) => t.pillar === p.id).map((t) => t.body)];
  const cited = new Set(own.flatMap((x) => findResearchHits(x).map((h) => h.slug)));
  for (const s of p.research) if (!cited.has(s)) e(`a(z) ${s} kutatás sem a pillérlapon, sem a témalapjain nincs idézve`);
}

const slugs = new Set<string>();
for (const t of LIFESTYLE_TOPICS) {
  const e = (msg: string) => errors.push(`téma ${t.slug}: ${msg}`);
  if (!/^[a-z0-9-]+$/.test(t.slug)) e("hibás slug");
  if (slugs.has(t.slug)) e("ismétlődő slug");
  slugs.add(t.slug);
  if (t.short.length > 320) e(`túl hosszú rövid válasz (${t.short.length})`);
  if (t.body.length < 300) e("túl rövid kifejtés");
  if (t.steps.length < 3 || t.steps.length > 5) e(`a lépések száma ${t.steps.length} (3-5 kell)`);
  if (!t.research.length) e("nincs forrás");
  const cited = new Set(findResearchHits(t.body).map((h) => h.slug));
  for (const s of t.research) {
    if (!getResearch(s)) e(`ismeretlen kutatás: ${s}`);
    else if (!cited.has(s)) e(`a(z) ${s} kutatás a szövegben nincs idézve`);
  }
  for (const s of cited) if (!t.research.includes(s)) e(`a szövegben idézett ${s} hiányzik a forráslistából`);
  const practices = t.practices ?? [];
  if (practices.length > 3) e("3-nál több gyakorlás");
  for (const r of practices) {
    if (r.kind === "tervezo") {
      if (!/^[a-z]+=\d+(&[a-z]+=\d+)*$/.test(r.query)) e(`hibás tervező-paraméter: ${r.query}`);
      continue;
    }
    const item = r.kind === "legzes" ? getBreathwork(r.slug) : r.kind === "meditacio" ? getMeditation(r.slug) : getAsana(r.slug);
    if (!item) e(`hiányzó adatlap: ${r.kind}/${r.slug}`);
    else if (item.difficulty > 2 || item.contraindications.level === "magas") e(`nem kezdőnek való gyakorlás: ${r.slug}`);
  }
}

if (RECIPES.length > 6) errors.push(`recept: ${RECIPES.length} (legfeljebb 6)`);
const recipeSlugs = new Set<string>();
for (const r of RECIPES) {
  const e = (msg: string) => errors.push(`recept ${r.slug}: ${msg}`);
  if (recipeSlugs.has(r.slug)) e("ismétlődő slug");
  recipeSlugs.add(r.slug);
  if (!Array.isArray(r.allergens)) e("nincs allergénjelölés");
  const text = [...r.ingredients, ...r.steps, r.tip ?? ""].join(" ").toLowerCase();
  if (/egészséges|egészségre|immun|méregtelen|fogyaszt[óa] hatás|véd[ie]?\b/.test(text)) e("egészségi állítás a receptben");
  const checks: [RegExp, string][] = [
    [/zab|búza|teljes kiőrlés|kenyér|tészta|árpa|rozs/, "gluten"],
    [/\bdió|mandula|kesudió|mogyoró(?!.*föld)/, "dio"],
    [/tahini|szezám/, "szezam"],
    [/szója|tofu|tempeh/, "szoja"],
    [/zeller/, "zeller"],
    [/mustár/, "mustar"],
    [/\btej\b|vaj\b|sajt|joghurt|tejföl/, "tej"],
    [/tojás/, "tojas"],
  ];
  const ing = r.ingredients.join(" ").toLowerCase();
  for (const [re, a] of checks) if (re.test(ing) && !r.allergens.includes(a as never)) e(`hiányzó allergén: ${a}`);
}

if (errors.length) {
  console.error(`${errors.length} hiba:\n` + errors.map((x) => `  ${x}`).join("\n"));
  process.exit(1);
}
console.log(`OK: ${LIFESTYLE_PILLARS.length} pillér, ${LIFESTYLE_TOPICS.length} témalap, ${RECIPES.length} recept`);
