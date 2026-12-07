import type { RhythmStep } from "@/types/breathwork";
import { PHASES } from "./taxonomy";

/** Másodperc magyar alakban: 5,5 mp. (Külön modul, hogy a kliensoldali komponensek ne húzzák be a teljes adatbázist.) */
export function formatSeconds(s: number): string {
  return `${String(Math.round(s * 10) / 10).replace(".", ",")} mp`;
}

/** „Belégzés: 4 mp | Tartás: 4 mp | Kilégzés: 4 mp | Tartás: 4 mp” */
export function describeSteps(steps: RhythmStep[]): string {
  return steps.map((s) => `${s.label ?? PHASES[s.kind].label}: ${formatSeconds(s.seconds)}`).join(" | ");
}

export function cycleSeconds(steps: RhythmStep[]): number {
  return steps.reduce((sum, s) => sum + s.seconds, 0);
}
