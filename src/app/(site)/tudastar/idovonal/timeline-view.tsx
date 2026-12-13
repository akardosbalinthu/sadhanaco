"use client";

import Link from "next/link";
import { useState } from "react";
import { linkClass } from "@/components/ornaments";
import type { TimelineTradition } from "@/data/timeline";

export type TimelineRow = { year: number; date: string; title: string; body: string; tradition: TimelineTradition; href: string; refTitle: string; refKind: string };

/** Az idővonal hagyományszűrővel; korszakonként csoportosítva. */
export function TimelineView({
  rows,
  traditions,
  eras,
}: {
  rows: TimelineRow[];
  traditions: { id: TimelineTradition; label: string }[];
  eras: { from: number; label: string }[];
}) {
  const [on, setOn] = useState<TimelineTradition | null>(null);
  const shown = on ? rows.filter((r) => r.tradition === on) : rows;
  const label = Object.fromEntries(traditions.map((t) => [t.id, t.label]));

  return (
    <div className="mt-10 max-w-4xl">
      <fieldset>
        <legend className="text-sm text-ink-soft">Hagyomány szerint</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {[{ id: null, label: "Mind" }, ...traditions].map((t) => (
            <button
              key={t.id ?? "mind"}
              type="button"
              aria-pressed={on === t.id}
              onClick={() => setOn(t.id as TimelineTradition | null)}
              className={`min-h-11 rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${on === t.id ? "border-forest bg-forest text-paper" : "border-line text-ink hover:border-gold/60"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </fieldset>
      <p className="mt-4 text-sm text-ink-soft" aria-live="polite">
        {shown.length} esemény
      </p>

      {eras.map((era, i) => {
        const to = eras[i + 1]?.from ?? Infinity;
        const items = shown.filter((r) => r.year >= era.from && r.year < to);
        if (!items.length) return null;
        return (
          <section key={era.label} aria-labelledby={`kor-${i}`} className="mt-10">
            <h2 id={`kor-${i}`} className="font-serif text-3xl text-forest">
              {era.label}
            </h2>
            <ol className="mt-5 border-l border-gold/50 pl-6">
              {items.map((r) => (
                <li key={`${r.year}-${r.title}`} className="relative pb-7 last:pb-0">
                  <span aria-hidden className="absolute -left-[1.85rem] top-2 size-2.5 rounded-full border border-gold bg-paper" />
                  <p className="text-sm font-medium text-gold-ink">
                    {r.date} <span className="font-normal text-ink-soft">· {label[r.tradition]}</span>
                  </p>
                  <h3 className="mt-1 font-serif text-xl text-forest">{r.title}</h3>
                  <p className="mt-1 leading-relaxed text-ink-soft">{r.body}</p>
                  <p className="mt-1 text-sm">
                    <span className="text-ink-soft">{r.refKind}: </span>
                    <Link href={r.href} className={`${linkClass} inline-flex min-h-11 items-center`}>
                      {r.refTitle}
                    </Link>
                  </p>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
