import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Egy szerveroldali hiba rögzítése (lásd `src/instrumentation.ts`). Az adatbázis az e-mail-címeket és a tokeneket kiveszi
 * az üzenetből, és az azonos hibákat összevonja. Példányonként percenként legfeljebb 20 rögzítés, hogy egy hibaáradat ne
 * terhelje az adatbázist.
 */
let windowStart = 0;
let count = 0;

export async function recordAppError(route: string, message: string, kind = "request") {
  const now = Date.now();
  if (now - windowStart > 60_000) {
    windowStart = now;
    count = 0;
  }
  if (++count > 20) return;
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return;
  const { error } = await createAdminClient().rpc("record_app_error", { p_route: route, p_message: message, p_kind: kind });
  if (error) console.error("Hibagyűjtés: a rögzítés nem sikerült", error.message);
}
