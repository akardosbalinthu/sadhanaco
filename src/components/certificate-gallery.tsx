"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useModalFocus } from "@/lib/use-modal-focus";

export type Certificate = { src: string; alt: string; label: string; w: number; h: number };

/**
 * Oklevél-előnézetek: kattintásra (mobilon is) az oldalon belül, teljes képernyőn nyílnak meg.
 * Bezárás: bárhová koppintva (a képre is), a bezárás gombbal vagy az Esc billentyűvel.
 */
export function CertificateGallery({ items }: { items: Certificate[] }) {
  const [open, setOpen] = useState<Certificate | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const panel = useRef<HTMLDivElement>(null);
  useModalFocus(open !== null, panel);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        {items.map((c) => (
          <button
            key={c.src}
            type="button"
            onClick={() => setOpen(c)}
            className="group block w-[calc(50%-0.375rem)] text-left"
            aria-label={`${c.label}: megnyitás nagyban`}
          >
            <Image
              src={c.src}
              alt={c.alt}
              width={c.w}
              height={c.h}
              sizes="(min-width: 1024px) 220px, 45vw"
              className="w-full rounded-md border border-line transition-colors duration-500 group-hover:border-gold/60"
            />
            <span className="mt-1.5 block text-xs text-ink-soft">{c.label}</span>
          </button>
        ))}
      </div>

      {open && (
        <div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label={open.label}
          onClick={close}
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Bezárás"
            className="absolute right-4 top-4 rounded-full border border-paper/30 p-3 text-paper transition-colors duration-300 hover:border-paper/70"
          >
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden />
          </button>
          <figure className="max-h-full max-w-5xl">
            <Image
              src={open.src}
              alt={open.alt}
              width={open.w}
              height={open.h}
              sizes="100vw"
              className="h-auto max-h-[80vh] w-auto max-w-full rounded-md"
            />
            <figcaption className="mt-3 text-center text-sm text-paper/80">{open.label}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
