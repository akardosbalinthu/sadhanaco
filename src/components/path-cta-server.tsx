import type { ComponentProps } from "react";
import { loadTrainings, trainingPath } from "@/lib/trainings";
import { PathCtaView } from "./path-cta";

/** „január 30.” Budapest-idő szerint. */
const shortDate = (iso: string) =>
  new Intl.DateTimeFormat("hu-HU", { timeZone: "Europe/Budapest", month: "long", day: "numeric" }).format(new Date(iso));

/** A PathCtaView a következő tréning dátumával és linkjével. */
export async function PathCta(props: Omit<ComponentProps<typeof PathCtaView>, "trainingHref" | "trainingLabel">) {
  const next = (await loadTrainings())[0];
  return (
    <PathCtaView
      {...props}
      trainingHref={next?.id ? trainingPath(next.id) : undefined}
      trainingLabel={next ? `Élő tréning, ${shortDate(next.starts_at)}` : undefined}
    />
  );
}
