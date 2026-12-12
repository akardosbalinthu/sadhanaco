import Link from "next/link";
import { INTRO } from "@/lib/intro";

/**
 * Diszkrét ajánló az enciklopédia-adatlapok szakmai részének végén. 2026. december 12-től (Bálint kérése) elsősorban az
 * élő alkalmakat ajánlja: az egynapos tréninget, utána a Meditációs Estet; az ingyenes bevezető csak szöveges link.
 * Nem állítja, hogy az adott technika szerepel a tréningen vagy a Társaság programjában.
 */
export function PracticeCta({ source }: { source: "aszana" | "legzes" | "meditacio" | "mantra" }) {
  return (
    <aside aria-label="Gyakorolj velem személyesen" className="mt-12 rounded-xl border border-gold/40 bg-paper-deep/40 p-5 sm:p-6">
      <p className="font-serif text-xl leading-snug text-forest">Szeretnéd, hogy a gyakorlás a hétköznapjaid része legyen?</p>
      <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">
        Az adatlap eligazít, de az alapokat a legbiztosabb személyesen megtanulni. Az egynapos élő tréningen kis csoportban,
        azonnali visszajelzéssel tanulod meg a légzés és a meditáció alapjait. Ha előbb csak kipróbálnád, gyere el egy
        Meditációs Estre.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Link
          href="/elo-esemenyek#trening"
          data-umami-event={`adatlap-trening-${source}`}
          className="inline-flex min-h-11 items-center rounded-lg bg-forest px-5 text-sm font-medium text-paper transition-colors duration-300 hover:bg-forest/85"
        >
          Megnézem az élő tréninget
        </Link>
        <Link
          href="/elo-esemenyek#nyilt-estek"
          data-umami-event={`adatlap-est-${source}`}
          className="inline-flex min-h-11 items-center rounded-lg border border-gold/70 bg-paper px-5 text-sm text-forest transition-colors duration-300 hover:border-gold"
        >
          Meditációs Estek
        </Link>
      </div>
      <p className="mt-4 text-sm text-ink-soft">
        Otthon kezdenéd?{" "}
        <a
          href={`#${INTRO.anchor}`}
          data-umami-event={`adatlap-bevezeto-${source}`}
          className="text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink"
        >
          {INTRO.days} napos ingyenes bevezető
        </a>
      </p>
    </aside>
  );
}
