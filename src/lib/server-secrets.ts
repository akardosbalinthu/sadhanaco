import "server-only";

/**
 * Szerveroldali titkok, amelyek nem a külső szolgáltatások kulcsai (biztonsági audit M-3, 2026. december 15.).
 *
 * - LINK_SIGNING_SECRET: az e-mailben küldött eredménylinkek (Életmód-térkép, ászanaterv) HMAC-aláírása.
 * - ANALYTICS_SALT: a látogatói kivonat (mérés) és a kéréskorlát kulcsainak sója; nyers IP-címet nem tárolunk.
 *
 * Mindkettő legalább 32 véletlen bájt legyen (például `openssl rand -base64 48`). Átmenetileg, amíg a Vercelben nincs
 * beállítva, a korábbi kulcs (SUPABASE_SERVICE_ROLE_KEY) szolgál tartalékként, hogy a már kiküldött linkek és a mérés
 * ne szakadjanak meg. Beégetett tartalékkulcs csak fejlesztői környezetben van; élesben hiányzó kulcsnál hibát dobunk.
 */
const DEV_FALLBACK = "csak-helyi-fejlesztes";
const isProduction = () => process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "development";

function legacyKey(): string | null {
  return process.env.SUPABASE_SERVICE_ROLE_KEY || null;
}

function requireSecret(name: string, value: string | undefined): string {
  if (value && value.length >= 32) return value;
  if (value) throw new Error(`${name} túl rövid (legalább 32 karakter kell).`);
  const legacy = legacyKey();
  if (legacy) return legacy;
  if (isProduction()) throw new Error(`${name} nincs beállítva.`);
  return DEV_FALLBACK;
}

/** Az aláíráshoz használt kulcs (az új, ha be van állítva). */
export function linkSigningKey(): string {
  return requireSecret("LINK_SIGNING_SECRET", process.env.LINK_SIGNING_SECRET);
}

/**
 * Az ellenőrzéskor elfogadott kulcsok: az aktuális, és átmenetileg a korábbi (service role) kulcs is, hogy az
 * átállás előtt kiküldött levelek linkjei továbbra is működjenek. A korábbi kulcs elfogadása a LINK_SIGNING_SECRET
 * beállítása után LEGACY_LINK_SIGNATURES=off értékkel kikapcsolható (ajánlott néhány hónap múlva).
 */
export function linkVerificationKeys(): string[] {
  const keys = [linkSigningKey()];
  const legacy = legacyKey();
  if (legacy && !keys.includes(legacy) && process.env.LEGACY_LINK_SIGNATURES !== "off") keys.push(legacy);
  return keys;
}

export function analyticsSalt(): string {
  return requireSecret("ANALYTICS_SALT", process.env.ANALYTICS_SALT);
}
