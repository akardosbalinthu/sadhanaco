import Link from "next/link";
import { INTRO } from "@/lib/intro";

/**
 * Diszkrét ajánló az enciklopédia-adatlapok szakmai részének végén (2026. december 10.): aki a gyakorlás iránt érdeklődik,
 * itt, a kapcsolódó tételek előtt találkozik az ingyenes bevezetővel, nem csak az oldal legalján. Nem állítja, hogy az
 * adott technika szerepel a Társaság programjában.
 */
export function PracticeCta({ source }: { source: "aszana" | "legzes" | "meditacio" | "mantra" }) {
  return (
    <aside aria-label="Ingyenes bevezető" className="relative mt-12 rounded-xl border border-gold/40 bg-paper-deep/40 p-5 sm:p-6">
      <p className="font-serif text-xl leading-snug text-forest">Szeretnéd, hogy a gyakorlás a hétköznapjaid része legyen?</p>
      <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">
        Az adatlap eligazít, de a rendszeresség az alapokon múlik. Az ingyenes, 14 napos e-mailes bevezetőben naponta egy
        rövid levélben, pár perces feladattal rakjuk le őket: mozgás, légzés, meditáció.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href={`#${INTRO.anchor}`}
          data-umami-event={`adatlap-bevezeto-${source}`}
          className="inline-flex min-h-11 items-center rounded-lg bg-forest after:absolute after:inset-0 after:rounded-xl px-5 text-sm font-medium text-paper transition-colors duration-300 hover:bg-forest/85"
        >
          Kérem az ingyenes bevezetőt
        </a>
        <Link href="/ingyenes" className="relative z-10 text-sm text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink">
          Mi van a 14 leckében?
        </Link>
      </div>
    </aside>
  );
}
