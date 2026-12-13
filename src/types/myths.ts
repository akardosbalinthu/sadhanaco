/** Tévhitek: „Igaz-e, hogy…?” (Tudástár, 2026. december 13.). Minden ítéletnél legalább egy forrás a Kutatástárból. */
export type MythVerdict = "igaz" | "reszben" | "nem" | "nemtudjuk";
export type MythCategory = "legzes" | "meditacio" | "hang" | "joga" | "eletmod";

/** Kapcsolódó lap a Tudástárban (az adatlap címe a lapon a gyűjteményből jön). */
export type MythLink = { kind: "legzes" | "meditacio" | "aszana" | "mantra" | "fogalom"; slug: string };

export type Myth = {
  slug: string;
  category: MythCategory;
  /** Az állítás, ahogy a köztudatban él (kérdőjel nélkül). */
  claim: string;
  verdict: MythVerdict;
  /** Az ítélet egy-két mondatban. */
  short: string;
  /** Magyarázat: bekezdések üres sorral; a szöveges kutatáshivatkozás linkelődik. */
  body: string;
  /** Kutatástár-slugok; mindegyik a szövegben is idézve. */
  research: string[];
  links?: MythLink[];
};
