"use client";

import { EmailInput } from "@/components/email-input";
import { Turnstile } from "@/components/turnstile";
import { useActionState, useState } from "react";
import { usePathname } from "next/navigation";
import { buttonPrimary, inputClass, linkClass } from "@/components/ornaments";
import { keepFields } from "@/lib/keep-fields";
import { huDate, revisionFor } from "@/data/revisions";
import { sendEncyclopediaFeedback, type FeedbackState } from "@/app/(site)/tudastar/feedback-actions";

const label = "mb-1.5 block text-sm text-ink";

/**
 * Visszajelző űrlap a gyűjtemények aljára: vélemény, hiány, hiba vagy ötlet, Bálintnak e-mailben.
 * A `collection` a levél tárgyába kerül; az oldal címét a böngészőből veszi.
 */
export function EncyclopediaFeedback({ collection }: { collection: string }) {
  const pathname = usePathname();
  const [state, action, pending] = useActionState(sendEncyclopediaFeedback, { status: "idle" } as FeedbackState);
  const [email, setEmail] = useState("");

  return (
    <section aria-labelledby="visszajelzes" className="mt-20 max-w-3xl rounded-xl border border-line bg-paper-deep/40 p-5 sm:p-7">
      <h2 id="visszajelzes" className="font-serif text-2xl text-forest sm:text-3xl">
        Visszajelzés a tudástárról
      </h2>
      <p className="mt-2 leading-relaxed text-ink-soft">
        Hasznosnak találtad? Valami hiányzik, vagy hibát látsz? Írd meg nekem: minden üzenetet elolvasok, és szükség esetén javítok.
      </p>

      {state.status === "done" ? (
        <p role="status" className="mt-6 leading-relaxed text-forest">
          Köszönöm, megkaptam. Elolvasom, és ha szükséges, javítok.
        </p>
      ) : (
        <form onSubmit={keepFields(action)} className="mt-6 space-y-4">
          <input type="hidden" name="collection" value={collection} />
          <input type="hidden" name="path" value={pathname} />
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Weboldal
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <label className="block">
            <span className={label}>Az üzeneted (vélemény, hiány, hiba, ötlet)</span>
            <textarea name="message" required minLength={10} maxLength={4000} rows={5} className={inputClass} />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className={label}>Neved (nem kötelező)</span>
              <input name="name" maxLength={120} autoComplete="name" className={inputClass} />
            </label>
            <label className="block">
              <span className={label}>E-mail-címed, ha választ kérsz (nem kötelező)</span>
              <EmailInput
                name="email"
                maxLength={200}
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </label>
          </div>
          {email.trim() !== "" && (
            <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
              <input name="privacy" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
              <span>
                Elolvastam az{" "}
                <a href="/adatkezeles" className={linkClass} target="_blank" rel="noopener">
                  adatkezelési tájékoztatót
                </a>
                , és hozzájárulok, hogy az e-mail-címemen válaszolj.
              </span>
            </label>
          )}
          {state.status === "error" && (
            <p role="alert" className="text-sm text-alert">
              {state.message}
            </p>
          )}
          <Turnstile action="visszajelzes" resetKey={state} />
          <button type="submit" disabled={pending} className={buttonPrimary}>
            {pending ? "Küldöm…" : "Elküldöm"}
          </button>
        </form>
      )}
      <p className="mt-6 border-t border-line pt-4 text-sm leading-relaxed text-ink-soft">
        Utolsó tartalmi átdolgozás: {huDate(revisionFor(collection))} ·{" "}
        <a href="/tudastar/modszertan" className={linkClass}>
          Hogyan készülnek az adatlapok?
        </a>
      </p>
    </section>
  );
}
