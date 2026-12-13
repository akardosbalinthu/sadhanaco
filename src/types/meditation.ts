/**
 * A Meditációk Gyűjteménye adatmodellje (2026. december 7.).
 * Ismeretterjesztő gyűjtemény a világ kontemplatív hagyományairól: a technikák módszertani szerkezetét,
 * történetét, élettani hátterét és biztonsági kereteit írja le, lépésről lépésre vezetett gyakorlást nem ad.
 */

/** Hagyományvonal (a szűrő és az áttekintő fő csoportjai, A–M). */
export type TraditionId =
  | "theravada"
  | "mahajana-zen"
  | "tibeti"
  | "bon"
  | "hindu-joga"
  | "dzsain"
  | "szikh"
  | "osho"
  | "taoista"
  | "szufi"
  | "kereszteny"
  | "kabbala"
  | "szekularis";

/** Mechanizmus szerinti kategória. */
export type CategoryId =
  | "fokuszalt"
  | "nyitott"
  | "sziv"
  | "mantra"
  | "szomatikus"
  | "vizualizacios"
  | "nondualis"
  | "kontemplativ";

/** Nehézségi szint (háromfokozatú szűrő). A `difficulty` (1–5) mezőből számoljuk: 1–2 kezdő, 3 középhaladó, 4–5 haladó. */
export type LevelId = "kezdo" | "kozephalado" | "halado";

/** Nehézségi fokozat 1–5 skálán: 1 = kezdő, 5 = a leghaladóbb (többnyire beavatáshoz, folyamatos tanári kísérethez kötött). */
export type Difficulty = 1 | 2 | 3 | 4 | 5;

/** A gyakorlás célja. */
export type GoalId =
  | "stressz"
  | "fokusz"
  | "feszultsegoldas"
  | "erzelmi"
  | "egyutterzes"
  | "onkutatas"
  | "alvas"
  | "testtudat"
  | "egzisztencialis";

/** Idegrendszeri állapot, amelyhez a technika az ajánló szerint illeszkedhet. */
export type StateId = "tulporgott" | "befagyott" | "ragodo" | "szetszort" | "kimerult" | "onkritikus" | "keresgelo";

/** A kutatási bizonyíték erőssége. */
export type EvidenceLevel = "eros" | "mersekelt" | "elozetes" | "nincs";

/** A kontraindikációk súlya: ez dönti el a figyelemfelhívó blokk megjelenését. */
export type CautionLevel = "alap" | "fokozott" | "magas";

export type MeditationPhase = {
  name: string;
  /** Például „15 perc” vagy „1. hét”. */
  duration?: string;
  description: string;
};

export type Meditation = {
  /** URL-azonosító, ékezet nélkül. */
  slug: string;
  /** Sorszám a gyűjteményben (1-től folyamatosan). */
  number: number;
  /** Magyar név (tudományos magyar átírással). */
  name: string;
  /** Eredeti nyelvi megnevezés, diakritikus jelekkel (és ahol szokásos, eredeti írással). */
  original: { text: string; language: string };
  /** Nemzetközileg használt elnevezés. */
  international: string;
  tradition: TraditionId;
  /** A konkrét iskola vagy vonal, például „Szótó zen” vagy „Kasmíri saivizmus”. */
  lineage: string;
  /** Az első elem az elsődleges kategória. */
  categories: CategoryId[];
  difficulty: Difficulty;
  /** Hagyományosan beavatáshoz, átadáshoz (lung, diksá) vagy képzett tanárhoz kötött. */
  requiresInitiation: boolean;
  /** Aktív, katarzis- vagy légzésintenzív technika. */
  intense?: boolean;
  goals: GoalId[];
  states: StateId[];
  /** 2–3 mondatos, közérthető lényeg. */
  summary: string;
  history: {
    period: string;
    figures: string[];
    texts: string[];
    body: string;
  };
  method: {
    /** A figyelem horgonya vagy a gyakorlat tárgya. */
    anchor: string;
    body: string;
    phases?: MeditationPhase[];
    /** Hogyan kezeli a technika a felmerülő gondolatokat, érzelmeket, testi feszültséget. */
    handling: string;
  };
  science: {
    body: string;
    mechanisms: string[];
    evidence: EvidenceLevel;
  };
  indications: string[];
  contraindications: {
    level: CautionLevel;
    items: string[];
    /** A biztonságos gyakorlás feltételei. */
    safety: string;
  };
  practice: {
    posture: string;
    duration: string;
    equipment: string;
    prerequisites: string;
  };
  /** Rokon technikák slugjai. */
  related?: string[];
};

/** A kliensoldali kereső- és szűrőfelülethez szükséges, könnyített adat. */
export type MeditationCard = Pick<
  Meditation,
  | "slug"
  | "number"
  | "name"
  | "international"
  | "tradition"
  | "lineage"
  | "categories"
  | "difficulty"
  | "requiresInitiation"
  | "intense"
  | "goals"
  | "states"
  | "summary"
> & {
  level: LevelId;
  originalText: string;
  cautionLevel: CautionLevel;
  /** Kisbetűs, ékezet nélküli keresőszöveg. */
  search: string;
};
