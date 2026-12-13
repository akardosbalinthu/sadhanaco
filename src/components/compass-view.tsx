import { LifestyleRadar } from "@/components/lifestyle-map";
import { GildedCard } from "@/components/ornaments";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LEVEL_LABEL, PILLAR_BY_ID, PILLAR_PAGE, researchShort, type CompassResult, type PillarId } from "@/lib/lifestyle-compass";
import type { CompassLink } from "@/data/compass-links";

const toneClass = { low: "bg-gold-soft/60 text-gold-ink", mid: "bg-moss-tint text-forest", high: "bg-forest text-paper" } as const;

/** Az Életmód-térkép pókhálóábrája. */
export function CompassRadar({ result, previous }: { result: CompassResult; previous?: CompassResult | null }) {
  const prev = previous ? result.pillars.map((p) => previous.pillars.find((q) => q.id === p.id)?.value ?? 0) : undefined;
  return (
    <GildedCard className="p-4 sm:p-8">
      <LifestyleRadar
        values={result.pillars.map((p) => ({ name: p.name, value: p.value }))}
        previous={prev}
        className="mx-auto w-full max-w-lg"
      />
      <p className="mt-2 text-center text-sm text-ink-soft">
        0-tól 10-ig pillérenként. Átlag: <strong className="font-semibold text-forest">{result.average.toLocaleString("hu-HU")}</strong>
        {previous && <> (korábban {previous.average.toLocaleString("hu-HU")})</>}
      </p>
      {previous && (
        <p className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-ink-soft">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-5 rounded-sm border-2 border-gold bg-gold/25" aria-hidden /> most
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-5 border-t-2 border-dashed border-ink-soft" aria-hidden /> az előző kitöltés
          </span>
        </p>
      )}
    </GildedCard>
  );
}

/** A változás egy pillérben az előző kitöltéshez képest (fél pont alatt nem jelezzük, az önfelmérés pontatlansága miatt). */
function Delta({ now, before }: { now: number; before: number }) {
  const d = Math.round((now - before) * 10) / 10;
  if (Math.abs(d) < 0.5) return <span className="text-xs text-ink-soft">változatlan</span>;
  const up = d > 0;
  return (
    <span className={`text-xs ${up ? "text-forest" : "text-gold-ink"}`}>
      {up ? "+" : "−"}
      {Math.abs(d).toLocaleString("hu-HU")} az előzőhöz képest
    </span>
  );
}

/**
 * A pillérek kártyái. Röviden (az azonnali eredményben): értékelés, a kutatás egy mondata és az első lépés.
 * Részletesen (a levélben kapott linken): a teljes kutatási háttér forrásokkal és három konkrét lépés.
 */
export function CompassPillars({
  result,
  detailed = false,
  links,
  previous,
}: {
  result: CompassResult;
  detailed?: boolean;
  links?: Record<PillarId, CompassLink[]>;
  previous?: CompassResult | null;
}) {
  // a leggyengébb elöl, utána pontszám szerint növekvő sorrendben
  const order = [...result.pillars].sort((a, b) => (a.id === result.weakest ? -1 : b.id === result.weakest ? 1 : a.value - b.value));
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {order.map((r) => {
        const p = PILLAR_BY_ID[r.id];
        const lv = p.levels[r.level];
        return (
          <article key={r.id} className={`rounded-lg border bg-paper p-6 ${r.id === result.weakest ? "border-gold" : "border-line"}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-2xl text-forest">{p.name}</h3>
              <p className="flex items-center gap-2 text-sm">
                <span className={`rounded-full px-2.5 py-0.5 text-xs ${toneClass[r.level]}`}>{LEVEL_LABEL[r.level]}</span>
                <span className="font-semibold text-forest">{r.value.toLocaleString("hu-HU")}</span>
              </p>
            </div>
            {previous && (
              <p className="mt-1">
                <Delta now={r.value} before={previous.pillars.find((q) => q.id === r.id)?.value ?? r.value} />
              </p>
            )}
            {r.id === result.weakest && <p className="mt-1 text-xs uppercase tracking-[0.16em] text-gold-ink">Itt nyerhetsz most a legtöbbet</p>}
            <p className="mt-3 leading-relaxed text-ink-soft">{detailed ? p.research : researchShort(p)}</p>
            <p className="mt-3 leading-relaxed text-ink">
              <strong className="font-semibold text-forest">{lv.verdict}</strong> {lv.start}
            </p>
            {links?.[r.id]?.length ? <StarterLinks links={links[r.id]} compact={!detailed} /> : null}
            <p className="mt-3 text-sm print:hidden">
              <Link href={PILLAR_PAGE[r.id]} className="inline-flex min-h-11 items-center gap-1.5 text-forest underline decoration-gold/50 underline-offset-4 hover:decoration-gold">
                A pillér lapja a Tudástárban: {p.name} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </p>
            {detailed && (
              <>
                <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink-soft">
                  {lv.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                <p className="mt-4 text-xs leading-relaxed text-ink-soft">Források: {p.sources.join("; ")}</p>
              </>
            )}
          </article>
        );
      })}
    </div>
  );
}

/** A kezdőcsomag: néhány kezdőnek is biztonságos adatlap és eszköz az adott pillérhez. */
function StarterLinks({ links, compact }: { links: CompassLink[]; compact: boolean }) {
  return (
    <div className="mt-4 border-t border-line pt-4 print:hidden">
      <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">Ingyenes kezdőlépések a Tudástárból</p>
      <ul className="mt-2 space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group inline-flex items-start gap-1.5 text-[15px] text-forest hover:text-gold-ink">
              <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-gold-ink" aria-hidden />
              <span>
                <span className="underline decoration-gold/50 underline-offset-4 group-hover:decoration-gold">{l.title}</span>
                <span className="text-sm text-ink-soft"> · {l.kind}</span>
                {!compact && <span className="mt-0.5 block text-sm leading-relaxed text-ink-soft">{l.why}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
