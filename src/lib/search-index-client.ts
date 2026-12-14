"use client";

import type { KnowledgeItem } from "@/lib/knowledge-search";

/**
 * A kereső indexe (/api/kereses) a böngészőben, egyszer letöltve (audit, 5. kör): a fejléc keresője és a Tudástár keresője
 * közösen használja, és csak akkor töltődik le, amikor valaki keresni kezd. Így a Tudástár HTML-je nem hordozza a teljes indexet.
 */
let pending: Promise<KnowledgeItem[]> | null = null;

export function loadSearchIndex(): Promise<KnowledgeItem[]> {
  if (!pending) {
    pending = fetch("/api/kereses")
      .then((r) => (r.ok ? (r.json() as Promise<KnowledgeItem[]>) : Promise.reject(new Error(String(r.status)))))
      .catch((e) => {
        pending = null; // hiba után a következő próbálkozás újra letölti
        throw e;
      });
  }
  return pending;
}
