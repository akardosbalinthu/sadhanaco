/**
 * Állapot szerinti napi összeállítás (Tudástár, 2026. december 13.). Determinisztikus, adatbázis és adatgyűjtés nélkül:
 * a jelölt adatlapokat a build állítja össze (csak alap óvatosságú, 1-2. nehézségű tétel), a választás a nap dátumából
 * és az állapotból számolt, napon belül állandó index. Ütemezőt nem indít, csak az adatlapokra linkel.
 */
import type { BreathGoalId, BreathStateId } from "@/types/breathwork";
import type { StateId } from "@/types/meditation";
import type { MantraGoalId } from "@/types/mantra";

export type DailyStateId = "tulporgott" | "ragodo" | "faradt" | "szetszort" | "onkritikus" | "alvas";
export type Moment = "reggel" | "este";

export type DailyState = {
  label: string;
  /** Rövid, az adott napra szóló irány. */
  direction: string;
  breathStates: BreathStateId[];
  breathGoals: BreathGoalId[];
  medStates: StateId[];
  mantraGoals: MantraGoalId[];
  /** Az ászanatervező céljának indexe napszakonként (GOAL_OPTIONS); hiányzó napszak: nem ajánlott. */
  asanaGoal: Partial<Record<Moment, number>>;
};

export const DAILY_STATES: Record<DailyStateId, DailyState> = {
  tulporgott: {
    label: "Túlpörgött, feszült",
    direction: "Lassíts: hosszabb kilégzés, testközpontú figyelem, kevés erőfeszítés.",
    breathStates: ["panik"],
    breathGoals: ["stressz", "szorongas"],
    medStates: ["tulporgott"],
    mantraGoals: ["nyugalom"],
    asanaGoal: { reggel: 0, este: 5 },
  },
  ragodo: {
    label: "Rágódó, túlgondoló",
    direction: "Vidd a figyelmet a testbe és a légzésbe, a gondolatokat csak észrevedd.",
    breathStates: ["ragodo"],
    breathGoals: ["stressz"],
    medStates: ["ragodo"],
    mantraGoals: ["nyugalom", "fokusz"],
    asanaGoal: { reggel: 0, este: 5 },
  },
  faradt: {
    label: "Fáradt, kimerült",
    direction: "Reggel szelíd ébresztés, este pihenés: ilyenkor a kevesebb több.",
    breathStates: ["faradt"],
    breathGoals: ["alvas"],
    medStates: ["kimerult"],
    mantraGoals: ["nyugalom"],
    asanaGoal: { reggel: 4, este: 5 },
  },
  szetszort: {
    label: "Szétszórt vagy, nehezen összpontosítasz",
    direction: "Egy egyszerű figyelmi horgony: számolt légzés, egy tárgy, egy hang.",
    breathStates: ["teljesitmeny"],
    breathGoals: ["fokusz"],
    medStates: ["szetszort"],
    mantraGoals: ["fokusz"],
    asanaGoal: { reggel: 6, este: 0 },
  },
  onkritikus: {
    label: "Önkritikus, nehéz napod volt",
    direction: "Bánj magaddal úgy, ahogy egy jó baráttal: kedvesség és nyugodt légzés.",
    breathStates: [],
    breathGoals: ["stressz"],
    medStates: ["onkritikus"],
    mantraGoals: ["egyutterzes"],
    asanaGoal: { reggel: 0, este: 5 },
  },
  alvas: {
    label: "Nehezen alszol el",
    direction: "Lassú, hosszú kilégzés, fekve is végezhető gyakorlatok, képernyő nélkül.",
    breathStates: ["alvas"],
    breathGoals: ["alvas"],
    medStates: ["tulporgott", "kimerult"],
    mantraGoals: ["alvas"],
    asanaGoal: { este: 5 },
  },
};

export const DAILY_STATE_ORDER: DailyStateId[] = ["tulporgott", "ragodo", "faradt", "szetszort", "onkritikus", "alvas"];
export const MOMENTS: Record<Moment, string> = { reggel: "Reggel", este: "Este" };

/** Egy jelölt adatlap a kliens számára (kis méretű). */
export type DailyPick = { href: string; name: string; summary: string };
export type DailyPools = Record<DailyStateId, Partial<Record<Moment, { breath: DailyPick[]; meditation: DailyPick[]; mantra: DailyPick[]; asanaHref: string | null }>>>;

/** FNV-1a: kis, stabil hash a napi választáshoz. */
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** A nap választása: ugyanazon a napon, ugyanarra az állapotra és napszakra mindig ugyanaz. */
export function pickForDay<T>(pool: T[], day: string, salt: string): T | null {
  if (!pool.length) return null;
  return pool[hash(`${day}|${salt}`) % pool.length];
}

/** A mai nap dátuma (helyi idő szerint), ÉÉÉÉ-HH-NN. */
export function todayKey(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
