"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Turnstile } from "@/components/turnstile";
import { EmailInput } from "@/components/email-input";
import { track } from "@/components/analytics";
import { buttonPrimary, inputClass, linkClass } from "@/components/ornaments";
import { keepFields } from "@/lib/keep-fields";
import { sendContactMessage, type ContactState } from "./actions";
import { CONTACT_TOPICS } from "./topics";

const label = "mb-1.5 block text-sm text-ink";

/** Az URL ?tema= értékei és a hozzájuk tartozó téma. */
const TOPIC_PRESETS: Record<string, (typeof CONTACT_TOPICS)[number]> = { sajto: "Együttműködés, sajtó" };

/** A kapcsolatfelvételi űrlap: név, e-mail-cím, téma, üzenet, adatkezelési hozzájárulás. */
export function ContactForm() {
  const [state, action, pending] = useActionState(sendContactMessage, { status: "idle" } as ContactState);
  useEffect(() => {
    if (state.status === "done" && state.email) track("kapcsolat-uzenet");
  }, [state]);
  // A ?tema=sajto link (Sajtó oldal) előre kiválasztja a témát; a kiválasztás után a látogató szabadon módosíthatja.
  const topicRef = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    const preset = TOPIC_PRESETS[new URLSearchParams(window.location.search).get("tema") ?? ""];
    if (preset && topicRef.current && !topicRef.current.value) topicRef.current.value = preset;
  }, []);

  // A kitöltés kezdete (robotszűrés): a szerver a túl gyorsan, emberi kitöltésnél gyorsabban beküldött üzenetet nem továbbítja.
  const [startedAt, setStartedAt] = useState("");
  useEffect(() => setStartedAt(String(Date.now())), []);

  if (state.status === "done") {
    return (
      <div role="status" className="space-y-3 leading-relaxed text-forest">
        <p className="font-serif text-2xl">Köszönöm, megkaptam az üzeneted.</p>
        <p className="text-ink-soft">
          Minden üzenetet én magam olvasok el, és válaszolok rá{state.email ? `, erre a címre: ${state.email}` : ""}. Ha nem találod
          a válaszom, nézd meg a Promóciók vagy a Spam mappát is.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={keepFields(action)} className="space-y-5">
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Weboldal
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="started" value={startedAt} />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Neved</span>
          <input name="name" required maxLength={120} autoComplete="name" className={inputClass} />
        </label>
        <label className="block">
          <span className={label}>E-mail-címed</span>
          <EmailInput name="email" required maxLength={200} autoComplete="email" className={inputClass} />
        </label>
      </div>
      <label className="block">
        <span className={label}>Miről szeretnél írni?</span>
        <select ref={topicRef} name="topic" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Válassz témát
          </option>
          {CONTACT_TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className={label}>Üzeneted</span>
        <textarea name="message" required minLength={10} maxLength={5000} rows={7} className={`${inputClass} resize-y`} />
      </label>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
        <input name="privacy" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
        <span>
          Elolvastam az{" "}
          <a href="/adatkezeles#kapcsolat" className={linkClass} target="_blank" rel="noopener">
            adatkezelési tájékoztatót
          </a>
          , és kérem, hogy a megadott címre válaszolj.
        </span>
      </label>
      {state.status === "error" && (
        <p role="alert" className="text-sm text-alert">
          {state.message}
        </p>
      )}
      <Turnstile action="kapcsolat" resetKey={state} />
      <button type="submit" disabled={pending} className={buttonPrimary}>
        {pending ? "Küldöm…" : "Elküldöm az üzenetem"}
      </button>
    </form>
  );
}
