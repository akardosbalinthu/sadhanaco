/**
 * A Napi összeállítás ellenőrzése: npx tsx scripts/check-daily.ts
 * Minden állapotra és napszakra legenerálja az összes lehetséges összeállítást, és ellenőrzi a szabályokat:
 * csak alap óvatosságú, 1-2. nehézségű adatlap; este nincs élénkítő légzés; minden készletben legalább 3 légzés és 3 meditáció;
 * egy napon belül a választás állandó, különböző napokon változik.
 */
import { BREATHWORKS } from "../src/data/breathwork";
import { MEDITATIONS } from "../src/data/meditations";
import { MANTRAS } from "../src/data/mantras";
import { DAILY_STATES, DAILY_STATE_ORDER, pickForDay } from "../src/lib/daily-mix";
import { dailyPools } from "../src/lib/daily-pools";

const errors: string[] = [];
for (const s of Object.values(DAILY_STATES)) for (const t of [s.label, s.direction]) if (/[–—]|nemcsak|nem csak|\s-\s/.test(t)) errors.push(`hangnem: ${t}`);

const pools = dailyPools();
let combos = 0;
const bySlug = (href: string) => href.split("/").pop()!;
for (const id of DAILY_STATE_ORDER) {
  for (const [moment, set] of Object.entries(pools[id])) {
    const where = `${id}/${moment}`;
    if (set!.breath.length < 3) errors.push(`${where}: kevés légzéstechnika (${set!.breath.length})`);
    if (set!.meditation.length < 3) errors.push(`${where}: kevés meditáció (${set!.meditation.length})`);
    if (!set!.asanaHref) errors.push(`${where}: nincs ászanatervező-link`);
    for (const p of set!.breath) {
      const b = BREATHWORKS.find((x) => x.slug === bySlug(p.href))!;
      if (b.difficulty > 2 || b.contraindications.level !== "alap") errors.push(`${where}: nem kezdő vagy nem alap légzés: ${b.slug}`);
      if (moment === "este" && (b.effects.includes("szimpatikus") || b.effects.includes("hiperventillacios") || b.goals.includes("energia"))) errors.push(`${where}: élénkítő légzés este: ${b.slug}`);
      if (b.rhythm.pacer === undefined) errors.push(`${where}: hiányos ritmus: ${b.slug}`);
    }
    for (const p of set!.meditation) {
      const m = MEDITATIONS.find((x) => x.slug === bySlug(p.href))!;
      if (m.difficulty > 2 || m.contraindications.level !== "alap") errors.push(`${where}: nem kezdő vagy nem alap meditáció: ${m.slug}`);
    }
    for (const p of set!.mantra) {
      const m = MANTRAS.find((x) => x.slug === bySlug(p.href))!;
      if (m.difficulty > 2 || m.cautions.level !== "alap") errors.push(`${where}: nem kezdő vagy nem alap mantra: ${m.slug}`);
    }
    combos += set!.breath.length * set!.meditation.length * Math.max(1, set!.mantra.length);
    // napon belül állandó, egy év alatt változatos
    const a = pickForDay(set!.breath, "2027-01-01", where);
    if (a !== pickForDay(set!.breath, "2027-01-01", where)) errors.push(`${where}: a választás nem determinisztikus`);
    const seen = new Set<string>();
    for (let d = 1; d <= 28; d++) seen.add(pickForDay(set!.breath, `2027-02-${String(d).padStart(2, "0")}`, where)!.href);
    if (set!.breath.length >= 3 && seen.size < 3) errors.push(`${where}: egy hónap alatt kevesebb mint 3 különböző légzés`);
  }
}
if (errors.length) {
  console.error(`${errors.length} hiba:\n` + errors.map((x) => `  ${x}`).join("\n"));
  process.exit(1);
}
console.log(`OK: ${DAILY_STATE_ORDER.length} állapot, ${combos} lehetséges összeállítás ellenőrizve`);
