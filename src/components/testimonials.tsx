import { SectionTitle } from "@/components/ornaments";
import {
  FEEDBACK,
  FEEDBACK_QUESTIONS,
  FEEDBACK_SUMMARY,
  fmtScore,
} from "@/lib/testimonials";

/** A Nyílt Est résztvevőinek valódi visszajelzései: összesített átlag és a szöveges értékelések. */
export function Testimonials({
  eyebrow = "Visszajelzések",
  title = "Akik már eljöttek egy Nyílt Estre",
}: {
  eyebrow?: string;
  title?: string;
}) {
  const s = FEEDBACK_SUMMARY;
  return (
    <div>
      <SectionTitle eyebrow={eyebrow} title={title} />
      <div className="mt-10 space-y-6">
        <div className="grid gap-6 rounded-lg bg-paper px-6 py-6 md:grid-cols-[14rem_1fr] md:gap-10">
          <div>
            <p className="font-serif text-5xl text-gold-ink">
              {fmtScore(s.average)}
              <span className="text-2xl text-ink-soft"> / 10</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {s.count} résztvevő névtelen visszajelzésének átlaga, 1-10-es
              skálán.
            </p>
          </div>
          <ul className="grid gap-4 border-t border-line pt-5 sm:grid-cols-3 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            {s.perQuestion.map((q) => (
              <li key={q.key}>
                <p className="flex items-baseline justify-between gap-3 text-sm text-forest">
                  <span>{q.label}</span>
                  <span className="font-serif text-lg text-gold-ink">
                    {fmtScore(q.average)}
                  </span>
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-soft">
                  10 pont: {q.meaning}.
                </p>
              </li>
            ))}
          </ul>
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {FEEDBACK.map((f, i) => (
            <li key={i}>
              <figure className="flex h-full flex-col rounded-lg border border-line bg-paper px-5 py-5">
                <blockquote className="flex-1 font-serif text-lg leading-relaxed text-forest">
                  „{f.quote}”
                </blockquote>
                <figcaption className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-ink-soft">
                  <span className="block text-sm text-ink">
                    Nyílt Est résztvevő
                  </span>
                  <ul className="mt-2 space-y-1">
                    {FEEDBACK_QUESTIONS.map((q) => (
                      <li key={q.key}>
                        <span className="text-forest">
                          {q.label}: {f.scores[q.key]}/10
                        </span>
                        {f.scores[q.key] === 10 && <>, {q.meaning}</>}
                      </li>
                    ))}
                  </ul>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
