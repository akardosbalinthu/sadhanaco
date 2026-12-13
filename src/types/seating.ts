/**
 * Ülés és kellékek (Tudástár, 2026. december 13.): a meditációs és légzőgyakorlatokhoz használt ülésmódok és kellékek
 * ismertetése, ízületvédelmi szempontból. Nem vezetett gyakorlás, és nem a Társaság programjának része.
 */
import type { CautionLevel } from "./breathwork";

export type { CautionLevel };

export type SeatingMode = {
  /** URL-horgony az `/tudastar/ules` oldalon, ékezet nélkül. */
  slug: string;
  name: string;
  /** Más elnevezések (a kereső ezeket is figyeli). */
  synonyms: string[];
  /** Egy-két mondatos lényeg. */
  summary: string;
  /** Kinek való különösen. */
  goodFor: string[];
  /** Ajánlott kellékek. */
  props: string[];
  /** Mire figyelj: a leggyakoribb hibák és a jó beállítás ismertetőjelei. */
  watch: string[];
  /** Mikor kerüld, vagy mikor válassz mást. */
  avoidIf: string[];
  caution: CautionLevel;
  /** A kapcsolódó ászana-adatlap slugja, ha van. */
  asana?: string;
};

export type SeatingProp = {
  slug: string;
  name: string;
  synonyms: string[];
  /** Mire jó, mit old meg. */
  purpose: string;
  /** Mit érdemes nézni, ha beszerzed vagy otthon helyettesíted. */
  choose: string;
};

/** Helyzet (panasz vagy életszakasz), amelyhez ülésmódot ajánlunk. */
export type SeatingSituation = {
  slug: string;
  title: string;
  /** Rövid indoklás: mi a gond, és mi segít. */
  text: string;
  /** Ajánlott ülésmódok (slug). */
  recommended: string[];
  /** Kerülendő ülésmódok (slug). */
  avoid: string[];
};
