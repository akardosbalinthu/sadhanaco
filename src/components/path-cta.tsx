import Link from "next/link";
import type { ReactNode } from "react";
import { CalendarDays } from "lucide-react";

/** „január 30.” Budapest-idő szerint. */
export const shortDate = (iso: string) =>
  new Intl.DateTimeFormat("hu-HU", { timeZone: "Europe/Budapest", month: "long", day: "numeric" }).format(new Date(iso));

/**
 * Cselekvő gombfeliratok (2026. december 12., audit): mit tesz a látogató, és mikor. Dátum nélkül a gomb az
 * Élő események oldalra visz, ezért ott „Megnézem”.
 */
/** Névelő a tréning neve elé: „a” vagy „az” (magánhangzóval kezdődő név előtt). */
const article = (word: string) => (/^[aáeéiíoóöőuúüű]/i.test(word) ? "az" : "a");
/**
 * A tréning nevével és dátumával, mint a Meditációs Est gombja (2026. december 13., Bálint kérése):
 * „Jelentkezem a Bevezetés a Jelenlétbe tréningre · január 30.” A tréning saját oldalán név nélkül hívjuk.
 */
export const trainingCtaLabel = (startsAt?: string | null, title?: string | null) =>
  startsAt
    ? title
      ? `Jelentkezem ${article(title)} ${title} tréningre · ${shortDate(startsAt)}`
      : `Jelentkezem a tréningre · ${shortDate(startsAt)}`
    : "Megnézem az élő tréninget";
export const eveningCtaLabel = (startsAt?: string | null) =>
  startsAt ? `Jelentkezem a Meditációs Estre · ${shortDate(startsAt)}` : "Megnézem a Meditációs Esteket";

/**
 * Egységes felhívás minden oldalon (2026. december 12., Bálint kérése): elsősorban az élő tréning (kitöltött gomb) és a
 * Meditációs Est (aranykeretes), harmadikként szövegesen az Upāya Társaság (Skool). Ugyanaz a sorrend, mint a főoldal nyitásában.
 * Kliens- és szerverkomponensből is használható; a tréning és az est dátumát a `PathCta` (path-cta-server.tsx) tölti be.
 */
export function PathCtaView({
  trainingHref = "/elo-esemenyek#trening",
  trainingLabel = trainingCtaLabel(),
  eveningHref = "/elo-esemenyek#nyilt-estek",
  eveningLabel = eveningCtaLabel(),
  event,
  center = false,
  className = "",
  skoolNote,
}: {
  trainingHref?: string;
  trainingLabel?: string;
  eveningHref?: string;
  eveningLabel?: string;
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
          href={trainingHref}
          data-track={`${event}-trening`}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-forest px-5 min-[440px]:w-auto text-[15px] font-medium text-paper transition-colors duration-300 hover:bg-forest/85"
        >
          <CalendarDays className="h-4 w-4" aria-hidden />
          {trainingLabel}
        </Link>
        <Link
          href={eveningHref}
          data-track={`${event}-est`}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-gold/70 min-[440px]:w-auto bg-paper-deep px-5 text-[15px] text-forest transition-colors duration-300 hover:border-gold"
        >
          <CalendarDays className="h-4 w-4 text-gold-ink" aria-hidden />
          {eveningLabel}
        </Link>
      </div>
      <p className={`mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft ${center ? "mx-auto" : ""}`}>
        {skoolNote ?? (
          <>
            Évek óta gyakorolsz? <SkoolLink event={event}>Az Upāya Társaságban</SkoolLink> online, hétről hétre haladhatsz
            tovább.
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
      data-track={`${event}-tarsasag`}
      className="text-forest underline decoration-gold/50 underline-offset-4 transition-colors duration-300 hover:decoration-gold"
    >
      {children}
    </Link>
  );
}
