"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";

export type KnowledgeItem = {
  /** a = ászana, b = légzéstechnika, m = meditáció, t = mantra */
  kind: "a" | "b" | "m" | "t";
  slug: string;
  name: string;
  international: string;
  group: string;
  search: string;
};

const KIND = {
  a: { label: "Az Ászanák Enciklopédiája", base: "/asanak", all: "/asanak?q=" },
  b: { label: "A Világ Légzéstechnikai Enciklopédiája", base: "/legzestechnikak", all: "/legzestechnikak?q=" },
  m: { label: "A Világ Meditációs Enciklopédiája", base: "/meditaciok", all: "/meditaciok?q=" },
  t: { label: "A Világ Mantraenciklopédiája", base: "/mantrak", all: "/mantrak?q=" },
} as const;

const LIMIT = 8;

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/** Közös kereső a négy enciklopédiában: név, eredeti megnevezés, nemzetközi név, szinonimák és hagyomány szerint. */
export function KnowledgeSearch({ items }: { items: KnowledgeItem[] }) {
  const [q, setQ] = useState("");
  const terms = useMemo(() => normalize(q).split(" ").filter(Boolean), [q]);
  const results = useMemo(() => {
    if (terms.join("").length < 2) return null;
    const hit = items.filter((i) => terms.every((t) => i.search.includes(t)));
    return { a: hit.filter((i) => i.kind === "a"), b: hit.filter((i) => i.kind === "b"), m: hit.filter((i) => i.kind === "m"), t: hit.filter((i) => i.kind === "t") };
  }, [items, terms]);

  return (
    <div>
      <label htmlFor="tudastar-kereso" className="text-sm font-medium text-forest">
        Keresés mind a négy enciklopédiában
      </label>
      <div className="relative mt-2">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" aria-hidden />
        <input
          id="tudastar-kereso"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="pl. lefelé néző kutya, dobozlégzés, vipasszaná, Óm"
          className="w-full rounded-lg border border-line bg-paper py-3 pl-10 pr-10 text-base text-ink placeholder:text-ink-soft/70 focus:border-forest focus:outline-none"
          autoComplete="off"
        />
        {q && (
          <button
            type="button"
            onClick={() => setQ("")}
            aria-label="Keresés törlése"
            className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-ink-soft hover:text-forest"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        )}
      </div>

      <div aria-live="polite">
        {results && (
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {(["a", "b", "m", "t"] as const).map((k) => {
              const list = results[k];
              return (
                <section key={k} aria-label={`Találatok: ${KIND[k].label}`} className="min-w-0">
                  <h3 className="text-xs uppercase tracking-[0.18em] text-gold-ink">
                    {KIND[k].label} · {list.length} találat
                  </h3>
                  {list.length === 0 ? (
                    <p className="mt-3 text-sm text-ink-soft">Itt nincs találat.</p>
                  ) : (
                    <ul className="mt-3 divide-y divide-line rounded-lg border border-line">
                      {list.slice(0, LIMIT).map((i) => (
                        <li key={i.slug}>
                          <Link
                            href={`${KIND[k].base}/${i.slug}`}
                            className="block px-4 py-3 transition-colors duration-300 hover:bg-paper-deep/60 [overflow-wrap:anywhere]"
                          >
                            <span className="text-forest">{i.name}</span>
                            <span className="block text-sm text-ink-soft">
                              {i.international} · {i.group}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {list.length > LIMIT && (
                    <Link href={`${KIND[k].all}${encodeURIComponent(q)}`} className="mt-2 inline-block text-sm text-forest underline decoration-gold/40 underline-offset-4">
                      Mind a {list.length} találat megtekintése
                    </Link>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
