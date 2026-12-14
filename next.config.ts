import type { NextConfig } from "next";

/**
 * Biztonsági fejlécek minden válaszra (2026. december 12., audit). A keretezés csak saját oldalon belül engedett
 * (az admin levélelőnézete srcdoc-os iframe), így más oldal nem ágyazhatja be a jelentkezési és a fizetési felületet.
 * A HSTS-t a Vercel adja. A script-CSP egyelőre csak jelentő módban fut (Content-Security-Policy-Report-Only, 2026. december 14.,
 * audit): a böngésző nem tilt le semmit, csak a konzolban jelez; ha a mérőkódok (GTM, Clarity, Meta Pixel) mellett sem jelez, élesíthető.
 */
const SECURITY_HEADERS = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(self)" },
  // Szkript-engedélyezőlista egyelőre csak jelentő módban (audit, 2026. december 14.): a böngésző nem tilt le semmit,
  // csak a konzolban jelzi az eltérést. Ha hetekig nincs váratlan jelzés, a „-Report-Only” utótag elhagyható.
  // Az 'unsafe-inline' a Next.js beágyazott adatszkriptjei és a témaváltó miatt kell (hosszabb távon nonce-szal váltható ki).
  {
    key: "Content-Security-Policy-Report-Only",
    value: [
      "script-src 'self' 'unsafe-inline'",
      "https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com",
      "https://www.clarity.ms https://*.clarity.ms https://connect.facebook.net https://va.vercel-scripts.com",
    ].join(" "),
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // A blog képfeltöltése szerveroldali művelettel megy (legfeljebb 5 MB-os kép, src/app/tarsasag/admin/blog/actions.ts).
  experimental: { serverActions: { bodySizeLimit: "6mb" } },
  async redirects() {
    return [
      // Megszűnt oldalak (2026. november 25., docs/KONCEPCIO.md); végleg megszűntek, ezért tartós (308-as) átirányítás.
      { source: "/napi-kozlony", destination: "/", permanent: true },
      { source: "/tura-meghivo", destination: "/", permanent: true },
      // A Nyílt Estek oldal Élő események lett (2026. december 10.); az egyes estek oldalai maradnak a /nyilt-estek/... alatt.
      { source: "/nyilt-estek", destination: "/elo-esemenyek", permanent: true },
      { source: "/mudrak", destination: "/tudastar", permanent: true },
      { source: "/mudrak/:slug", destination: "/tudastar", permanent: true },
      { source: "/legzestechnikak/kaki-mudra", destination: "/legzestechnikak", permanent: true },
      { source: "/legzestechnikak/bhudzsangini-mudra", destination: "/legzestechnikak", permanent: true },
      { source: "/legzestechnikak/maha-bandha", destination: "/legzestechnikak", permanent: true },
      { source: "/meditaciok/sambhavi-mudra", destination: "/meditaciok", permanent: true },
      // A sitemap 2026. december 12-ig hibás címen (/elo-esemenyek/kepzes/...) adta meg a tréningeket.
      { source: "/elo-esemenyek/kepzes/:id", destination: "/elo-esemenyek/trening/:id", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
