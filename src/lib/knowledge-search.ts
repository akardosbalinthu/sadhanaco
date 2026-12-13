/** A Tudástár keresőjének közös része (kliensen és szerveren is fut). */
export type KnowledgeItem = {
  /** a = ászana, b = légzéstechnika, m = meditáció, t = mantra, u = ülés és kellékek, f = fogalomtár, k = kutatástár, e = életmódorvoslás, h = tévhitek, d = mudrák és bandhák */
  kind: "a" | "b" | "m" | "t" | "u" | "f" | "k" | "e" | "h" | "d" | "s";
  slug: string;
  /** Saját cím, ha a tétel nem önálló adatlap (pl. egy oldalon belüli szakasz); egyébként `base/slug`. */
  href?: string;
  name: string;
  international: string;
  group: string;
  search: string;
};

export const KIND = {
  a: { label: "Az Ászanák Enciklopédiája", short: "Ászana", base: "/asanak", all: "/asanak?q=" },
  b: { label: "A Légzéstechnikák Enciklopédiája", short: "Légzéstechnika", base: "/legzestechnikak", all: "/legzestechnikak?q=" },
  m: { label: "A Meditációk Enciklopédiája", short: "Meditáció", base: "/meditaciok", all: "/meditaciok?q=" },
  t: { label: "A Mantrák Enciklopédiája", short: "Mantra", base: "/mantrak", all: "/mantrak?q=" },
  u: { label: "Ülés és kellékek", short: "Ülés", base: "/tudastar/ules", all: null },
  f: { label: "Fogalomtár", short: "Fogalom", base: "/fogalomtar", all: null },
  k: { label: "Kutatástár", short: "Kutatás", base: "/kutatastar", all: null },
  e: { label: "Életmódorvoslás", short: "Életmód", base: "/eletmodorvoslas", all: null },
  h: { label: "Tévhitek", short: "Tévhit", base: "/tevhitek", all: null },
  d: { label: "Mudrák és bandhák", short: "Mudrá", base: "/mudrak", all: null },
  s: { label: "Klasszikus szövegek", short: "Szöveg", base: "/klasszikus-szovegek", all: null },
} as const;

/** A négy enciklopédia (a Tudástár keresőjének oszlopai); a többi gyűjtemény találatai alattuk, közös listában jelennek meg. */
export const ENCYCLOPEDIA_KINDS = ["a", "b", "m", "t"] as const;

/** A tétel címe: saját cím, vagy a gyűjtemény alapcíme és a slug. */
export function knowledgeHref(i: KnowledgeItem): string {
  return i.href ?? `${KIND[i.kind].base}/${i.slug}`;
}

/** Ékezet, kis- és nagybetű, írásjelek nélkül: „Légzés” → „legzes”. */
export function normalizeQuery(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function lev(a: string, b: string): number {
  const prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
      diag = tmp;
    }
  }
  return prev[b.length];
}

/**
 * Pontos egyezés: a szó szerepel a keresett szövegben. Hibatűrő egyezés (5 betűtől): valamelyik szó eleje
 * legfeljebb egy betűben tér el (pl. „vipaszana” → vipasszaná, „pranajama” → pránájáma).
 */
/** Kettőzött betűk egyszerűsítése: a magyarban gyakori hiba a mássalhangzó kettőzésének elhagyása (vipaszana, pranajama). */
const single = (t: string) => t.replace(/(.)\1+/g, "$1");

function termMatches(search: string, words: string[], term: string): number {
  if (search.includes(term)) return 2;
  if (term.length >= 4 && single(search).includes(single(term))) return 1.5;
  if (term.length < 5) return 0;
  for (const w of words) {
    if (w.length < term.length - 1) continue;
    for (const len of [term.length - 1, term.length, term.length + 1]) {
      if (len <= w.length && lev(w.slice(0, len), term) <= 1) return 1;
    }
  }
  return 0;
}

/** Találatok pontosság szerint: előbb a pontos, utána a hibatűrő egyezések; a névben talált előrébb kerül. */
export function searchKnowledge(items: KnowledgeItem[], query: string): KnowledgeItem[] {
  const terms = normalizeQuery(query).split(" ").filter(Boolean);
  if (terms.join("").length < 2) return [];
  const scored: { item: KnowledgeItem; score: number }[] = [];
  for (const item of items) {
    const words = item.search.split(" ");
    let score = 0;
    let ok = true;
    for (const t of terms) {
      const m = termMatches(item.search, words, t);
      if (!m) {
        ok = false;
        break;
      }
      score += m;
    }
    if (!ok) continue;
    // a teljes kifejezés a magyar vagy a nemzetközi névben a legerősebb jel (pl. „box breathing” → Dobozlégzés)
    const phrase = terms.join(" ");
    const name = normalizeQuery(item.name);
    const intl = normalizeQuery(item.international);
    if (name.startsWith(phrase) || intl.startsWith(phrase)) score += 4;
    else if (name.includes(phrase) || intl.includes(phrase)) score += 2;
    else if (name.includes(terms[0])) score += 1;
    scored.push({ item, score });
  }
  return scored.sort((a, b) => b.score - a.score).map((s) => s.item);
}
