import { NextResponse } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";
import { buildIcs, openEveningCalendar } from "@/lib/calendar";
import { resolvedSiteUrl } from "@/lib/site";

/** Egy Meditációs Est naptárfájlja (.ics) a nyilvános adatokból. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await createPublicClient().rpc("public_open_evenings");
  const ev = (data ?? []).find((e) => e.id === id);
  if (!ev) return new NextResponse("Nem található", { status: 404 });
  const url = `${resolvedSiteUrl().replace(/\/$/, "")}/nyilt-estek/${ev.id}`;
  const ics = buildIcs(openEveningCalendar(ev, url));

  return new NextResponse(ics, {
    headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="nyilt-est.ics"' },
  });
}
