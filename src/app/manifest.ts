import type { MetadataRoute } from "next";

/** Webalkalmazás-leíró: a kezdőképernyőre tett oldal neve és ikonja (Upāya-logó). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Upāya Társaság · Kardos Bálint",
    short_name: "Upāya",
    start_url: "/",
    display: "browser",
    background_color: "#FAF9F6",
    theme_color: "#1C2520",
    icons: [
      { src: "/icons/upaya-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/upaya-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
