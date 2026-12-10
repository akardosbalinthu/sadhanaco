"use client";

import { useActionState } from "react";
import { EmailInput } from "@/components/email-input";
import { buttonPrimary, inputClass } from "@/components/ornaments";
import { keepFields } from "@/lib/keep-fields";
import { submitCompanyInquiry, type CompanyInquiryState } from "./company-actions";

const label = "mb-1.5 block text-sm text-ink";

/** Céges ajánlatkérő űrlap a „Bevezetés a Jelenlétbe” tréningre (ár nincs kiírva, ajánlatot küldök). */
export function CompanyInquiryForm() {
  const [state, action, pending] = useActionState(submitCompanyInquiry, { status: "idle" } as CompanyInquiryState);

  if (state.status === "done") {
    return (
      <div role="status" className="space-y-2 leading-relaxed">
        <p className="font-serif text-2xl text-forest">Köszönöm, megkaptam.</p>
        <p className="text-ink-soft">Néhány munkanapon belül válaszolok, és egyeztetjük a részleteket.</p>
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
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Cég neve</span>
          <input name="companyName" required maxLength={200} autoComplete="organization" className={inputClass} />
        </label>
        <label className="block">
          <span className={label}>Város</span>
          <input name="city" required maxLength={120} className={inputClass} />
        </label>
        <label className="block">
          <span className={label}>A cég mérete (fő, nagyjából)</span>
          <input name="companySize" type="number" min={1} required inputMode="numeric" className={inputClass} />
        </label>
        <label className="block">
          <span className={label}>Hányan vennének részt? (nem kötelező)</span>
          <input name="participants" type="number" min={1} inputMode="numeric" className={inputClass} />
        </label>
        <label className="block">
          <span className={label}>Neved</span>
          <input name="contactName" required maxLength={120} autoComplete="name" className={inputClass} />
        </label>
        <label className="block">
          <span className={label}>Beosztásod (nem kötelező)</span>
          <input name="contactRole" maxLength={120} autoComplete="organization-title" className={inputClass} />
        </label>
        <label className="block">
          <span className={label}>E-mail-cím</span>
          <EmailInput name="email" required autoComplete="email" className={inputClass} />
        </label>
        <label className="block">
          <span className={label}>Telefonszám (nem kötelező)</span>
          <input name="phone" type="tel" inputMode="tel" maxLength={40} autoComplete="tel" className={inputClass} />
        </label>
      </div>

      <fieldset>
        <legend className={label}>Hol tartsuk?</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {[
            ["nalunk", "Nálunk"],
            ["kulso", "Külső helyszínen"],
            ["online", "Online"],
          ].map(([v, t]) => (
            <label key={v} className="flex items-center gap-2 text-ink-soft">
              <input type="radio" name="location" value={v} required className="h-4 w-4 accent-forest" /> {t}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className={label}>Mikorra terveznétek?</span>
        <select name="timing" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Válassz
          </option>
          <option value="1_honapon_belul">1 hónapon belül</option>
          <option value="1_3_honap">1-3 hónapon belül</option>
          <option value="3_6_honap">3-6 hónapon belül</option>
          <option value="kesobb">Később</option>
          <option value="nem_tudom">Még nem tudom</option>
        </select>
      </label>

      <label className="block">
        <span className={label}>Mit szeretnétek elérni a csapattal?</span>
        <textarea name="goal" required minLength={3} maxLength={4000} rows={4} className={inputClass} />
      </label>

      <label className="flex items-start gap-3 text-sm text-ink-soft">
        <input type="checkbox" name="privacy" required className="mt-1 h-4 w-4 shrink-0 accent-forest" />
        <span>
          Elolvastam az{" "}
          <a href="/adatkezeles#ceges-ajanlat" target="_blank" className="text-forest underline decoration-gold/60 underline-offset-4">
            adatkezelési tájékoztatót
          </a>
          , és hozzájárulok, hogy a megadott adatokkal megkeress az ajánlattal.
        </span>
      </label>

      {state.status === "error" && (
        <p role="alert" className="rounded-md border border-alert/40 px-4 py-3 text-sm text-alert">
          {state.message}
        </p>
      )}

      <button type="submit" disabled={pending} aria-busy={pending} className={`${buttonPrimary} w-full`} data-umami-event="trening-ceges-ajanlatkeres">
        {pending ? "Küldés…" : "Ajánlatot kérek"}
      </button>
    </form>
  );
}
