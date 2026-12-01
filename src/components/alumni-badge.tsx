/**
 * A Rudra Yogpeeth (Rishikesh) hivatalos végzett-jelvénye, az iskola öregdiák-névjegyzékére mutat.
 * A képet az iskola szervere szolgálja ki (Bálint által kapott beágyazó kód). Világos alapon áll,
 * hogy sötét módban is olvasható legyen.
 */
export function AlumniBadge({ className = "" }: { className?: string }) {
  return (
    <a
      href="https://www.rudrayogpeeth.org/alumni/directory/#b-lint-kardos"
      title="Certified graduate of Rudra Yogpeeth, Rishikesh"
      target="_blank"
      rel="noopener"
      className={`inline-block rounded-md bg-white p-2 transition-opacity duration-300 hover:opacity-90 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://www.rudrayogpeeth.org/assets/images/alumni-badge.svg"
        alt="Certified graduate of Rudra Yogpeeth, Rishikesh, India"
        width={260}
        height={92}
        loading="lazy"
        className="block h-auto w-[200px] sm:w-[220px]"
      />
    </a>
  );
}
