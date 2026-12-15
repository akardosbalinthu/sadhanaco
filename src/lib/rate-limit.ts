import "server-only";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";
import { analyticsSalt } from "@/lib/server-secrets";

/**
 * Közös, adatbázisban tárolt kéréskorlát (biztonsági audit H-1, H-2, H-4, 2026. december 15.).
 * Minden Vercel-példányra egyszerre érvényes (a memóriabeli korlát példányonként él, és újraindításkor nullázódik).
 * A kulcs titkos sóval képzett kivonat: nyers IP-címet és e-mail-címet nem tárolunk (`rate_limit_hits`, 8 nap után törlődik).
 */

/** A látogató IP-címe. A Vercel az `x-forwarded-for` fejlécet felülírja, így az első érték a valódi kliens címe. */
export async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "ismeretlen";
}

/** Titkos sóval képzett, rövid kivonat (IP-cím, e-mail-cím). */
export function limitKey(kind: string, value: string): string {
  return createHmac("sha256", `kerekorlat:${analyticsSalt()}`).update(`${kind}|${value.trim().toLowerCase()}`).digest("base64url").slice(0, 32);
}

export type Limit = { bucket: string; key: string; limit: number; windowSeconds: number };

/**
 * Egy vagy több korlát egyszerre: mindegyik számol, és ha bármelyik túllépett, a kérés nem mehet.
 * Adatbázishiba esetén a kérés NEM mehet (zárt hibakezelés), kivéve ha a függvény még nincs telepítve
 * (a migráció a kód előtt kerül élesre; ha mégsem, a hibát naplózzuk, és a kérés átmegy, hogy a foglalás ne álljon le).
 */
export async function withinLimits(limits: Limit[]): Promise<boolean> {
  const db = createAdminClient();
  const results = await Promise.all(
    limits.map((l) =>
      db.rpc("rate_limit_hit", { p_bucket: l.bucket, p_key: l.key, p_limit: l.limit, p_window_seconds: l.windowSeconds }),
    ),
  );
  let allowed = true;
  for (const r of results) {
    if (r.error) {
      if (r.error.code === "PGRST202") {
        console.error("A rate_limit_hit függvény hiányzik (a 20261215130000-s migráció nincs élesítve); a kérés korlát nélkül megy.");
        continue;
      }
      console.error("Kéréskorlát-hiba", r.error.message);
      return false;
    }
    if (r.data !== true) allowed = false;
  }
  return allowed;
}

const HOUR = 3600;
const DAY = 86400;

/**
 * A nyilvános, levelet küldő űrlapok közös keretei: IP-címenként, címzettenként (e-mail) és az egész webhelyre.
 * A globális keret a Resend-kvótát védi (azon a bevezető kurzus és a fizetési visszaigazolások is mennek).
 */
export function formLimits(form: string, ip: string, opts: { email?: string; perIpHour: number; perEmailDay?: number; globalHour: number }): Limit[] {
  const limits: Limit[] = [
    { bucket: `${form}:ip`, key: limitKey("ip", ip), limit: opts.perIpHour, windowSeconds: HOUR },
    { bucket: `${form}:global`, key: "osszes", limit: opts.globalHour, windowSeconds: HOUR },
  ];
  if (opts.email && opts.perEmailDay) {
    limits.push({ bucket: `${form}:email`, key: limitKey("email", opts.email), limit: opts.perEmailDay, windowSeconds: DAY });
  }
  return limits;
}

export const TOO_MANY = "Most túl sok kérés érkezett. Kérlek, próbáld újra később.";
