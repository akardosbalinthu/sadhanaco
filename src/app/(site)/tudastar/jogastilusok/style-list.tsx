"use client";

import Link from "next/link";
import { useState } from "react";
import { STYLE_GOALS, STYLE_TEMPOS, type StyleGoal, type StyleTempo, type YogaStyle } from "@/data/yoga-styles";

const chipBase = "inline-flex min-h-10 items-center rounded-full border px-3.5 text-sm transition-colors duration-300";
const chipOn = "border-forest bg-forest text-paper";
const chipOff = "border-line text-ink-soft hover:border-gold hover:text-forest";
const linkClass = "underline decoration-gold/50 underline-offset-4 transition-colors duration-300 hover:text-forest hover:decoration-gold";

const INTENSITY = ["", "Enyhe", "Közepes", "Erős"];

function Intensity({ value }: { value: 1 | 2 | 3 }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-flex gap-0.5" aria-hidden>
        {[1, 2, 3].map((i) => (
          <span key={i} className={`h-2 w-2 rounded-full ${i <= value ? "bg-moss" : "border border-moss/40"}`} />
        ))}
      </span>
      {INTENSITY[value]} igénybevétel
    </span>
  );
}

/** A jógastílusok listája tempó és cél szerinti szűrővel (a szerver minden stílust kiír, a szűrő csak elrejt). */
export function StyleList({ styles }: { styles: YogaStyle[] }) {
  const [tempo, setTempo] = useState<StyleTempo | "">("");
  const [goal, setGoal] = useState<StyleGoal | "">("");
  const shown = styles.filter((s) => (!tempo || s.tempo === tempo) && (!goal || s.goals.includes(goal)));
  return (
    <>
      <div className="mt-6 space-y-4" role="group" aria-label="Szűrés">
        <div>
          <p className="text-sm font-medium text-forest">Milyen tempót szeretnél?</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className={`${chipBase} ${tempo === "" ? chipOn : chipOff}`} aria-pressed={tempo === ""} onClick={() => setTempo("")}>
              Mindegy
            </button>
            {(Object.keys(STYLE_TEMPOS) as StyleTempo[]).map((t) => (
              <button key={t} type="button" className={`${chipBase} ${tempo === t ? chipOn : chipOff}`} aria-pressed={tempo === t} onClick={() => setTempo(tempo === t ? "" : t)}>
                {STYLE_TEMPOS[t]}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-medium text-forest">Mit keresel benne?</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className={`${chipBase} ${goal === "" ? chipOn : chipOff}`} aria-pressed={goal === ""} onClick={() => setGoal("")}>
              Mindegy
            </button>
            {(Object.keys(STYLE_GOALS) as StyleGoal[]).map((g) => (
              <button key={g} type="button" className={`${chipBase} ${goal === g ? chipOn : chipOff}`} aria-pressed={goal === g} onClick={() => setGoal(goal === g ? "" : g)}>
                {STYLE_GOALS[g]}
              </button>
            ))}
          </div>
        </div>
        <p className="text-sm text-ink-soft" aria-live="polite">
          {shown.length} stílus
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {styles.map((s) => (
          <article
            key={s.slug}
            id={s.slug}
            hidden={!shown.includes(s)}
            className="min-w-0 scroll-mt-24 rounded-xl border border-line p-5 sm:p-7"
          >
            <h3 className="font-serif text-2xl leading-snug text-forest">{s.name}</h3>
            {s.aka && <p className="mt-1 text-sm italic text-ink-soft">{s.aka}</p>}
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs uppercase tracking-[0.12em] text-gold-ink">
              <span>{STYLE_TEMPOS[s.tempo]}</span>
              <Intensity value={s.intensity} />
            </p>
            <dl className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
              <div>
                <dt className="font-medium text-forest">Honnan ered?</dt>
                <dd className="mt-0.5">{s.origin}</dd>
              </div>
              <div>
                <dt className="font-medium text-forest">Mi jellemzi?</dt>
                <dd className="mt-0.5">{s.character}</dd>
              </div>
              <div>
                <dt className="font-medium text-forest">Milyen egy óra?</dt>
                <dd className="mt-0.5">{s.classes}</dd>
              </div>
              <div>
                <dt className="font-medium text-forest">Kinek való?</dt>
                <dd className="mt-0.5">{s.suits}</dd>
              </div>
              <div>
                <dt className="font-medium text-forest">Mire figyelj?</dt>
                <dd className="mt-0.5">{s.caution}</dd>
              </div>
            </dl>
            {s.links && s.links.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
                {s.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
      {shown.length === 0 && <p className="mt-6 text-ink-soft">Erre a párosításra nincs stílus a listában. Próbálj egy másik szempontot.</p>}
    </>
  );
}
