"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ANALYTICS } from "@/lib/analytics-config";
import { sendEvent } from "@/lib/metrics-client";
import { SiteTracker } from "@/components/site-tracker";

/** A két hozzájárulási gomb egyenrangú méretű; a színük a weboldal elsődleges és másodlagos gombjáét követi. */
function consentButton(primary: boolean) {
  const base = "inline-flex min-h-11 items-center justify-center rounded-lg border px-2 text-sm sm:px-4 transition-colors duration-500";
  return primary
    ? `${base} border-forest bg-forest font-medium text-paper hover:bg-forest/85`
    : `${base} border-forest/40 text-forest hover:border-forest hover:bg-paper-deep`;
}

/** granted: minden; analytics: csak a mérés (GTM, Clarity), hirdetési süti (Meta Pixel) nélkül; denied: csak a szükségesek. */
type Consent = "granted" | "analytics" | "denied";
const RANK: Record<Consent, number> = { denied: 0, analytics: 1, granted: 2 };
const OPEN_EVENT = "upaya:open-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
    fbq?: ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean; version?: string; callMethod?: (...args: unknown[]) => void; push?: unknown };
    _fbq?: unknown;
  }
}

/** Esemény küldése a mérőeszközöknek (a saját mérés mindig, a GTM és a Pixel csak hozzájárulás után van betöltve). */
export function track(event: string, label?: string) {
  sendEvent(event, label);
  try {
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
    return v === "granted" || v === "analytics" || v === "denied" ? v : null;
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

/** A Google címkék szabványos parancsformája (Consent Mode v2): `arguments` objektum kerül a dataLayerbe. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer = window.dataLayer || []).push(arguments);
}

let loaded = false;
let adsLoaded = false;
function loadConsentedTools(ads: boolean) {
  if (loaded) {
    // Mérés után később a hirdetési sütikhez is hozzájárult: a Pixel most töltődik be.
    if (ads && !adsLoaded) {
      gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" });
      loadPixel();
    }
    return;
  }
  loaded = true;
  // Google Tag Manager, Consent Mode v2 (rendszeraudit, 2026. december 19.): alapból minden tiltva, utána a
  // látogató döntése szerinti frissítés, így a GTM-ben futó címkék a hirdetési sütiket csak teljes hozzájárulással használják.
  const dl = (window.dataLayer = window.dataLayer || []);
  gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  const ad = ads ? "granted" : "denied";
  gtag("consent", "update", { analytics_storage: "granted", ad_storage: ad, ad_user_data: ad, ad_personalization: ad });
  dl.push({ event: "consent_granted", analytics_storage: "granted", ad_storage: ad });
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
  // Meta (Facebook) Pixel: csak a hirdetési sütikhez is hozzájáruló látogatónál
  if (ads) loadPixel();
}

function loadPixel() {
  if (adsLoaded) return;
  adsLoaded = true;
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
 * Saját, sütimentes mérés (mindig) + hozzájárulási sáv a sütis mérőkhöz (GTM, Clarity, Meta Pixel).
 * Az Umami 2026. december 12-én kikerült (audit, 3. kör): a saját mérés mindent lefed, amit mért.
 * A két gomb egyenrangú; a döntés a böngészőben marad, a lábléc gombjával bármikor módosítható.
 */
export function Analytics() {
  const [consent, setConsent] = useState<Consent | null | undefined>(undefined);
  // A sáv soha nem takarja el az oldal fő gombjait (Bálint kérése, 2026. december 15.): ha a helyén egy `data-consent-avoid`
  // jelölésű elem látszik (a nyitó gombpár, a Skool-gomb, a bevezető feliratkozó gombja), a sáv addig vár (láthatatlanul, de lemérve), amíg a látogató el nem görget onnan.
  const [blocked, setBlocked] = useState(true);
  const bannerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const firstPath = useRef(true);

  // Oldalváltáskor (kliensoldali navigáció) a Pixel is kapjon oldalmegtekintést; az elsőt a betöltés küldi.
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    if (adsLoaded) window.fbq?.("track", "PageView");
  }, [pathname]);

  useEffect(() => {
    const c = readConsent();
    setConsent(c);
    if (c === "granted" || c === "analytics") loadConsentedTools(c === "granted");
    const open = () => setConsent(null);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const bannerOpen = consent === null && !isAdminArea(pathname);

  // Ütközésvizsgálat: a láthatatlanul lemért sáv téglalapja metszi-e valamelyik megjelölt gomb téglalapját.
  // Görgetéskor és átméretezéskor újra; ha egyszer megjelent, a sáv a helyén marad (nem ugrál ki-be).
  useEffect(() => {
    if (!bannerOpen) return;
    setBlocked(true);
    let shown = false;
    const check = () => {
      const el = bannerRef.current;
      if (!el || shown) return;
      const b = el.getBoundingClientRect();
      const covers = [...document.querySelectorAll<HTMLElement>("[data-consent-avoid]")].some((t) => {
        const r = t.getBoundingClientRect();
        return r.width > 0 && r.bottom > b.top && r.top < b.bottom && r.right > b.left && r.left < b.right;
      });
      if (!covers) {
        shown = true;
        setBlocked(false);
        window.removeEventListener("scroll", check);
        window.removeEventListener("resize", check);
      }
    };
    const frame = requestAnimationFrame(check);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [bannerOpen, pathname]);

  const bannerVisible = bannerOpen && !blocked;

  // Amíg a sáv látszik, az oldal alja kap ugyanennyi helyet, így a lábléc utolsó sora is elérhető, nem marad alatta.
  useEffect(() => {
    const el = bannerRef.current;
    if (!bannerVisible || !el) return;
    const apply = () => {
      document.body.style.paddingBottom = `${el.offsetHeight + 16}px`;
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => {
      ro.disconnect();
      document.body.style.paddingBottom = "";
    };
  }, [bannerVisible]);

  const choose = (v: Consent) => {
    const before = readConsent();
    saveConsent(v);
    setConsent(v);
    // A már betöltött sütis mérőket csak újratöltéssel lehet leállítani.
    if (before && RANK[v] < RANK[before]) {
      window.location.reload();
      return;
    }
    if (v !== "denied") loadConsentedTools(v === "granted");
  };

  return (
    <>
      <SiteTracker />
      {bannerOpen && (
        // Telefonon kompakt sáv a képernyő alján, gépen kártya. Amíg egy fő gomb helyén lenne, láthatatlan és nem fókuszálható.
        <div
          ref={bannerRef}
          role="dialog"
          aria-label="Süti-beállítások"
          aria-hidden={!bannerVisible || undefined}
          className={`${bannerVisible ? "" : "invisible "}fixed inset-x-2 bottom-2 z-50 mx-auto max-w-xl rounded-lg border border-line bg-paper px-4 py-3 shadow-lg sm:inset-x-6 sm:bottom-4 sm:p-5`}
        >
          <p className="text-[13px] leading-snug text-ink-soft sm:text-sm sm:leading-relaxed">
            <span className="sm:hidden [@media(max-height:599px)]:inline">Hozzájárulsz, hogy mérő- és hirdetési sütiket (Google Analytics, Clarity, Meta Pixel) használjak?</span>
            <span className="hidden sm:inline [@media(max-height:599px)]:hidden">
              Szeretném jobban érteni, hogyan használod az oldalt. Ha hozzájárulsz, sütiket használó mérő- és hirdetési eszközök
              (Google Analytics, Microsoft Clarity, Meta Pixel) is futnak. Ha nem, csak a sütimentes, nem azonosító mérés marad.
            </span>{" "}
            <Link prefetch={false} href="/adatkezeles#sutik" className="text-forest underline decoration-gold/50 underline-offset-4">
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
          <button
            type="button"
            onClick={() => choose("analytics")}
            className="mt-2 inline-flex min-h-11 items-center text-[13px] text-forest underline decoration-gold/50 underline-offset-4 sm:text-sm"
          >
            Csak a mérést engedem, hirdetési sütit nem
          </button>
        </div>
      )}
    </>
  );
}
