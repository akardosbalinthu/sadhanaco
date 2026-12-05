"use client";

import { useActionState } from "react";
import { Check } from "lucide-react";
import { buttonPrimary } from "@/components/ornaments";
import { unsubscribeIntro, type IntroUnsubState } from "../actions";

export function IntroUnsubscribeForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(unsubscribeIntro, { status: "idle" } as IntroUnsubState);
  if (state.status === "ok") {
    return (
      <div role="status" className="flex items-start gap-3 text-forest">
        <Check className="mt-1 h-5 w-5 shrink-0 text-gold-ink" strokeWidth={1.5} aria-hidden />
        <p className="leading-relaxed">Kész, a bevezetőből több levelet nem küldök. Köszönöm, hogy velem tartottál.</p>
      </div>
    );
  }
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="t" value={token} />
      {state.status === "error" && <p role="alert" className="text-sm text-alert">Ez a link nem érvényes, vagy már leiratkoztál.</p>}
      <button disabled={pending} className={buttonPrimary}>
        {pending ? "Egy pillanat…" : "Leiratkozom"}
      </button>
    </form>
  );
}
