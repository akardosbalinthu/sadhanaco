"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ENCYCLOPEDIA_KINDS, KIND, knowledgeHref, searchKnowledge, type KnowledgeItem } from "@/lib/knowledge-search";
import { loadSearchIndex } from "@/lib/search-index-client";

export type { KnowledgeItem };

const LIMIT = 8;

/**
 * Közös kereső a négy gyűjteményben: név, eredeti megnevezés, nemzetközi név, szinonimák és hagyomány szerint.
 * Az index az első fókuszáláskor vagy gépeléskor töltődik le (/api/kereses), nem a Tudástár HTML-jében érkezik (audit, 5. kör).
 */
export function KnowledgeSearch() {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<KnowledgeItem[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [wanted, setWanted] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!wanted || items) return;
    let alive = true;
    setFailed(false);
    loadSearchIndex()
      .then((d) => alive && setItems(d))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [wanted, items, attempt]);

  const results = useMemo(() => {
    if (!items) return null;
    const hit = searchKnowledge(items, q);
    if (!hit.length && q.trim().length < 2) return null;
    const enc = new Set<string>(ENCYCLOPEDIA_KINDS);
    return {
      a: hit.filter((i) => i.kind === "a"),
      b: hit.filter((i) => i.kind === "b"),
      m: hit.filter((i) => i.kind === "m"),
      t: hit.filter((i) => i.kind === "t"),
      other: hit.filter((i) => !enc.has(i.kind)),
    };
  }, [items, q]);

  return (
    <div>
      <label htmlFor="tudastar-kereso" className="text-sm font-medium text-forest">
        Keresés mind a négy gyűjteményben
      </label>
      <div className="relative mt-2">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" aria-hidden />
        <input
          id="tudastar-kereso"
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setWanted(true);
          }}
          onFocus={() => setWanted(true)}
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
        {q.trim() && !items && !failed && <p className="mt-4 text-sm text-ink-soft">Keresés betöltése…</p>}
        {q.trim() && failed && (
          <p className="mt-4 text-sm text-ink-soft">
            A keresés most nem töltődött be.{" "}
            <button type="button" onClick={() => setAttempt((n) => n + 1)} className="inline-flex min-h-11 items-center text-forest underline decoration-gold/40 underline-offset-4">
              Újrapróbálom
            </button>
          </p>
        )}
        {results && (
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {ENCYCLOPEDIA_KINDS.map((k) => {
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
                            href={knowledgeHref(i)}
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
        {results && results.other.length > 0 && (
          <section aria-label="Találatok a Tudástár további részeiben" className="mt-6 min-w-0">
            <h3 className="text-xs uppercase tracking-[0.18em] text-gold-ink">A Tudástár további részei · {results.other.length} találat</h3>
            <ul className="mt-3 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
              {results.other.slice(0, LIMIT).map((i) => (
                <li key={`${i.kind}-${i.slug}`} className="bg-paper">
                  <Link href={knowledgeHref(i)} className="block h-full px-4 py-3 transition-colors duration-300 hover:bg-paper-deep/60 [overflow-wrap:anywhere]">
                    <span className="text-forest">{i.name}</span>
                    <span className="block text-sm text-ink-soft">
                      {KIND[i.kind].label} · {i.group}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
