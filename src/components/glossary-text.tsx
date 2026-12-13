import Link from "next/link";
import type { ReactNode } from "react";
import { findGlossaryHits } from "@/data/glossary";
import { findResearchHits } from "@/data/research";

const LINK = "underline decoration-gold/50 decoration-dotted underline-offset-4 transition-colors duration-300 hover:text-forest hover:decoration-gold";

type Hit = { start: number; end: number; href: string };

/** Fogalmak és kutatási hivatkozások egy szövegben, átfedés nélkül (azonos kezdetnél a hosszabb nyer). */
function findHits(text: string): Hit[] {
  const all: Hit[] = [
    ...findResearchHits(text).map((h) => ({ start: h.start, end: h.end, href: `/kutatastar/${h.slug}` })),
    ...findGlossaryHits(text).map((h) => ({ start: h.start, end: h.end, href: `/fogalomtar/${h.slug}` })),
  ].sort((a, b) => a.start - b.start || b.end - a.end);
  const out: Hit[] = [];
  let pos = 0;
  for (const h of all) {
    if (h.start < pos) continue;
    out.push(h);
    pos = h.end;
  }
  return out;
}

/**
 * Fogalomtár- és Kutatástár-linkelő (2026. december 13.): egy oldalon belül minden fogalmat és minden idézett kutatást
 * csak az első előfordulásánál linkel, csendes, pontozott aláhúzással (felugró ablak nélkül). Oldalanként egy példányt
 * hozz létre, és a bekezdéseket a megjelenés sorrendjében add át neki. Az `exclude` az oldal saját címe (pl. /fogalomtar/hrv).
 */
export function createGlossaryLinker(opts: { exclude?: string } = {}) {
  const seen = new Set<string>(opts.exclude ? [opts.exclude] : []);
  const paragraph = (text: string): ReactNode => {
    const parts: ReactNode[] = [];
    let pos = 0;
    for (const h of findHits(text)) {
      if (seen.has(h.href)) continue;
      seen.add(h.href);
      if (h.start > pos) parts.push(text.slice(pos, h.start));
      parts.push(
        <Link key={`${h.href}-${h.start}`} href={h.href} className={LINK}>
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
