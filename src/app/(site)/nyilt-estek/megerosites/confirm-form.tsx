"use client";

import { useActionState } from "react";
import { buttonPrimary, linkClass } from "@/components/ornaments";
import { confirmOpenEveningWaitlist, type WaitlistConfirmState } from "../actions";

/** A megerősítő gomb: a feliratkozás csak gombnyomásra erősödik meg, a link megnyitására nem. */
export function WaitlistConfirmForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(confirmOpenEveningWaitlist, { status: "idle" } as WaitlistConfirmState);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="t" value={token} />
      {state.status === "error" && (
        <p role="alert" className="text-sm text-alert">
          Most nem sikerült megerősíteni. Lehet, hogy a link lejárt; iratkozz fel újra az{" "}
          <a href="/elo-esemenyek" className={linkClass}>
            Élő események oldalán
          </a>
          .
        </p>
      )}
      <button type="submit" disabled={pending} className={buttonPrimary}>
        {pending ? "Egy pillanat…" : "Megerősítem, kérem az értesítést"}
      </button>
    </form>
  );
}
