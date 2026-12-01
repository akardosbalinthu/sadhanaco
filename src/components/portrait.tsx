import Image from "next/image";

/**
 * Bálint portréja (nagy felbontású fotó, 2026. december 1.): lekerekített sarkú kép, mögötte vékony,
 * eltolt arany keret, ami a weboldal díszítőnyelvét követi.
 */
export function Portrait({
  className = "",
  sizes = "(min-width: 1024px) 384px, 70vw",
  priority = false,
}: {
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative mx-auto w-full ${className}`}>
      <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-gold/40" />
      <Image
        src="/images/rolam/portre-feher-ing.webp"
        alt="Kardos Bálint fehér ingben, a szabadban"
        width={1200}
        height={1500}
        priority={priority}
        sizes={sizes}
        className="relative aspect-[4/5] w-full rounded-2xl object-cover"
      />
    </div>
  );
}
