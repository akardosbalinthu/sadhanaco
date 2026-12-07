"use client";

import { useActionState, useEffect, useState } from "react";
import { track } from "@/components/analytics";
import { buttonPrimary, inputClass } from "@/components/ornaments";
import { keepFields } from "@/lib/keep-fields";
import { formatHuf } from "@/lib/site";
import { OPEN_EVENING_FORM } from "@/lib/open-evening-form";
import { submitOpenEvening, type OpenEveningState } from "./google-form-actions";

const label = "mb-1.5 block text-sm text-ink";
const hint = "mt-1 block text-xs text-ink-soft";

/**
 * A Nyílt Est jelentkezési űrlapja: ugyanazok a kérdések, mint Bálint Google-űrlapján.
 * Elküldés után a Stripe fizetési oldalára visz; az űrlapba a jelentkezés a fizetés után kerül.
 */
export function OpenEveningForm({ eventId, price }: { eventId: string; price: number }) {
  const [state, action, pending] = useActionState(submitOpenEvening, { status: "idle" } as OpenEveningState);
  const [headcount, setHeadcount] = useState<string>("1 fő");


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

      <label className="block">
        <span className={label}>Teljes név</span>
        <input name="fullName" required minLength={2} maxLength={120} autoComplete="name" className={inputClass} />
      </label>

      <label className="block">
        <span className={label}>E-mail-cím</span>
        <input name="email" type="email" required autoComplete="email" className={inputClass} />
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

      <fieldset>
        <legend className={label}>Hány főre szeretnél regisztrálni?</legend>
        <div className="flex gap-6">
          {OPEN_EVENING_FORM.headcountOptions.map((o) => (
            <label key={o} className="flex items-center gap-2 text-ink-soft">
              <input
                type="radio"
                name="headcount"
                value={o}
                required
                checked={headcount === o}
                onChange={() => setHeadcount(o)}
                className="h-4 w-4 accent-forest"
              />
              {o}
            </label>
          ))}
        </div>
      </fieldset>

      {headcount === "2 fő" && (
        <label className="block">
          <span className={label}>Kísérő neve</span>
          <input name="companion" required minLength={2} maxLength={120} className={inputClass} />
          <span className={hint}>Kérlek, add meg a veled érkező személy nevét, hogy őt is felírhassam a résztvevők listájára.</span>
        </label>
      )}

      <label className="block">
        <span className={label}>
          A fizikai, mentális és érzelmi biztonságod a legfontosabb számomra. Van olyan meglévő egészségügyi állapotod,
          krónikus betegséged vagy friss sérülésed, amelyről fontos tudnom a gyakorlatok megkezdése előtt? (Ha nincs,
          kérlek, írd be: Nincs.)
        </span>
        <textarea name="health" required minLength={2} maxLength={1000} rows={3} className={inputClass} />
        <span className={hint}>Például asztma, szívpanaszok, pánikbetegség, friss műtét.</span>
      </label>

      <label className="flex items-start gap-3 rounded-lg bg-paper-deep/70 p-4 text-sm text-ink-soft">
        <input type="checkbox" name="confirm" required className="mt-1 h-4 w-4 shrink-0 accent-forest" />
        <span>
          <strong className="font-normal text-forest">Részvételi szándék megerősítése:</strong> {OPEN_EVENING_FORM.confirmText}
        </span>
      </label>

      <label className="flex items-start gap-3 text-sm text-ink-soft">
        <input type="checkbox" name="privacy" required className="mt-1 h-4 w-4 shrink-0 accent-forest" />
        <span>
          Elolvastam az{" "}
          <a href="/adatkezeles#nyilt-est" target="_blank" className="text-forest underline decoration-gold/60 underline-offset-4">
            adatkezelési tájékoztatót
          </a>
          , és kifejezetten hozzájárulok, hogy az egészségi állapotomra vonatkozó válaszomat a gyakorlás biztonságos
          vezetése érdekében kezeld.
        </span>
      </label>

      <label className="flex items-start gap-3 text-sm text-ink-soft">
        <input type="checkbox" name="terms" required className="mt-1 h-4 w-4 shrink-0 accent-forest" />
        <span>
          Elfogadom az{" "}
          <a href="/aszf#nyilt-est" target="_blank" className="text-forest underline decoration-gold/60 underline-offset-4">
            ÁSZF-et
          </a>
          , és tudomásul veszem, hogy a jegy meghatározott időpontra szóló szabadidős szolgáltatás, ezért elállási jog
          nem illet meg, és a részvételi díjat nem lehet visszakérni. A jegyem átadhatom valaki másnak. Ha az estet
          a szervező mondja le, a teljes díjat visszakapom.
        </span>
      </label>

      <p className="flex items-baseline justify-between border-t border-line pt-4 text-ink">
        <span>Fizetendő{headcount === "2 fő" ? " (2 jegy)" : ""}</span>
        <span className="font-serif text-2xl text-forest">{formatHuf(price * (headcount === "2 fő" ? 2 : 1))}</span>
      </p>

      {state.status === "error" && (
        <p role="alert" className="rounded-md border border-alert/40 px-4 py-3 text-sm text-alert">
          {state.message}
        </p>
      )}

      <button type="submit" disabled={pending} aria-busy={pending} className={`${buttonPrimary} w-full`}>
        {pending ? "Átirányítás a fizetéshez…" : "Tovább a fizetéshez"}
      </button>
    </form>
  );
}

/** A sikeres fizetés után egyszer méri a jelentkezést (a mérés csak a hozzájárulás szerint fut). */
export function TrackPaidRegistration() {
  useEffect(() => {
    const key = "nyilt-est-fizetve:" + location.pathname;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    track("nyilt-est-jelentkezes");
  }, []);
  return null;
}
