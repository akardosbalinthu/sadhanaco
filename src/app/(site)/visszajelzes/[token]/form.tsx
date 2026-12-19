"use client";

import { useActionState } from "react";
import { buttonPrimary } from "@/components/ornaments";
import { submitFeedback, type FeedbackState } from "./actions";

type Question = { key: string; question: string; low: string; high: string };
type Initial = { overall?: number | null; practice?: number | null; recommend?: number | null; liked?: string | null; improve?: string | null; testimonial?: string | null };

const field = "mt-2 w-full rounded-md border border-line bg-paper px-3 py-2 text-base text-ink focus:border-forest focus:outline-none";

export function FeedbackForm({
  token,
  scores,
  liked,
  improve,
  testimonialOptions,
  testimonialNote,
  initial,
}: {
  token: string;
  scores: Question[];
  liked: string;
  improve: string;
  testimonialOptions: readonly { value: string; label: string }[];
  testimonialNote: string;
  initial: Initial;
}) {
  const [state, action, pending] = useActionState(submitFeedback, { status: "idle" } as FeedbackState);

  if (state.status === "ok") {
    return (
      <div role="status" className="space-y-3">
        <p className="font-serif text-2xl text-forest">Köszönöm a visszajelzésed!</p>
        <p>Minden választ elolvasok, és a következő alkalmaknál figyelembe veszem. Ha később módosítanál rajta, a levélben kapott linkkel bármikor megteheted.</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-10">
      <input type="hidden" name="t" value={token} />
      {scores.map((q, n) => (
        <fieldset key={q.key}>
          <legend className="font-serif text-xl text-forest">
            {n + 1}. {q.question}
          </legend>
          <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-10">
            {Array.from({ length: 10 }, (_, i) => i + 1).map((v) => (
              <label key={v} className="cursor-pointer">
                <input
                  type="radio"
                  name={q.key}
                  value={v}
                  required
                  defaultChecked={initial[q.key as keyof Initial] === v}
                  className="peer sr-only"
                />
                <span className="flex min-h-11 items-center justify-center rounded-md border border-line text-base tabular-nums peer-checked:border-forest peer-checked:bg-forest peer-checked:text-paper peer-focus-visible:ring-2 peer-focus-visible:ring-forest">
                  {v}
                </span>
              </label>
            ))}
          </div>
          <p className="mt-2 flex justify-between gap-4 text-xs text-ink-soft">
            <span>1: {q.low}</span>
            <span className="text-right">10: {q.high}</span>
          </p>
        </fieldset>
      ))}

      <label className="block">
        <span className="font-serif text-xl text-forest">4. {liked}</span>
        <textarea name="liked" rows={4} maxLength={2000} defaultValue={initial.liked ?? ""} className={field} />
      </label>
      <label className="block">
        <span className="font-serif text-xl text-forest">5. {improve}</span>
        <textarea name="improve" rows={4} maxLength={2000} defaultValue={initial.improve ?? ""} className={field} />
      </label>

      <fieldset>
        <legend className="font-serif text-xl text-forest">Idézhetem a válaszaidat?</legend>
        <div className="mt-3 space-y-2">
          {testimonialOptions.map((o) => (
            <label key={o.value} className="flex min-h-11 cursor-pointer items-center gap-3">
              <input type="radio" name="testimonial" value={o.value} defaultChecked={(initial.testimonial ?? "nem") === o.value} />
              <span>{o.label}</span>
            </label>
          ))}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{testimonialNote}</p>
      </fieldset>

      {(state.status === "error" || state.status === "invalid" || state.status === "expired") && (
        <p role="alert" className="text-sm text-alert">
          {state.status === "error"
            ? state.message
            : state.status === "expired"
              ? "Ez a visszajelzési link már lejárt. Ha szeretnél írni, válaszolj nyugodtan a levelemre."
              : "Ez a link nem érvényes. Lehet, hogy sérülten érkezett; nyisd meg újra a levélből."}
        </p>
      )}
      <button type="submit" disabled={pending} className={buttonPrimary}>
        {pending ? "Egy pillanat…" : "Elküldöm a visszajelzést"}
      </button>
    </form>
  );
}
