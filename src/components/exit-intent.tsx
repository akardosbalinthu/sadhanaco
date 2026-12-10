"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, X } from "lucide-react";
import { track } from "@/components/analytics";
import { IntroSignupForm, INTRO_SUBSCRIBED_KEY } from "@/components/intro-signup";
import { INTRO, INTRO_HIDDEN_PATHS } from "@/lib/intro";

/**
 * Kilépési szándékra megjelenő ablak az ingyenes bevezetővel (2026. december 5.).
 *
 * Mikor jelenik meg:
 * - gépen: amikor az egér a böngészőablak teteje felé elhagyja az oldalt (fül bezárása, címsor);
 * - telefonon: amikor a látogató lejjebb görgetett, majd gyorsan visszagörget a lap teteje felé
 *   (a címsor és a vissza gomb felé tartó mozdulat).
 * Feltételek: legalább 12 másodperc az oldalon ebben a munkamenetben; a süti-sáv már nincs nyitva;
 * a lábléc feliratkozó része nem látszik; nem gépel épp egy űrlapba.
 * Gyakoriság: munkamenetenként legfeljebb egyszer; bezárás után 7 napig nem jön újra;
 * feliratkozás után soha. Teszteléshez: ?popup=bevezeto.
 */
const DISMISS_KEY = "upaya-exit-dismissed-at";
const SESSION_SHOWN_KEY = "upaya-exit-shown";
const SESSION_START_KEY = "upaya-session-start";
const MIN_DWELL_MS = 12_000;
const SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;
const EXTRA_HIDDEN = ["/adatkezeles", "/aszf", "/impresszum", "/fizetes", "/jelentkezes", "/kviz", "/konzultacio", "/nyilt-estek/"];

function safeGet(storage: () => Storage, key: string): string | null {
  try {
    return storage().getItem(key);
  } catch {
    return null;
  }
}
function safeSet(storage: () => Storage, key: string, value: string) {
  try {
    storage().setItem(key, value);
  } catch {
    /* privát mód: csak erre az oldalbetöltésre érvényes */
  }
}
const local = () => window.localStorage;
const session = () => window.sessionStorage;

function isHiddenPath(pathname: string) {
  if (INTRO_HIDDEN_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"))) return true;
  return EXTRA_HIDDEN.some((p) => (p.endsWith("/") ? pathname.startsWith(p) : pathname === p || pathname.startsWith(p + "/")));
}

/** Szabad-e most megjelenni (a gyakorisági és a helyzeti feltételek). */
function allowedNow(): boolean {
  if (safeGet(local, INTRO_SUBSCRIBED_KEY)) return false;
  if (safeGet(session, SESSION_SHOWN_KEY)) return false;
  const dismissed = Number(safeGet(local, DISMISS_KEY) ?? 0);
  if (dismissed && Date.now() - dismissed < SNOOZE_MS) return false;
  const start = Number(safeGet(session, SESSION_START_KEY) ?? Date.now());
  if (Date.now() - start < MIN_DWELL_MS) return false;
  // A süti-sáv még nyitva: két felugró elem egyszerre túl sok.
  if (document.querySelector('[role="dialog"][aria-label="Süti-beállítások"]')) return false;
  // Gépel valahol: nem szakítjuk félbe.
  const active = document.activeElement;
  if (active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)) return false;
  // A lábléc feliratkozó része épp látszik: ott már ott az űrlap.
  const section = document.getElementById(INTRO.anchor);
  if (section) {
    const r = section.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return false;
  }
  return true;
}

export function ExitIntent() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [done, setDone] = useState(false);
  const markDone = useCallback(() => setDone(true), []);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<Element | null>(null);
  const hidden = isHiddenPath(pathname);

  const show = useCallback((force = false) => {
    if (!force && !allowedNow()) return;
    safeSet(session, SESSION_SHOWN_KEY, "1");
    lastFocus.current = document.activeElement;
    setOpen(true);
    track("exit-popup-megjelenes");
  }, []);

  const close = useCallback(() => {
    safeSet(local, DISMISS_KEY, String(Date.now()));
    setVisible(false);
    window.setTimeout(() => {
      setOpen(false);
      if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus();
    }, 200);
  }, []);

  // A munkamenet kezdete (a 12 másodperces várakozáshoz, oldalváltásokon át is).
  useEffect(() => {
    if (!safeGet(session, SESSION_START_KEY)) safeSet(session, SESSION_START_KEY, String(Date.now()));
  }, []);

  // Figyelők: gépen az egér kilépése felül, telefonon a gyors visszagörgetés.
  useEffect(() => {
    if (hidden || open) return;
    if (new URLSearchParams(window.location.search).get("popup") === "bevezeto") {
      const t = window.setTimeout(() => show(true), 300);
      return () => window.clearTimeout(t);
    }

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: Array<() => void> = [];

    if (finePointer) {
      const onOut = (e: MouseEvent) => {
        if (e.relatedTarget === null && e.clientY <= 8) show();
      };
      document.documentElement.addEventListener("mouseout", onOut);
      cleanups.push(() => document.documentElement.removeEventListener("mouseout", onOut));
    } else {
      // Gyors felfelé görgetés, miután legalább másfél képernyőnyit lejjebb ment.
      let maxY = window.scrollY;
      let samples: Array<{ y: number; t: number }> = [];
      const onScroll = () => {
        const y = window.scrollY;
        const t = performance.now();
        maxY = Math.max(maxY, y);
        samples.push({ y, t });
        samples = samples.filter((s) => t - s.t < 350);
        const first = samples[0];
        const travelledUp = first.y - y;
        const deepEnough = maxY > window.innerHeight * 1.5;
        if (deepEnough && travelledUp > window.innerHeight * 0.35 && t - first.t > 0) show();
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
    }
    return () => cleanups.forEach((c) => c());
  }, [hidden, open, show]);

  // Megnyitáskor: beúszás, görgetés tiltása, fókusz az ablakra, Esc és Tab kezelése.
  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => setVisible(true));
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    panelRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        track("exit-popup-bezaras");
        close();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([type="hidden"]):not([tabindex="-1"])'),
      ).filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === firstEl || document.activeElement === panelRef.current)) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      html.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  // Oldalváltáskor bezárjuk (ha a látogató a benne lévő linkre kattintott).
  useEffect(() => {
    setOpen(false);
    setVisible(false);
  }, [pathname]);

  if (!open || hidden) return null;

  const dismiss = () => {
    track("exit-popup-bezaras");
    close();
  };

  return (
    <div
      className={`fixed inset-0 z-[60] flex items-end justify-center bg-ink/45 transition-opacity duration-200 motion-reduce:transition-none sm:items-center sm:p-6 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-intent-title"
        aria-describedby="exit-intent-desc"
        tabIndex={-1}
        style={{ outline: "none" }}
        className={`relative max-h-[92svh] w-full overflow-y-auto overscroll-contain rounded-t-2xl bg-paper px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 shadow-2xl outline-none transition-transform duration-200 ease-out motion-reduce:transition-none sm:max-w-lg sm:rounded-2xl sm:px-8 sm:pb-8 sm:pt-8 ${
          visible ? "translate-y-0" : "translate-y-6"
        }`}
      >
        <div aria-hidden className="mx-auto -mt-1 mb-3 h-1 w-10 rounded-full bg-line sm:hidden" />
        <button
          type="button"
          onClick={dismiss}
          aria-label="Bezárás"
          className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink"
        >
          <X className="h-5 w-5" strokeWidth={1.75} aria-hidden />
        </button>

        <p className="pr-10 text-xs uppercase tracking-[0.18em] text-gold-ink">Mielőtt elmész</p>
        <h2 id="exit-intent-title" className="mt-1.5 pr-8 text-balance font-serif text-[1.45rem] leading-snug text-forest sm:mt-2 sm:text-[1.7rem]">
          {INTRO.name}: {`${INTRO.days}\u00a0nap, ${INTRO.letters}\u00a0rövid levél.`}
        </h2>
        <p id="exit-intent-desc" className="mt-2 text-[15px] leading-relaxed text-ink-soft sm:mt-3 sm:text-base">
          Ha még ismerkedsz a témával, kezdd itt, díjmentesen.{" "}
          <span className="hidden sm:inline">
            A jóga sorrendjében: mozgás, légzés, meditáció, az életmódorvoslás tudományos hátterével.
          </span>
        </p>
        <ul className="mt-4 hidden space-y-1.5 text-[15px] text-ink sm:block">
          {["Naponta egy rövid levél, egy pár perces feladattal", "Nem kell hozzá előképzettség vagy eszköz", "Bármikor leiratkozhatsz"].map(
            (t) => (
              <li key={t} className="flex items-start gap-2.5">
                <Check className="mt-1 h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.75} aria-hidden />
                <span>{t}</span>
              </li>
            ),
          )}
        </ul>

        <div className="mt-4 sm:mt-6">
          <IntroSignupForm source={`${pathname}#exit`} onDone={markDone} />
        </div>

        <button
          type="button"
          onClick={dismiss}
          className="mt-2 w-full py-2 text-center text-sm text-ink-soft underline decoration-line underline-offset-4 hover:text-ink sm:w-auto"
        >
          {done ? "Bezárás" : "Most nem, köszönöm"}
        </button>
      </div>
    </div>
  );
}
