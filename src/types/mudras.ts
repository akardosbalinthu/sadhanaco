/**
 * Mudrák és bandhák (Tudástár, 2026. december 13.). Ismeretterjesztő adatlapok: történet, szöveges forrás,
 * élettani háttér és óvatosság. Lépésről lépésre vezetett gyakorlást nem adnak; a bandháknál csak az élettani
 * történés és a tiltó helyzetek szerepelnek, végrehajtási lépések nélkül.
 */
import type { CautionLevel, EvidenceLevel } from "./breathwork";

export type MudraKind = "kez" | "fej" | "test" | "bandha";

export type MudraRef = { kind: "legzes" | "meditacio" | "aszana"; slug: string };

export type Mudra = {
  slug: string;
  name: string;
  original: { text: string; language: string };
  /** Nemzetközi (angol) név. */
  international: string;
  synonyms: string[];
  kind: MudraKind;
  /** Szöveges és ikonográfiai források. */
  sources: string[];
  /** 1-2 mondatos lényeg. */
  summary: string;
  /** Mudránál a forma rövid leírása; bandhánál csak az érintett testtáj (végrehajtási lépések nélkül). */
  form: string;
  /** Történet és hagyományos jelentés (bekezdések üres sorral), egészségi ígéret nélkül. */
  history: string;
  science: { body: string; evidence: EvidenceLevel };
  contraindications: { level: CautionLevel; items: string[] };
  /** Kapcsolódó adatlapok (meglévő légzés-, meditáció- vagy ászana-adatlap). */
  related?: MudraRef[];
};
