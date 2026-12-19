"use client";

import { EmailInput } from "@/components/email-input";
import { MARKETING_CONSENT_TEXT } from "@/lib/arm/consent";
import { Turnstile } from "@/components/turnstile";
import { useActionState, useEffect, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { track } from "@/components/analytics";
import { buttonPrimary, inputClass } from "@/components/ornaments";
import { keepFields } from "@/lib/keep-fields";
import { formatHuf } from "@/lib/site";
import { OPEN_EVENING_HEADCOUNTS } from "@/lib/open-evening-form";
import { submitOpenEvening, type OpenEveningState } from "./registration-actions";

const label = "mb-1.5 block text-sm text-ink";
const hint = "mt-1 block text-xs text-ink-soft";

/**
 * A Meditációs Est és az egynapos tréning jelentkezési űrlapja; a jelentkezés az adatbázisba kerül, és az admin felületen látszik.
 * Elküldés után a Stripe fizetési oldalára visz. A tréningre jelentkezésenként egy hely foglalható (`training`).
 */
export function OpenEveningForm({ eventId, price, training = false }: { eventId: string; price: number; training?: boolean }) {
  const [state, action, pending] = useActionState(submitOpenEvening, { status: "idle" } as OpenEveningState);
  const [headcount, setHeadcount] = useState<string>("1 fő");
  // Egészségi kérdés: a többség válasza „nincs”, ezért egy kattintással megválaszolható; szöveg csak „van” esetén kell (audit, 3. kör).
  const [healthStatus, setHealthStatus] = useState<"" | "nincs" | "van">("");


  if (state.status === "done") {
    return (
      <p role="status" className="leading-relaxed text-forest">
        {state.message}
      </p>
    );
  }

  return (
    <form onSubmit={keepFields(action)} className="space-y-5">
      <input type="hidden" name="eventId" value={eventId} />
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Weboldal
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Vezetéknév</span>
          <input name="lastName" required maxLength={60} autoComplete="family-name" className={inputClass} />
        </label>
        <label className="block">
          <span className={label}>Keresztnév</span>
          <input name="firstName" required maxLength={60} autoComplete="given-name" className={inputClass} />
        </label>
      </div>

      <label className="block">
        <span className={label}>E-mail-cím</span>
        <EmailInput name="email" required autoComplete="email" className={inputClass} />
        <span className={hint}>Ide küldöm a visszaigazolást és az esetleges utolsó információkat az esemény előtt.</span>
      </label>

      <label className="block">
        <span className={label}>Telefonszám (nem kötelező)</span>
        <input name="phone" type="tel" inputMode="tel" maxLength={30} autoComplete="tel" className={inputClass} />
        <span className={hint}>
          Csak arra az esetre, ha az utolsó pillanatban váratlan technikai vagy helyszíni változás történne, és gyorsan el
          kell érnem téged.
        </span>
      </label>

      {!training && (
      <fieldset>
        <legend className={label}>Hány főre jelentkezel?</legend>
        <div className="flex gap-6">
          {OPEN_EVENING_HEADCOUNTS.map((o) => (
            <label key={o} className="flex items-center gap-2 text-ink-soft">
              <input
                type="radio"
                name="headcount"
                value={o}
                required
                checked={headcount === o}
                onChange={() => setHeadcount(o)}
                className="h-5 w-5 accent-forest"
              />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
      )}

      {!training && headcount === "2 fő" && (
        <label className="block">
          <span className={label}>Kísérő neve</span>
          <input name="companion" required minLength={2} maxLength={120} className={inputClass} />
          <span className={hint}>Kérlek, add meg a veled érkező személy nevét, hogy őt is felírhassam a résztvevők listájára.</span>
        </label>
      )}

      <fieldset>
        <legend className={label}>
          Van olyan egészségi állapotod, krónikus betegséged vagy friss sérülésed, amelyről tudnom kell a gyakorlás előtt?
        </legend>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {(
            [
              ["nincs", "Nincs ilyen"],
              ["van", "Van, leírom"],
            ] as const
          ).map(([v, text]) => (
            <label key={v} className="flex min-h-11 items-center gap-2 text-ink-soft">
              <input
                type="radio"
                name="healthStatus"
                value={v}
                required
                checked={healthStatus === v}
                onChange={() => setHealthStatus(v)}
                className="h-5 w-5 accent-forest"
              />
              {text}
            </label>
          ))}
        </div>
        <span className={hint}>A fizikai, mentális és érzelmi biztonságod a legfontosabb számomra.</span>
      </fieldset>

      {healthStatus === "van" && (
        <label className="block">
          <span className={label}>Mit fontos tudnom?</span>
          <textarea name="health" required minLength={2} maxLength={1000} rows={3} className={inputClass} />
          <span className={hint}>Például asztma, szívpanaszok, pánikbetegség, friss műtét.</span>
        </label>
      )}

      {/* Az egészségi adat kezeléséhez külön, kifejezett hozzájárulás kell (GDPR 9. cikk (2) a)); csak akkor, ha leírja (audit, 3. kör). */}
      {healthStatus === "van" && (
        <label className="flex items-start gap-3 text-sm text-ink-soft">
          <input type="checkbox" name="healthConsent" required className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
          <span>
            Kifejezetten hozzájárulok, hogy az egészségi állapotomra vonatkozó válaszomat a gyakorlás biztonságos vezetése
            érdekében kezeld.
          </span>
        </label>
      )}

      <label className="flex items-start gap-3 text-sm text-ink-soft">
        <input type="checkbox" name="privacy" required className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
        <span>
          Elolvastam az{" "}
          <a href={training ? "/adatkezeles#kepzes" : "/adatkezeles#nyilt-est"} target="_blank" className="text-forest underline decoration-gold/60 underline-offset-4">
            adatkezelési tájékoztatót<span className="sr-only"> (új lapon nyílik)</span>
          </a>
          .
        </span>
      </label>

      <label className="flex items-start gap-3 text-sm text-ink-soft">
        <input type="checkbox" name="terms" required className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
        <span>
          Elfogadom az{" "}
          <a href={training ? "/aszf#kepzes" : "/aszf#nyilt-est"} target="_blank" className="text-forest underline decoration-gold/60 underline-offset-4">
            ÁSZF-et<span className="sr-only"> (új lapon nyílik)</span>
          </a>
          , és tudomásul veszem, hogy a jegy meghatározott időpontra szóló {training ? "" : "szabadidős "}szolgáltatás, ezért elállási jog nem
          illet meg.{" "}
          {/* Tréningnél elégedettségi garancia van (CLAUDE.md, 2026. december 10.), ezért ott a „nem kérhető vissza” mondat nem állhat (audit, 2026. december 12.). */}
          {training
            ? "Ha a Tréninggel nem vagyok elégedett, a Tréning végén jelezve visszakérhetem a teljes díjat. Ezen kívül a díj nem jár vissza, de a jegyem átadhatom valaki másnak."
            : "A részvételi díjat nem lehet visszakérni, de a jegyem átadhatom valaki másnak."}{" "}
          Ha {training ? "a Tréninget" : "az estet"} a szervező mondja le, a teljes díjat visszakapom.
        </span>
      </label>

      {/* Egységes hozzájárulás (2026. december 19.): nem kötelező, alapból nincs bejelölve. */}
      <label className="flex items-start gap-3 text-sm text-ink-soft">
        <input type="checkbox" name="marketing" className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
        <span>{MARKETING_CONSENT_TEXT} (Nem kötelező.)</span>
      </label>

      <p className="flex items-baseline justify-between border-t border-line pt-4 text-ink">
        <span>Fizetendő{!training && headcount === "2 fő" ? " (2 jegy)" : ""}</span>
        <span className="font-serif text-2xl text-forest">{formatHuf(price * (!training && headcount === "2 fő" ? 2 : 1))}</span>
      </p>

      {state.status === "error" && (
        <p role="alert" className="rounded-md border border-alert/40 px-4 py-3 text-sm text-alert">
          {state.message}
        </p>
      )}

      <Turnstile action="jelentkezes" resetKey={state} />
      <button type="submit" disabled={pending} aria-busy={pending} className={`${buttonPrimary} w-full`}>
        {pending ? "Átirányítás a fizetéshez…" : "Tovább a fizetéshez"}
      </button>
    </form>
  );
}

/** A sikeres fizetés után egyszer méri a jelentkezést (a mérés csak a hozzájárulás szerint fut). */
export function TrackPaidRegistration({ event = "nyilt-est-jelentkezes" }: { event?: string }) {
  useEffect(() => {
    const key = `${event}:` + location.pathname;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    track(event);
  }, [event]);
  return null;
}

/**
 * A Stripe-ről visszatérő `?fizetes=` paraméter kezelése a böngészőben (rendszeraudit, 2026. december 19.): így az esemény-
 * és a Tréning-oldal gyorsítótárból szolgálható ki, nem kell minden kérésnél újra elkészíteni. `<Suspense>` kell köré,
 * a tartaléka a `children` (a szerveren a jelentkezési rész készül el).
 */
export function PaymentOutcome({ success, children }: { success: ReactNode; children: ReactNode }) {
  const outcome = useSearchParams().get("fizetes");
  return <>{outcome === "sikeres" ? success : children}</>;
}

/** „A fizetés nem fejeződött be” jelzés a Stripe-ról megszakítva visszatérőnek. `<Suspense fallback={null}>` kell köré. */
export function PaymentCancelNotice() {
  if (useSearchParams().get("fizetes") !== "megszakitva") return null;
  return (
    <p role="status" className="mb-6 rounded-md border border-line px-4 py-3 text-sm text-ink-soft">
      A fizetés nem fejeződött be, ezért a helyed nincs lefoglalva. Ha szeretnél jönni, küldd el újra az űrlapot.
    </p>
  );
}
