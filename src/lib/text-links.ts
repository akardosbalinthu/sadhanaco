import "server-only";
import { getAsana } from "@/data/asanas";
import { SEQUENCES } from "@/data/asanas/styles";
import { getBreathwork } from "@/data/breathwork";
import { getMeditation } from "@/data/meditations";
import { getMudra } from "@/data/mudras";
import { getGlossaryEntry } from "@/data/glossary";
import { CAUTION } from "@/data/breathwork/taxonomy";
import { nameParts } from "@/lib/seo";
import type { SequenceId } from "@/types/asana";
import type { TextRef } from "@/types/texts";

const LABEL = {
  legzes: "Légzéstechnika",
  meditacio: "Meditáció",
  aszana: "Ászana",
  mudra: "Mudrá, bandha",
  fogalom: "Fogalom",
  sorozat: "Ászanasorozat",
} as const;

export type ResolvedTextRef = { href: string; title: string; kind: string; note: string; caution?: string };

/** A klasszikus szövegre épülő Tudástár-lap; a hiányzó lap hibát dob a build közben. */
export function resolveTextRef(r: TextRef): ResolvedTextRef {
  const fail = () => {
    throw new Error(`text-links: hiányzó lap: ${r.kind}/${r.slug}`);
  };
  const out = (href: string, title: string, level?: "alap" | "fokozott" | "magas") => ({
    href,
    title,
    kind: LABEL[r.kind],
    note: r.note,
    caution: level && level !== "alap" ? CAUTION[level].label : undefined,
  });
  switch (r.kind) {
    case "legzes": {
      const b = getBreathwork(r.slug) ?? fail();
      return out(`/legzestechnikak/${r.slug}`, nameParts(b!.name).base, b!.contraindications.level);
    }
    case "meditacio": {
      const m = getMeditation(r.slug) ?? fail();
      return out(`/meditaciok/${r.slug}`, nameParts(m!.name).base, m!.contraindications.level);
    }
    case "aszana": {
      const a = getAsana(r.slug) ?? fail();
      return out(`/asanak/${r.slug}`, nameParts(a!.name).base);
    }
    case "mudra": {
      const m = getMudra(r.slug) ?? fail();
      return out(`/mudrak/${r.slug}`, nameParts(m!.name).base, m!.contraindications.level);
    }
    case "fogalom": {
      const g = getGlossaryEntry(r.slug) ?? fail();
      return out(`/fogalomtar/${r.slug}`, g!.term);
    }
    case "sorozat": {
      const s = SEQUENCES[r.slug as SequenceId] ?? fail();
      return out(`/asanak?sorozat=${r.slug}`, s!.label);
    }
  }
}
