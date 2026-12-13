import Link from "next/link";
import { SEATING_TEXT, SEATING_TITLE } from "@/data/seating";
import { linkClass } from "@/components/ornaments";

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
      <p className="mt-3">
        <Link href="/tudastar/ules" className={`${linkClass} inline-flex min-h-11 items-center`}>
          Ülésmódok és kellékek, panasz szerinti választóval
        </Link>
      </p>
    </div>
  );
}
