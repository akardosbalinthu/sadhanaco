/**
 * Ászana-gyakorlástervező (2026. december 10., Bálint kérésére).
 * Néhány kérdés alapján egyéni ászanasort állít össze az enciklopédia adataiból. A válaszokat egy rövid kód
 * tárolja (a teljes terv linkje ebből készül), a terv determinisztikus: ugyanarra a kódra mindig ugyanazt adja.
 * Biztonság: a „felügyeletet igényel” helyzetek soha nem kerülnek bele; a megjelölt panaszokhoz tartozó helyzetek
 * közül a fokozott óvatosságot kívánók és a haladók kimaradnak, az alapszintűek módosítási tanáccsal maradnak.
 */
import type { Asana, AsanaCategoryId, AsanaGoalId, AsanaRiskId, BodyAreaId, CautionLevel, Difficulty, Pose } from "@/types/asana";

/** A tervezőhöz elég könnyített ászana-adat. */
export type PlanAsana = {
  slug: string;
  name: string;
  common?: string[];
  category: AsanaCategoryId;
  difficulty: Difficulty;
  goals: AsanaGoalId[];
  areas: BodyAreaId[];
  risks: AsanaRiskId[];
  caution: CautionLevel;
  pose: Pose;
  keyPoints: string[];
  /** Belépési légzés és tekintetpont (csak a teljes tervben). */
  practice?: Asana["practice"];
};

/* ---------------------------------------------------------------- kérdések */

type Option = { label: string; hint?: string };

export const LEVEL_OPTIONS: Option[] = [
  { label: "Most kezdem, vagy régen jógáztam", hint: "Az alapformákat még tanulom." },
  { label: "Van némi tapasztalatom", hint: "Rendszeresen gyakoroltam, az alapformák biztosan mennek." },
  { label: "Haladó vagyok", hint: "Évek óta gyakorlok, az erősebb helyzetek is ismerősek." },
];
export const TIME_OPTIONS = [10, 20, 30, 45, 60] as const;
export const GOAL_OPTIONS: Option[] = [
  { label: "Nyugalom, stresszoldás", hint: "Lassabb tempó, több előrehajlás és pihenés." },
  { label: "Hajlékonyság, mozgékonyság", hint: "Csípő, comb hátsó része, gerinc." },
  { label: "Erő és stabilitás", hint: "Álló helyzetek, kartámaszok, törzsizmok." },
  { label: "Egészséges hát és jobb testtartás", hint: "Kíméletes hátrahajlások és csavarások." },
  { label: "Több energia", hint: "Élénkítő, felfelé nyitó helyzetek." },
  { label: "Jobb alvás, esti levezetés", hint: "Csendesítő, talajon végzett helyzetek." },
  { label: "Egyensúly és fókusz", hint: "Egy lábon álló helyzetek, figyelem." },
];
export const AREA_OPTIONS: Option[] = [
  { label: "Az egész test, egyenletesen" },
  { label: "Csípő" },
  { label: "Hát és gerinc" },
  { label: "Váll és nyak" },
  { label: "Comb hátsó része" },
  { label: "Törzs (has és hát izmai)" },
];
export const MOMENT_OPTIONS: Option[] = [{ label: "Reggel" }, { label: "Napközben" }, { label: "Este" }];
export const PACE_OPTIONS: Option[] = [
  { label: "Nyugodt, kitartott", hint: "Hosszabban maradsz egy-egy helyzetben (hatha jelleg)." },
  { label: "Áramló, légzéshez kötött", hint: "A légzés ritmusára mozogsz (vinjásza jelleg)." },
  { label: "Vegyes", hint: "Áramló bemelegítés, nyugodt második rész." },
];
export const FREQ_OPTIONS: Option[] = [{ label: "Hetente 1-2 alkalommal" }, { label: "Hetente 3-4 alkalommal" }, { label: "Szinte minden nap" }];

/** Panaszok, amelyekre figyelni kell (a sorrend a kódban bitként tárolódik; a várandósság külön kezelendő). */
export const FLAG_OPTIONS: { id: PlannerFlagId; label: string }[] = [
  { id: "terd", label: "Térdpanasz" },
  { id: "derek", label: "Derékfájás" },
  { id: "nyak", label: "Nyakpanasz" },
  { id: "vall", label: "Vállpanasz" },
  { id: "csuklo", label: "Csuklópanasz" },
  { id: "vernyomas", label: "Magas vérnyomás, zöldhályog" },
  { id: "egyensuly", label: "Szédülés, egyensúlyzavar" },
  { id: "varandossag", label: "Várandós vagyok" },
  // Szakmai lektori audit (2026. december 12.): a régi kódok érvényessége miatt az új tételek a lista végére kerülnek.
  { id: "serv", label: "Friss vagy kisugárzó fájdalmú porckorongsérv" },
  { id: "sziv", label: "Szív- és érrendszeri betegség" },
  { id: "csont", label: "Csontritkulás" },
  { id: "mutet", label: "6 hónapon belüli műtét" },
];

/** A tervező panaszai: az ászanák kockázati jelölői és néhány egészségi állapot, amelyet a jelölők nem fednek le. */
export type PlannerFlagId = AsanaRiskId | "serv" | "sziv" | "csont" | "mutet";

/** Ezeknél nem készül automatikus terv, mert a biztonságos gyakorlás egyéni (orvosi, oktatói) döntést kíván. */
export const BLOCKING_FLAGS = ["varandossag", "serv", "mutet"] as const;
export type BlockingFlag = (typeof BLOCKING_FLAGS)[number];

/** Mit írunk ki, ha nem készül terv. */
export const BLOCK_TEXT: Record<BlockingFlag, { title: string; paragraphs: string[] }> = {
  varandossag: {
    title: "Várandósság alatt egyéni figyelem kell",
    paragraphs: [
      "A várandósság hétről hétre változtatja, mi biztonságos: a hason fekvő, a mély csavaró, az erős hasizom-munkát kívánó és a fordított helyzetek egy része kerülendő, és sok minden a terhesség szakaszán múlik. Ezt egy automatikus terv nem tudja felelősen követni, ezért itt nem készítek tervet.",
      "Keress várandós jógában képzett oktatót, és a kezdés előtt beszéld meg az orvosoddal vagy a szülésznőddel. Az enciklopédia adatlapjain minden helyzetnél külön jelzem, ha várandósság alatt módosítani kell.",
    ],
  },
  serv: {
    title: "Porckorongsérvnél előbb orvosi kivizsgálás kell",
    paragraphs: [
      "Ha a derékfájás a lábba sugárzik, vagy zsibbadással, izomgyengeséggel jár, az idegre nehezedő nyomás jele lehet. Ilyenkor már egy egyszerű előrehajlás is ronthat a helyzeten, ezért automatikus tervet nem készítek.",
      "Kérd orvos vagy gyógytornász véleményét, és vele egyeztetve kezdj gyakorolni. Ha a vizelet- vagy székletürítés megváltozik, vagy a gáttájék elzsibbad, azonnal fordulj orvoshoz.",
    ],
  },
  mutet: {
    title: "Friss műtét után előbb az orvosod szava számít",
    paragraphs: [
      "A műtét utáni hónapokban a gyógyuló szövetek terhelhetősége egyéni: a műtét helyétől, típusától és a gyógyulás menetétől függ. Ezt egy automatikus terv nem tudja felelősen követni, ezért itt nem készítek tervet.",
      "Kérdezd meg az orvosodat, mikor és milyen mozgást kezdhetsz, és ha lehet, gyógytornásszal indulj. Az enciklopédia adatlapjain minden helyzetnél megtalálod, mire kell figyelni.",
    ],
  },
};

/** A kiegészítő állapotok tanácsa a terv biztonsági keretében. */
export const EXTRA_FLAG_TEXT: Record<"sziv" | "csont", { label: string; text: string }> = {
  sziv: {
    label: "Szív- és érrendszer",
    text: "A fordított helyzeteket és a fej szív alá kerülését kihagytam. Ne tartsd vissza a levegőt, ne préselj, és az erőkifejtésnél is lélegezz folyamatosan. A kezdés előtt beszéld meg az orvosoddal.",
  },
  csont: {
    label: "Csontritkulás",
    text: "A terhelt gerinchajlítást, a mély csavarást és a fordított helyzeteket kihagytam. Előrehajlásnál a csípőből hajolj, egyenes háttal, és kerüld a hirtelen mozdulatokat. A kezdés előtt beszéld meg az orvosoddal.",
  },
};

/** A kiegészítő állapotok mely kockázati jelölőket kapcsolják be. */
const FLAG_RISKS: Partial<Record<PlannerFlagId, AsanaRiskId[]>> = { sziv: ["vernyomas"], csont: ["nyak", "derek"] };
const RISK_IDS: Record<AsanaRiskId, true> = { terd: true, derek: true, nyak: true, vall: true, csuklo: true, vernyomas: true, varandossag: true, egyensuly: true };

export type Answers = { level: number; time: number; goal: number; area: number; moment: number; pace: number; freq: number; flags: PlannerFlagId[] };

/* ---------------------------------------------------------------- kód */

const LIMITS = [LEVEL_OPTIONS.length, TIME_OPTIONS.length, GOAL_OPTIONS.length, AREA_OPTIONS.length, MOMENT_OPTIONS.length, PACE_OPTIONS.length, FREQ_OPTIONS.length];

/** A válaszok rövid kódja, pl. „1302121-3”: hét számjegy és a panaszok bitmaszkja (36-os számrendszerben). */
export function encodeAnswers(a: Answers): string {
  const digits = [a.level, a.time, a.goal, a.area, a.moment, a.pace, a.freq].join("");
  const mask = FLAG_OPTIONS.reduce((m, f, i) => (a.flags.includes(f.id) ? m | (1 << i) : m), 0);
  return `${digits}-${mask.toString(36)}`;
}

export function decodeAnswers(code: string): Answers | null {
  const m = /^(\d{7})-([0-9a-z]{1,3})$/.exec(code);
  if (!m) return null;
  const d = m[1].split("").map(Number);
  if (d.some((v, i) => v >= LIMITS[i])) return null;
  const mask = parseInt(m[2], 36);
  if (!Number.isFinite(mask) || mask >= 1 << FLAG_OPTIONS.length) return null;
  return {
    level: d[0], time: d[1], goal: d[2], area: d[3], moment: d[4], pace: d[5], freq: d[6],
    flags: FLAG_OPTIONS.filter((_, i) => mask & (1 << i)).map((f) => f.id),
  };
}

/* ---------------------------------------------------------------- terv */

export type PlanItem = {
  asana: PlanAsana;
  /** Kitartás másodpercben (oldalanként, ha kétoldalas). */
  hold: number;
  breaths: number;
  sided: boolean;
  /** Áramló bemelegítésben: ismétlések száma kitartás helyett. */
  reps?: number;
  /** Módosítási tanácsok a megjelölt panaszok alapján. */
  notes: AsanaRiskId[];
};
export type PlanPhase = { id: string; title: string; description: string; items: PlanItem[]; rounds?: number };
export type Session = { id: "A" | "B" | "C"; title: string; minutes: number; phases: PlanPhase[] };
export type Plan = {
  answers: Answers;
  blocked: boolean;
  /** Melyik állapot miatt nem készült terv. */
  blockedBy?: BlockingFlag;
  sessions: Session[];
  /** Heti beosztás, a hét napjaira (null: pihenőnap). */
  week: ("A" | "B" | "C" | null)[];
  summary: string[];
};

/** Kétoldalas helyzetek: mindkét oldalra el kell végezni. */
const SIDED = new Set([
  "trikonasana", "virabhadrasana-1", "virabhadrasana-2", "parsvakonasana", "parsvottanasana", "anjaneyasana", "vrksasana", "virabhadrasana-3",
  "ardha-chandrasana", "natarajasana", "garudasana", "gomukhasana", "janu-sirsasana", "ardha-matsyendrasana", "jathara-parivartanasana",
  "vasisthasana", "supta-padangusthasana", "eka-pada-rajakapotasana", "parivrtta-trikonasana", "parivrtta-parsvakonasana", "utthan-pristhasana",
  "parighasana", "utthita-hasta-padangusthasana", "ardha-baddha-padmottanasana", "parivrtta-ardha-chandrasana", "eka-pada-adho-mukha-svanasana",
  "matsyendrasana", "ardha-baddha-padma-paschimottanasana", "triang-mukhaikapada-paschimottanasana", "marichyasana-a", "marichyasana-b",
  "marichyasana-c", "marichyasana-d", "pasasana", "krounchasana", "bharadvajasana", "camatkarasana", "hanumanasana", "parivrtta-janu-sirsasana",
  "sucirandhrasana", "parsva-balasana", "matsya-kridasana", "anantasana", "viparita-virabhadrasana", "parivrtta-utkatasana", "skandasana",
  "astavakrasana", "parsva-bakasana", "eka-pada-koundinyasana",
]);

/** A 12 lépéses napüdvözlet helyzetei (ugyanaz, mint a sorozatszűrőben). */
const SUN = ["tadasana", "urdhva-hastasana", "uttanasana", "anjaneyasana", "phalakasana", "ashtanga-namaskara", "bhujangasana", "adho-mukha-svanasana"];
const WARMUP_CALM = ["apanasana", "supta-padangusthasana", "sucirandhrasana", "jathara-parivartanasana", "marjaryasana-bitilasana", "balasana"];
const WARMUP_FLOW = ["marjaryasana-bitilasana", "apanasana", "adho-mukha-svanasana", "sucirandhrasana", "supta-padangusthasana", "parsva-balasana"];
/** A bemelegítés áramló változatában ezek ismétléssel mennek. */
const REPEATED = new Set(["marjaryasana-bitilasana", "apanasana", "jathara-parivartanasana"]);
/** Ezek a fő részben nem szerepelnek (nyitás, napüdvözlet, levezetés). */
const RESERVED = new Set(["tadasana", "urdhva-hastasana", "savasana", "sukhasana", "vajrasana", "balasana", "makarasana", "dandasana", "ashtanga-namaskara"]);

type SlotId = "allo" | "egyensuly" | "ero" | "hatra" | "csavar" | "elore" | "ford";
const SLOTS: Record<SlotId, { title: string; description: string; cats: AsanaCategoryId[] }> = {
  allo: { title: "Álló helyzetek", description: "A lábak ereje és a csípő mozgástere; itt melegszik át igazán a test.", cats: ["allo"] },
  egyensuly: { title: "Egyensúly", description: "Egy lábon vagy kis alapon: a figyelem összeszedése.", cats: ["egyensuly"] },
  ero: { title: "Kartámasz és törzserő", description: "A vállöv és a törzs stabilitása.", cats: ["kartamasz"] },
  hatra: { title: "Hátrahajlás", description: "A törzs elejének nyitása, a hátizmok erősítése.", cats: ["hatrahajlas"] },
  csavar: { title: "Csavarás", description: "A gerinc forgása, a hátizmok kiegyensúlyozása a hajlások után.", cats: ["csavaras"] },
  elore: { title: "Előrehajlás és csípőnyitás", description: "Csendesítő nyújtás a comb hátsó részén és a csípő körül.", cats: ["eloredoles", "ulo", "fekvo"] },
  ford: { title: "Lábak fel", description: "Kíméletes fordított helyzet a levezetés előtt.", cats: ["forditott"] },
};
/** Álló előrehajlások: az álló részbe tartoznak, nem a talajon végzett levezetésbe. */
const STANDING_FOLDS = new Set(["uttanasana", "padangusthasana", "padahastasana", "prasarita-padottanasana", "parsvottanasana", "ardha-uttanasana"]);
/** Álló csavarások: az álló részben a helyük, nem a talajon végzett hátrahajlások után (ne kelljen újra felállni). */
const STANDING_TWISTS = new Set(["parivrtta-trikonasana", "parivrtta-parsvakonasana", "parivrtta-utkatasana"]);
/** A fő rész a fokozatosság elvét követi: a szakaszon belül mindig az egyszerűbbtől a nehezebb felé. */
function slotOf(a: PlanAsana): SlotId | null {
  if (STANDING_FOLDS.has(a.slug) || STANDING_TWISTS.has(a.slug)) return "allo";
  return SLOT_ORDER.find((sl) => SLOTS[sl].cats.includes(a.category)) ?? null;
}
/**
 * Sorrend a szakaszon belül (a jógaoktatásban általánosan tanított sorozatépítési elvek szerint):
 * egyszerűbbtől a nehezebb felé; az álló részben a nyitott csípőjű helyzetek, majd a csavarások, végül az álló
 * előrehajlások (átvezetés a talajra); a levezetésben előbb az ülő, utána a fekvő helyzetek.
 */
function orderInSlot(slot: SlotId, items: PlanItem[]): PlanItem[] {
  const rank = (i: PlanItem) => {
    const a = i.asana;
    if (slot === "allo") return (STANDING_FOLDS.has(a.slug) ? 20 : STANDING_TWISTS.has(a.slug) ? 10 : 0) + a.difficulty;
    if (slot === "elore") return (a.category === "fekvo" ? 10 : 0) + a.difficulty;
    return a.difficulty;
  };
  return items.map((it, i) => ({ it, i })).sort((x, y) => rank(x.it) - rank(y.it) || x.i - y.i).map((x) => x.it);
}
const SLOT_ORDER: SlotId[] = ["allo", "egyensuly", "ero", "hatra", "csavar", "elore", "ford"];

/** Célonként: mely testhelyzet-célok számítanak, és melyik szakasz hány „súlyt” kap. */
const GOAL_PROFILE: { goals: AsanaGoalId[]; weights: Record<SlotId, number> }[] = [
  { goals: ["lecsendesedes", "legzes"], weights: { allo: 1, egyensuly: 0, ero: 0, hatra: 1, csavar: 1, elore: 3, ford: 1 } },
  { goals: ["mobilitas", "csipo"], weights: { allo: 2, egyensuly: 0, ero: 0, hatra: 1, csavar: 1, elore: 3, ford: 0 } },
  { goals: ["ero", "tartas"], weights: { allo: 2, egyensuly: 1, ero: 2, hatra: 1, csavar: 1, elore: 1, ford: 0 } },
  { goals: ["hat", "tartas"], weights: { allo: 1, egyensuly: 0, ero: 1, hatra: 2, csavar: 2, elore: 1, ford: 0 } },
  { goals: ["energia", "ero"], weights: { allo: 2, egyensuly: 1, ero: 1, hatra: 2, csavar: 1, elore: 1, ford: 0 } },
  { goals: ["lecsendesedes", "legzes"], weights: { allo: 0, egyensuly: 0, ero: 0, hatra: 1, csavar: 1, elore: 3, ford: 1 } },
  { goals: ["egyensuly", "tartas"], weights: { allo: 1, egyensuly: 3, ero: 1, hatra: 1, csavar: 1, elore: 1, ford: 0 } },
];
const AREA_MAP: (BodyAreaId[] | null)[] = [null, ["csipo"], ["gerinc"], ["vall", "nyak"], ["comb-hata"], ["torzs"]];
const MAX_DIFFICULTY = [2, 3, 4];

function savasanaSeconds(min: number): number {
  return min <= 10 ? 120 : min <= 20 ? 180 : min <= 30 ? 240 : min <= 45 ? 360 : 480;
}

/** A testhelyzet használható-e, és ha igen, milyen módosítási tanáccsal. */
function screen(a: PlanAsana, ans: Answers, maxDiff: number): { ok: boolean; notes: AsanaRiskId[] } {
  if (a.caution === "magas" || a.difficulty > maxDiff) return { ok: false, notes: [] };
  const active = new Set<AsanaRiskId>(ans.flags.flatMap((f) => [...(FLAG_RISKS[f] ?? []), ...(f in RISK_IDS ? [f as AsanaRiskId] : [])]));
  // Szív- és érrendszeri betegségnél és csontritkulásnál a fordított helyzetek kimaradnak;
  // csontritkulásnál a mélyebb csavarás és előrehajlás is.
  if ((ans.flags.includes("sziv") || ans.flags.includes("csont")) && a.category === "forditott") return { ok: false, notes: [] };
  if (ans.flags.includes("csont") && (a.category === "csavaras" || a.category === "eloredoles") && a.difficulty >= 2) return { ok: false, notes: [] };
  const hit = a.risks.filter((r) => active.has(r));
  if (hit.length === 0) return { ok: true, notes: [] };
  // Vérnyomásnál a fej szív alá kerülését teljesen kerüljük; máshol a fokozott és a haladó helyzet marad ki.
  if (hit.includes("vernyomas") || a.caution === "fokozott" || a.difficulty >= 3) return { ok: false, notes: [] };
  return { ok: true, notes: hit };
}

function score(a: PlanAsana, ans: Answers, evening: boolean): number {
  const prof = GOAL_PROFILE[ans.goal];
  const areas = AREA_MAP[ans.area];
  let s = 3 * a.goals.filter((g) => prof.goals.includes(g)).length;
  if (areas) s += 2 * a.areas.filter((x) => areas.includes(x)).length;
  // Kezdőnek a könnyebb, haladónak a szintjéhez illő helyzet előnyös.
  const target = [1, 2, 3][ans.level];
  s -= Math.abs(a.difficulty - target) * 0.8;
  if (evening && a.goals.includes("energia")) s -= 2;
  if (evening && a.goals.includes("lecsendesedes")) s += 1;
  if (ans.moment === 0 && a.goals.includes("energia")) s += 1;
  if (a.goals.includes("meditacio") && !a.goals.some((g) => g === "mobilitas" || g === "csipo")) s -= 4;
  return s;
}

type Ctx = { ans: Answers; pool: Map<string, { a: PlanAsana; notes: AsanaRiskId[] }>; evening: boolean; flow: boolean; mixed: boolean };

function item(ctx: Ctx, slug: string, hold: number, reps?: number, calm = false): PlanItem | null {
  const p = ctx.pool.get(slug);
  if (!p) return null;
  const breaths = Math.max(3, Math.round(hold / (ctx.flow && !calm ? 4.5 : 6)));
  return { asana: p.a, hold, breaths, sided: SIDED.has(slug), reps, notes: p.notes };
}

/** Az erős, egyensúlyt vagy kartámaszt kívánó helyzetekben rövidebb a kitartás. */
function capHold(slot: SlotId, a: PlanAsana, hold: number): number {
  // Átvezető helyzet: erősítésként is csak néhány légzésig tartjuk ki.
  if (a.slug === "chaturanga") return Math.min(hold, 15);
  if (slot === "ero") return Math.min(hold, 30);
  if (slot === "egyensuly") return Math.min(hold, 40);
  if (slot === "hatra" && a.difficulty >= 3) return Math.min(hold, 40);
  return hold;
}

function buildSession(ctx: Ctx, variant: "A" | "B", minutes: number): Session {
  const { ans } = ctx;
  const total = minutes * 60;
  const holdMain = ctx.flow ? 30 : [45, 60, 75][ans.level];
  const transition = ctx.flow ? 8 : 12;
  const phases: PlanPhase[] = [];
  let used = 0;
  const cost = (it: PlanItem) => (it.reps ? it.reps * 8 : it.hold + transition) * (it.sided ? 2 : 1);

  // 1. Ráhangolódás
  const seat = ["sukhasana", "vajrasana", "savasana"].map((s) => item(ctx, s, minutes <= 10 ? 60 : 90, undefined, true)).find(Boolean)!;
  phases.push({ id: "nyitas", title: "Ráhangolódás", description: "Kényelmes helyzetben figyeld a légzést; hagyd, hogy lassuljon.", items: [seat] });
  used += seat.hold;

  // Levezetés és pihenés helye előre lefoglalva
  const rest = item(ctx, "savasana", savasanaSeconds(minutes), undefined, true)!;
  used += rest.hold;
  const closer = item(ctx, ctx.evening || ans.goal === 0 || ans.goal === 5 ? "balasana" : "apanasana", 60, undefined, true) ?? item(ctx, "apanasana", 60, undefined, true);
  if (closer) used += cost(closer);

  // 2. Bemelegítés
  const warmN = minutes <= 10 ? 1 : minutes <= 20 ? 2 : minutes <= 45 ? 3 : 4;
  const warmList = (ctx.flow || ctx.mixed ? WARMUP_FLOW : WARMUP_CALM).filter((s) => ctx.pool.has(s));
  const offset = variant === "B" ? 1 : 0;
  const warm: PlanItem[] = [];
  for (let i = 0; warm.length < warmN && i < warmList.length; i++) {
    const s = warmList[(i + offset) % warmList.length];
    const it = REPEATED.has(s) && (ctx.flow || ctx.mixed) ? item(ctx, s, 40, 6) : item(ctx, s, ctx.flow ? 30 : 45);
    if (it) warm.push(it);
  }
  warm.forEach((it) => (used += cost(it)));
  phases.push({ id: "bemelegites", title: "Bemelegítés", description: "Lassú, könnyű mozdulatok: az ízületek és a gerinc átmozgatása.", items: warm });

  // 3. Napüdvözlet (reggel vagy áramló tempónál, ha minden helyzete belefér)
  const sunOk = SUN.every((s) => ctx.pool.has(s)) && minutes >= 20 && (ctx.flow || ctx.mixed || ans.moment === 0) && !ctx.evening && ans.goal !== 0;
  if (sunOk) {
    const rounds = minutes <= 20 ? 2 : minutes <= 30 ? 3 : minutes <= 45 ? 4 : 5;
    const items = SUN.map((s) => item(ctx, s, 5)!);
    phases.push({ id: "napudvozlet", title: "Napüdvözlet", description: "Egy légzés egy mozdulat; a sorozat második fele visszafelé ismétlődik (a kitörésben a másik láb lép hátra).", items, rounds });
    used += rounds * (ctx.flow ? 70 : 90);
  }

  // 4. Fő rész: súlyozott körökben a szakaszok legjobb jelöltjei, amíg az idő engedi
  const prof = GOAL_PROFILE[ans.goal];
  const weights = { ...prof.weights };
  if (ctx.evening) {
    weights.ero = Math.max(0, weights.ero - 1);
    weights.elore += 1;
  }
  if (ans.moment === 0) weights.allo += 1;
  const taken = new Set<string>([...phases.flatMap((p) => p.items.map((i) => i.asana.slug)), "savasana", closer?.asana.slug ?? ""]);
  const ranked = Object.fromEntries(
    SLOT_ORDER.map((slot) => {
      const list = [...ctx.pool.values()]
        .filter(({ a }) => slotOf(a) === slot && !RESERVED.has(a.slug))
        .filter(({ a }) => slot !== "elore" || (a.goals.some((g) => ["mobilitas", "csipo", "lecsendesedes", "hat"].includes(g)) && !a.goals.includes("meditacio")))
        .filter(({ a }) => !((ctx.evening || ans.goal === 0) && slot === "hatra" && a.difficulty >= 3))
        .sort((x, y) => score(y.a, ans, ctx.evening) - score(x.a, ans, ctx.evening) || x.a.slug.localeCompare(y.a.slug));
      // A B változat a rangsor második felétől indul, így más helyzeteket is kipróbálsz.
      if (variant === "B" && list.length > 2) list.push(...list.splice(0, Math.min(2, Math.floor(list.length / 2))));
      return [slot, list];
    }),
  ) as Record<SlotId, { a: PlanAsana; notes: AsanaRiskId[] }[]>;
  const picked: Record<SlotId, PlanItem[]> = { allo: [], egyensuly: [], ero: [], hatra: [], csavar: [], elore: [], ford: [] };
  // Csavarás a hajlások után mindig jár, ha van rá idő.
  if (weights.csavar === 0 && weights.hatra > 0) weights.csavar = 1;
  const budget = total - 30;
  // Mély ülő előrehajlás csak átmelegített comb hátsó részével (napüdvözlet, álló rész vagy fekvő nyújtás után).
  const legsWarm = () => sunOk || picked.allo.length > 0 || warm.some((w) => w.asana.slug === "supta-padangusthasana");
  const tooDeep = (slot: SlotId, a: PlanAsana) => slot === "elore" && a.category === "eloredoles" && a.difficulty >= 2 && !legsWarm();
  // Körönként minden szakasz a súlyának megfelelő számú helyzetet kap, amíg az idő engedi (legfeljebb 3 kör).
  const maxW = Math.max(...SLOT_ORDER.map((sl) => weights[sl]));
  for (let cycle = 0; cycle < 3; cycle++) {
    for (let k = 0; k < maxW; k++) {
      for (const slot of SLOT_ORDER) {
        if (k >= weights[slot] || (slot === "ford" && picked.ford.length >= 1)) continue;
        // A hátrahajlások mindig egy egyszerűbb előkészítő helyzettel indulnak (pl. kobra, sáska, híd).
        const prepFirst = slot === "hatra" && picked.hatra.length === 0;
        const next =
          (prepFirst && ranked[slot].find(({ a }) => !taken.has(a.slug) && a.difficulty <= 2)) ||
          ranked[slot].find(({ a }) => !taken.has(a.slug) && !tooDeep(slot, a) && !(prepFirst && a.difficulty >= 3));
        if (!next) continue;
        const it = item(ctx, next.a.slug, slot === "ford" ? 180 : capHold(slot, next.a, holdMain))!;
        if (used + cost(it) > budget) continue;
        picked[slot].push(it);
        taken.add(next.a.slug);
        used += cost(it);
      }
    }
  }
  // Hátrahajlás után semleges gerinchelyzet (kíméletes fekvő csavarás) következik, mielőtt előrehajlás jönne.
  if (picked.hatra.length && !picked.csavar.length && picked.elore.length) {
    const neutral = ["jathara-parivartanasana", "parsva-balasana"].map((sl) => (taken.has(sl) ? null : item(ctx, sl, 30))).find(Boolean);
    if (neutral) {
      if (used + cost(neutral) > budget) {
        const dropped = picked.elore.pop()!;
        used -= cost(dropped);
      }
      picked.csavar.push(neutral);
      taken.add(neutral.asana.slug);
      used += cost(neutral);
    }
  }
  for (const slot of SLOT_ORDER) picked[slot] = orderInSlot(slot, picked[slot]);
  for (const slot of SLOT_ORDER) {
    if (picked[slot].length) phases.push({ id: slot, title: SLOTS[slot].title, description: SLOTS[slot].description, items: picked[slot] });
  }

  // 5. Levezetés és pihenés
  phases.push({
    id: "levezetes",
    title: "Levezetés és pihenés",
    description: "Hagyd, hogy a test elnehezüljön; a légzés magától lassul. A pihenés a gyakorlás része, ne hagyd ki.",
    items: [closer, rest].filter(Boolean) as PlanItem[],
  });

  // A maradék időt a kitartásokra osztjuk szét (legfeljebb 40%-kal hosszabban).
  const flexible = phases
    .filter((p) => !["nyitas", "napudvozlet", "levezetes", "egyensuly", "ero"].includes(p.id))
    .flatMap((p) => p.items)
    .filter((i) => !i.reps && !isIntense(i));
  const flexTime = flexible.reduce((s, i) => s + i.hold * (i.sided ? 2 : 1), 0);
  const spare = total - used;
  if (flexTime > 0 && spare > 0) {
    const k = Math.min(1.4, 1 + spare / flexTime);
    for (const i of flexible) {
      i.hold = Math.round((i.hold * k) / 5) * 5;
      i.breaths = Math.max(3, Math.round(i.hold / (ctx.flow ? 4.5 : 6)));
    }
  }
  return { id: variant, title: variant === "A" ? "„A” gyakorlás" : "„B” gyakorlás", minutes, phases };
}

function isIntense(i: PlanItem): boolean {
  return i.asana.category === "hatrahajlas" && i.asana.difficulty >= 3;
}

/** Rövid, csendes pihenőnapi gyakorlás a szinte minden nap gyakorlóknak. */
function buildRecovery(ctx: Ctx): Session {
  const items = ["apanasana", "supta-padangusthasana", "jathara-parivartanasana", "viparita-karani"]
    .map((s) => item(ctx, s, s === "viparita-karani" ? 120 : 60, undefined, true))
    .filter(Boolean) as PlanItem[];
  const rest = item(ctx, "savasana", 180, undefined, true)!;
  return {
    id: "C",
    title: "„C” pihenőnapi levezetés",
    minutes: 12,
    phases: [
      { id: "levezetes-c", title: "Csendes levezetés", description: "Fekvő helyzetekben, erőlködés nélkül.", items },
      { id: "pihenes-c", title: "Pihenés", description: "Hagyd, hogy a légzés magától lassuljon.", items: [rest] },
    ],
  };
}

export function buildPlan(all: PlanAsana[], ans: Answers): Plan {
  const minutes = TIME_OPTIONS[ans.time];
  const blockedBy = BLOCKING_FLAGS.find((f) => ans.flags.includes(f));
  if (blockedBy) {
    return { answers: ans, blocked: true, blockedBy, sessions: [], week: [], summary: [] };
  }
  const maxDiff = MAX_DIFFICULTY[ans.level];
  const pool = new Map<string, { a: PlanAsana; notes: AsanaRiskId[] }>();
  for (const a of all) {
    const s = screen(a, ans, maxDiff);
    if (s.ok) pool.set(a.slug, { a, notes: s.notes });
  }
  // A pihenőhelyzet mindig maradjon (alapszintű, panaszt nem terhel).
  const sav = all.find((a) => a.slug === "savasana");
  if (sav && !pool.has("savasana")) pool.set("savasana", { a: sav, notes: [] });

  const ctx: Ctx = { ans, pool, evening: ans.moment === 2 || ans.goal === 5, flow: ans.pace === 1, mixed: ans.pace === 2 };
  const sessions = [buildSession(ctx, "A", minutes), buildSession(ctx, "B", minutes)];
  const week: Plan["week"] =
    ans.freq === 0 ? ["A", null, null, "B", null, null, null] : ans.freq === 1 ? ["A", null, "B", null, "A", null, "B"] : ["A", "B", "C", "A", "B", "C", null];
  if (ans.freq === 2) sessions.push(buildRecovery(ctx));

  const summary = [
    `${LEVEL_OPTIONS[ans.level].label}, ${minutes} perc, ${MOMENT_OPTIONS[ans.moment].label.toLowerCase()}`,
    `Cél: ${GOAL_OPTIONS[ans.goal].label.toLowerCase()}${ans.area ? `, kiemelten: ${AREA_OPTIONS[ans.area].label.toLowerCase()}` : ""}`,
    `Tempó: ${PACE_OPTIONS[ans.pace].label.toLowerCase()}; ${FREQ_OPTIONS[ans.freq].label.toLowerCase()}`,
  ];
  if (ans.flags.length) summary.push(`Figyelünk erre: ${ans.flags.map((f) => FLAG_OPTIONS.find((o) => o.id === f)!.label.toLowerCase()).join(", ")}`);
  return { answers: ans, blocked: false, sessions, week, summary };
}

export const WEEKDAYS = ["Hétfő", "Kedd", "Szerda", "Csütörtök", "Péntek", "Szombat", "Vasárnap"];

/** Négyhetes ív: hogyan érdemes a tervet fokozatosan mélyíteni. */
export const PROGRESSION = [
  { week: "1. hét", text: "Ismerkedés: a kitartások kétharmadáig maradj, és figyeld, melyik helyzet hogyan esik. Inkább kevesebb, mint túl sok." },
  { week: "2. hét", text: "A teljes kitartások. Ha egy helyzet fáj vagy szédít, hagyd ki, vagy válassz helyette egyszerűbbet az adatlapon." },
  { week: "3. hét", text: "Mélyítés: a fő rész helyzeteiben két légzéssel maradj tovább, ha a légzés közben is nyugodt és egyenletes marad." },
  { week: "4. hét", text: "Összegzés: figyeld meg, mi változott (alvás, hangulat, mozgékonyság). Ha minden jól megy, töltsd ki újra a tervezőt egy szinttel feljebb." },
];

export function formatHold(i: PlanItem): string {
  if (i.reps) return `${i.reps} ismétlés${i.sided ? " oldalanként" : ""}`;
  const sec = i.hold;
  const t = sec >= 120 ? `${Math.round(sec / 60)} perc` : `${sec} mp`;
  return `${t}, kb. ${i.breaths} légzés${i.sided ? " oldalanként" : ""}`;
}
