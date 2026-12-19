"use client";

import { useActionState } from "react";
import { buttonPrimary, linkClass } from "@/components/ornaments";
import { confirmHandRaise, type KeremState } from "./actions";

export function KeremForm({ token, label }: { token: string; label: string }) {
  const [state, action, pending] = useActionState(confirmHandRaise, { status: "idle" } as KeremState);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="t" value={token} />
      {state.status === "error" && (
        <p role="alert" className="text-sm text-alert">
          Most nem sikerült rögzíteni. Lehet, hogy már leiratkoztál a levelekről; ha újra kérnéd őket, iratkozz fel az{" "}
          <a href="/ingyenes" className={linkClass}>
            ingyenes alapozó oldalán
          </a>
          .
        </p>
      )}
      {state.status === "closed" && (
        <p role="alert" className="text-sm text-alert">
          Erre az alkalomra már nem lehet jelentkezni. A következő időpontokat az{" "}
          <a href="/elo-esemenyek" className={linkClass}>
            Élő események
          </a>{" "}
          oldalon találod.
        </p>
      )}
      <button type="submit" disabled={pending} className={buttonPrimary}>
        {pending ? "Egy pillanat…" : label}
      </button>
    </form>
  );
}
