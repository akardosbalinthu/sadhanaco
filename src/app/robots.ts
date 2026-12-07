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
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/tarsasag", "/fizetes", "/jelentkezes/", "/leiratkozas", "/egy-kedves-uzenet/megerosites"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
