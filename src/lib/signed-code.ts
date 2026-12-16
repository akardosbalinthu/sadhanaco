import "server-only";
import { createHmac, timingSafeEqual } from "crypto";
import { linkSigningKey, linkVerificationKeys } from "@/lib/server-secrets";

/**
 * Aláírt rövid kódok az e-mailben küldött eredménylinkekhez (gyakorlásterv, Életmód-térkép):
 * az aláírást csak a szerver tudja előállítani, így a részletes eredmény csak a levélben kapott linkkel nyílik meg.
 * Nincs hozzá adatbázis. A `scope` elválasztja a különböző eszközök kódjait.
 * A kulcs külön titok (LINK_SIGNING_SECRET, biztonsági audit M-3), nem az adatbázis service role kulcsa.
 */
function sign(secret: string, scope: string, code: string): string {
  return createHmac("sha256", `${scope}:${secret}`).update(code).digest("base64url").slice(0, 22);
}

export function signCode(scope: string, code: string): string {
  return sign(linkSigningKey(), scope, code);
}

export function verifyCode(scope: string, code: string, sig: string): boolean {
  if (typeof sig !== "string" || sig.length !== 22) return false;
  const given = Buffer.from(sig);
  let ok = false;
  // Minden elfogadott kulccsal ellenőrzünk (állandó idejű összevetés, korai kilépés nélkül).
  for (const key of linkVerificationKeys()) {
    const expected = Buffer.from(sign(key, scope, code));
    if (expected.length === given.length && timingSafeEqual(expected, given)) ok = true;
  }
  return ok;
}
