import type { Mudra, MudraKind } from "@/types/mudras";
import { MUDRAS_KEZ } from "./kez";
import { MUDRAS_TEST, BANDHA_CONTRAINDICATIONS } from "./test";

export { BANDHA_CONTRAINDICATIONS };

/** Mudrák és bandhák (2026. december 13.). */
export const MUDRAS: Mudra[] = [...MUDRAS_KEZ, ...MUDRAS_TEST];

export const MUDRA_KINDS: Record<MudraKind, { label: string; description: string }> = {
  kez: { label: "Kézmudrák", description: "A meditációs ülés és a jógaórák kéztartásai, valamint a buddhista ikonográfia gesztusai." },
  fej: { label: "Fejmudrák", description: "A tekintet, a nyelv és az érzékszervek tartásai a hatha-jóga szövegeiből." },
  test: { label: "Testmudrák", description: "A hatha-jóga szövegeinek testtartással és légzéssel összekapcsolt pecsétjei." },
  bandha: { label: "Bandhák (zárak)", description: "Izomzárak a medencében, a hasban, a torokban és a szájban. Csak az élettani háttér és a tiltó helyzetek szerepelnek; tanárral tanulandók." },
};

export const MUDRA_KIND_ORDER: MudraKind[] = ["kez", "fej", "test", "bandha"];

export function getMudra(slug: string): Mudra | undefined {
  return MUDRAS.find((m) => m.slug === slug);
}
