/**
 * Az életmódorvoslás hat pillére (Tudástár, 2026. december 13.): pillérlapok, témalapok és recept-ízelítő.
 * Tájékoztató tartalom, nem orvosi tanács; gyógyítást nem ígér, és a Társaság programjáról nem ír.
 */
import type { EvidenceLevel } from "./breathwork";
import type { PillarId } from "@/lib/lifestyle-compass";

export type { PillarId, EvidenceLevel };

/** Gyakorlási ajánló a meglévő adatlapokra: csak kezdő (1–2.) nehézségű, nem magas óvatosságú tétel. */
export type PracticeRef =
  | { kind: "legzes" | "meditacio" | "aszana"; slug: string; why: string }
  | { kind: "tervezo"; query: string; title: string; why: string };

export type LifestylePillar = {
  id: PillarId;
  /** URL-részlet (`/eletmodorvoslas/[slug]`). */
  slug: string;
  name: string;
  /** Egy mondat a pillér lényegéről (a gyűjtőoldalon és a leírásban). */
  tagline: string;
  /** Mit mond az életmódorvoslás: bekezdések üres sorral elválasztva. A szöveges kutatáshivatkozás automatikusan linkelődik. */
  intro: string;
  /** A legfontosabb ajánlások, forrással (WHO, szakmai társaságok). */
  recommendations: { text: string; source: string }[];
  /** A legerősebb kutatások a Kutatástárból (slugok, sorrendben). */
  research: string[];
  /** Gyakori tévhitek rövid válasszal. */
  myths: { claim: string; answer: string }[];
  /** Hogyan kapcsolódik a jógához: bekezdés(ek). */
  yoga: string;
};

export type LifestyleTopic = {
  slug: string;
  pillar: PillarId;
  title: string;
  /** Rövid, kiemelt válasz (1–2 mondat, legfeljebb kb. 300 karakter). */
  short: string;
  /** Mit tudunk: bekezdések üres sorral; a kutatáshivatkozások szövegesen („Aune és mtsai, 2017”). */
  body: string;
  /** Mit tehetsz: 3–5 apró, konkrét lépés. */
  steps: string[];
  /** Mikor kérj szakember segítségét (ahol releváns). */
  help?: string;
  /** A témalap legfontosabb forrásai a Kutatástárból. */
  research: string[];
  evidence: EvidenceLevel;
  /** Kapcsolódó gyakorlások a Tudástárból (legfeljebb 3). */
  practices?: PracticeRef[];
};

export type Allergen = "gluten" | "dio" | "mogyoro" | "szezam" | "szoja" | "zeller" | "mustar" | "tej" | "tojas";

export type Recipe = {
  slug: string;
  name: string;
  /** Elkészítési idő percben. */
  minutes: number;
  serves: number;
  ingredients: string[];
  steps: string[];
  /** A 14 főallergén közül ami benne van (üres tömb, ha egyik sem). */
  allergens: Allergen[];
  /** Csere- vagy tálalási ötlet, egészségi ígéret nélkül. */
  tip?: string;
};
