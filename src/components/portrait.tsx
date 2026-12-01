import Image from "next/image";

/**
 * Bálint átlátszó hátterű portréja egy lassan „lélegző” kör előtt (a közös breathe ritmus: 4 mp tágulás,
 * 6 mp szűkülés). A kör színe a témához igazodik, így világos és sötét módban is jól mutat.
 */
export function Portrait({
  className = "",
  sizes = "(min-width: 1024px) 380px, 70vw",
  priority = false,
  breathe = true,
}: {
  className?: string;
  sizes?: string;
  priority?: boolean;
  breathe?: boolean;
}) {
  return (
    <div className={`relative mx-auto aspect-[308/461] w-full ${className}`}>
      <div
        aria-hidden
        className={`absolute left-1/2 top-[10%] aspect-square w-[88%] -translate-x-1/2 rounded-full border border-gold/30 bg-gold-soft/35 ${breathe ? "animate-breathe" : ""}`}
      />
      <Image
        src="/images/rolam/portre-atlatszo.webp"
        alt="Kardos Bálint portréja"
        width={308}
        height={461}
        priority={priority}
        sizes={sizes}
        className="relative h-full w-full object-contain object-bottom"
        // Az alsó szél lágyan beleolvad a háttérbe (a fotó csípőnél van vágva).
        style={{ maskImage: "linear-gradient(to bottom, black 86%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, black 86%, transparent 100%)" }}
      />
    </div>
  );
}
