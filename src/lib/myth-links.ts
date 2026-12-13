import "server-only";
import { getAsana } from "@/data/asanas";
import { getBreathwork } from "@/data/breathwork";
import { getMeditation } from "@/data/meditations";
import { getMantra } from "@/data/mantras";
import { getGlossaryEntry } from "@/data/glossary";
import { nameParts } from "@/lib/seo";
import type { MythLink } from "@/types/myths";

const LABEL = { legzes: "Légzéstechnika", meditacio: "Meditáció", aszana: "Ászana", mantra: "Mantra", fogalom: "Fogalom" } as const;

/** Kapcsolódó Tudástár-lap címmel; a hiányzó lap hibát dob a build közben. */
export function resolveMythLink(l: MythLink): { href: string; title: string; kind: string } {
  const item =
    l.kind === "legzes"
      ? getBreathwork(l.slug)
      : l.kind === "meditacio"
        ? getMeditation(l.slug)
        : l.kind === "aszana"
          ? getAsana(l.slug)
          : l.kind === "mantra"
            ? getMantra(l.slug)
            : null;
  if (l.kind === "fogalom") {
    const g = getGlossaryEntry(l.slug);
    if (!g) throw new Error(`myth-links: hiányzó fogalom: ${l.slug}`);
    return { href: `/fogalomtar/${l.slug}`, title: g.term, kind: LABEL.fogalom };
  }
  if (!item) throw new Error(`myth-links: hiányzó adatlap: ${l.kind}/${l.slug}`);
  const base = { legzes: "/legzestechnikak", meditacio: "/meditaciok", aszana: "/asanak", mantra: "/mantrak" }[l.kind];
  return { href: `${base}/${l.slug}`, title: nameParts(item.name).base, kind: LABEL[l.kind] };
}
