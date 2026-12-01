import { BadgeCheck, ExternalLink } from "lucide-react";

/**
 * Hitelesítő jelvény a weboldal saját színeivel: a link a kiállító intézmény ellenőrző oldalára vagy
 * a hivatalos tanúsítványra mutat. (Az intézmények saját képes jelvényei színben elütöttek az oldaltól,
 * és külső szerverről töltődtek be, ezért helyettük ez áll.)
 */
function CredentialBadge({
  href,
  title,
  issuer,
  srHint,
  className = "",
}: {
  href: string;
  title: string;
  issuer: string;
  srHint: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      title={title}
      target="_blank"
      rel="noopener"
      className={`group inline-flex items-center gap-3 rounded-lg border border-gold/40 bg-paper px-4 py-2.5 transition-colors duration-500 hover:border-gold ${className}`}
    >
      <BadgeCheck className="h-6 w-6 shrink-0 text-gold-ink" strokeWidth={1.5} aria-hidden />
      <span className="leading-tight">
        <span className="block text-[11px] uppercase tracking-[0.16em] text-gold-ink">Végzettség igazolása</span>
        <span className="mt-0.5 block font-serif text-base text-forest">{issuer}</span>
      </span>
      <ExternalLink
        className="h-3.5 w-3.5 shrink-0 text-ink-soft transition-colors duration-500 group-hover:text-gold-ink"
        strokeWidth={1.5}
        aria-hidden
      />
      <span className="sr-only">({srHint}, új lapon nyílik meg)</span>
    </a>
  );
}

/** Rudra Yogpeeth (Rishikesh): az iskola hivatalos öregdiák-névjegyzéke. */
export function AlumniBadge({ className = "" }: { className?: string }) {
  return (
    <CredentialBadge
      href="https://www.rudrayogpeeth.org/alumni/directory/#b-lint-kardos"
      title="Certified graduate of Rudra Yogpeeth, Rishikesh"
      issuer="Rudra Yogpeeth, Rishikesh, India"
      srHint="az iskola öregdiák-névjegyzéke"
      className={className}
    />
  );
}

/** LifestylePro Academy: a saját oldalunkon tárolt oklevélkép (Lifestyle Medicine Consultant). */
export function LifestyleProBadge({ className = "" }: { className?: string }) {
  return (
    <CredentialBadge
      href="/images/oklevelek/lifestyle-medicine-consultant.webp"
      title="LifestylePro Academy: Lifestyle Medicine Consultant tanúsítvány"
      issuer="LifestylePro Academy"
      srHint="a LifestylePro Academy oklevele"
      className={className}
    />
  );
}
