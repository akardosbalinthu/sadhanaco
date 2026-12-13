import { SEATING_TEXT, SEATING_TITLE } from "@/data/seating";

/** Ízületvédelmi útmutató az ülőpózt említő adatlapokon (lótusz, térdelés, sarkon ülés, keresztezett láb). */
export function SeatingNote() {
  return (
    <div className="rounded-lg border border-gold/40 bg-paper-deep/40 p-5 text-sm leading-relaxed text-ink-soft">
      <p className="font-medium text-forest">{SEATING_TITLE}</p>
      <div className="mt-2 space-y-2">
        {SEATING_TEXT.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
    </div>
  );
}
