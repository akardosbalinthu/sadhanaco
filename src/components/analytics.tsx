"use client";

import Script from "next/script";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ANALYTICS } from "@/lib/analytics-config";
import { sendEvent } from "@/lib/metrics-client";
import { SiteTracker } from "@/components/site-tracker";

/** A két hozzájárulási gomb egyenrangú méretű; a színük a weboldal elsődleges és másodlagos gombjáét követi. */
function consentButton(primary: boolean) {
  const base = "inline-flex min-h-10 items-center justify-center rounded-lg border px-4 text-sm transition-colors duration-500";
  return primary
    ? `${base} border-forest bg-forest font-medium text-paper hover:bg-forest/85`
    : `${base} border-forest/40 text-forest hover:border-forest hover:bg-paper-deep`;
}

type Consent = "granted" | "denied";
const OPEN_EVENT = "upaya:open-consent";

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, unknown>) => void };
    dataLayer?: unknown[];
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
    fbq?: ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean; version?: string; callMethod?: (...args: unknown[]) => void; push?: unknown };
    _fbq?: unknown;
  }
}

/** Esemény küldése a mérőeszközöknek (saját mérés és Umami mindig, a GTM csak hozzájárulás után van betöltve). */
export function track(event: string, label?: string) {
  sendEvent(event, label);
  try {
    window.umami?.track(event);
    window.dataLayer?.push({ event });
    window.fbq?.("trackCustom", event);
  } catch {
    /* a mérés soha nem akaszthatja meg az oldalt */
  }
}

/** A lábléc „Süti-beállítások” gombja: újra megnyitja a hozzájárulási sávot. */
export function ConsentSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={className}>
      Süti-beállítások
    </button>
  );
}

function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(ANALYTICS.consentKey);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function saveConsent(v: Consent) {
  try {
    window.localStorage.setItem(ANALYTICS.consentKey, v);
  } catch {
    /* privát mód: csak erre a látogatásra érvényes */
  }
}

/** Az admin felületen (aldomain vagy helyben /tarsasag) nincs hozzájárulási sáv. */
function isAdminArea(pathname: string) {
  return pathname.startsWith("/tarsasag") || (typeof window !== "undefined" && window.location.hostname.startsWith("tarsasag."));
}

let loaded = false;
function loadConsentedTools() {
  if (loaded) return;
  loaded = true;
  // Google Tag Manager (a hozzájárulás ténye a Consent Mode jelzéseként is átadva)
  const dl = (window.dataLayer = window.dataLayer || []);
  dl.push({ event: "consent_granted", analytics_storage: "granted" });
  dl.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const g = document.createElement("script");
  g.async = true;
  g.src = `https://www.googletagmanager.com/gtm.js?id=${ANALYTICS.gtmId}`;
  document.head.appendChild(g);
  // Microsoft Clarity
  if (!window.clarity) {
    const stub = ((...args: unknown[]) => {
      (stub.q = stub.q || []).push(args);
    }) as ((...args: unknown[]) => void) & { q?: unknown[] };
    window.clarity = stub;
  }
  const c = window.clarity;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.clarity.ms/tag/${ANALYTICS.clarityId}`;
  document.head.appendChild(s);
  c("consent");
  // Meta (Facebook) Pixel
  if (!window.fbq) {
    const f = ((...args: unknown[]) => {
      if (f.callMethod) f.callMethod(...args);
      else (f.queue = f.queue || []).push(args);
    }) as NonNullable<Window["fbq"]>;
    f.push = f;
    f.loaded = true;
    f.version = "2.0";
    f.queue = [];
    window.fbq = f;
    window._fbq = f;
    const p = document.createElement("script");
    p.async = true;
    p.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(p);
  }
  window.fbq("init", ANALYTICS.metaPixelId);
  window.fbq("track", "PageView");
}

/**
 * Umami (mindig) + hozzájárulási sáv a sütis mérőkhöz (GTM, Clarity).
 * A két gomb egyenrangú; a döntés a böngészőben marad, a lábléc gombjával bármikor módosítható.
 */
export function Analytics() {
  const [consent, setConsent] = useState<Consent | null | undefined>(undefined);
  const pathname = usePathname();
  const firstPath = useRef(true);

  // Oldalváltáskor (kliensoldali navigáció) a Pixel is kapjon oldalmegtekintést; az elsőt a betöltés küldi.
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    if (loaded) window.fbq?.("track", "PageView");
  }, [pathname]);

  useEffect(() => {
    const c = readConsent();
    setConsent(c);
    if (c === "granted") loadConsentedTools();
    const open = () => setConsent(null);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const choose = (v: Consent) => {
    const before = readConsent();
    saveConsent(v);
    setConsent(v);
    if (v === "granted") loadConsentedTools();
    // A már betöltött sütis mérőket csak újratöltéssel lehet leállítani.
    if (v === "denied" && before === "granted") window.location.reload();
  };

  return (
    <>
      <SiteTracker />
      <Script
        src="https://cloud.umami.is/script.js"
        data-website-id={ANALYTICS.umamiWebsiteId}
        strategy="afterInteractive"
      />
      {consent === null && !isAdminArea(pathname) && (
        // Telefonon kompakt sáv a képernyő alján (a nyitó rész gombjai látszanak mellette); gépen kártya.
        <div
          role="dialog"
          aria-label="Süti-beállítások"
          className="fixed inset-x-2 bottom-2 z-50 mx-auto max-w-xl rounded-lg border border-line bg-paper px-4 py-3 shadow-lg sm:inset-x-6 sm:bottom-4 sm:p-5"
        >
          <p className="text-[13px] leading-snug text-ink-soft sm:text-sm sm:leading-relaxed">
            <span className="sm:hidden">Hozzájárulsz, hogy mérő- és hirdetési sütiket (Google Analytics, Clarity, Meta Pixel) használjak?</span>
            <span className="hidden sm:inline">
              Szeretném jobban érteni, hogyan használod az oldalt. Ha hozzájárulsz, sütiket használó mérő- és hirdetési eszközök
              (Google Analytics, Microsoft Clarity, Meta Pixel) is futnak. Ha nem, csak a sütimentes, nem azonosító mérés marad.
            </span>{" "}
            <Link href="/adatkezeles#sutik" className="text-forest underline decoration-gold/50 underline-offset-4">
              Részletek
            </Link>
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:mt-4 sm:flex sm:gap-3">
            <button type="button" onClick={() => choose("granted")} className={consentButton(true)}>
              Elfogadom
            </button>
            <button type="button" onClick={() => choose("denied")} className={consentButton(false)}>
              Csak a szükségesek
            </button>
          </div>
        </div>
      )}
    </>
  );
}
