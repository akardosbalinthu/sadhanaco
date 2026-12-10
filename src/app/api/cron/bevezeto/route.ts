import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendIntroLetters } from "@/lib/intro-send";
import { sendCompassReminders } from "@/lib/compass-reminders";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Napi ütemezett feladat (Vercel Cron, vercel.json). A bevezető leveleit 2026. december 10-től a negyedóránkénti
 * /api/cron/reggeli-levelek küldi reggel 4:30-kor (helyi idő); itt csak a lemaradt, már esedékes levelek mennek ki
 * (előretekintés nélkül, hogy egy levél se menjen a reggeli időpont előtt).
 * Ugyanez a futás küldi ki az Életmód-térkép esedékes négyhetes emlékeztetőit is (így nem kell újabb ütemezett feladat).
 */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const { data, error } = await createAdminClient().rpc("claim_intro_due", { p_limit: 500, p_horizon: "0 seconds" });
  if (error) return NextResponse.json({ error: "claim_failed" }, { status: 500 });
  const result = await sendIntroLetters(data ?? []);
  const compass = await sendCompassReminders();
  return NextResponse.json({ due: data?.length ?? 0, ...result, ...compass });
}
