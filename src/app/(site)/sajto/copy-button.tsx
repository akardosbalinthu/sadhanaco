"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Szöveg másolása a vágólapra (a sajtóoldal bemutatkozó szövegeihez). */
export function CopyButton({ text, label = "Másolás" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {
          /* a vágólap nem érhető el: a szöveg kijelölhető marad */
        }
      }}
      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-forest/30 px-3 text-sm text-forest transition-colors duration-500 hover:border-forest hover:bg-paper-deep"
      data-track="sajto-masolas"
    >
      {done ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
      <span aria-live="polite">{done ? "Kimásolva" : label}</span>
    </button>
  );
}
