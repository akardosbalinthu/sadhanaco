import { NextResponse } from "next/server";
import { buildIcs, trainingCalendar } from "@/lib/calendar";
import { resolvedSiteUrl } from "@/lib/site";
import { loadTraining, trainingPath } from "@/lib/trainings";

/** Egy egynapos tréning naptárfájlja (.ics) a nyilvános adatokból. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ev = await loadTraining(id);
  if (!ev?.id) return new NextResponse("Nem található", { status: 404 });
  const ics = buildIcs(trainingCalendar({ ...ev, id: ev.id }, `${resolvedSiteUrl().replace(/\/$/, "")}${trainingPath(ev.id)}`));
  return new NextResponse(ics, {
    headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="trening.ics"' },
  });
}
