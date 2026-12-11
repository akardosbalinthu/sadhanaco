/**
 * A sütimentes oldalmérés segédfüggvényei (2026. december 11.): böngésző- és eszköztípus, robotszűrés,
 * hivatkozó oldal és kampányparaméterek. Tiszta függvények, a /api/m végpont és az ellenőrző szkript használja.
 */

const BOT = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|facebookexternalhit|embedly|quora link|whatsapp|telegram|discord|curl|wget|python|node-fetch|axios|go-http|java\/|httpclient|monitor|uptime|vercel-screenshot|prerender|scrapy|ahrefs|semrush|mj12|dotbot|petal|yandex|baidu|bytespider|gptbot|claude|perplexity|ccbot/i;

export const isBot = (ua: string) => BOT.test(ua);

export function parseUserAgent(ua: string): { device: string; browser: string; os: string } {
  const device = /ipad|tablet|kindle|silk|playbook/i.test(ua) || (/android/i.test(ua) && !/mobile/i.test(ua))
    ? "tablet"
    : /mobi|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua)
      ? "mobil"
      : "asztali";
  const browser = /edg(e|a|ios)?\//i.test(ua)
    ? "Edge"
    : /opr\/|opera/i.test(ua)
      ? "Opera"
      : /samsungbrowser/i.test(ua)
        ? "Samsung Internet"
        : /fban|fbav|instagram/i.test(ua)
          ? "Facebook/Instagram app"
          : /firefox|fxios/i.test(ua)
            ? "Firefox"
            : /chrome|crios|chromium/i.test(ua)
              ? "Chrome"
              : /safari/i.test(ua)
                ? "Safari"
                : "Egyéb";
  const os = /iphone|ipad|ipod/i.test(ua)
    ? "iOS"
    : /android/i.test(ua)
      ? "Android"
      : /windows/i.test(ua)
        ? "Windows"
        : /cros/i.test(ua)
          ? "ChromeOS"
          : /mac os x|macintosh/i.test(ua)
            ? "macOS"
            : /linux/i.test(ua)
              ? "Linux"
              : "Egyéb";
  return { device, browser, os };
}

const OWN_HOSTS = /(^|\.)akardosbalint\.hu$|\.vercel\.app$|^localhost$/i;

/** Külső hivatkozó (saját oldalon belüli navigációnál null). A „www.” elmarad, a lekérdezés nem tárolódik. */
export function cleanReferrer(ref: string | undefined, ownHost: string | null): { host: string; path: string | null } | null {
  if (!ref) return null;
  try {
    const u = new URL(ref);
    if (!/^https?:$/.test(u.protocol)) return null;
    const host = u.hostname.replace(/^www\./, "").toLowerCase();
    const own = (ownHost ?? "").split(":")[0].replace(/^www\./, "").toLowerCase();
    if (host === own || OWN_HOSTS.test(host)) return null;
    // A keresők és a közösségi oldalak útvonala nem mond semmit (vagy személyes): csak a domain marad.
    const keepPath = !/google\.|bing\.|duckduckgo\.|yahoo\.|facebook\.com|instagram\.com|l\.facebook|lm\.facebook|t\.co$|linkedin\.|youtube\.|tiktok\.|mail\./.test(host);
    const path = keepPath && u.pathname && u.pathname !== "/" ? u.pathname.slice(0, 200) : null;
    return { host: host.slice(0, 120), path };
  } catch {
    return null;
  }
}

/** UTM-paraméterek; ha nincsenek, a hirdetési kattintásazonosítókból a forrás (fbclid → facebook, gclid → google). */
export function campaignFrom(search: string | undefined): { source: string | null; medium: string | null; campaign: string | null } {
  const q = new URLSearchParams(search ?? "");
  const clean = (v: string | null) => (v ? v.trim().toLowerCase().slice(0, 100) || null : null);
  let source = clean(q.get("utm_source") ?? q.get("ref") ?? q.get("source"));
  let medium = clean(q.get("utm_medium"));
  const campaign = clean(q.get("utm_campaign"));
  if (!source && q.has("fbclid")) source = "facebook";
  if (!source && (q.has("gclid") || q.has("gbraid") || q.has("wbraid"))) {
    source = "google";
    medium = medium ?? "cpc";
  }
  return { source, medium, campaign };
}

/** Útvonal: lekérdezés és záró perjel nélkül; a belső (admin, API, Next) útvonalak nem számítanak. */
export function cleanPath(p: string | undefined): string | null {
  if (typeof p !== "string" || !p.startsWith("/")) return null;
  let path = p.split(/[?#]/)[0];
  try {
    path = decodeURI(path);
  } catch {
    /* hibás kódolás: marad, ahogy jött */
  }
  if (path.length > 1) path = path.replace(/\/+$/, "");
  if (/^\/(tarsasag|api|_next|admin)(\/|$)/.test(path)) return null;
  return path.slice(0, 300);
}
