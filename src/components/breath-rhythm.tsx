import type { BreathPhaseKind, RhythmStep } from "@/types/breathwork";
import { describeSteps, formatSeconds } from "@/data/breathwork";
import { PHASES } from "@/data/breathwork/taxonomy";

/** A fázisok színe: belégzés teli moha, bent tartás arany, kilégzés halvány moha, kint tartás csak körvonal. */
export const PHASE_STYLE: Record<BreathPhaseKind, string> = {
  be: "bg-moss border-moss",
  bent: "bg-gold border-gold",
  ki: "bg-moss/35 border-moss/50",
  kint: "bg-transparent border-moss/40",
};

/**
 * Légzési ritmus jelző: egy ciklus fázisai arányos szakaszokként, alatta (vagy mellette) szövegesen is.
 * A színek mellett a felirat mindig kiírja a fázisok nevét és hosszát.
 */
export function RhythmBar({ steps, size = "sm", ratio }: { steps: RhythmStep[]; size?: "sm" | "lg"; ratio?: string }) {
  const lg = size === "lg";
  const text = describeSteps(steps);
  return (
    <div className="w-full">
      <div className={`flex w-full gap-[3px] ${lg ? "h-4" : "h-2"}`} role="img" aria-label={`Légzési ritmus: ${text}`}>
        {steps.map((s, i) => (
          <span
            key={i}
            style={{ flexGrow: s.seconds, flexBasis: 0 }}
            className={`min-w-[4px] rounded-[3px] border ${PHASE_STYLE[s.kind]}`}
            title={`${s.label ?? PHASES[s.kind].label}: ${formatSeconds(s.seconds)}`}
          />
        ))}
      </div>
      {lg ? (
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-ink-soft">
          {steps.map((s, i) => (
            <li key={i} className="inline-flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-[2px] border ${PHASE_STYLE[s.kind]}`} aria-hidden />
              {s.label ?? PHASES[s.kind].label}: {formatSeconds(s.seconds)}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-1.5 text-xs leading-snug text-ink-soft">
          {ratio && <span className="font-medium text-forest">{ratio} · </span>}
          {steps.map((s) => `${s.label ?? PHASES[s.kind].short} ${String(s.seconds).replace(".", ",")}`).join(" | ")} mp
        </p>
      )}
    </div>
  );
}
