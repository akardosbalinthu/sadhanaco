import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendIntroConfirmReminders } from "@/lib/intro-confirm-reminders";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Óránkénti futás: a meg nem erősített ingyenes feliratkozások emlékeztetői (24, 72 és 168 óra).
 * Az adatbázis ütemezője hívja (pg_cron + pg_net), a Vaultban tárolt kulccsal; a kulcsot az adatbázis ellenőrzi.
 * A CRON_SECRET is elfogadott (kézi futtatáshoz).
 */
export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  const secret = process.env.CRON_SECRET;
  let ok = Boolean(token) && Boolean(secret) && token === secret;
  if (!ok && token) {
    const { data } = await createAdminClient().rpc("intro_cron_token_ok", { p_token: token });
    ok = data === true;
  }
  if (!ok) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  return NextResponse.json(await sendIntroConfirmReminders());
}
