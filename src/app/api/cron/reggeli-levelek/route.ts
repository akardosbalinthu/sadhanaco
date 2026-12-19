import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { bearerToken, matchesCronSecret } from "@/lib/cron-auth";
import { sendIntroLetters } from "@/lib/intro-send";
import { runSequences } from "@/lib/arm/engine";
import { runCustomerLetters } from "@/lib/event-customer-letters";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Negyedóránkénti futás (2026. december 10.): az ingyenes bevezető esedékes levelei, minden feliratkozónak a saját helyi
 * ideje szerinti reggel 6:00-kor (az időpontot az adatbázis számolja: _intro_next_morning). Előretekintés nincs, csak a már
 * esedékes levelek mennek. Utána a többi sorozat (mellékszálak, eseménybevezető, újraaktiválás: src/lib/arm/engine.ts), végül a Meditációs Est és a Tréning résztvevőinek emlékeztetője és köszönőlevele (src/lib/event-customer-letters.ts, csak nappal). Az adatbázis ütemezője hívja (pg_cron + pg_net) a Vaultban tárolt kulccsal; a CRON_SECRET is jó.
 */
export async function GET(req: NextRequest) {
  const token = bearerToken(req);
  const admin = createAdminClient();
  let ok = matchesCronSecret(token);
  if (!ok && token) {
    const { data } = await admin.rpc("intro_cron_token_ok", { p_token: token });
    ok = data === true;
  }
  if (!ok) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { data, error } = await admin.rpc("claim_intro_due", { p_limit: 500, p_horizon: "0 seconds" });
  if (error) return NextResponse.json({ error: "claim_failed" }, { status: 500 });
  const intro = await sendIntroLetters(data ?? []);
  let sequences: Awaited<ReturnType<typeof runSequences>> | { sequenceError: string };
  try {
    sequences = await runSequences();
  } catch (e) {
    console.error("Sorozatlevelek", e);
    sequences = { sequenceError: "failed" };
  }
  let customers: Awaited<ReturnType<typeof runCustomerLetters>> | { customerError: string };
  try {
    customers = await runCustomerLetters();
  } catch (e) {
    console.error("Résztvevői levelek", e);
    customers = { customerError: "failed" };
  }
  return NextResponse.json({ due: data?.length ?? 0, ...intro, ...sequences, ...customers });
}
