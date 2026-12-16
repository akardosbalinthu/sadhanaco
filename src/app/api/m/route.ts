import { createHmac } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { parseUserAgent, isBot, cleanReferrer, campaignFrom, cleanPath } from "@/lib/site-metrics";
import { analyticsSalt } from "@/lib/server-secrets";
import { limitKey } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

/**
 * Sütimentes oldalmérés (2026. december 11.): oldalmegtekintés („v”), az oldalon töltött idő és görgetés („x”),
 * esemény („e”). Nem használ sütit és helyi tárolást; az IP-címet és a teljes böngészőazonosítót nem tároljuk,
 * csak egy naponta változó, titkos kulccsal képzett kivonatot (látogató), az országot és a böngésző típusát.
 */
type Payload =
  | { t: "v"; id: string; p: string; ti?: string; r?: string; q?: string }
  | { t: "x"; id: string; d: number; s: number }
  | { t: "e"; p: string; n: string; l?: string; v?: number };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EVENT_NAME = /^[a-z0-9][a-z0-9:_-]{0,59}$/i;

/**
 * Gyors előszűrés kiszolgálópéldányonként (audit, 2026. december 14.; biztonsági audit M-5, 2026. december 15.):
 * IP-címenként (nem látogatónként, mert a böngészőazonosító szabadon cserélhető) percenként legfeljebb 120 kérés jut
 * tovább. A minden példányra érvényes korlát az adatbázisban van: IP-címenként óránként 1500 kérés (`rate_limit_hit`),
 * látogatónként óránként 300 megtekintés és 600 esemény (`record_page_view`, `record_site_event`).
 */
const PER_MINUTE = 120;
const PER_IP_HOUR = 1500;
const recent = new Map<string, { minute: number; count: number }>();
function overLimit(key: string): boolean {
  const minute = Math.floor(Date.now() / 60000);
  if (recent.size > 5000) for (const [k, v] of recent) if (v.minute !== minute) recent.delete(k);
  const hit = recent.get(key);
  if (!hit || hit.minute !== minute) {
    recent.set(key, { minute, count: 1 });
    return false;
  }
  hit.count += 1;
  return hit.count > PER_MINUTE;
}

function requestIp(req: NextRequest) {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "";
}

function visitorId(ip: string, ua: string) {
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Budapest" }).format(new Date());
  return createHmac("sha256", `latogato:${analyticsSalt()}`).update(`${day}|${ip}|${ua}`).digest("base64url").slice(0, 16);
}

/**
 * Csak a saját oldalainkról jövő mérést fogadjuk (biztonsági audit M-5): a böngésző a `Sec-Fetch-Site` és az
 * `Origin` fejlécet nem engedi a weboldalnak meghamisítani. A fejléc nélküli (régi böngészős) kérés átmegy.
 */
function sameSite(req: NextRequest): boolean {
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "same-site") return false;
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.get("host")) return false;
    } catch {
      return false;
    }
  }
  return true;
}

export async function POST(req: NextRequest) {
  const ok = new NextResponse(null, { status: 204 });
  const ua = req.headers.get("user-agent") ?? "";
  if (!ua || isBot(ua) || !process.env.SUPABASE_SERVICE_ROLE_KEY || !sameSite(req)) return ok;

  let body: Payload;
  try {
    const raw = await req.text();
    if (raw.length > 4000) return ok;
    body = JSON.parse(raw);
  } catch {
    return ok;
  }

  const ip = requestIp(req);
  const ipKey = limitKey("ip", ip || "ismeretlen");
  if (overLimit(ipKey)) return ok;
  const visitor = visitorId(ip, ua);
  const db = createAdminClient();
  try {
    const { data: allowed, error: limitError } = await db.rpc("rate_limit_hit", {
      p_bucket: "meres:ip",
      p_key: ipKey,
      p_limit: PER_IP_HOUR,
      p_window_seconds: 3600,
    });
    // A korlát hiánya (például a migráció előtt) nem állítja le a mérést; a túllépés igen.
    if (!limitError && allowed === false) return ok;
    if (body.t === "v" && UUID.test(body.id)) {
      const path = cleanPath(body.p);
      if (!path) return ok;
      const ref = cleanReferrer(body.r, req.headers.get("host"));
      const utm = campaignFrom(body.q);
      const agent = parseUserAgent(ua);
      await db.rpc("record_page_view", {
        p_id: body.id,
        p_visitor: visitor,
        p_path: path,
        p_title: (body.ti ?? "").replace(/\s*[|·]\s*(Kardos Bálint|Upāya Társaság)[^|·]*$/, "").slice(0, 200) || null,
        p_ref_host: ref?.host ?? null,
        p_ref_path: ref?.path ?? null,
        p_utm_source: utm.source,
        p_utm_medium: utm.medium,
        p_utm_campaign: utm.campaign,
        p_country: (req.headers.get("x-vercel-ip-country") ?? "").slice(0, 2).toUpperCase() || null,
        p_device: agent.device,
        p_browser: agent.browser,
        p_os: agent.os,
      });
    } else if (body.t === "x" && UUID.test(body.id)) {
      await db.rpc("record_page_engagement", {
        p_id: body.id,
        p_visitor: visitor,
        p_duration_ms: Math.round(Number(body.d) || 0),
        p_scroll: Math.round(Number(body.s) || 0),
      });
    } else if (body.t === "e" && EVENT_NAME.test(body.n ?? "")) {
      const path = cleanPath(body.p);
      if (!path) return ok;
      const value = Number(body.v);
      await db.rpc("record_site_event", {
        p_visitor: visitor,
        p_path: path,
        p_name: body.n.toLowerCase(),
        p_label: typeof body.l === "string" && body.l ? body.l.slice(0, 300) : null,
        p_value: Number.isFinite(value) ? value : null,
      });
    }
  } catch {
    /* a mérés hibája soha nem jut el a látogatóhoz */
  }
  return ok;
}
