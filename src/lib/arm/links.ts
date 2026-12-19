import "server-only";
import { COMMUNITY } from "@/lib/community";
import { resolvedSiteUrl } from "@/lib/site";
import { signCode, verifyCode } from "@/lib/signed-code";
import { trainingPath } from "@/lib/training-path";
import type { InterestTag } from "@/lib/arm/tags";

/**
 * Link trigger (ARM 3.0: „context + click = intent”). A levelekben minden mérni kívánt link a saját átirányítónkon megy
 * át: `/l/<token>`. A token aláírt (LINK_SIGNING_SECRET), és csak a feliratkozót, a link kulcsát és a levél azonosítóját
 * hordozza; a cél címét a kulcs alapján itt keressük ki, így nyílt átirányításra nem használható.
 *
 * A gombos jelentkezés (hand-raise) a `/kerem/<token>` oldalra visz: az oldal megnyitása még semmit nem rögzít, a gomb
 * megnyomása (POST) igen. A levelezők biztonsági szkennerei így nem tudnak a címzett nevében jelentkezni.
 */

const SCOPE = "arm-link";
const KEY_RE = /^[a-z0-9-]{1,40}$/;
const LETTER_RE = /^[a-z0-9:_-]{1,80}$/;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** A követett linkek céljai. A `tag` az érdeklődés jele, amelyet a (nem gyanús) kattintás rögzít. */
export const LINK_TARGETS = {
  alvas: { href: "/blog/nem-tudok-elaludni", tag: "int:alvas" },
  stressz: { href: "/blog/legzogyakorlatok-stressz-szorongas-ellen", tag: "int:stressz" },
  halado: { href: "/meditaciok", tag: "int:halado" },
  kezdo: { href: "/blog/hogyan-kezdj-el-meditalni", tag: "int:kezdo" },
  abbamarad: { href: "/tudastar/napi-osszeallitas", tag: "int:abbamarad" },
  "kronikus-stressz": { href: "/blog/kronikus-stressz-tunetei", tag: "int:stressz" },
  "meditacio-kezdes": { href: "/blog/hogyan-kezdj-el-meditalni" },
  "joga-otthon": { href: "/blog/joga-otthon-kezdoknek", tag: "int:mozgas" },
  tervezo: { href: "/asanak/tervezo", tag: "int:mozgas" },
  asanak: { href: "/asanak", tag: "int:mozgas" },
  legzestechnikak: { href: "/legzestechnikak" },
  meditaciok: { href: "/meditaciok" },
  tudastar: { href: "/tudastar" },
  terkep: { href: "/eletmod-terkep", tag: "int:eletmod" },
  rolam: { href: "/rolam" },
  est: { href: "/elo-esemenyek#nyilt-estek", tag: "int:est" },
  trening: { href: "/elo-esemenyek", tag: "int:trening" },
  upaya: { href: "/upaya-tarsasag", tag: "int:upaya" },
  skool: { href: COMMUNITY.skoolUrl ?? "/upaya-tarsasag#tagsag", tag: "int:upaya" },
  eco: { href: "https://ecokozosseg.hu" },
  /** Egy konkrét esemény oldala (a token `x` mezőjében az esemény azonosítója). */
  esemeny: { href: "/elo-esemenyek" },
} as const satisfies Record<string, { href: string; tag?: InterestTag }>;

export type LinkKey = keyof typeof LINK_TARGETS;

export type ArmToken = {
  /** A feliratkozó azonosítója. */
  s: string;
  /** A link vagy a gomb kulcsa. */
  k: string;
  /** A levél azonosítója (például sos2:e01, sub-alvas:2). */
  l: string;
  /** Kiegészítő azonosító (esemény). */
  x?: string;
};

const b64 = (s: string) => Buffer.from(s, "utf8").toString("base64url");
const unb64 = (s: string) => Buffer.from(s, "base64url").toString("utf8");

export function signToken(t: ArmToken): string {
  if (!UUID_RE.test(t.s) || !KEY_RE.test(t.k) || !LETTER_RE.test(t.l) || (t.x && !UUID_RE.test(t.x))) {
    throw new Error(`Érvénytelen linkadat: ${t.k} / ${t.l}`);
  }
  const payload = b64([t.s, t.k, t.l, t.x ?? ""].join("|"));
  return `${payload}.${signCode(SCOPE, payload)}`;
}

export function verifyToken(token: string): ArmToken | null {
  if (typeof token !== "string" || token.length > 400) return null;
  const dot = token.lastIndexOf(".");
  if (dot < 1) return null;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!verifyCode(SCOPE, payload, sig)) return null;
  const [s, k, l, x] = unb64(payload).split("|");
  if (!s || !k || !l || !UUID_RE.test(s) || !KEY_RE.test(k) || !LETTER_RE.test(l)) return null;
  if (x && !UUID_RE.test(x)) return null;
  return { s, k, l, ...(x ? { x } : {}) };
}

const site = () => resolvedSiteUrl().replace(/\/$/, "");

/** Követett link a levélbe. */
export const trackedUrl = (t: ArmToken & { k: LinkKey }) => `${site()}/l/${signToken(t)}`;

/** Gombos jelentkezés oldala a levélbe. */
export const keremUrl = (t: ArmToken) => `${site()}/kerem/${signToken(t)}`;

/** A link célja abszolút címként (az esemény oldala az `x` alapján). */
export function linkTarget(key: string, x?: string, kind?: "kepzes" | "nyilt_est"): { href: string; tag?: InterestTag } | null {
  if (!(key in LINK_TARGETS)) return null;
  const t = LINK_TARGETS[key as LinkKey] as { href: string; tag?: InterestTag };
  let href = t.href;
  if (key === "esemeny" && x) href = kind === "nyilt_est" ? `/nyilt-estek/${x}` : trainingPath(x);
  return { href: href.startsWith("http") ? href : `${site()}${href}`, tag: t.tag };
}
