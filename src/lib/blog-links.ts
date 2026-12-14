import { BREATHWORKS } from "@/data/breathwork";
import { MEDITATIONS } from "@/data/meditations";
import { MANTRAS } from "@/data/mantras";
import { ASANAS } from "@/data/asanas";
import { CATEGORIES as ASANA_CATEGORIES } from "@/data/asanas/taxonomy";
import { SCHOOLS } from "@/data/breathwork/taxonomy";
import { TRADITIONS as MED_TRADITIONS } from "@/data/meditations/taxonomy";
import { TRADITIONS as MANTRA_TRADITIONS } from "@/data/mantras/taxonomy";

/**
 * Belső linkek a blogból a Tudástárba.
 *
 * A blogcikk szövegében a Tudástár technikáinak első említése automatikusan az adatlapra mutat
 * (BlogBody), a cikk alján összegyűjtjük az említett technikákat, az adatlapokon pedig
 * megjelennek az őket említő cikkek. Mindhárom ugyanerre a felismerésre épül.
 *
 * A felismerés ékezet- és kisbetű-független, és megengedi a magyar toldalékot
 * („rekeszlégzést”, „MBSR-rel”). A rövid vagy több tételre illő nevek kimaradnak,
 * a gyakori köznapi megfogalmazásokat a CURATED térkép adja.
 */

export type TechKind = "a" | "b" | "m" | "t";

export type TechEntry = {
  kind: TechKind;
  slug: string;
  name: string;
  href: string;
  tradition: string;
  summary: string;
};

export const KIND_LABEL: Record<TechKind, string> = { a: "Ászana", b: "Légzéstechnika", m: "Meditáció", t: "Mantra" };

/** Egy cikkben legfeljebb ennyi automatikus link (a kézzel írt linkek ezen felül). */
export const AUTO_LINK_LIMIT = 12;

/** Köznapi megfogalmazások → adatlap. Ezek elsőbbséget élveznek a gyűjtött nevekkel szemben. */
const CURATED: Record<string, string> = {
  "rekeszlégzés": "/legzestechnikak/rekeszlegzes",
  "hasi légzés": "/legzestechnikak/rekeszlegzes",
  "diafragmalégzés": "/legzestechnikak/rekeszlegzes",
  "fiziológiai sóhaj": "/legzestechnikak/fiziologias-sohaj",
  "fiziológiás sóhaj": "/legzestechnikak/fiziologias-sohaj",
  "physiological sigh": "/legzestechnikak/fiziologias-sohaj",
  "megnyújtott kilégzés": "/legzestechnikak/megnyujtott-kilegzes",
  "hosszabb kilégzés": "/legzestechnikak/megnyujtott-kilegzes",
  "koherens légzés": "/legzestechnikak/koherens-legzes",
  "rezonanciafrekvenciás légzés": "/legzestechnikak/koherens-legzes",
  "dobozlégzés": "/legzestechnikak/dobozlegzes",
  "box breathing": "/legzestechnikak/dobozlegzes",
  "négyszöglégzés": "/legzestechnikak/dobozlegzes",
  "4-7-8 légzés": "/legzestechnikak/legzes-4-7-8",
  "4-7-8-as légzés": "/legzestechnikak/legzes-4-7-8",
  "váltott orrlyukas légzés": "/legzestechnikak/anuloma-viloma",
  "váltott orrlyukú légzés": "/legzestechnikak/anuloma-viloma",
  "teljes jógalégzés": "/legzestechnikak/dirgha",
  "teljes jógikus légzés": "/legzestechnikak/dirgha",
  "zümmögő légzés": "/legzestechnikak/bhramari",
  "Wim Hof-módszer": "/legzestechnikak/wim-hof",
  "Wim Hof": "/legzestechnikak/wim-hof",
  "testpásztázás": "/meditaciok/body-scan",
  "testpásztázó meditáció": "/meditaciok/body-scan",
  "légzésfigyelő meditáció": "/meditaciok/anapanaszati",
  "légzésfigyelés": "/meditaciok/anapanaszati",
  "metta": "/meditaciok/metta",
  "body scan": "/meditaciok/body-scan",
  "MBSR": "/meditaciok/mbsr",
  "tudatos jelenlét alapú stresszcsökkentés": "/meditaciok/mbsr",
  "jóga nidrá": "/meditaciok/joga-nidra",
  "jóga nidra": "/meditaciok/joga-nidra",
  "jóganidra": "/meditaciok/joga-nidra",
  "szerető kedvesség meditáció": "/meditaciok/metta",
  "metta meditáció": "/meditaciok/metta",
  "transzcendentális meditáció": "/meditaciok/transzcendentalis-meditacio",
  "progresszív izomrelaxáció": "/meditaciok/progressziv-izomrelaxacio",
  "autogén tréning": "/meditaciok/autogen-trening",
};

/** Ezek önmagukban túl általánosak, nem linkeljük őket. */
const STOP = new Set(
  [
    "légzés", "meditáció", "mantra", "breath", "breathing", "meditation", "mantra meditation", "mindfulness",
    "prayer", "ima", "japa", "dzsapa", "kirtan", "chanting", "om", "aum", "óm", "hari om", "relaxation",
    "visualization", "vizualizáció", "contemplation", "kontempláció", "silence", "csend", "zikr", "dhikr",
    "slow breathing", "lassú légzés", "deep breathing", "mély légzés", "nasal breathing", "orrlégzés",
    // Magyar szóra is illeszkedne („számára”, „hódolat”, „belső tűz”) vagy túl tág.
    "szama", "santi", "hamsa", "dolma", "vandana", "hódolat", "belső tűz", "kumbhaka", "shamatha", "szamatha",
    "huffing", "packing", "sucking", "natural breathing", "rhythmic breathing", "ritmikus légzés", "power breathing",
    "light breathing", "relaxing breath", "elemental breaths", "földelő gyakorlatok", "tisztító légzések",
    "special insight", "cutting through", "direct crossing", "christian meditation", "japa meditation",
    "dzsapa meditáció", "mantra repetition", "gyógyító mantra", "gyógyító buddha", "medicine buddha",
    // Istenségek és személyek neve: nem egy technika.
    "qigong", "hanuman", "ganapati", "tulsidas", "kannon", "kanzeon", "guanyin", "gwaneum", "quan am", "dizang",
    "jijang", "dzsizó", "vasiliev", "ryabko", "thich nhat hanh", "f. m. alexander", "csillag katalin zita",
  ].map(norm),
);

const MIN_ALIAS = 5;

/**
 * Magyar toldalékok (ékezet nélkül, mert a normalizált szövegen keresünk). Legfeljebb kettő követheti a nevet,
 * így a „rekeszlégzésnek”, „dobozlégzéssel”, „Wim Hof-féle” illeszkedik, a „szisztematikus” viszont nem.
 */
const SUFFIX =
  "(?:[a-z]?[ae]l|[a-z]?[ae]?ve|t|[aeo]t|nak|nek|ban|ben|ba|be|bol|rol|ra|re|hoz|hez|on|en|n|tol|ig|kent|ert|nal|nel|ja|je|ai|ei|a|e|i|[aeo]?s|u|[aeo]?k|ul|fele|szeru|kor)";

/** Kisbetű, ékezet nélkül, karakterenként 1:1, így az indexek az eredeti szövegre is érvényesek. */
function normChar(c: string): string {
  const lower = c.toLowerCase();
  const base = lower.normalize("NFD").replace(/\p{M}/gu, "");
  if (base.length === 1) return base;
  return lower.length === 1 ? lower : c;
}

export function norm(s: string): string {
  let out = "";
  for (const c of s) {
    const n = normChar(c);
    // A felezőkódpontos karakterek (pl. emoji) hosszát megtartjuk.
    out += c.length === 2 && n.length !== 2 ? c : n.replace(/[–—]/g, "-");
  }
  return out;
}

function stripParens(s: string): string {
  return s.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
}

type Index = { entries: Map<string, TechEntry>; aliasToHref: Map<string, string>; re: RegExp };

let INDEX: Index | null = null;

function build(): Index {
  const entries = new Map<string, TechEntry>();
  const candidates = new Map<string, Set<string>>();
  const add = (alias: string, href: string) => {
    const a = norm(stripParens(alias)).trim();
    if (a.length < MIN_ALIAS || STOP.has(a) || !/\p{L}/u.test(a)) return;
    if (!candidates.has(a)) candidates.set(a, new Set());
    candidates.get(a)!.add(href);
  };

  // Ászanák: a magyar nevek egy része köznapi szó („hegy”, „fa”, „híd”), ezért csak a szanszkrit név, az angol név
  // és a több szóból álló vagy „póz”, „ászana” végű alakok kerülnek a felismerésbe.
  const asanaAlias = (x: string) => /\s/.test(x.trim()) || /ászana|póz|pose/i.test(x);
  for (const a of ASANAS) {
    const href = `/asanak/${a.slug}`;
    entries.set(href, { kind: "a", slug: a.slug, name: a.name, href, tradition: ASANA_CATEGORIES[a.category].short, summary: a.summary });
    const sanskrit = /\(([^)]+)\)/.exec(a.name)?.[1];
    [stripParens(a.name), ...(sanskrit ? [sanskrit] : []), ...a.international.split("·"), ...a.synonyms].filter(asanaAlias).forEach((x) => add(x, href));
  }
  for (const b of BREATHWORKS) {
    const href = `/legzestechnikak/${b.slug}`;
    entries.set(href, { kind: "b", slug: b.slug, name: b.name, href, tradition: SCHOOLS[b.school].short, summary: b.summary });
    add(b.name, href);
    b.international.split("·").forEach((p) => add(p, href));
    b.synonyms.forEach((s) => add(s, href));
  }
  for (const m of MEDITATIONS) {
    const href = `/meditaciok/${m.slug}`;
    entries.set(href, { kind: "m", slug: m.slug, name: m.name, href, tradition: MED_TRADITIONS[m.tradition].short, summary: m.summary });
    add(m.name, href);
    m.international.split("·").forEach((p) => add(p, href));
  }
  for (const t of MANTRAS) {
    const href = `/mantrak/${t.slug}`;
    entries.set(href, { kind: "t", slug: t.slug, name: t.name, href, tradition: MANTRA_TRADITIONS[t.tradition].short, summary: t.summary });
    add(t.name, href);
    t.international.split("·").forEach((p) => add(p, href));
    t.synonyms.forEach((s) => add(s, href));
  }

  const aliasToHref = new Map<string, string>();
  // Csak az egyértelmű nevek maradnak.
  for (const [a, hrefs] of candidates) if (hrefs.size === 1) aliasToHref.set(a, [...hrefs][0]);
  for (const [alias, href] of Object.entries(CURATED)) {
    if (entries.has(href)) aliasToHref.set(norm(alias), href);
  }

  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const alts = [...aliasToHref.keys()].sort((x, y) => y.length - x.length).map(esc);
  // Előtte nem lehet betű vagy szám; utána legfeljebb egy magyar toldalék (kötőjellel is), majd szóhatár.
  const re = new RegExp(`(?<![\\p{L}\\p{N}])(${alts.join("|")})(?:-?${SUFFIX}${SUFFIX}?)?(?![\\p{L}\\p{N}])`, "gu");
  return { entries, aliasToHref, re };
}

function index(): Index {
  return (INDEX ??= build());
}

export function techEntry(href: string): TechEntry | undefined {
  return index().entries.get(href);
}

/** A Tudástár-adatlapra mutató link útvonala, vagy undefined. */
export function techHrefOf(url: string): string | undefined {
  const path = url.replace(/^https?:\/\/(www\.)?akardosbalint\.hu/, "").split(/[?#]/)[0].replace(/\/$/, "");
  return index().entries.has(path) ? path : undefined;
}

export type TechMatch = { start: number; end: number; href: string };

/** A technikák említései egy szövegrészletben (átfedés nélkül, balról jobbra). */
export function findMentions(text: string): TechMatch[] {
  const { re, aliasToHref } = index();
  const n = norm(text);
  const out: TechMatch[] = [];
  re.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(n))) {
    const href = aliasToHref.get(m[1]);
    if (href) out.push({ start: m.index, end: m.index + m[0].length, href });
  }
  return out;
}

const MD_LINK = /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)/g;
const SOURCES_HEAD = /^\s*(\*\*)?Források:?(\*\*)?\s*$/im;

/** A cikk törzse a forráslista nélkül (abban nem keresünk említést). */
export function bodyWithoutSources(body: string): string {
  const i = body.search(SOURCES_HEAD);
  return i < 0 ? body : body.slice(0, i);
}

/** A cikkben kézzel linkelt Tudástár-adatlapok. */
export function linkedTechHrefs(body: string): Set<string> {
  const out = new Set<string>();
  for (const m of body.matchAll(MD_LINK)) {
    const h = techHrefOf(m[2]);
    if (h) out.add(h);
  }
  return out;
}

/**
 * A cikkben szereplő Tudástár-technikák az első előfordulás sorrendjében:
 * a kézzel linkeltek és a szövegben (alcímek és forráslista nélkül) említettek.
 */
export function techniquesIn(body: string): TechEntry[] {
  const order: { pos: number; href: string }[] = [];
  const text = bodyWithoutSources(body);
  for (const m of text.matchAll(MD_LINK)) {
    const h = techHrefOf(m[2]);
    if (h) order.push({ pos: m.index ?? 0, href: h });
  }
  let offset = 0;
  for (const line of text.split("\n")) {
    if (!/^\s*#{2,3}\s/.test(line) && !line.trim().startsWith("|")) {
      // A linkek szövegét és címét kitakarjuk, hogy ne számoljuk kétszer.
      const masked = line.replace(MD_LINK, (s) => " ".repeat(s.length));
      for (const f of findMentions(masked)) order.push({ pos: offset + f.start, href: f.href });
    }
    offset += line.length + 1;
  }
  order.sort((a, b) => a.pos - b.pos);
  const seen = new Set<string>();
  const out: TechEntry[] = [];
  for (const o of order) {
    if (seen.has(o.href)) continue;
    seen.add(o.href);
    const e = techEntry(o.href);
    if (e) out.push(e);
  }
  return out;
}

/** Belső blogcikk-linkek (a „/blog/slug” alakúak). */
export function linkedBlogSlugs(body: string): Set<string> {
  const out = new Set<string>();
  for (const m of body.matchAll(MD_LINK)) {
    const path = m[2].replace(/^https?:\/\/(www\.)?akardosbalint\.hu/, "");
    const s = path.match(/^\/blog\/([a-z0-9-]+)\/?$/);
    if (s) out.add(s[1]);
  }
  return out;
}

/** Rövidített összefoglaló a kártyákhoz. */
export function shortSummary(s: string, max = 150): string {
  return s.length > max ? `${s.slice(0, max - 1).replace(/\s+\S*$/, "")}…` : s;
}
