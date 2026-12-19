"use client";

import { useActionState } from "react";
import { gdprAction, type GdprState } from "./actions";
import { label, smallButton, smallInput, smallPrimary } from "../ui";

const initial: GdprState = { status: "idle" };

const SUMMARY_LABEL: Record<string, string> = {
  feliratkozas: "feliratkozás (címkékkel, sorozatokkal, levélküldésekkel)",
  est_ertesito: "Meditációs Est értesítő",
  eletmod_terkep: "Életmód-térkép kérés",
  aszanaterv: "ászanaterv-kérés",
  jelentkezes: "jelentkezés (álnevesítve)",
  nyilatkozat: "fizetési nyilatkozat (álnevesítve)",
  levelnaplo: "levélnapló-sor (álnevesítve)",
  stripe_esemeny: "Stripe-esemény tartalma",
  fiok: "régi tagi fiók",
};

function download(name: string, json: string) {
  const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

export function GdprForms() {
  const [state, action, pending] = useActionState(gdprAction, initial);
  return (
    <div className="space-y-8">
      {state.status === "error" && <p className="rounded-md border border-gold/40 bg-gold-soft/20 p-3 text-sm text-ink">{state.message}</p>}
      {state.status === "export" && (
        <div className="rounded-md border border-line p-4 text-sm">
          <p className="text-forest">Az adatok elkészültek ({state.email}).</p>
          <p className="mt-1 text-ink-soft">Töltsd le, és küldd el az érintettnek a saját e-mail-címére (30 napon belül).</p>
          <button type="button" className={`${smallPrimary} mt-3`} onClick={() => download(`adatkikeres-${new Date().toISOString().slice(0, 10)}.json`, state.json)}>
            Letöltés (JSON)
          </button>
        </div>
      )}
      {state.status === "forgotten" && (
        <div className="rounded-md border border-line p-4 text-sm">
          <p className="text-forest">A törlés megtörtént ({state.email}).</p>
          <ul className="mt-2 list-disc pl-5 text-ink-soft">
            {Object.entries(state.summary).map(([k, n]) => (
              <li key={k}>{SUMMARY_LABEL[k] ?? k}: {n}</li>
            ))}
          </ul>
          <p className="mt-2 text-ink-soft">
            Kézi teendő: ha fizetett, a Stripe-ban (Customers) is töröld az ügyfelet, ha nincs rá számviteli okból szükség; a Resendben nincs külön tárolt adat.
          </p>
        </div>
      )}

      <form action={action} className="space-y-3">
        <input type="hidden" name="mode" value="export" />
        <p className={label}>Adatkikérés (GDPR 15. cikk)</p>
        <div className="flex flex-wrap items-end gap-3">
          <input type="email" name="email" required placeholder="e-mail-cím" className={smallInput} />
          <button className={smallButton} disabled={pending}>Adatok összegyűjtése</button>
        </div>
      </form>

      <form action={action} className="space-y-3">
        <input type="hidden" name="mode" value="forget" />
        <p className={label}>Törlés (GDPR 17. cikk)</p>
        <p className="max-w-2xl text-sm text-ink-soft">
          Törli a feliratkozást, a sorozatokat, az értesítő- és eszközkéréseket, a visszajelzéseket; a jelentkezést, a fizetési
          nyilatkozatot és a levélnaplót álnevesíti. A számlatétel (név nélkül) a számviteli törvény miatt 8 évig megmarad.
          Visszavonhatatlan.
        </p>
        <div className="flex flex-wrap items-end gap-3">
          <input type="email" name="email" required placeholder="e-mail-cím" className={smallInput} />
          <input type="email" name="confirm" required placeholder="még egyszer, megerősítésként" className={smallInput} />
          <button className={smallButton} disabled={pending}>Végleges törlés</button>
        </div>
      </form>
    </div>
  );
}
