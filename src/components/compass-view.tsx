import { LifestyleRadar } from "@/components/lifestyle-map";
import { GildedCard } from "@/components/ornaments";
import { LEVEL_LABEL, PILLAR_BY_ID, researchShort, type CompassResult } from "@/lib/lifestyle-compass";

const toneClass = { low: "bg-gold-soft/60 text-gold-ink", mid: "bg-moss-tint text-forest", high: "bg-forest text-paper" } as const;

/** Az Életmód-iránytű pókhálóábrája. */
export function CompassRadar({ result }: { result: CompassResult }) {
  return (
    <GildedCard className="p-4 sm:p-8">
      <LifestyleRadar values={result.pillars.map((p) => ({ name: p.name, value: p.value }))} className="mx-auto w-full max-w-lg" />
      <p className="mt-2 text-center text-sm text-ink-soft">
        0-tól 10-ig pillérenként. Átlag: <strong className="font-semibold text-forest">{result.average.toLocaleString("hu-HU")}</strong>
      </p>
    </GildedCard>
  );
}

/**
 * A pillérek kártyái. Röviden (az azonnali eredményben): értékelés, a kutatás egy mondata és az első lépés.
 * Részletesen (a levélben kapott linken): a teljes kutatási háttér forrásokkal és három konkrét lépés.
 */
export function CompassPillars({ result, detailed = false }: { result: CompassResult; detailed?: boolean }) {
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
            {r.id === result.weakest && <p className="mt-1 text-xs uppercase tracking-[0.16em] text-gold-ink">Itt nyerhetsz most a legtöbbet</p>}
            <p className="mt-3 leading-relaxed text-ink-soft">{detailed ? p.research : researchShort(p)}</p>
            <p className="mt-3 leading-relaxed text-ink">
              <strong className="font-semibold text-forest">{lv.verdict}</strong> {lv.start}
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
