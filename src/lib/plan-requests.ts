import { AREA_OPTIONS, FREQ_OPTIONS, GOAL_OPTIONS, LEVEL_OPTIONS, MOMENT_OPTIONS, PACE_OPTIONS, TIME_OPTIONS } from "@/lib/asana-planner";

export type PlanRequest = {
  first_name: string;
  email: string;
  plan_code: string;
  intro_requested: boolean;
  request_count: number;
  created_at: string;
  last_requested_at: string;
};

/** A tárolt, egészségi adat nélküli 7 jegyű tervkód olvasható összefoglalója az admin felületre. */
export function describePlanCode(code: string): { level: string; time: string; goal: string; rest: string } | null {
  if (!/^\d{7}$/.test(code)) return null;
  const d = code.split("").map(Number);
  const opt = (list: { label: string }[], i: number) => list[i]?.label ?? "?";
  return {
    level: opt(LEVEL_OPTIONS, d[0]),
    time: TIME_OPTIONS[d[1]] != null ? `${TIME_OPTIONS[d[1]]} perc` : "?",
    goal: opt(GOAL_OPTIONS, d[2]),
    rest: [opt(AREA_OPTIONS, d[3]), opt(MOMENT_OPTIONS, d[4]), opt(PACE_OPTIONS, d[5]), opt(FREQ_OPTIONS, d[6])].join(", "),
  };
}
