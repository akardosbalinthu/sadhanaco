/**
 * A Légzéstechnikák Enciklopédiája adatmodellje (2026. december 7.).
 * Ismeretterjesztő gyűjtemény: a technikák mechanikáját, ritmusát, történetét, élettani hátterét és biztonsági kereteit írja le.
 * A ritmusadatokból az adatlapon opcionális, a biztonsági figyelmeztetés elfogadása után induló légzésütemező készül.
 */
import type { Difficulty } from "./meditation";

export type { Difficulty };

/** Hagyományvonal, irányzat (A–I). */
export type BreathSchoolId = "hatha" | "kundalini" | "tibeti" | "taoista" | "szufi" | "klinikai" | "szomatikus" | "katarzis" | "sport";

/** Élettani hatásmechanizmus szerinti kategória. Az első elem az elsődleges. */
export type BreathEffectId =
  | "paraszimpatikus"
  | "szimpatikus"
  | "egyensuly"
  | "co2"
  | "hiperventillacios"
  | "huto"
  | "hangkepzo"
  | "biomechanikai";

/** Háromfokozatú szűrőszint: 1–2 kezdő, 3 középhaladó, 4–5 haladó (felügyeletet igényel). */
export type BreathLevelId = "kezdo" | "kozephalado" | "halado";

export type BreathGoalId =
  | "szorongas"
  | "stressz"
  | "alvas"
  | "fokusz"
  | "energia"
  | "hrv"
  | "sport"
  | "feszultseg"
  | "legzesminta"
  | "hang";

/** Az állapot alapú ajánló állapotai. */
export type BreathStateId = "panik" | "alvas" | "faradt" | "ragodo" | "elfojtott" | "teljesitmeny";

/** Kiemelt kockázati típusok: az adatlap biztonsági blokkjában külön figyelmeztetést kapnak. */
export type BreathRiskId = "visszatartas" | "hiperventillacio" | "tudopakolas" | "viz" | "erzelmi" | "nyomas";

export type EvidenceLevel = "eros" | "mersekelt" | "elozetes" | "nincs";
export type CautionLevel = "alap" | "fokozott" | "magas";

/** Légzési útvonal. */
export type BreathRoute =
  | "orr"
  | "orr-szaj"
  | "szaj"
  | "valtott"
  | "egy-orrlyuk"
  | "nyelv-orr"
  | "fog-orr"
  | "ajak-orr"
  | "valtozo";

/** Egy légzési fázis típusa: belégzés, belső (antar) tartás, kilégzés, külső (bahja) tartás. */
export type BreathPhaseKind = "be" | "bent" | "ki" | "kint";

export type RhythmStep = {
  kind: BreathPhaseKind;
  /** Másodperc; az ütemező és az arányjelző ebből dolgozik. */
  seconds: number;
  /** Egyedi felirat, például „ráhúzott szippantás” vagy „bal orrlyukon ki”. */
  label?: string;
};

export type BreathRhythm = {
  /** Arány a be : bent : ki : kint sorrendben, például „4:4:4:4”, „4:7:8:0”, „1:0:2:0”. Szabad szöveges ritmusnál „változó”. */
  ratio: string;
  /** Egy jellemző ciklus másodpercekben (a kezdő szintű ajánlott ütem). Ha a ritmus nem írható le így, hiányzik. */
  steps?: RhythmStep[];
  route: BreathRoute;
  /** Kiegészítés az útvonalhoz, például „be a jobb, ki a bal orrlyukon”. */
  routeNote?: string;
  /** Tipikus légzésszám, például „kb. 6/perc” vagy „60-120 kilégzés/perc”. */
  rate: string;
  /** A ritmusprofil szöveges leírása (körök, fokozatok, változatok). */
  pattern: string;
  /** Kínálunk-e ütemezőt. Magas kockázatú technikánál soha. */
  pacer: boolean;
  /**
   * Az ütemező adagolása, ha eltér az alapértelmezettől (1, 3, 5, 10 perc, alapból 3).
   * „kor”: teljes ciklusok száma (a ciklus a `steps` egy teljes lefutása); „perc”: időtartam.
   * Az ajánlatok nem léphetik túl az adatlap `practice.beginner` értékét (szakmai lektori audit, 2026. december 12.).
   */
  dose?: PacerDose;
};

export type PacerDose = { unit: "kor" | "perc"; options: number[]; default: number };

export type Breathwork = {
  slug: string;
  /** Sorszám (1-től folyamatosan). */
  number: number;
  /** Magyar név, tudományos magyar átírással. */
  name: string;
  /** Eredeti megnevezés diakritikus jelekkel. */
  original: { text: string; language: string };
  international: string;
  /** Ismert szinonimák (a kereső ezeket is figyeli). */
  synonyms: string[];
  school: BreathSchoolId;
  /** A konkrét vonal vagy szerző. */
  lineage: string;
  effects: BreathEffectId[];
  difficulty: Difficulty;
  goals: BreathGoalId[];
  states: BreathStateId[];
  rhythm: BreathRhythm;
  /** 2–3 mondatos, közérthető lényeg. */
  summary: string;
  history: { period: string; figures: string[]; texts: string[]; body: string };
  method: {
    /** A kivitelezés anatómiája (nem vezetett szöveg). */
    body: string;
    /** Kulcspontok: rekeszizom, segédizmok, bandhák, légúti ellenállás. */
    mechanics: string[];
    /** A ciklusok, körök felépítése. */
    cycle: string;
  };
  science: { body: string; mechanisms: string[]; evidence: EvidenceLevel };
  indications: string[];
  contraindications: {
    level: CautionLevel;
    risks: BreathRiskId[];
    items: string[];
    safety: string;
  };
  practice: {
    posture: string;
    beginner: string;
    advanced: string;
    prerequisites: string;
  };
  related?: string[];
  /** Kapcsolódó adatlap a Meditációk Enciklopédiájában. */
  meditation?: string;
};

/** A kliensoldali kereső könnyített adata. */
export type BreathCard = Pick<
  Breathwork,
  "slug" | "number" | "name" | "international" | "school" | "effects" | "difficulty" | "goals" | "states" | "summary"
> & {
  level: BreathLevelId;
  originalText: string;
  ratio: string;
  steps?: RhythmStep[];
  rate: string;
  cautionLevel: CautionLevel;
  risks: BreathRiskId[];
  search: string;
};
