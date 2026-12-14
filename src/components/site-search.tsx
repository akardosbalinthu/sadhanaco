"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { KIND, knowledgeHref, searchKnowledge, type KnowledgeItem } from "@/lib/knowledge-search";
import { sendEvent } from "@/lib/metrics-client";
import { loadSearchIndex } from "@/lib/search-index-client";

const LIMIT = 10;
const OPEN_EVENT = "kereses:megnyitas";

/** A keskeny kijelzős menü sora: a fejléc keresőjét nyitja meg (a párbeszédablak a fejlécben él). */
export function SiteSearchRow() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="flex min-h-12 w-full items-center gap-2 text-base text-ink-soft hover:text-gold-ink"
    >
      <Search className="h-4 w-4" aria-hidden /> Keresés
    </button>
  );
}
const QUICK = [
  { href: "/eletmod-terkep", label: "Életmód-térkép", note: "3 perces önfelmérés" },
  { href: "/asanak/tervezo", label: "Ászana-gyakorlástervező", note: "egyéni ászanasorozat" },
  { href: "/elo-esemenyek", label: "Élő események: Bevezetés a Jelenlétbe Tréning és Meditációs Estek", note: "Budapest" },
  { href: "/tudastar", label: "Tudástár", note: "mind a négy gyűjtemény" },
];

/**
 * Kereső a fejlécben (2026. december 10.): bármelyik oldalról megnyitható (gomb, „/” vagy Ctrl+K), a négy gyűjteményben keres,
 * ékezet nélkül és kisebb elgépeléssel is. Az index csak az első megnyitáskor töltődik le (/api/kereses).
 */
export function SiteSearch({ buttonClassName = "" }: { buttonClassName?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [items, setItems] = useState<KnowledgeItem[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState("");

  const open = useCallback(() => {
    dialog.current?.showModal();
    input.current?.focus();
    if (!items) {
      setFailed(false);
      loadSearchIndex()
        .then((d) => setItems(d))
        .catch(() => setFailed(true));
    }
  }, [items]);
  const close = () => dialog.current?.close();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, open);
    };
  }, [open]);

  const results = useMemo(() => (items ? searchKnowledge(items, q) : []), [items, q]);
  const href = knowledgeHref;

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Keresés a Tudástárban"
        title="Keresés (/)"
        className={`h-11 w-11 items-center justify-center rounded-md border border-line text-forest transition-colors duration-300 hover:border-gold ${buttonClassName || "inline-flex"}`}
      >
        <Search className="h-[18px] w-[18px]" aria-hidden />
      </button>

      <dialog
        ref={dialog}
        aria-label="Keresés a Tudástárban"
        onClick={(e) => e.target === dialog.current && close()}
        onClose={() => {
          // A keresett szó a statisztikába (mit keresnek, és van-e rá találat).
          if (q.trim().length >= 2) sendEvent("kereses", q.trim().toLowerCase().slice(0, 80), results.length);
          setQ("");
        }}
        className="m-0 mx-auto mt-[8vh] w-[min(40rem,calc(100vw-2rem))] max-w-none rounded-xl border border-line bg-paper p-0 text-ink shadow-lg backdrop:bg-ink/40"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (results[0]) {
              close();
              router.push(href(results[0]));
            }
          }}
          className="flex items-center gap-2 border-b border-line px-4"
        >
          <Search className="h-4 w-4 shrink-0 text-ink-soft" aria-hidden />
          <input
            ref={input}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                dialog.current?.querySelector<HTMLAnchorElement>("[data-talalat]")?.focus();
              }
            }}
            placeholder="Ászana, légzéstechnika, meditáció vagy mantra"
            aria-label="Keresett szöveg"
            autoComplete="off"
            className="min-h-14 w-full bg-transparent text-base placeholder:text-ink-soft/70 outline-none focus:outline-none focus-visible:outline-none"
          />
          <button type="button" onClick={close} aria-label="Bezárás" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-ink-soft hover:text-forest">
            <X className="h-4 w-4" aria-hidden />
          </button>
        </form>

        <div
          className="max-h-[60vh] overflow-y-auto p-2"
          aria-live="polite"
          onKeyDown={(e) => {
            if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
            const links = [...(dialog.current?.querySelectorAll<HTMLAnchorElement>("[data-talalat]") ?? [])];
            const i = links.indexOf(document.activeElement as HTMLAnchorElement);
            e.preventDefault();
            if (e.key === "ArrowUp" && i <= 0) input.current?.focus();
            else links[Math.min(links.length - 1, Math.max(0, i + (e.key === "ArrowDown" ? 1 : -1)))]?.focus();
          }}
        >
          {q.trim().length < 2 ? (
            <>
              <p className="px-3 pb-1 pt-2 text-xs uppercase tracking-[0.16em] text-gold-ink">Gyakran keresett</p>
              <ul>
                {QUICK.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} data-talalat onClick={close} className="block rounded-lg px-3 py-2.5 hover:bg-paper-deep/60 focus:bg-paper-deep/60 focus:outline-none">
                      <span className="text-forest">{l.label}</span> <span className="text-sm text-ink-soft">· {l.note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : failed ? (
            <p className="px-3 py-4 text-sm text-ink-soft">
              A kereső most nem érhető el. Próbáld a <Link prefetch={false} href="/tudastar" onClick={close} className="text-forest underline">Tudástár</Link> oldalon.
            </p>
          ) : !items ? (
            <p className="px-3 py-4 text-sm text-ink-soft">Betöltés…</p>
          ) : results.length === 0 ? (
            <p className="px-3 py-4 text-sm text-ink-soft">Nincs találat erre: „{q.trim()}”. Próbáld más szóval, vagy a magyar, szanszkrit vagy angol nevével.</p>
          ) : (
            <>
              <ul>
                {results.slice(0, LIMIT).map((i) => (
                  <li key={`${i.kind}-${i.slug}`}>
                    <Link href={href(i)} data-talalat onClick={close} className="block rounded-lg px-3 py-2.5 hover:bg-paper-deep/60 focus:bg-paper-deep/60 focus:outline-none [overflow-wrap:anywhere]">
                      <span className="text-forest">{i.name}</span>
                      <span className="block text-sm text-ink-soft">
                        {KIND[i.kind].short} · {i.international}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              {results.length > LIMIT && (
                <p className="px-3 pb-2 pt-1 text-sm text-ink-soft">
                  {results.length} találat; a többit a{" "}
                  <Link prefetch={false} href="/tudastar" onClick={close} className="text-forest underline decoration-gold/50 underline-offset-4">
                    Tudástár keresőjében
                  </Link>{" "}
                  látod csoportosítva.
                </p>
              )}
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
