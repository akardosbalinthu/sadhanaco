import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { bearerToken, matchesCronSecret } from "@/lib/cron-auth";
import { sendIntroConfirmReminders } from "@/lib/intro-confirm-reminders";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Óránkénti futás: a meg nem erősített ingyenes feliratkozások emlékeztetői (24, 72 és 168 óra).
 * Az adatbázis ütemezője hívja (pg_cron + pg_net), a Vaultban tárolt kulccsal; a kulcsot az adatbázis ellenőrzi.
 * A CRON_SECRET is elfogadott (kézi futtatáshoz).
 */
export async function GET(req: NextRequest) {
  const token = bearerToken(req);
  let ok = matchesCronSecret(token);
  if (!ok && token) {
    const { data } = await createAdminClient().rpc("intro_cron_token_ok", { p_token: token });
    ok = data === true;
  }
  if (!ok) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  return NextResponse.json(await sendIntroConfirmReminders());
}
