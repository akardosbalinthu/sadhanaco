/**
 * Fogalomtár (Tudástár, 2026. december 13.): rövid, linkelhető szócikkek a tudományos és a hagyományos fogalmakról,
 * amelyeket az adatlapok magyarázat nélkül használnak. Nem gyakorlási útmutató.
 */
import type { EvidenceLevel } from "./breathwork";

export type { EvidenceLevel };

export type GlossaryCategory =
  | "elettan"
  | "idegtudomany"
  | "pszichologia"
  | "kutatas"
  | "anatomia"
  | "eletmod"
  | "joga"
  | "buddhista"
  | "taoista"
  | "abrahami"
  | "dzsain-szikh";

export type GlossaryEntry = {
  /** URL-azonosító, ékezet nélkül. */
  slug: string;
  /** A címszó, ahogy a felületen megjelenik. */
  term: string;
  /** Eredeti alak (szanszkrit, páli, angol stb.), ha van. */
  original?: string;
  /** Más elnevezések (a kereső ezeket is figyeli). */
  synonyms: string[];
  category: GlossaryCategory;
  /** 1–2 mondatos meghatározás: ez a szócikk kiemelt válasza. */
  short: string;
  /** Bővebb magyarázat, bekezdésekre bontva (üres sorral). */
  body: string;
  /** Mit tudunk és mit nem: vitatott vagy gyakran túlzó állításoknál kötelező. */
  known?: string;
  /** A tudományos állítások bizonyítékszintje, ahol értelmezhető. */
  evidence?: EvidenceLevel;
  /** Rokon fogalmak (slug). */
  related: string[];
  /**
   * Az automatikus linkelés mintái (kis- és nagybetűtől függetlenül). „szó*”: a szótő bármilyen raggal (vagusideg*);
   * „szó”: csak egész szóként, kötőjeles raggal (HRV, HRV-t). Szó elején illeszkednek, szó belsejében soha.
   */
  match: string[];
};
