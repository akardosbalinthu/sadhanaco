"use client";

import { useEffect } from "react";
import { reloadOnChunkError } from "@/lib/chunk-reload";

/**
 * Végső hibaoldal: akkor jelenik meg, ha maga a keret (layout) nem tölthető be. Az üres
 * „Application error” képernyő helyett egyszerű, olvasható üzenet és újratöltés gomb.
 */
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    if (reloadOnChunkError(error)) return;
    console.error(error);
  }, [error]);
  return (
    <html lang="hu">
      <body style={{ margin: 0, background: "#FAF9F6", color: "#1F2421", fontFamily: "system-ui, sans-serif" }}>
        <main style={{ maxWidth: 560, margin: "0 auto", padding: "96px 24px" }}>
          <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 400, fontSize: 32, color: "#1C2520" }}>Valami nem sikerült.</h1>
          <p style={{ fontSize: 18, lineHeight: 1.6 }}>Az oldal betöltése közben hiba történt. Töltsd újra az oldalt, és minden a helyén lesz.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{ marginTop: 16, padding: "12px 24px", fontSize: 16, borderRadius: 999, border: 0, background: "#1C2520", color: "#FAF9F6", cursor: "pointer" }}
          >
            Újratöltöm az oldalt
          </button>
        </main>
      </body>
    </html>
  );
}
