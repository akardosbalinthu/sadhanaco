import { SectionTitle } from "@/components/ornaments";
import { FEEDBACK, FEEDBACK_SUMMARY, fmtScore } from "@/lib/testimonials";

/** A Nyílt Est résztvevőinek valódi visszajelzései: rövid blokk az összesített átlagpontszámmal és az idézetekkel. */
export function Testimonials({ eyebrow = "Visszajelzések", title = "Akik már eljöttek egy Nyílt Estre" }: { eyebrow?: string; title?: string }) {
  return (
    <div>
      <SectionTitle eyebrow={eyebrow} title={title} />
      <p className="mt-6 flex items-baseline gap-2" aria-label={`Átlagpontszám: ${fmtScore(FEEDBACK_SUMMARY.average)} a 10-ből`}>
        <span className="font-serif text-5xl text-[#22a052]">{fmtScore(FEEDBACK_SUMMARY.average)}</span>
        <span className="font-serif text-2xl text-ink-soft">/ 10</span>
      </p>
      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {FEEDBACK.map((f, i) => (
          <li key={i}>
            <figure className="flex h-full flex-col rounded-lg border border-line bg-paper px-5 py-5">
              <div className="flex-1">
                <blockquote className="font-serif text-lg leading-relaxed text-forest">„{f.quote}”</blockquote>
                {f.summary && <p className="mt-3 text-sm leading-relaxed text-ink-soft">Pontszámai alapján {f.summary}</p>}
              </div>
              <figcaption className="mt-4 text-sm text-ink-soft">Nyílt Est résztvevő</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
