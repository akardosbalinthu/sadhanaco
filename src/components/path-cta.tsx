import Link from "next/link";
import type { ReactNode } from "react";
import { CalendarDays } from "lucide-react";

/**
 * Egységes felhívás minden oldalon (2026. december 10., Bálint kérése): két gomb, az ingyenes eszközök és az élő tréning
 * (aranykeretes), alattuk szövegesen az Upāya Társaság (Skool). Ugyanaz a felépítés, mint a főoldal nyitásában.
 * Kliens- és szerverkomponensből is használható; a tréning dátumát a `PathCta` (path-cta-server.tsx) tölti be.
 */
export function PathCtaView({
  trainingHref = "/elo-esemenyek#trening",
  trainingLabel = "Élő tréning",
  event,
  center = false,
  className = "",
  skoolNote,
}: {
  trainingHref?: string;
  trainingLabel?: string;
  /** A mérésben az oldal azonosítója (pl. „rolam”). */
  event: string;
  center?: boolean;
  className?: string;
  /** A Skool-sor helyett más szöveg (a link maradjon benne). */
  skoolNote?: ReactNode;
}) {
  return (
    <div className={className}>
      <div className={`flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
        <Link
          href="/#ingyenes"
          data-umami-event={`${event}-ingyenes`}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-forest px-5 min-[440px]:w-auto text-[15px] font-medium text-paper transition-colors duration-300 hover:bg-forest/85"
        >
          Ingyenes eszközök
        </Link>
        <Link
          href={trainingHref}
          data-umami-event={`${event}-trening`}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-gold/70 min-[440px]:w-auto bg-paper-deep px-5 text-[15px] text-forest transition-colors duration-300 hover:border-gold"
        >
          <CalendarDays className="h-4 w-4 text-gold-ink" aria-hidden />
          {trainingLabel}
        </Link>
      </div>
      <p className={`mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft ${center ? "mx-auto" : ""}`}>
        {skoolNote ?? (
          <>
            Már gyakorolsz, és kihagynád a bevezetőt? <SkoolLink event={event}>Az Upāya Társaságban</SkoolLink> rögtön hétről
            hétre haladhatsz tovább.
          </>
        )}
      </p>
    </div>
  );
}

/** Szöveges link az Upāya Társaság oldalára. */
export function SkoolLink({ event, children }: { event: string; children: ReactNode }) {
  return (
    <Link
      href="/upaya-tarsasag"
      data-umami-event={`${event}-tarsasag`}
      className="text-forest underline decoration-gold/50 underline-offset-4 transition-colors duration-300 hover:decoration-gold"
    >
      {children}
    </Link>
  );
}
