import { themeInitScript } from "@/lib/theme-script";

/**
 * Kikényszerített tartalombiztonsági szabály (CSP) az admin aldomainen (biztonsági audit M-1, 2026. december 15.).
 *
 * Az admin felület kérésenként új nonce-ot kap: a Next.js a saját szkriptjeire magától ráteszi (a kérés
 * `content-security-policy` fejlécéből olvassa ki), a `'strict-dynamic'` pedig az ezekből betöltött darabokat engedi.
 * A gyökérelrendezés témaváltó szkriptje a SHA-256 kivonatával engedélyezett. Így egy esetleges beszúrt szkript
 * (XSS) nem fut le, és az űrlapok csak a saját oldalra küldhetnek.
 *
 * A fő weboldalon a szkript-CSP marad jelentő módban (`next.config.ts`): ott a nonce minden oldalt dinamikussá tenne
 * (gyorsítótár nélkül), és a mérőkódok (GTM) miatt Bálint döntése szerint előbb hetekig figyeljük a jelentéseket.
 */
let themeHash: Promise<string> | null = null;

async function sha256Base64(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  let bin = "";
  for (const b of new Uint8Array(digest)) bin += String.fromCharCode(b);
  return btoa(bin);
}

export function newNonce(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(18));
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

export async function adminCsp(nonce: string): Promise<string> {
  themeHash ??= sha256Base64(themeInitScript);
  const dev = process.env.NODE_ENV !== "production";
  return [
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' 'sha256-${await themeHash}'${dev ? " 'unsafe-eval'" : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'self'",
    "form-action 'self'",
    "report-uri /api/csp-report",
  ].join("; ");
}
