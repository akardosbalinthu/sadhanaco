"use client";

import { useActionState } from "react";
import { confirmEnroll, startEnroll, type EnrollState } from "./actions";
import { smallButton, smallInput, smallPrimary } from "../ui";

const initial: EnrollState = { status: "idle" };

export function Enroll() {
  const [state, action, pending] = useActionState(startEnroll, initial);
  if (state.status === "qr") {
    return (
      <div className="mt-6 space-y-4 text-sm">
        <p className="text-ink-soft">
          1. Olvasd be a QR-kódot a hitelesítő alkalmazásoddal (Google Authenticator, Microsoft Authenticator, 1Password stb.).
        </p>
        {/* A Supabase SVG adat-URL-t ad; nem külső kép. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={state.qr} alt="QR-kód a hitelesítő alkalmazáshoz" width={180} height={180} className="rounded-md bg-white p-2" />
        <p className="text-ink-soft">
          Ha nem tudod beolvasni, ezt a kulcsot írd be kézzel: <code className="break-all text-ink">{state.secret}</code>
        </p>
        <form action={confirmEnroll} className="flex flex-wrap items-end gap-3">
          <input type="hidden" name="factorId" value={state.factorId} />
          <label className="block">
            <span className="mb-1 block text-ink-soft">2. Az alkalmazás hatjegyű kódja</span>
            <input name="code" inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6} required className={smallInput} />
          </label>
          <button className={smallPrimary}>Bekapcsolom</button>
        </form>
      </div>
    );
  }
  return (
    <form action={action} className="mt-6">
      {state.status === "error" && <p className="mb-3 text-sm text-ink">{state.message}</p>}
      <button className={smallButton} disabled={pending}>
        {pending ? "Indítás…" : "Hitelesítő alkalmazás hozzáadása"}
      </button>
    </form>
  );
}
