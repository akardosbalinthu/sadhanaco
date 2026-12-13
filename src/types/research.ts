/**
 * Kutatástár (Tudástár, 2026. december 13.): az adatlapokon idézett kutatások egy helyen, azonosítva (DOI vagy PubMed),
 * vizsgálattípussal, létszámmal, fő eredménnyel és korlátokkal. Nem orvosi tanács.
 */
export type StudyType =
  | "metaanalizis"
  | "szisztematikus"
  | "rct"
  | "kontrollalt"
  | "megfigyeleses"
  | "kiserleti"
  | "esettanulmany"
  | "kvalitativ"
  | "attekintes";

export type ResearchTopic = "legzes" | "meditacio" | "hang" | "mozgas" | "elettan" | "eletmod";

export type ResearchEntry = {
  /** URL-azonosító: első szerző és év, ékezet nélkül (pl. goyal-2014). */
  slug: string;
  /** Szerzők rövid alakja, ahogy a felületen megjelenik (pl. „Goyal és mtsai”). */
  authors: string;
  year: number;
  /** Az eredeti (angol) cím. */
  title: string;
  journal: string;
  doi?: string;
  pmid?: string;
  type: StudyType;
  /** Létszám vagy a feldolgozott vizsgálatok száma, szövegesen (pl. „47 vizsgálat, 3515 fő”). */
  n?: string;
  topic: ResearchTopic;
  /** A fő eredmény egy-két mondatban, túlzás nélkül. */
  finding: string;
  /** A legfontosabb korlátok (kis minta, kontrollcsoport hiánya, szponzor, replikáció stb.). */
  limits: string;
  /**
   * A szöveges hivatkozás felismerése az adatlapokon: a szerzőnév vagy -nevek alakjai, ahogy a szöveg írja
   * („Goyal”, „Kox és Pickkers”, „Tang, Hölzel és Posner”). Az évszámot a `year` adja.
   */
  cite: string[];
};
