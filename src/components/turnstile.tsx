"use client";

import { useEffect, useRef } from "react";

/**
 * Cloudflare Turnstile botvédelem az űrlapon (biztonsági audit, 2026. december 15.). A widget egy rejtett
 * `cf-turnstile-response` mezőt tesz az űrlapba, ezt a szerver ellenőrzi (`verifyTurnstile`). Ha nincs beállítva
 * NEXT_PUBLIC_TURNSTILE_SITE_KEY, nem jelenik meg semmi. A token egyszer használható: hibás beküldés után a
 * `resetKey` változása új tokent kér.
 */
type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let loading: Promise<void> | null = null;

function loadScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  loading ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    s.defer = true;
    s.onload = () => resolve();
    s.onerror = () => {
      loading = null;
      reject(new Error("A Turnstile nem töltődött be."));
    };
    document.head.appendChild(s);
  });
  return loading;
}

export function Turnstile({ action, resetKey }: { action: string; resetKey?: unknown }) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);

  useEffect(() => {
    if (!SITE_KEY || !box.current) return;
    let cancelled = false;
    loadScript()
      .then(() => {
        if (cancelled || !box.current || !window.turnstile || widget.current) return;
        widget.current = window.turnstile.render(box.current, {
          sitekey: SITE_KEY,
          action,
          appearance: "interaction-only",
          language: "hu",
          "response-field-name": "cf-turnstile-response",
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      if (widget.current && window.turnstile) window.turnstile.remove(widget.current);
      widget.current = null;
    };
  }, [action]);

  useEffect(() => {
    if (resetKey === undefined || !widget.current || !window.turnstile) return;
    window.turnstile.reset(widget.current);
  }, [resetKey]);

  if (!SITE_KEY) return null;
  return <div ref={box} className="mt-2 min-h-0" />;
}
