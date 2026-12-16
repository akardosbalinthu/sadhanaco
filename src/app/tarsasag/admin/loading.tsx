/** Betöltés közbeni váz: a valódi elrendezés körvonalai, csendes, lassú pulzálással. */
export default function AdminLoading() {
  const block = "animate-pulse rounded-lg bg-paper-deep";
  return (
    <div className="space-y-8" aria-busy="true" aria-label="Betöltés">
      <div className={`${block} h-9 w-72`} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className={`${block} h-28`} />
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <div className={`${block} h-64`} />
        <div className={`${block} h-64`} />
      </div>
      <div className={`${block} h-48`} />
    </div>
  );
}
