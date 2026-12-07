import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Megszűnt oldalak (2026. november 25., docs/KONCEPCIO.md); végleg megszűntek, ezért tartós (308-as) átirányítás.
      { source: "/napi-kozlony", destination: "/", permanent: true },
      { source: "/tura-meghivo", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
