"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import { applyOptOutParam, measuringDisabled, sendEvent, sendMetric } from "@/lib/metrics-client";

/** Véletlen azonosító az aktuális oldalmegtekintéshez (csak a memóriában él, a böngészőben nem tárolódik). */
function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  const h = Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

const VITALS = new Set(["LCP", "INP", "CLS", "FCP", "TTFB"]);
const reported = new Set<string>();

/** Állandó (modulszintű) visszahívás: így a mutató egyszer megy el, akkor is, ha a komponens újrarajzolódik. */
function reportVital(m: { id: string; name: string; value: number; rating?: string }) {
  if (!VITALS.has(m.name) || reported.has(m.id)) return;
  reported.add(m.id);
  sendEvent(`vital:${m.name.toLowerCase()}`, m.rating, Math.round(m.name === "CLS" ? m.value * 1000 : m.value));
}

/**
 * Sütimentes oldalmérés (2026. december 11.): oldalmegtekintés, az oldalon látható állapotban töltött idő,
 * a görgetés mélysége, kimenő linkek, letöltések, a megjelölt gombok (data-umami-event), az oldalbetöltés
 * mutatói (Core Web Vitals). Az admin felületen nem fut.
 */
export function SiteTracker() {
  const pathname = usePathname();
  const view = useRef<{ id: string; visibleMs: number; since: number | null; scroll: number; sent: string } | null>(null);
  const firstView = useRef(true);

  useReportWebVitals(reportVital);

  // Az előző megtekintés idejének és görgetésének elküldése (változás esetén).
  const flush = () => {
    const v = view.current;
    if (!v) return;
    const ms = v.visibleMs + (v.since != null ? performance.now() - v.since : 0);
    const key = `${Math.round(ms / 1000)}|${v.scroll}`;
    if (key === v.sent || ms < 500) return;
    v.sent = key;
    sendMetric({ t: "x", id: v.id, d: Math.round(ms), s: v.scroll });
  };

  // Oldalmegtekintés minden útvonalváltáskor.
  useEffect(() => {
    applyOptOutParam();
    if (measuringDisabled()) return;
    flush();
    const id = newId();
    view.current = { id, visibleMs: 0, since: document.visibilityState === "visible" ? performance.now() : null, scroll: 0, sent: "" };
    // Az első megtekintésnél a külső hivatkozó számít; a belső navigációnál nincs hivatkozó.
    const referrer = firstView.current ? document.referrer : "";
    const search = firstView.current ? window.location.search : "";
    firstView.current = false;
    // A cím a lap betöltése után frissül: egy pillanatot várunk rá.
    const t = window.setTimeout(() => {
      sendMetric({ t: "v", id, p: window.location.pathname, ti: document.title, r: referrer, q: search });
    }, 50);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Látható idő, görgetés, oldal elhagyása.
  useEffect(() => {
    if (measuringDisabled()) return;
    const onScroll = () => {
      const v = view.current;
      if (!v) return;
      const doc = document.documentElement;
      const max = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const pct = doc.scrollHeight <= window.innerHeight + 4 ? 100 : Math.min(100, Math.round((window.scrollY / max) * 100));
      if (pct > v.scroll) v.scroll = pct;
    };
    const onVisibility = () => {
      const v = view.current;
      if (!v) return;
      if (document.visibilityState === "hidden") {
        if (v.since != null) v.visibleMs += performance.now() - v.since;
        v.since = null;
        flush();
      } else if (v.since == null) {
        v.since = performance.now();
      }
    };
    const onHide = () => flush();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onHide);
    // Kétmásodpercenként görgetés-ellenőrzés, félpercenként köztes mentés (ha a böngésző váratlanul bezárja a lapot).
    let ticks = 0;
    const tick = window.setInterval(() => {
      onScroll();
      if (++ticks % 15 === 0 && document.visibilityState === "visible") flush();
    }, 2000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onHide);
      window.clearInterval(tick);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Kattintások: kimenő link, levél/telefon, letöltés, megjelölt gomb.
  useEffect(() => {
    if (measuringDisabled()) return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.("a, button, [data-umami-event]") as HTMLElement | null;
      if (!el) return;
      const named = el.getAttribute("data-umami-event");
      if (named) sendEvent(named.toLowerCase().replace(/[^a-z0-9:_-]+/g, "-").slice(0, 60));
      if (el.tagName !== "A") return;
      const href = (el as HTMLAnchorElement).href;
      if (!href) return;
      if (href.startsWith("mailto:")) return sendEvent("kapcsolat", "e-mail");
      if (href.startsWith("tel:")) return sendEvent("kapcsolat", "telefon");
      try {
        const u = new URL(href);
        if (/\.(ics|pdf|zip|mp3|png|jpe?g)$/i.test(u.pathname) || el.hasAttribute("download")) {
          sendEvent("letoltes", u.pathname);
        } else if (u.host !== window.location.host && /^https?:$/.test(u.protocol)) {
          sendEvent("kimeno", `${u.hostname.replace(/^www\./, "")}${u.pathname === "/" ? "" : u.pathname}`.slice(0, 200));
        }
      } catch {
        /* nem érvényes link */
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}

/** A 404-es oldal jelzése a statisztikába (melyik hibás címre érkeznek). */
export function NotFoundSignal() {
  useEffect(() => {
    sendEvent("404", document.referrer ? new URL(document.referrer).hostname : undefined);
  }, []);
  return null;
}
