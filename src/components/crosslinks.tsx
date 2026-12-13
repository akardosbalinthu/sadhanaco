import Link from "next/link";
import type { CrossKind, CrossRef } from "@/data/crosslinks";
import { crosslinksFor } from "@/lib/crosslinks";

const TITLES: Record<CrossKind, string> = {
  a: "Kapcsolódó ászanák",
  b: "Kapcsolódó légzéstechnikák",
  m: "Kapcsolódó meditációk",
  t: "Kapcsolódó mantrák",
};

/** A többi enciklopédia kapcsolódó tételei; az üres blokk nem jelenik meg. */
export function Crosslinks({ from, targets }: { from: CrossRef; targets: CrossKind[] }) {
  const blocks = targets.map((k) => ({ k, items: crosslinksFor(from, k) })).filter((b) => b.items.length > 0);
  if (blocks.length === 0) return null;
  return (
    <>
      {blocks.map(({ k, items }) => (
        <section key={k} aria-labelledby={`kapcsolodo-${k}`} className="space-y-4">
          <h2 id={`kapcsolodo-${k}`} className="font-serif text-2xl text-forest">
            {TITLES[k]}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {items.map((i) => (
              <li key={i.slug} className="min-w-0">
                <Link href={i.href} className="block h-full rounded-lg border border-line p-4 transition-colors duration-500 hover:border-gold/60">
                  <span className="block text-xs uppercase tracking-[0.14em] text-gold-ink">{i.tradition}</span>
                  <span className="mt-1 block text-forest">{i.name}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{i.reason}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
