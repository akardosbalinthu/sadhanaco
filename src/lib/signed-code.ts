import "server-only";
import { createHmac, timingSafeEqual } from "crypto";

/**
 * Aláírt rövid kódok az e-mailben küldött eredménylinkekhez (gyakorlásterv, Életmód-iránytű):
 * az aláírást csak a szerver tudja előállítani, így a részletes eredmény csak a levélben kapott linkkel nyílik meg.
 * Nincs hozzá adatbázis. A `scope` elválasztja a különböző eszközök kódjait.
 */
function key(scope: string): string {
  return `${scope}:${process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.CRON_SECRET ?? "fejlesztoi-kulcs"}`;
}

export function signCode(scope: string, code: string): string {
  return createHmac("sha256", key(scope)).update(code).digest("base64url").slice(0, 22);
}

export function verifyCode(scope: string, code: string, sig: string): boolean {
  const a = Buffer.from(signCode(scope, code));
  const b = Buffer.from(sig);
  return a.length === b.length && timingSafeEqual(a, b);
}
