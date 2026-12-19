import "server-only";

/**
 * Cloudflare Turnstile botvédelem (biztonsági audit H-1, H-2, H-4, 2026. december 15.).
 * Bekapcsol, ha a TURNSTILE_SECRET_KEY (szerver) és a NEXT_PUBLIC_TURNSTILE_SITE_KEY (űrlap) be van állítva.
 * Ha nincs beállítva, az ellenőrzés kimarad (a kéréskorlát ettől függetlenül véd); élesben ajánlott bekapcsolni.
 * Süti nélküli, a látogatót nem azonosítja; az adatkezelési tájékoztatóban szerepelnie kell.
 */
import { limitKey, withinLimits } from "@/lib/rate-limit";

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export const turnstileEnabled = () => Boolean(process.env.TURNSTILE_SECRET_KEY && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

/** A Turnstile-token ellenőrzése. A token egyszer használható; hiányzó vagy érvénytelen tokennél false. */
export async function verifyTurnstile(fd: FormData, ip: string, action?: string): Promise<boolean> {
  if (!turnstileEnabled()) return true;
  const token = fd.get("cf-turnstile-response");
  if (typeof token !== "string" || token.length < 10 || token.length > 4096) return false;
  try {
    const body = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY as string, response: token });
    if (ip && ip !== "ismeretlen") body.set("remoteip", ip);
    const res = await fetch(VERIFY_URL, { method: "POST", body, signal: AbortSignal.timeout(5000), cache: "no-store" });
    const data = (await res.json()) as { success?: boolean; action?: string; hostname?: string };
    if (!data.success) return false;
    if (action && data.action && data.action !== action) return false;
    return true;
  } catch (e) {
    // A Cloudflare elérhetetlensége ne állítsa le a jelentkezést, de ilyenkor szigorúbb korlát véd (rendszeraudit B-4):
    // IP-címenként 10 percenként 2, összesen 10 percenként 20 ellenőrizetlen beküldés mehet át.
    console.error("Turnstile-ellenőrzés nem sikerült, szigorított kéréskorláttal engedem tovább", e);
    return withinLimits([
      { bucket: "turnstile-kimaradas:ip", key: limitKey("ip", ip || "ismeretlen"), limit: 2, windowSeconds: 600 },
      { bucket: "turnstile-kimaradas:global", key: "osszes", limit: 20, windowSeconds: 600 },
    ]);
  }
}

export const BOT_CHECK_FAILED = "Nem sikerült ellenőrizni, hogy nem robot küldi az űrlapot. Kérlek, frissítsd az oldalt, és próbáld újra.";
