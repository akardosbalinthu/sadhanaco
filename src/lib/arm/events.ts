import "server-only";
import { createPublicClient } from "@/lib/supabase/public";
import { resolvedSiteUrl } from "@/lib/site";
import { trainingPath } from "@/lib/training-path";
import { venueFullText } from "@/lib/venues";

/** Egy meghirdetett élő esemény az eseménybevezető levelekhez (Bevezető Tréning vagy Meditációs Est). */
export type ArmEvent = {
  id: string;
  kind: "kepzes" | "nyilt_est";
  title: string;
  startsAt: string;
  endsAt: string | null;
  location: string | null;
  priceHuf: number | null;
  registrationOpen: boolean;
  full: boolean;
  url: string;
};

type Row = {
  id: string | null;
  title: string;
  location: string | null;
  starts_at: string;
  ends_at: string | null;
  price_external_huf: number | null;
  registration_open: boolean;
  seats_left: number | null;
};

const site = () => resolvedSiteUrl().replace(/\/$/, "");

function toEvent(r: Row, kind: ArmEvent["kind"]): ArmEvent | null {
  if (!r.id) return null;
  return {
    id: r.id,
    kind,
    title: r.title,
    startsAt: r.starts_at,
    endsAt: r.ends_at,
    location: r.location ? venueFullText(r.location) : null,
    priceHuf: r.price_external_huf,
    registrationOpen: r.registration_open,
    full: r.seats_left === 0,
    url: `${site()}${kind === "kepzes" ? trainingPath(r.id) : `/nyilt-estek/${r.id}`}`,
  };
}

/** A meghirdetett, még előttünk álló események (tréningek és Meditációs Estek), időrendben. */
export async function loadArmEvents(): Promise<ArmEvent[]> {
  const db = createPublicClient();
  const [t, e] = await Promise.all([db.rpc("public_trainings"), db.rpc("public_open_evenings")]);
  const list = [
    ...((t.data ?? []) as Row[]).map((r) => toEvent(r, "kepzes")),
    ...((e.data ?? []) as Row[]).map((r) => toEvent(r, "nyilt_est")),
  ].filter((x): x is ArmEvent => x !== null && new Date(x.startsAt) > new Date());
  return list.sort((a, b) => a.startsAt.localeCompare(b.startsAt));
}

export async function loadArmEvent(id: string): Promise<ArmEvent | null> {
  return (await loadArmEvents()).find((e) => e.id === id) ?? null;
}

/** A legközelebbi, még jelentkezhető esemény egy fajtából, legalább `minDays` nappal előre (a triád három napjához). */
export async function nextOpenEvent(kind: ArmEvent["kind"], minDays = 3): Promise<ArmEvent | null> {
  const limit = Date.now() + minDays * 86_400_000;
  return (await loadArmEvents()).find((e) => e.kind === kind && e.registrationOpen && !e.full && Date.parse(e.startsAt) > limit) ?? null;
}

/** Az esemény még alkalmas-e egy triádlevélre (jelentkezhető, nem telt be, és legalább egy nap van a kezdésig). */
export const eventStillOpen = (e: ArmEvent | null) =>
  !!e && e.registrationOpen && !e.full && Date.parse(e.startsAt) > Date.now() + 86_400_000;
