export type BasicsItem = { title: string; text: string[] };

/** Az enciklopédiák nyitó, ismeretterjesztő szakasza: mit jelent a téma, mit érdemes tudni róla. */
export function EncyclopediaBasics({ title, lead, items }: { title: string; lead: string[]; items: BasicsItem[] }) {
  return (
    <section aria-labelledby="alapok" className="mt-12">
      <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Az alapok</p>
      <h2 id="alapok" className="mt-2 font-serif text-3xl text-forest">
        {title}
      </h2>
      <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-ink-soft">
        {lead.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {items.map((i) => (
          <div key={i.title} className="min-w-0 rounded-lg border border-line p-5">
            <h3 className="font-serif text-xl text-forest">{i.title}</h3>
            <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-ink-soft">
              {i.text.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
