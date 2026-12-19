import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { linkTarget, verifyToken } from "@/lib/arm/links";
import { loadArmEvent } from "@/lib/arm/events";
import { resolvedSiteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

/**
 * Link trigger (ARM 3.0): a levelek követett linkjei ide mutatnak. Rögzítjük a kattintást, a link érdeklődési tagjét
 * a feliratkozóhoz kötjük, majd továbbküldünk a célra. A cél a link kulcsából jön (nem a kérésből), így nyílt
 * átirányításra nem használható. Érvénytelen tokennél a főoldalra visz.
 *
 * Gyanús (valószínűleg gépi) kattintás: ismert robot-böngészőazonosító, HEAD kérés, vagy ugyanabból a levélből több
 * különböző link 3 másodpercen belül (a levelezők biztonsági szkennerei így nyitják meg a linkeket). Ilyenkor tag nem
 * rögzül, a látogató ugyanúgy továbbjut.
 */
const BOT_UA = /bot|crawl|spider|preview|scan|proofpoint|mimecast|barracuda|safelinks|urldefense|headless|python|curl|wget|go-http|java\//i;

async function handle(req: NextRequest, token: string, head: boolean) {
  const home = resolvedSiteUrl();
  const t = verifyToken(token);
  if (!t) return NextResponse.redirect(home, 302);
  const kind = t.k === "esemeny" && t.x ? (await loadArmEvent(t.x).catch(() => null))?.kind : undefined;
  const target = linkTarget(t.k, t.x, kind);
  if (!target) return NextResponse.redirect(home, 302);

  const ua = req.headers.get("user-agent") ?? "";
  const suspect = head || !ua || BOT_UA.test(ua);
  try {
    const admin = createAdminClient();
    const { data: counted } = await admin.rpc("arm_record_click", { p_subscriber: t.s, p_link: t.k, p_letter: t.l, p_suspect: suspect });
    if (counted === true && target.tag) {
      await admin.rpc("tag_subscriber", { p_subscriber: t.s, p_tag: target.tag, p_via: t.l });
    }
  } catch (e) {
    // A mérés hibája nem akaszthatja meg a továbbjutást.
    console.error("Link trigger", e);
  }
  const res = NextResponse.redirect(target.href, 302);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Referrer-Policy", "no-referrer");
  return res;
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  return handle(req, (await params).token, false);
}

export async function HEAD(req: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  return handle(req, (await params).token, true);
}
