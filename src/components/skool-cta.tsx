import { buttonPrimary, buttonSecondary } from "@/components/ornaments";
import { COMMUNITY, joinHref } from "@/lib/community";

/**
 * A weboldal egyetlen fő célja: az Upāya Társaság Skool-közössége (2026. november 29.).
 * Minden csatlakozási gomb ezt a komponenst használja, így a link egy helyen állítható (NEXT_PUBLIC_SKOOL_URL).
 * Amíg nincs beállítva Skool-link, értesítéskérő e-mailt nyit.
 * Az `event` a mérésben megkülönbözteti a gombokat (például a tagsági kártyák szintenként).
 */
export function SkoolCta({
  variant = "primary",
  note = true,
  className = "",
  label,
  event = "skool-csatlakozas",
  fullWidth = false,
  ariaLabel,
  stretched = false,
}: {
  variant?: "primary" | "secondary";
  note?: boolean;
  className?: string;
  label?: string;
  event?: string;
  fullWidth?: boolean;
  /** Képernyőolvasónak szóló, pontosabb felirat (például a tagsági szint nevével). */
  ariaLabel?: string;
  /** Az egész (relatív pozíciójú) kártyát kattinthatóvá teszi. */
  stretched?: boolean;
}) {
  const j = joinHref();
  return (
    <div className={className}>
      <a
        href={j.href}
        className={`${variant === "primary" ? buttonPrimary : buttonSecondary}${fullWidth ? " w-full" : ""}${stretched ? " after:absolute after:inset-0 after:rounded-lg" : ""}`}
        data-track={j.open ? event : "ertesites-keres"}
        data-consent-avoid={variant === "primary" || undefined}
        aria-label={j.open ? ariaLabel : undefined}
        {...(j.open ? { target: "_blank", rel: "noopener" } : {})}
      >
        {j.open ? (label ?? "Kipróbálom 7 napig ingyen") : "Szólj, amikor indul"}
      </a>
      {note && (
        <p className="mt-3 text-sm text-ink-soft">
          {j.open
            ? "7 napig díjmentesen kipróbálhatod. Utána a tagság havonta vagy évente megújul, és bármikor lemondható. Éves előfizetéssel 2 hónap ingyen jár."
            : `Az ${COMMUNITY.name} hamarosan nyílik a Skoolon. Írj nekem, és szólok, amint csatlakozhatsz.`}
        </p>
      )}
    </div>
  );
}

/** A Skool-közösség címe sima linkekhez (például 404-oldal, lábléc). */
export function skoolHref(): string {
  return joinHref().href;
}
