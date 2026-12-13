import { MYTH_VERDICTS } from "@/data/myths";
import type { MythVerdict } from "@/types/myths";

const TONE: Record<MythVerdict, string> = {
  igaz: "border-forest/40 bg-forest/10 text-forest",
  reszben: "border-gold/60 bg-gold/10 text-gold-ink",
  nem: "border-ink/30 bg-ink/5 text-ink",
  nemtudjuk: "border-line bg-paper-deep text-ink-soft",
};

/** Az ítélet címkéje (szín mellett mindig szöveggel). */
export function VerdictBadge({ verdict }: { verdict: MythVerdict }) {
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${TONE[verdict]}`}>
      {MYTH_VERDICTS[verdict].label}
    </span>
  );
}
