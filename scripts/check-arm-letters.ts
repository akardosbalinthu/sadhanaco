/**
 * Az ARM 3.0 levelek ellenőrzése: hangnem (gondolatjel, „nemcsak… hanem”, „P.S.”), bekezdéshossz, linkek és a
 * megjelenítés (HTML és szöveges változat). Futtatás:
 *   LINK_SIGNING_SECRET=x NEXT_PUBLIC_SUPABASE_URL=http://x NEXT_PUBLIC_SUPABASE_ANON_KEY=x npx tsx --conditions=react-server scripts/check-arm-letters.ts [mappa]
 * Ha mappát adsz meg, minden levél HTML- és szöveges változata oda kerül átnézésre.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { renderArmLetter, styleViolations, type ArmLetter } from "../src/lib/arm/render";
import { MAIN_SOS_V2 } from "../src/lib/arm/sequences/main-sos";
import { SUB_SOS } from "../src/lib/arm/sequences/sub-sos";
import { REENGAGE } from "../src/lib/arm/sequences/reengage";
import { inviteLetter, triadLetters } from "../src/lib/arm/sequences/events";
import type { ArmEvent } from "../src/lib/arm/events";

const sampleEvent = (kind: ArmEvent["kind"]): ArmEvent => ({
  id: "00000000-0000-4000-8000-000000000001",
  kind,
  title: kind === "kepzes" ? "Bevezetés a Jelenlétbe" : "Meditációs Est",
  startsAt: "2027-01-30T08:00:00Z",
  endsAt: kind === "kepzes" ? "2027-01-30T16:00:00Z" : "2027-01-30T19:30:00Z",
  location: "Udgama ECO Központ, 1094 Budapest, Bokréta utca 32-36.",
  priceHuf: kind === "kepzes" ? 21270 : 3470,
  registrationOpen: true,
  full: false,
  url: "https://akardosbalint.hu/elo-esemenyek",
});

const groups: [string, ArmLetter[], ArmEvent | null][] = [
  ["main", MAIN_SOS_V2, null],
  ...Object.entries(SUB_SOS).map(([k, v]) => [k, v, null] as [string, ArmLetter[], null]),
  ["reengage", REENGAGE, null],
  ["invite-trening", [inviteLetter(sampleEvent("kepzes"))], sampleEvent("kepzes")],
  ["invite-est", [inviteLetter(sampleEvent("nyilt_est"))], sampleEvent("nyilt_est")],
  ["triad-trening", triadLetters(sampleEvent("kepzes")), sampleEvent("kepzes")],
  ["triad-est", triadLetters(sampleEvent("nyilt_est")), sampleEvent("nyilt_est")],
];

const out = process.argv[2];
if (out) mkdirSync(out, { recursive: true });
const problems: string[] = [];
let count = 0;
const ids = new Set<string>();
for (const [name, letters, event] of groups) {
  letters.forEach((l, i) => {
    count++;
    if (ids.has(l.id)) problems.push(`${l.id}: ismétlődő azonosító`);
    ids.add(l.id);
    problems.push(...styleViolations(l));
    if (l.subject.length > 60) problems.push(`${l.id}: a tárgy ${l.subject.length} karakter (legfeljebb 60)`);
    for (const b of l.blocks) {
      if ("p" in b && b.p.length > 420) problems.push(`${l.id}: hosszú bekezdés (${b.p.length} karakter): „${b.p.slice(0, 50)}…”`);
    }
    const r = renderArmLetter(l, {
      subscriberId: "00000000-0000-4000-8000-000000000002",
      firstName: "Anna",
      unsubscribeUrl: "https://akardosbalint.hu/bevezeto/leiratkozas?t=x",
      footerText: "Ezt a levelet azért kapod, mert feliratkoztál a leveleimre.",
      event,
    });
    if (/\{név\}|undefined|NaN/.test(r.html + r.text)) problems.push(`${l.id}: kitöltetlen helyőrző a levélben`);
    if (out) {
      writeFileSync(join(out, `${name}-${i + 1}.html`), r.html);
      writeFileSync(join(out, `${name}-${i + 1}.txt`), `${r.subject}\n\n${r.text}`);
    }
  });
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`ARM-levelek rendben: ${count} levél.`);
