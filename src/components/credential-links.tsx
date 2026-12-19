import { linkClass } from "@/components/ornaments";

/**
 * A két képzőhely linkje (2026. december 19., Bálint kérése): ahol a weboldal megemlíti, oda linkelünk, kivéve a
 * főoldalt. Az URL-ek a strukturált adatban (layout.tsx) és az llms-szövegekben is ezek.
 */
export const RUDRA_URL = "https://www.rudrayogpeeth.org";
export const LIFESTYLEPRO_URL = "https://lifestylepro.hu";

type Props = { children?: React.ReactNode; className?: string };

export function RudraLink({ children = "Rudra YogPeeth Yoga Ashram", className = linkClass }: Props) {
  return (
    <a href={RUDRA_URL} target="_blank" rel="noopener" className={className}>
      {children}
    </a>
  );
}

export function LifestyleProLink({ children = "LifestylePro Academy", className = linkClass }: Props) {
  return (
    <a href={LIFESTYLEPRO_URL} target="_blank" rel="noopener" className={className}>
      {children}
    </a>
  );
}
