import { buttonPrimary, buttonSecondary } from "@/components/ornaments";
import { COMMUNITY, joinHref } from "@/lib/community";

/**
 * A weboldal egyetlen fő célja: az Upāya Társaság Skool-közössége (2026. november 29.).
 * Minden csatlakozási gomb ezt a komponenst használja, így a link egy helyen állítható (NEXT_PUBLIC_SKOOL_URL).
 * Amíg nincs beállítva Skool-link, értesítéskérő e-mailt nyit.
 */
export function SkoolCta({
  variant = "primary",
  note = true,
  className = "",
  label,
}: {
  variant?: "primary" | "secondary";
  note?: boolean;
  className?: string;
  label?: string;
}) {
  const j = joinHref();
  return (
    <div className={className}>
      <a
        href={j.href}
        className={variant === "primary" ? buttonPrimary : buttonSecondary}
        data-umami-event={j.open ? "skool-csatlakozas" : "ertesites-keres"}
        {...(j.open ? { target: "_blank", rel: "noopener" } : {})}
      >
        {j.open ? (label ?? "Csatlakozom a Skoolon") : "Szólj, amikor indul"}
      </a>
      {note && (
        <p className="mt-3 text-sm text-ink-soft">
          {j.open
            ? "7 napig díjmentesen kipróbálhatod. Utána a tagság havonta megújul, és bármikor lemondható."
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
