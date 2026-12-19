import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { bearerToken, matchesCronSecret } from "@/lib/cron-auth";
import { sendIntroLetters } from "@/lib/intro-send";
import { sendCompassReminders } from "@/lib/compass-reminders";
import { runDailyMaintenance } from "@/lib/arm/engine";
import { sendOpsReport } from "@/lib/ops-report";
import { heartbeat, sendOpsAlerts } from "@/lib/ops-alerts";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Napi ütemezett feladat (Vercel Cron, vercel.json). A bevezető leveleit 2026. december 10-től a negyedóránkénti
 * /api/cron/reggeli-levelek küldi reggel 6:00-kor (helyi idő); itt csak a lemaradt, már esedékes levelek mennek ki
 * (előretekintés nélkül, hogy egy levél se menjen a reggeli időpont előtt).
 * Ugyanez a futás küldi ki az Életmód-térkép esedékes négyhetes emlékeztetőit is (így nem kell újabb ütemezett feladat),
 * és itt fut a lista napi karbantartása (mellékszálak indítása, 90 nap utáni újraaktiválás, inaktív állapot).
 * 2026. december 19. (rendszeraudit): a végén a napi rendszerjelentés (src/lib/ops-report.ts), csak ha van mit jelenteni.
 */
export async function GET(req: NextRequest) {
  if (!matchesCronSecret(bearerToken(req))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const { data, error } = await createAdminClient().rpc("claim_intro_due", { p_limit: 500, p_horizon: "0 seconds" });
  if (error) return NextResponse.json({ error: "claim_failed" }, { status: 500 });
  const result = await sendIntroLetters(data ?? []);
  const compass = await sendCompassReminders();
  const arm = await runDailyMaintenance();
  const ops = await sendOpsReport();
  const alerts = await sendOpsAlerts();
  await heartbeat("bevezeto", 26);
  return NextResponse.json({ due: data?.length ?? 0, ...result, ...compass, ...arm, ...ops, ...alerts });
}
