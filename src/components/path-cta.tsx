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
/**
 * A gombon a tréning neve nem szerepel, csak „a tréning” és a dátum (2026. december 13., Bálint döntése:
 * így hivatkozunk rá, nagy T-vel; a képzés címe marad Bevezetés a Jelenlétbe): „Jelentkezem a Bevezető Tréningre · január 30.”
 */
export const trainingCtaLabel = (startsAt?: string | null) =>
  startsAt ? `Jelentkezem a Bevezető Tréningre · ${shortDate(startsAt)}` : "Megnézem a Bevezető Tréninget";
export const eveningCtaLabel = (startsAt?: string | null) =>
  startsAt ? `Jelentkezem a Meditációs Estre · ${shortDate(startsAt)}` : "Megnézem a Meditációs Esteket";

/**
 * A gombfelirat tördelése (audit, 5. kör): keskeny kijelzőn a dátum szándékosan a második sorba kerül, pont nélkül,
 * így nem marad „·” a sor végén; 440 px fölött egy sorban, ponttal elválasztva. A felolvasott szöveg ugyanaz.
 */
export function CtaLabel({ label }: { label: string }) {
  const i = label.lastIndexOf(" · ");
  if (i < 0) return <>{label}</>;
  return (
    <span className="flex flex-col items-center leading-tight min-[440px]:inline min-[440px]:leading-normal">
      <span>{label.slice(0, i)}</span>
      <span className="text-[13px] opacity-90 min-[440px]:text-[15px] min-[440px]:opacity-100">
        <span className="hidden min-[440px]:inline" aria-hidden>
          {" · "}
        </span>
        <span className="sr-only min-[440px]:hidden">, </span>
        {label.slice(i + 3)}
      </span>
    </span>
  );
}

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
      {/* data-consent-avoid: a sütisáv nem jelenik meg e gombok fölött (src/components/analytics.tsx). */}
      <div data-consent-avoid className={`flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
        <Link
          href={trainingHref}
          data-track={`${event}-trening`}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-forest px-5 py-2 min-[440px]:py-0 min-[440px]:w-auto text-[15px] font-medium text-paper transition-colors duration-300 hover:bg-forest/85"
        >
          <CalendarDays className="h-4 w-4 shrink-0" aria-hidden />
          <CtaLabel label={trainingLabel} />
        </Link>
        <Link
          href={eveningHref}
          data-track={`${event}-est`}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-gold/70 py-2 min-[440px]:py-0 min-[440px]:w-auto bg-paper-deep px-5 text-[15px] text-forest transition-colors duration-300 hover:border-gold"
        >
          <CalendarDays className="h-4 w-4 shrink-0 text-gold-ink" aria-hidden />
          <CtaLabel label={eveningLabel} />
        </Link>
      </div>
      <p className={`mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft ${center ? "mx-auto" : ""}`}>
        {skoolNote ?? (
          <>
            Évek óta gyakorolsz? <SkoolLink event={event}>Az Upāya Társaságban</SkoolLink> online, hétről hétre haladhatsz
            tovább. 7 napig ingyen kipróbálhatod.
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
