"use client";

import { useActionState } from "react";
import { buttonPrimary } from "@/components/ornaments";
import { verifyMfa, type MfaState } from "./actions";

const initial: MfaState = { status: "idle" };

export function MfaForm() {
  const [state, action, pending] = useActionState(verifyMfa, initial);
  return (
    <form action={action} className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-sm text-ink-soft">Hatjegyű kód</span>
        <input
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="\d{6}"
          maxLength={6}
          required
          autoFocus
          className="w-full rounded-md border border-line bg-paper-deep/60 px-3 py-2.5 text-center font-mono text-lg tracking-[0.4em] text-ink outline-none focus:border-gold"
        />
      </label>
      {state.status === "error" && <p className="text-sm text-ink">{state.message}</p>}
      <button type="submit" disabled={pending} className={`${buttonPrimary} w-full`}>
        {pending ? "Ellenőrzés…" : "Belépek"}
      </button>
    </form>
  );
}
