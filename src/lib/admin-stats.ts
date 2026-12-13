import "server-only";

/** Az admin statisztika közös része (2026. december 11.): időszak, a mérés válaszának típusai, címkék. */

const TZ = "Europe/Budapest";

export type Period = { from: string; to: string; prevFrom: string; prevTo: string; days: number; label: string; key: string };

/** Budapesti naptári nap → az adott nap kezdete (UTC ISO), óraátállítás-biztosan. */
function budapestDayStart(ymd: string): Date {
  const [y, m, d] = ymd.split("-").map(Number);
  const guess = Date.UTC(y, m - 1, d);
  const offset = (at: number) => {
    const p = Object.fromEntries(
      new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
        .formatToParts(new Date(at))
        .map((x) => [x.type, x.value]),
    );
    return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) - at;
  };
  let ts = guess - offset(guess);
  ts = guess - offset(ts);
  return new Date(ts);
}

export const budapestToday = () => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date());

function addDays(ymd: string, n: number) {
  const d = new Date(`${ymd}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export const PERIODS = [
  { key: "ma", label: "Ma" },
  { key: "7", label: "7 nap" },
  { key: "30", label: "30 nap" },
  { key: "90", label: "90 nap" },
  { key: "365", label: "12 hónap" },
] as const;

/** Időszak a keresési paraméterekből: ?n=7|30|90|365|ma, vagy ?tol=ÉÉÉÉ-HH-NN&ig=ÉÉÉÉ-HH-NN. Az előző, ugyanolyan hosszú időszak az összevetéshez. */
export function parsePeriod(sp: Record<string, string | string[] | undefined>): Period {
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const today = budapestToday();
  const ymd = /^\d{4}-\d{2}-\d{2}$/;
  let first: string;
  let last: string;
  let key = one(sp.n) || "30";
  const tol = one(sp.tol);
  const ig = one(sp.ig);
  if (ymd.test(tol) && ymd.test(ig) && tol <= ig) {
    first = tol;
    last = ig > today ? today : ig;
    key = "egyedi";
  } else if (key === "ma") {
    first = last = today;
  } else {
    const n = [7, 30, 90, 365].includes(Number(key)) ? Number(key) : 30;
    key = String(n);
    first = addDays(today, -(n - 1));
    last = today;
  }
  const days = Math.round((Date.parse(last) - Date.parse(first)) / 86_400_000) + 1;
  const from = budapestDayStart(first).toISOString();
  const to = budapestDayStart(addDays(last, 1)).toISOString();
  const prevFrom = budapestDayStart(addDays(first, -days)).toISOString();
  const fmt = (s: string) => new Intl.DateTimeFormat("hu-HU", { month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(`${s}T12:00:00Z`));
  return { from, to, prevFrom, prevTo: from, days, key, label: first === last ? fmt(first) : `${fmt(first)} és ${fmt(last)} között` };
}

/** A napok listája az időszakban (üres napokkal együtt), a grafikonhoz. */
export function daysOf(p: Period): string[] {
  const out: string[] = [];
  let d = new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(p.from));
  const last = new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(Date.parse(p.to) - 1));
  while (d <= last && out.length < 800) {
    out.push(d);
    d = addDays(d, 1);
  }
  return out;
}

export type KV = { k: string; n: number };
export type SiteStats = {
  totals: { views: number; visitors: number; sessions: number; bounce: number | null; avg_s: number | null; avg_scroll: number | null; pages_per_session: number | null };
  daily: { d: string; views: number; visitors: number; sessions: number }[];
  pages: { path: string; title: string | null; views: number; visitors: number; avg_s: number | null; avg_scroll: number | null; entries: number }[];
  entries: KV[];
  exits: KV[];
  referrers: KV[];
  ref_pages: KV[];
  campaigns: { source: string; medium: string; campaign: string; n: number }[];
  countries: KV[];
  devices: KV[];
  browsers: KV[];
  os: KV[];
  heat: { dow: number; h: number; n: number }[];
  scroll: { n: number; p25: number; p50: number; p75: number; p100: number };
  events: { name: string; n: number; visitors: number }[];
  event_labels: { name: string; label: string; n: number }[];
  not_found: KV[];
  vitals: { k: string; n: number; p75: number }[];
};

export const EMPTY_STATS: SiteStats = {
  totals: { views: 0, visitors: 0, sessions: 0, bounce: null, avg_s: null, avg_scroll: null, pages_per_session: null },
  daily: [],
  pages: [],
  entries: [],
  exits: [],
  referrers: [],
  ref_pages: [],
  campaigns: [],
  countries: [],
  devices: [],
  browsers: [],
  os: [],
  heat: [],
  scroll: { n: 0, p25: 0, p50: 0, p75: 0, p100: 0 },
  events: [],
  event_labels: [],
  not_found: [],
  vitals: [],
};

/** Az ismert események magyar neve (a többi a technikai nevével jelenik meg). */
export const EVENT_LABEL: Record<string, string> = {
  kimeno: "Kimenő link",
  kereses: "Keresés a Tudástárban",
  "404": "Nem létező oldal (404)",
  letoltes: "Letöltés",
  kapcsolat: "E-mail vagy telefon link",
  "bevezeto-feliratkozas": "Feliratkozás a bevezetőre",
  "nyilt-est-ertesites": "Meditációs Est értesítés kérése",
  "tervezo-kitoltes": "Ászanatervező kitöltése",
  "exit-popup-megjelenes": "Kilépési ablak megjelent",
  "exit-popup-bezaras": "Kilépési ablak bezárva",
};

export const eventLabel = (name: string) =>
  EVENT_LABEL[name] ??
  (name.startsWith("hol-kezdjem-") ? `Hol kezdjem? ${name.slice(12)}` : name.startsWith("kviz-") ? `Kvíz: ${name.slice(5)}` : name);

/** A forrás csoportja a hivatkozó domainből és a kampányból. */
export function channelOf(host: string): string {
  if (!host) return "Közvetlen vagy ismeretlen";
  if (/google\.|bing\.|duckduckgo\.|yahoo\.|ecosia\.|yandex\.|startpage\.|search\.brave/.test(host)) return "Keresők";
  if (/facebook\.|instagram\.|fb\.|t\.co$|twitter\.|x\.com$|linkedin\.|youtube\.|tiktok\.|pinterest\.|threads\.|reddit\./.test(host)) return "Közösségi oldalak";
  if (/skool\.com$/.test(host)) return "Skool";
  if (/mail\.|outlook\.|gmail\.|freemail\.|citromail\./.test(host)) return "E-mail";
  if (/chatgpt\.|openai\.|perplexity\.|claude\.ai|gemini\.|copilot\./.test(host)) return "MI-asszisztensek";
  return "Más weboldalak";
}

export const COUNTRY: Record<string, string> = {
  HU: "Magyarország", AT: "Ausztria", DE: "Németország", RO: "Románia", SK: "Szlovákia", RS: "Szerbia", UA: "Ukrajna",
  GB: "Egyesült Királyság", US: "Egyesült Államok", NL: "Hollandia", CH: "Svájc", IE: "Írország", SE: "Svédország",
  NO: "Norvégia", DK: "Dánia", FR: "Franciaország", IT: "Olaszország", ES: "Spanyolország", HR: "Horvátország",
  SI: "Szlovénia", CZ: "Csehország", PL: "Lengyelország", BE: "Belgium", CA: "Kanada", AU: "Ausztrália", FI: "Finnország",
};
export const countryName = (c: string) => (c ? COUNTRY[c] ?? c : "Ismeretlen");

export const fmtNum = (n: number | null | undefined) => (n == null ? "–" : new Intl.NumberFormat("hu-HU").format(n));

export function fmtDuration(s: number | null | undefined) {
  if (s == null || !Number.isFinite(s)) return "–";
  const m = Math.floor(s / 60);
  const r = Math.round(s % 60);
  return m ? `${m} p ${r} mp` : `${r} mp`;
}

/** Változás az előző időszakhoz képest (százalék), vagy null, ha nincs mihez mérni. */
export const change = (now: number | null | undefined, prev: number | null | undefined) =>
  now == null || prev == null || prev === 0 ? null : Math.round(((now - prev) / prev) * 100);
