"use client";

import { useActionState } from "react";
import { buttonPrimary, linkClass } from "@/components/ornaments";
import { confirmIntro, type IntroConfirmState } from "../actions";

/** A megerősítő gomb: a megerősítés csak gombnyomásra történik, a link megnyitására nem. */
export function IntroConfirmForm({ token, label = "Megerősítem, és kérem az első levelet" }: { token: string; label?: string }) {
  const [state, action, pending] = useActionState(confirmIntro, { status: "idle" } as IntroConfirmState);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="t" value={token} />
      {state.status === "error" && (
        <p role="alert" className="text-sm text-alert">
          Most nem sikerült megerősíteni. Lehet, hogy a link lejárt; próbáld újra, vagy iratkozz fel újra az{" "}
          <a href="/ingyenes" className={linkClass}>
            ingyenes alapozó oldalán
          </a>
          .
        </p>
      )}
      <button type="submit" disabled={pending} className={buttonPrimary}>
        {pending ? "Egy pillanat…" : label}
      </button>
    </form>
  );
}
