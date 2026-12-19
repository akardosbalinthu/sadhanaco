"use client";

import { EmailInput } from "@/components/email-input";
import { Turnstile } from "@/components/turnstile";
import { useActionState } from "react";
import { Check } from "lucide-react";
import { track } from "@/components/analytics";
import { buttonPrimary, inputClass, linkClass } from "@/components/ornaments";
import { keepFields } from "@/lib/keep-fields";
import { joinOpenEveningWaitlist, type WaitlistState } from "./actions";
import { useEffect } from "react";

const label = "mb-1.5 block text-sm text-ink";

/** Értesítéskérés új Meditációs Estről: keresztnév, e-mail-cím, hozzájárulás. */
export function OpenEveningWaitlistForm({ source }: { source: string }) {
  const [state, action, pending] = useActionState(joinOpenEveningWaitlist, { status: "idle" } as WaitlistState);
  useEffect(() => {
    if (state.status === "done" && !state.already) track("nyilt-est-ertesites");
  }, [state]);

  if (state.status === "done") {
    return (
      <div role="status" className="flex items-start gap-3 leading-relaxed text-forest">
        <Check className="mt-1 h-5 w-5 shrink-0 text-gold-ink" strokeWidth={1.5} aria-hidden />
        <p>
          {state.already
            ? "Ez a cím már a listán van. Amint kiírok egy új estet, szólok."
            : "Köszönöm! Küldtem egy levelet a megadott címre. Kattints benne a megerősítő gombra, és onnantól szólok, amikor új Meditációs Estet írok ki."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={keepFields(action)} className="space-y-4">
      <input type="hidden" name="source" value={source} />
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Weboldal
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-[1fr_1.4fr]">
        <label className="block">
          <span className={label}>Keresztnév</span>
          <input name="firstName" required maxLength={60} autoComplete="given-name" className={inputClass} />
        </label>
        <label className="block">
          <span className={label}>E-mail-cím</span>
          <EmailInput name="email" required maxLength={200} autoComplete="email" className={inputClass} />
        </label>
      </div>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
        <input name="privacy" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
        <span>
          Elolvastam az{" "}
          <a href="/adatkezeles" className={linkClass} target="_blank" rel="noopener">
            adatkezelési tájékoztatót
          </a>
          , és kérem, hogy értesíts az új Meditációs Estekről, és időnként írj a Tréningekről, szakmai cikkekről, egyéb
          ingyenes anyagokról és az Upāya Társaságról is. Bármikor leiratkozhatok.
        </span>
      </label>
      {state.status === "error" && (
        <p role="alert" className="text-sm text-alert">
          {state.message}
        </p>
      )}
      <Turnstile action="ertesitesi_lista" resetKey={state} />
      <button type="submit" disabled={pending} className={buttonPrimary}>
        {pending ? "Küldöm…" : "Kérem az értesítést"}
      </button>
    </form>
  );
}
