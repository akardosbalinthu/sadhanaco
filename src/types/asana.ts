/**
 * Az Ászanák Enciklopédiája adatmodellje (2026. december 10.).
 * Ismeretterjesztő gyűjtemény: a testhelyzetek anatómiáját, történetét, élettani hátterét és biztonsági kereteit írja le,
 * vonalas illusztrációval. Nem vezetett gyakorlás: lépésről lépésre bevezető útmutatót nem ad.
 */
import type { Difficulty } from "./meditation";
import type { CautionLevel, EvidenceLevel } from "./breathwork";
import type { Pose } from "@/lib/asana-figure";
import type { BreathDir, DrishtiId } from "@/data/asanas/breath-gaze";

export type { Difficulty, CautionLevel, EvidenceLevel, Pose };

/** Testhelyzet-család. */
export type AsanaCategoryId = "allo" | "egyensuly" | "ulo" | "eloredoles" | "csavaras" | "hatrahajlas" | "kartamasz" | "forditott" | "fekvo";

/** Háromfokozatú szűrőszint: 1–2 kezdő, 3 középhaladó, 4–5 haladó. */
export type AsanaLevelId = "kezdo" | "kozephalado" | "halado";

export type AsanaGoalId = "mobilitas" | "ero" | "egyensuly" | "tartas" | "hat" | "csipo" | "lecsendesedes" | "energia" | "meditacio" | "legzes";

/** Kiemelt kockázati területek: az adatlap biztonsági blokkjában külön figyelmeztetést kapnak. */
export type AsanaRiskId = "terd" | "derek" | "nyak" | "vall" | "csuklo" | "vernyomas" | "varandossag" | "egyensuly";

/** Fő testtájak (szűrő és összefoglaló). */
export type BodyAreaId = "gerinc" | "csipo" | "comb-hata" | "vall" | "torzs" | "labak" | "kar" | "nyak";

export type Asana = {
  slug: string;
  /** Sorszám (1-től folyamatosan). */
  number: number;
  /** Magyar név, zárójelben a szanszkrit név tudományos magyar átírással. */
  name: string;
  /** Eredeti megnevezés: dévanágarí és IAST. */
  original: string;
  /** Nemzetközi (angol) név. */
  international: string;
  /** Köznapi név, ha eltér a magyar névtől (pl. Gyertya); a `common.ts` tölti ki. */
  common?: string[];
  /** Ismert szinonimák (a kereső ezeket is figyeli). */
  synonyms: string[];
  category: AsanaCategoryId;
  difficulty: Difficulty;
  goals: AsanaGoalId[];
  areas: BodyAreaId[];
  /** Az illusztráció ízületi szögei. */
  pose: Pose;
  /** 2–3 mondatos, közérthető lényeg. */
  summary: string;
  history: { period: string; texts: string[]; body: string };
  form: {
    /** A testhelyzet anatómiája (nem vezetett szöveg). */
    body: string;
    /** Kulcspontok: ízületi helyzetek, dolgozó és nyúló izmok. */
    keyPoints: string[];
    /** A légzés jellege a testhelyzetben. */
    breath: string;
  };
  /** Belépési és kilépési légzés (a gravitációhoz viszonyított mozdulatirány szerint) és a tekintetpont; a `breath-gaze.ts` tölti ki. */
  practice?: { entry: BreathDir; exit: BreathDir; drishti: DrishtiId; note?: string };
  science: { body: string; evidence: EvidenceLevel };
  indications: string[];
  contraindications: { level: CautionLevel; risks: AsanaRiskId[]; items: string[] };
  variations: { easier: string; harder?: string; props?: string };
  related?: string[];
  /** Ha egy másik ászana változata: az alapforma slugja. */
  variantOf?: string;
};

/** Nevezetes sorozatok: az astanga vinjásza sorozatai és a hatha nevezetes sorrendjei. */
export type SequenceGroupId = "astanga" | "hatha";
export type SequenceId =
  | "astanga-napudvozlet" | "astanga-allo" | "astanga-elso" | "astanga-masodik" | "astanga-harmadik" | "astanga-negyedik" | "astanga-zaro"
  | "hatha-szurja-namaszkar" | "hatha-sivananda" | "hatha-pradipika" | "hatha-gheranda";

/** Hagyomány szerinti szűrő értéke. */
export type AsanaStyleId = "klasszikus" | "iyengar" | "astanga";

/** A kliensoldali kereső könnyített adata. */
export type AsanaCard = Pick<Asana, "slug" | "number" | "name" | "common" | "international" | "category" | "difficulty" | "goals" | "areas" | "summary" | "pose"> & {
  level: AsanaLevelId;
  styles: AsanaStyleId[];
  sequences: SequenceId[];
  cautionLevel: CautionLevel;
  risks: AsanaRiskId[];
  search: string;
};
