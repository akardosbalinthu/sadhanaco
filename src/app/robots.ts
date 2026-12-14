import type { MetadataRoute } from "next";
import { resolvedSiteUrl } from "@/lib/site";

/**
 * A fő weboldal robots.txt-je. A résztvevői felület (aldomain) saját, mindent tiltó robots.txt-t ad.
 * A Vercel előnézeti telepítései semmit nem engednek indexelni, hogy ne keletkezzen másolat a keresőben.
 * (A nem szabványos „Host” sort a Google figyelmen kívül hagyja, ezért kikerült.)
 */
export default function robots(): MetadataRoute.Robots {
  const base = resolvedSiteUrl().replace(/\/$/, "");
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  const disallow = ["/api/", "/tarsasag", "/fizetes", "/jelentkezes/", "/leiratkozas", "/egy-kedves-uzenet/megerosites"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      // Az AI-keresők és -asszisztensek kifejezett engedélyt kapnak (audit, 2026. december 14.): a Tudástár forrásolt
      // tartalma így hivatkozható marad akkor is, ha a „*” szabály később szigorodik. Rövid leírás: /llms.txt.
      { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Google-Extended"], allow: "/", disallow },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
