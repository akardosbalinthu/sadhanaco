/**
 * Biztonságos belső visszairányítás (biztonsági audit H-3, 2026. december 15.).
 * Csak a saját webhelyen belüli, abszolút útvonal fogadható el. A WHATWG URL-értelmező a „\” jelet „/”-ként kezeli,
 * a tabulátort és az új sort eldobja, ezért a „/\evil.example” vagy a „/\t/evil.example” alak külső oldalra vinne;
 * ezeket és minden vezérlőkaraktert, szóközt elutasítunk, és az eredményt URL-feldolgozással is ellenőrizzük.
 */
const BASE = "https://belso.invalid";

export function safeInternalPath(raw: string | null | undefined, fallback: string, allowedPrefixes?: string[]): string {
  if (typeof raw !== "string" || raw.length === 0 || raw.length > 512) return fallback;
  // Első karakter „/”, a második nem „/” vagy „\”; csak látható ASCII-karakter (nincs szóköz, tabulátor, új sor, „\”).
  if (!/^\/(?![/\\])[\x21-\x5b\x5d-\x7e]*$/.test(raw)) return fallback;
  let url: URL;
  try {
    url = new URL(raw, BASE);
  } catch {
    return fallback;
  }
  if (url.origin !== BASE) return fallback;
  const path = url.pathname + url.search;
  if (allowedPrefixes && !allowedPrefixes.some((p) => url.pathname === p || url.pathname.startsWith(`${p}/`))) return fallback;
  return path;
}
