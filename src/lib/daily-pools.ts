import { BREATHWORKS } from "@/data/breathwork";
import { MEDITATIONS } from "@/data/meditations";
import { MANTRAS } from "@/data/mantras";
import { nameParts } from "@/lib/seo";
import { DAILY_STATES, DAILY_STATE_ORDER, type DailyPick, type DailyPools, type Moment } from "@/lib/daily-mix";

/** Este nem ajánlunk élénkítő légzést. */
const EVENING_EXCLUDED_EFFECTS = new Set(["szimpatikus", "hiperventillacios"]);

const shortText = (s: string) => (s.length > 170 ? `${s.slice(0, 167).replace(/\s+\S*$/, "")}…` : s);

/** A jelöltek állapotonként és napszakonként (buildkor; csak alap óvatosságú, 1-2. nehézségű adatlap). */
export function dailyPools(): DailyPools {
  const out = {} as DailyPools;
  for (const id of DAILY_STATE_ORDER) {
    const st = DAILY_STATES[id];
    out[id] = {};
    for (const moment of Object.keys(st.asanaGoal) as Moment[]) {
      const eligible = BREATHWORKS.filter(
        (b) =>
          b.difficulty <= 2 &&
          b.contraindications.level === "alap" &&
          !(moment === "este" && (b.effects.some((e) => EVENING_EXCLUDED_EFFECTS.has(e)) || b.goals.includes("energia"))),
      );
      // elsősorban az állapotra ajánlott technikák; ha kevés, a célra ajánlottak is
      let breathItems = eligible.filter((b) => b.states.some((s) => st.breathStates.includes(s)));
      if (breathItems.length < 3) breathItems = [...breathItems, ...eligible.filter((b) => !breathItems.includes(b) && b.goals.some((g) => st.breathGoals.includes(g)))];
      const breath: DailyPick[] = breathItems.map((b) => ({ href: `/legzestechnikak/${b.slug}`, name: nameParts(b.name).base, summary: shortText(b.summary) }));
      const meditation: DailyPick[] = MEDITATIONS.filter(
        (m) => m.difficulty <= 2 && m.contraindications.level === "alap" && m.states.some((s) => st.medStates.includes(s)),
      ).map((m) => ({ href: `/meditaciok/${m.slug}`, name: nameParts(m.name).base, summary: shortText(m.summary) }));
      const mantra: DailyPick[] = MANTRAS.filter(
        (m) => m.difficulty <= 2 && m.cautions.level === "alap" && m.goals.some((g) => st.mantraGoals.includes(g)) && m.states.some((s) => st.medStates.includes(s)),
      ).map((m) => ({ href: `/mantrak/${m.slug}`, name: nameParts(m.name).base, summary: shortText(m.summary) }));
      const goal = st.asanaGoal[moment];
      const asanaHref = goal === undefined ? null : `/asanak/tervezo?cel=${goal}&napszak=${moment === "reggel" ? 0 : 2}`;
      out[id][moment] = { breath, meditation, mantra, asanaHref };
    }
  }
  return out;
}
