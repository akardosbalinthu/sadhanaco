/**
 * Klasszikus szövegek kalauza (Tudástár, 2026. december 13.). Saját összefoglalók: keletkezés, szerkezet,
 * fejezetkalauz és a rájuk épülő adatlapok. Hosszabb idézetet nem közlünk; gyakorlási útmutatót nem adunk.
 */
export type TextTradition = "joga" | "buddhista" | "taoista";

export type TextRef = {
  kind: "legzes" | "meditacio" | "aszana" | "mudra" | "fogalom" | "sorozat";
  slug: string;
  /** Mi a kapcsolat a szöveggel (rövid, például „II. 44-70.: a nyolc kumbhaka egyike”). */
  note: string;
};

export type ClassicText = {
  slug: string;
  title: string;
  original: { text: string; language: string };
  international: string;
  tradition: TextTradition;
  /** A szerző vagy a hagyomány szerinti szerző. */
  author: string;
  /** A keletkezés ideje, ahogy a kutatás ma becsüli. */
  period: string;
  /** Az idővonal számára: a becsült keletkezés középértéke (negatív: időszámításunk előtt). */
  year: number;
  summary: string;
  /** Keletkezés és háttér (bekezdések üres sorral). */
  origin: string;
  /** Szerkezet egy bekezdésben. */
  structure: string;
  /** Fejezetkalauz saját összefoglalóval. */
  chapters: { title: string; summary: string }[];
  /** Miért fontos ma a gyakorló számára, és mire figyelj olvasás közben. */
  reading: string;
  builtOn: TextRef[];
  /** Ajánlott kiadások: csak ellenőrzött, valóban megjelent kiadás. */
  editions: { label: string; note: string }[];
};
