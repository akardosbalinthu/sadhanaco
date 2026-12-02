"use client";

import Script from "next/script";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ANALYTICS } from "@/lib/analytics-config";
import { buttonPrimary, buttonSecondary } from "@/components/ornaments";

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

/** Esemény küldése a mérőeszközöknek (Umami mindig, a GTM csak hozzájárulás után van betöltve). */
export function track(event: string) {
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
      <Script
        src="https://cloud.umami.is/script.js"
        data-website-id={ANALYTICS.umamiWebsiteId}
        strategy="afterInteractive"
      />
      {consent === null && (
        <div
          role="dialog"
          aria-label="Süti-beállítások"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-lg border border-line bg-paper p-5 shadow-lg sm:inset-x-6"
        >
          <p className="text-sm leading-relaxed text-ink-soft">
            Szeretném jobban érteni, hogyan használod az oldalt. Ha hozzájárulsz, sütiket használó mérő- és hirdetési eszközök
            (Google Analytics, Microsoft Clarity, Meta Pixel) is futnak. Ha nem, csak a sütimentes, nem azonosító mérés marad.
            Részletek az{" "}
            <Link href="/adatkezeles#sutik" className="text-forest underline decoration-gold/50 underline-offset-4">
              adatkezelési tájékoztatóban
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={() => choose("granted")} className={`${buttonPrimary} px-5 py-2 text-sm`}>
              Elfogadom
            </button>
            <button type="button" onClick={() => choose("denied")} className={`${buttonSecondary} px-5 py-2 text-sm`}>
              Csak a szükségesek
            </button>
          </div>
        </div>
      )}
    </>
  );
}
