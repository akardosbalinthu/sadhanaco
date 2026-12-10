import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A blog képfeltöltése szerveroldali művelettel megy (legfeljebb 5 MB-os kép, src/app/tarsasag/admin/blog/actions.ts).
  experimental: { serverActions: { bodySizeLimit: "6mb" } },
  async redirects() {
    return [
      // Megszűnt oldalak (2026. november 25., docs/KONCEPCIO.md); végleg megszűntek, ezért tartós (308-as) átirányítás.
      { source: "/napi-kozlony", destination: "/", permanent: true },
      { source: "/tura-meghivo", destination: "/", permanent: true },
      // A Nyílt Estek oldal Élő események lett (2026. december 10.); az egyes estek oldalai maradnak a /nyilt-estek/... alatt.
      { source: "/nyilt-estek", destination: "/elo-esemenyek", permanent: true },
    ];
  },
};

export default nextConfig;
