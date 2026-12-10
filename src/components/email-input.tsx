"use client";

import { useRef, useState, type InputHTMLAttributes } from "react";
import { suggestEmail } from "@/lib/email-typo";

/**
 * E-mail-mező elgépelés-javaslattal (2026. december 10.): ha a domain valószínűleg elgépelt („gmial.com”),
 * a mező alatt felajánlja a javítást. A címet magától soha nem írja át; a látogató egy kattintással elfogadja.
 */
export function EmailInput(props: Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  const ref = useRef<HTMLInputElement>(null);
  const [hint, setHint] = useState<string | null>(null);
  const id = props.id ?? `${props.name ?? "email"}-javaslat`;

  const accept = () => {
    const el = ref.current;
    if (!el || !hint) return;
    // a natív értékadás és az input esemény miatt a vezérelt (React state-es) mezők is frissülnek
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(el, hint);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    setHint(null);
    el.focus();
  };

  return (
    <>
      <input
        {...props}
        ref={ref}
        type="email"
        aria-describedby={hint ? `${id}-tipp` : props["aria-describedby"]}
        onBlur={(e) => {
          setHint(suggestEmail(e.currentTarget.value));
          props.onBlur?.(e);
        }}
        onChange={(e) => {
          if (hint) setHint(null);
          props.onChange?.(e);
        }}
      />
      {hint && (
        <span id={`${id}-tipp`} role="status" className="mt-1.5 block text-sm text-ink-soft">
          Erre gondoltál: <strong className="font-semibold text-forest">{hint}</strong>?{" "}
          <button type="button" onClick={accept} className="min-h-8 text-forest underline decoration-gold/60 underline-offset-4 hover:text-gold-ink">
            Igen, javítsd
          </button>
        </span>
      )}
    </>
  );
}
