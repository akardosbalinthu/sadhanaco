import { BadgeCheck, ExternalLink } from "lucide-react";

/**
 * Rudra Yogpeeth (Rishikesh) végzettség, a weboldal saját színeivel. A link az iskola hivatalos
 * öregdiák-névjegyzékére mutat, ott ellenőrizhető a végzettség. (Az iskola saját képes jelvénye
 * színben elütött az oldaltól, és külső szerverről töltődött be, ezért helyette ez áll.)
 */
export function AlumniBadge({ className = "" }: { className?: string }) {
  return (
    <a
      href="https://www.rudrayogpeeth.org/alumni/directory/#b-lint-kardos"
      title="Certified graduate of Rudra Yogpeeth, Rishikesh"
      target="_blank"
      rel="noopener"
      className={`group inline-flex items-center gap-3 rounded-lg border border-gold/40 bg-paper px-4 py-2.5 transition-colors duration-500 hover:border-gold ${className}`}
    >
      <BadgeCheck className="h-6 w-6 shrink-0 text-gold-ink" strokeWidth={1.5} aria-hidden />
      <span className="leading-tight">
        <span className="block text-[11px] uppercase tracking-[0.16em] text-gold-ink">Hitelesített végzettség</span>
        <span className="mt-0.5 block font-serif text-base text-forest">Rudra Yogpeeth, Rishikesh, India</span>
      </span>
      <ExternalLink
        className="h-3.5 w-3.5 shrink-0 text-ink-soft transition-colors duration-500 group-hover:text-gold-ink"
        strokeWidth={1.5}
        aria-hidden
      />
      <span className="sr-only">(az iskola öregdiák-névjegyzéke, új lapon nyílik meg)</span>
    </a>
  );
}
