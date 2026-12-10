import "server-only";
import { createHmac, timingSafeEqual } from "crypto";

/**
 * A teljes gyakorlásterv linkje aláírt: a válaszkódhoz tartozó aláírást csak a szerver tudja előállítani,
 * így a teljes terv csak az e-mailben kapott linkkel nyílik meg. Nincs hozzá adatbázis.
 */
function key(): string {
  return `asana-plan:${process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.CRON_SECRET ?? "fejlesztoi-kulcs"}`;
}

export function signPlanCode(code: string): string {
  return createHmac("sha256", key()).update(code).digest("base64url").slice(0, 22);
}

export function verifyPlanCode(code: string, sig: string): boolean {
  const a = Buffer.from(signPlanCode(code));
  const b = Buffer.from(sig);
  return a.length === b.length && timingSafeEqual(a, b);
}
