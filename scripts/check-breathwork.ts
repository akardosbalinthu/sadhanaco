/**
 * A Légzéstechnikai Enciklopédia adatainak ellenőrzése: npx tsx scripts/check-breathwork.ts [várt darabszám]
 * Sorszámok, slugok, hivatkozások, kötelező mezők, ritmusadatok, biztonsági szabályok és hangnemszabályok.
 */
import { BREATHWORKS } from "../src/data/breathwork";
import { getMeditation } from "../src/data/meditations";

const expected = Number(process.argv[2] ?? 84);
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

BREATHWORKS.forEach((b, i) => {
  const e = (msg: string) => errors.push(`${b.slug}: ${msg}`);
  if (b.number !== i + 1) e(`sorszám ${b.number}, várt ${i + 1}`);
  if (slugs.has(b.slug)) e("ismétlődő slug");
  if (!/^[a-z0-9-]+$/.test(b.slug)) e("hibás slug");
  slugs.add(b.slug);
  if (b.indications.length < 3) e("kevés javallat");
  if (b.contraindications.items.length < 3) e("kevés kontraindikáció");
  if (b.science.mechanisms.length < 2) e("kevés élettani mechanizmus");
  if (b.method.mechanics.length < 2) e("kevés mechanikai kulcspont");
  if (b.goals.length === 0) e("hiányzó cél");
  if (b.effects.length === 0) e("hiányzó hatáskategória");
  if (b.meditation && !getMeditation(b.meditation)) e(`ismeretlen meditációs adatlap: ${b.meditation}`);

  const r = b.rhythm;
  const c = b.contraindications;
  if (r.ratio !== "változó" && !/^\d+(,\d+)?(:\d+(,\d+)?){3}$/.test(r.ratio)) e(`hibás arány: ${r.ratio}`);
  for (const s of r.steps ?? []) if (!(s.seconds > 0)) e("nem pozitív fázishossz");
  if (r.pacer) {
    if (!r.steps?.length) e("ütemező ritmus nélkül");
    if (c.level === "magas") e("magas kockázatú technikához ütemező");
    if ((r.steps ?? []).some((s) => s.seconds < 1)) e("ütemező 1 mp-nél rövidebb fázissal");
  }
  // Biztonsági szabályok
  if ((c.risks.includes("hiperventillacio") || c.risks.includes("tudopakolas")) && !c.risks.includes("viz")) e("hiperventiláció vagy tüdőpakolás víz-figyelmeztetés nélkül");
  if (c.risks.includes("tudopakolas") && c.level !== "magas") e("tüdőpakolás nem magas kockázati szinten");
  if (b.states.includes("panik") && (c.risks.includes("hiperventillacio") || c.risks.includes("visszatartas") || b.difficulty > 2))
    e("pánik állapothoz csak könnyű, visszatartás és hiperventiláció nélküli technika ajánlható");
  if (b.states.includes("alvas") && c.risks.includes("hiperventillacio")) e("alvás állapothoz hiperventilációs technika");
  // Szakmai lektorálás (2026. december 13.) szabályai
  if (r.pacer && b.difficulty >= 4) e("4-es vagy nehezebb technikához ütemező");
  if ((r.steps ?? []).some((s) => (s.kind === "bent" || s.kind === "kint") && s.seconds >= 4) && !c.risks.includes("visszatartas"))
    e("4 mp-es vagy hosszabb tartás visszatartás-címke nélkül");
  if (b.difficulty === 5 && c.level !== "magas") e("5-ös nehézség nem magas kockázati szinten");
  if (c.level === "magas" && b.states.length) e("magas kockázatú technika az állapot-ajánlóban");
  if (c.level === "alap" && c.risks.some((x) => x !== "visszatartas")) e("kiemelt kockázat (a rövid tartáson kívül) alap szinten");
  if (r.pacerCycles && (!r.pacer || r.pacerCycles.some((n) => !Number.isInteger(n) || n < 1))) e("hibás ütemező-körszám");
  walk(b, "", b.slug);
});
for (const b of BREATHWORKS) for (const r of b.related ?? []) if (!slugs.has(r)) errors.push(`${b.slug}: ismeretlen rokon slug: ${r}`);
if (BREATHWORKS.length !== expected) errors.push(`darabszám: ${BREATHWORKS.length}, várt ${expected}`);

const missingRelated = errors.filter((x) => x.includes("ismeretlen rokon")).length;
console.log(`${BREATHWORKS.length} adatlap, ${errors.length} hiba${missingRelated ? ` (ebből ${missingRelated} még nem létező rokon hivatkozás)` : ""}`);
for (const x of errors) console.log(" · " + x);
process.exit(errors.length ? 1 : 0);
