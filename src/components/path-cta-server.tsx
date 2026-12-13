import type { ComponentProps } from "react";
import { createPublicClient } from "@/lib/supabase/public";
import { loadTrainings, trainingPath } from "@/lib/trainings";
import { eveningCtaLabel, PathCtaView, trainingCtaLabel } from "./path-cta";

async function nextEvening() {
  try {
    const { data } = await createPublicClient().rpc("public_open_evenings");
    return data?.[0] ?? null;
  } catch {
    return null;
  }
}

/** A PathCtaView a következő tréning és Meditációs Est dátumával és linkjével. */
export async function PathCta(
  props: Omit<ComponentProps<typeof PathCtaView>, "trainingHref" | "trainingLabel" | "eveningHref" | "eveningLabel">,
) {
  const [trainings, evening] = await Promise.all([loadTrainings(), nextEvening()]);
  const next = trainings[0];
  return (
    <PathCtaView
      {...props}
      trainingHref={next?.id ? trainingPath(next.id) : undefined}
      trainingLabel={trainingCtaLabel(next?.starts_at, next?.title)}
      eveningHref={evening ? `/nyilt-estek/${evening.id}` : undefined}
      eveningLabel={eveningCtaLabel(evening?.starts_at)}
    />
  );
}
