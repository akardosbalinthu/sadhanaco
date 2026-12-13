import Link from "next/link";
import type { ReactNode } from "react";
import { findGlossaryHits } from "@/data/glossary";

const LINK = "underline decoration-gold/50 decoration-dotted underline-offset-4 transition-colors duration-300 hover:text-forest hover:decoration-gold";

/**
 * Fogalomtár-linkelő (2026. december 13.): egy oldalon belül minden fogalmat csak az első előfordulásánál linkel,
 * csendes, pontozott aláhúzással (felugró ablak nélkül). Oldalanként egy példányt hozz létre, és a bekezdéseket
 * a megjelenés sorrendjében add át neki.
 */
export function createGlossaryLinker(opts: { exclude?: string } = {}) {
  const seen = new Set<string>(opts.exclude ? [opts.exclude] : []);
  const paragraph = (text: string): ReactNode => {
    const parts: ReactNode[] = [];
    let pos = 0;
    for (const h of findGlossaryHits(text)) {
      if (seen.has(h.slug)) continue;
      seen.add(h.slug);
      if (h.start > pos) parts.push(text.slice(pos, h.start));
      parts.push(
        <Link key={`${h.slug}-${h.start}`} href={`/fogalomtar/${h.slug}`} className={LINK}>
          {text.slice(h.start, h.end)}
        </Link>,
      );
      pos = h.end;
    }
    if (pos < text.length) parts.push(text.slice(pos));
    return parts.length === 1 ? parts[0] : parts;
  };
  /** Bekezdésekre bontott (üres sorral elválasztott) szöveg, linkekkel. */
  return (text: string): ReactNode[] => text.split(/\n\s*\n/).map((p) => paragraph(p.trim()));
}
