import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

/**
 * A böngészők tartalombiztonsági (CSP) jelentései (biztonsági audit M-1, 2026. december 15.): a fő weboldal jelentő
 * módú szkriptszabályáról és az admin aldomain kikényszerített szabályáról. Csak a Vercel naplójába írunk rövid,
 * összefoglaló sort (adatbázisba nem), személyes adat nélkül: a letiltott forrás címéből csak a gazdanév marad.
 * Ezek alapján dönthető el, mikor kapcsolható élesre a fő weboldal szkriptszabálya.
 * Áradat ellen: legfeljebb 8 KB-os kérés, és azonos jelzés példányonként percenként legfeljebb egyszer kerül a naplóba.
 * 2026. december 19-től (2. kör) összevonva az adatbázisba is (`csp_reports`, admin › Rendszer), mert a Vercel Hobby
 * csomag a naplót csak egy óráig őrzi.
 */
const MAX_BYTES = 8192;
const seen = new Map<string, number>();

function hostOf(value: unknown): string {
  if (typeof value !== "string" || !value) return "-";
  if (!value.includes(":")) return value.slice(0, 40);
  try {
    return new URL(value).host || value.split(":")[0];
  } catch {
    return value.split(":")[0].slice(0, 40);
  }
}

function pathOf(value: unknown): string {
  if (typeof value !== "string") return "-";
  try {
    return new URL(value).pathname.slice(0, 120);
  } catch {
    return "-";
  }
}

type Report = Record<string, unknown>;

function reportsFrom(body: unknown): Report[] {
  // Régi formátum: { "csp-report": {...} }; Reporting API: [{ type: "csp-violation", body: {...} }]
  if (Array.isArray(body)) return body.map((r) => (r && typeof r === "object" ? ((r as Report).body as Report) : null)).filter(Boolean) as Report[];
  if (body && typeof body === "object" && "csp-report" in body) return [(body as Report)["csp-report"] as Report];
  return [];
}

export async function POST(req: NextRequest) {
  const done = new NextResponse(null, { status: 204 });
  const raw = await req.text().catch(() => "");
  if (!raw || raw.length > MAX_BYTES) return done;
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return done;
  }
  const minute = Math.floor(Date.now() / 60_000);
  if (seen.size > 2000) seen.clear();
  const rows: { p_directive: string; p_blocked: string; p_page: string; p_disposition: string }[] = [];
  for (const r of reportsFrom(body).slice(0, 5)) {
    if (!r) continue;
    const directive = String(r["effective-directive"] ?? r["effectiveDirective"] ?? r["violated-directive"] ?? "-").slice(0, 40);
    const blocked = hostOf(r["blocked-uri"] ?? r["blockedURL"]);
    const page = pathOf(r["document-uri"] ?? r["documentURL"]);
    const mode = String(r["disposition"] ?? "-").slice(0, 10);
    const key = `${directive}|${blocked}|${page}|${mode}`;
    if (seen.get(key) === minute) continue;
    seen.set(key, minute);
    console.warn(`CSP-jelentés: ${mode} ${directive} tiltott=${blocked} oldal=${page}`);
    rows.push({ p_directive: directive, p_blocked: blocked, p_page: page, p_disposition: mode });
  }
  if (rows.length) {
    try {
      const admin = createAdminClient();
      await Promise.all(rows.map((r) => admin.rpc("record_csp_report", r)));
    } catch {
      // A naplózás hibája nem számít: a böngészőnek mindig 204 megy.
    }
  }
  return done;
}
