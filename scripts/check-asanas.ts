/**
 * Az Ászanák Enciklopédiája adatainak ellenőrzése: npx tsx scripts/check-asanas.ts [várt darabszám]
 * Sorszámok, slugok, hivatkozások, kötelező mezők, illusztrációk, biztonsági szabályok és hangnemszabályok.
 */
import { ASANAS } from "../src/data/asanas";
import { FIGURE, figureGeometry } from "../src/lib/asana-figure";
import { SEQUENCES, SEQUENCE_GROUPS, CLASSIC } from "../src/data/asanas/styles";

const expected = Number(process.argv[2] ?? 164);
/** Kivételek: sík vetületben nem ábrázolható ízületi helyzetek (lótusz, láb a fej mögött, kötés, oldalra nyúló végtag) és valódi, erős csípőfeszítés. */
const PROJECTION = new Set([
  "tittibhasana", "astavakrasana", "supta-kurmasana", "sucirandhrasana", "yoga-nidrasana", "bhairavasana", "skandasana-astanga",
  "akarna-dhanurasana", "yoga-dandasana", "urdhva-padmasana", "karandavasana", "eka-pada-sirsasana", "dwi-pada-sirsasana",
  "chakorasana", "durvasasana", "urdhva-kukkutasana", "viranchyasana", "trivikramasana", "ardha-baddha-padmottanasana",
  "marichyasana-a", "marichyasana-b", "parsva-balasana", "pasasana", "baddha-hasta-sirsasana", "parivrtta-utkatasana",
  "bharadvajasana", "parighasana-astanga", "supta-urdhva-pada-vajrasana",
  // Valódi, erős csípőfeszítés a hátsó lábon (spárga, galamb, táncos, hídból emelt láb).
  "natarajasana", "urdhva-dhanurasana", "eka-pada-rajakapotasana", "hanumanasana", "eka-pada-viparita-dandasana", "raja-kapotasana",
]);
const errors: string[] = [];
const slugs = new Set<string>();

function walk(value: unknown, path: string, slug: string) {
  if (typeof value === "string") {
    if (/[–—]/.test(value)) errors.push(`${slug} ${path}: gondolatjel (– vagy —)`);
    if (/\s-\s/.test(value)) errors.push(`${slug} ${path}: gondolatjelként használt kötőjel`);
    if (/nemcsak|nem csak|ne csak/i.test(value)) errors.push(`${slug} ${path}: „nemcsak… hanem” szerkezet`);
    if (!value.trim()) errors.push(`${slug} ${path}: üres szöveg`);
  } else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}[${i}]`, slug));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) walk(v, `${path}.${k}`, slug);
}

ASANAS.forEach((a, i) => {
  const e = (msg: string) => errors.push(`${a.slug}: ${msg}`);
  if (a.number !== i + 1) e(`sorszám ${a.number}, várt ${i + 1}`);
  if (slugs.has(a.slug)) e("ismétlődő slug");
  if (!/^[a-z0-9-]+$/.test(a.slug)) e("hibás slug");
  slugs.add(a.slug);
  if (!/\(.+\)$/.test(a.name)) e("a név végén zárójelben a szanszkrit név");
  if (a.indications.length < 2) e("kevés javallat");
  if (a.contraindications.items.length < 1) e("hiányzó óvintézkedés");
  if (a.form.keyPoints.length < 3) e("kevés kulcspont");
  if (a.goals.length === 0) e("hiányzó cél");
  if (a.areas.length === 0) e("hiányzó testtáj");
  // Biztonsági szabályok
  if (a.difficulty >= 4 && a.contraindications.level === "alap") e("haladó ászana általános óvatossággal");
  if (a.category === "forditott" && a.difficulty >= 4 && !a.contraindications.risks.includes("vernyomas")) e("fordított helyzet vérnyomás-figyelmeztetés nélkül");
  if (a.contraindications.level === "magas" && a.difficulty < 4) e("felügyeletet igénylő, de kezdő szintű");
  // Lépésről lépésre vezető, felszólító szöveg nem lehet az adatlapon.
  if (/\b(\d+\.\s*lépés|először\s+\w+[dj]\b)/i.test(a.form.body)) e("lépésről lépésre vezetett szöveg");
  // Illusztráció: a figura a rajzterületen belül marad.
  const g = figureGeometry(a.pose);
  const out = g.segments.some((s) => [s.x1, s.x2].some((x) => x < 0 || x > FIGURE.width) || [s.y1, s.y2].some((y) => y < 0 || y > FIGURE.height));
  if (out) e("az illusztráció kilóg a rajzterületről");
  // Légzés és tekintetpont: minden adatlapon.
  if (!a.practice) e("hiányzó belépési légzés és drishti (breath-gaze.ts)");
  // Anatómiai irány (oldalnézet): a csípő nem feszül túl erősen hátra, a térd és a könyök nem hajlik visszafelé.
  // Így derül ki egy tükrözött rajz is (pl. ha a lefelé néző kutya orra és lábfeje rossz irányba áll).
  // A lótusz, a fej mögötti láb és a kötések sík vetülete kivétel (PROJECTION).
  if (a.pose.view === "side" && !PROJECTION.has(a.slug)) {
    const n = (d: number) => ((((d % 360) + 540) % 360) - 180);
    const wrap = (x: number) => Math.abs(x) > 150;
    const [t0] = a.pose.torso;
    a.pose.legs.forEach((l, i) => {
      const hip = n(t0 + 180 - l.a);
      const knee = n(l.b - l.a);
      if (hip < -60 && !wrap(hip)) e(`${i}. láb: csípő ${hip}° hátrafeszítés (tükrözött rajz?)`);
      if (knee < -15 && !wrap(knee)) e(`${i}. láb: térd ${knee}° visszahajlás`);
    });
    a.pose.arms.forEach((m, i) => {
      const elbow = n(m.a - m.b);
      if (elbow < -20 && !wrap(elbow)) e(`${i}. kar: könyök ${elbow}° visszahajlás`);
    });
  }
  walk(a, "", a.slug);
});
for (const a of ASANAS) for (const r of a.related ?? []) if (!slugs.has(r)) errors.push(`${a.slug}: ismeretlen rokon slug: ${r}`);
for (const a of ASANAS) if (a.variantOf && (!slugs.has(a.variantOf) || a.variantOf === a.slug)) errors.push(`${a.slug}: hibás alapforma: ${a.variantOf}`);
for (const [id, s] of Object.entries(SEQUENCES)) {
  for (const x of s.slugs) if (!slugs.has(x)) errors.push(`sorozat ${id}: ismeretlen slug: ${x}`);
  if (new Set(s.slugs).size !== s.slugs.length) errors.push(`sorozat ${id}: ismétlődő slug`);
  if (!SEQUENCE_GROUPS[s.group].order.includes(id as never)) errors.push(`sorozat ${id}: hiányzik a csoport sorrendjéből`);
}
for (const x of CLASSIC) if (!slugs.has(x)) errors.push(`klasszikus: ismeretlen slug: ${x}`);
if (ASANAS.length !== expected) errors.push(`darabszám: ${ASANAS.length}, várt ${expected}`);

console.log(`${ASANAS.length} adatlap, ${errors.length} hiba`);
for (const x of errors) console.log(" · " + x);
process.exit(errors.length ? 1 : 0);
