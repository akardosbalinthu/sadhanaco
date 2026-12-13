/**
 * A Mantrák Enciklopédiája adatmodellje (2026. december 7.).
 * Kizárólag nyílt mantrák: olyanok, amelyeket a saját hagyományuk élő intézményei és tanítói nyilvánosan, beavatás
 * (díksá, lung, upanajana) nélkül is ajánlanak. Ahol a hagyomány megosztott, a mantra kimarad (lásd EXCLUDED).
 * Az adatlap a szöveget, a kiejtést, a jelentést, a történetet és a hagyományos gyakorlási formákat írja le.
 */
import type { CautionLevel, Difficulty, EvidenceLevel, StateId } from "./meditation";

export type { CautionLevel, Difficulty, EvidenceLevel, StateId };

/** Hagyomány (A–I). */
export type MantraTraditionId =
  | "vedikus"
  | "joga"
  | "hindu"
  | "vaisnava"
  | "szikh"
  | "dzsain"
  | "theravada"
  | "tibeti"
  | "keletazsiai";

/** A mantra formája. Az első elem az elsődleges. */
export type MantraFormId = "szotag" | "nev" | "fohasz" | "hodolat" | "dharani" | "kirtan";

/** Hagyományos gyakorlási módok. */
export type MantraModeId = "hangos" | "suttogo" | "belso" | "kozos" | "legzes";

export type MantraGoalId = "nyugalom" | "fokusz" | "egyutterzes" | "odaadas" | "kozosseg" | "alvas" | "napirend";

export type MantraWord = { term: string; meaning: string };

export type Mantra = {
  slug: string;
  /** Sorszám (1-től folyamatosan). */
  number: number;
  /** Magyar név, tudományos magyar átírással. */
  name: string;
  /** A mantra szövege latin betűs tudományos átírásban (IAST, páli, wylie helyett egyszerűsített tibeti, hepburn, pinjin). */
  original: { text: string; language: string };
  /** Eredeti írással (dévanágarí, gurmukhí, tibeti, kínai, japán), ha egyértelmű. */
  script?: string;
  international: string;
  synonyms: string[];
  tradition: MantraTraditionId;
  /** A konkrét vonal, szöveghely vagy iskola. */
  lineage: string;
  forms: MantraFormId[];
  modes: MantraModeId[];
  goals: MantraGoalId[];
  /** Az ajánló állapotai (a Meditációk Enciklopédiája állapotaival közösek). */
  states: StateId[];
  difficulty: Difficulty;
  /** Miért nyílt: ki tanítja nyilvánosan, beavatás nélkül, és milyen alapon. Kötelező. */
  openness: string;
  text: {
    /** A mantra sorai átírásban. */
    lines: string[];
    /** Magyar kiejtési segédlet, soronként. */
    pronunciation: string[];
    /** Szóról szóra jelentés. */
    words: MantraWord[];
    /** Magyar fordítás (értelmező, nem szó szerinti). */
    translation: string;
  };
  /** 2–3 mondatos, közérthető lényeg. */
  summary: string;
  history: { period: string; figures: string[]; texts: string[]; body: string };
  /** A jelentés rétegei és a hagyományon belüli értelmezés. */
  meaning: string;
  practice: {
    /** A hagyományos gyakorlási formák leírása (nem vezetett szöveg). */
    body: string;
    /** Szokásos ismétlésszám vagy forma, például „108 ismétlés málával”. */
    count: string;
    posture: string;
    duration: string;
    equipment: string;
  };
  science: { body: string; mechanisms: string[]; evidence: EvidenceLevel };
  indications: string[];
  cautions: { level: CautionLevel; items: string[]; safety: string };
  /** A hagyomány és a vallási kontextus tisztelete. */
  respect: string;
  related?: string[];
  /** Kapcsolódó adatlap a Meditációk Enciklopédiájában. */
  meditation?: string;
  /** Kapcsolódó adatlap a Légzéstechnikák Enciklopédiájában. */
  breathwork?: string;
};

/** A kliensoldali kereső könnyített adata. */
export type MantraCard = Pick<
  Mantra,
  "slug" | "number" | "name" | "international" | "tradition" | "forms" | "modes" | "goals" | "states" | "difficulty" | "summary"
> & {
  originalText: string;
  search: string;
};
