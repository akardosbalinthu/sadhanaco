import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendIntroLetters } from "@/lib/intro-send";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Negyedóránkénti futás (2026. december 10.): az ingyenes bevezető esedékes levelei, minden feliratkozónak a saját helyi
 * ideje szerinti reggel 4:30-kor (az időpontot az adatbázis számolja: _intro_next_morning). Előretekintés nincs, csak a már
 * esedékes levelek mennek. Az adatbázis ütemezője hívja (pg_cron + pg_net) a Vaultban tárolt kulccsal; a CRON_SECRET is jó.
 */
export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  const secret = process.env.CRON_SECRET;
  const admin = createAdminClient();
  let ok = Boolean(token) && Boolean(secret) && token === secret;
  if (!ok && token) {
    const { data } = await admin.rpc("intro_cron_token_ok", { p_token: token });
    ok = data === true;
  }
  if (!ok) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { data, error } = await admin.rpc("claim_intro_due", { p_limit: 500, p_horizon: "0 seconds" });
  if (error) return NextResponse.json({ error: "claim_failed" }, { status: 500 });
  return NextResponse.json({ due: data?.length ?? 0, ...(await sendIntroLetters(data ?? [])) });
}
