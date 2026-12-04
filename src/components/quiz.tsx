"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { buttonPrimary, buttonSecondary, GildedCard } from "@/components/ornaments";
import { track } from "@/components/analytics";

export type QuizQuestion = {
  question: string;
  options: string[];
  /** A helyes válasz indexe az `options` tömbben. */
  correct: number;
  /** Rövid magyarázat, a kiértékelés után jelenik meg. */
  explanation: string;
};

/**
 * Feleletválasztós kvíz. Minden kérdésre egy helyes válasz van; beküldés után kérdésenként
 * megjelenik, mi volt a helyes válasz és miért. Semmit nem tárol, semmit nem küld el,
 * csak egy névtelen mérési eseményt (sikeres / sikertelen).
 */
export function Quiz({
  id,
  questions,
  passRatio = 0.8,
}: {
  id: string;
  questions: QuizQuestion[];
  passRatio?: number;
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);

  const total = questions.length;
  const needed = Math.ceil(total * passRatio);
  const score = answers.filter((a, i) => a === questions[i].correct).length;
  const passed = score >= needed;
  const allAnswered = answers.every((a) => a !== null);

  const choose = (q: number, o: number) => {
    if (submitted) return;
    setAnswers((prev) => prev.map((a, i) => (i === q ? o : a)));
  };

  const submit = () => {
    if (!allAnswered) return;
    setSubmitted(true);
    track(`kviz-${id}-${score >= needed ? "sikeres" : "sikertelen"}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const retry = () => {
    setAnswers(questions.map(() => null));
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-8">
      {submitted && (
        <GildedCard ornate className="text-center" >
          <div role="status" className="space-y-3">
            <p className="font-serif text-2xl text-forest">
              {passed ? "Gratulálok, sikerült!" : "Még nem sikerült, de semmi gond."}
            </p>
            <p className="text-lg text-ink">
              {score} / {total} helyes válasz ({Math.round((score / total) * 100)}%)
            </p>
            <p className="text-ink-soft">
              {passed
                ? "Jól érted a Jelenlét alapjait. Mehetsz tovább az integrációs programra."
                : `A sikeres vizsgához legalább ${needed} helyes válasz kell. Nézd meg alább a magyarázatokat, olvasd át újra a leckéket, és próbáld meg még egyszer.`}
            </p>
            {!passed && (
              <button type="button" onClick={retry} className={buttonPrimary}>
                Újrapróbálom
              </button>
            )}
          </div>
        </GildedCard>
      )}

      <ol className="space-y-6">
        {questions.map((q, qi) => {
          const chosen = answers[qi];
          const right = chosen === q.correct;
          return (
            <li key={qi}>
              <fieldset className="rounded-lg border border-line bg-paper p-5 sm:p-6">
                <legend className="sr-only">{`${qi + 1}. kérdés`}</legend>
                <p className="font-serif text-lg leading-snug text-forest">
                  <span className="text-gold">{qi + 1}.</span> {q.question}
                </p>
                <div className="mt-4 space-y-2.5">
                  {q.options.map((opt, oi) => {
                    const isChosen = chosen === oi;
                    const isCorrect = oi === q.correct;
                    let tone = "border-line hover:border-forest/40";
                    if (!submitted && isChosen) tone = "border-forest bg-paper-deep";
                    if (submitted && isCorrect) tone = "border-moss bg-moss/10";
                    if (submitted && isChosen && !isCorrect) tone = "border-red-700/50 bg-red-700/5";
                    return (
                      <label
                        key={oi}
                        className={`flex items-start gap-3 rounded-lg border px-4 py-3 transition-colors duration-500 ${tone} ${
                          submitted ? "cursor-default" : "cursor-pointer"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`q${qi}`}
                          checked={isChosen}
                          onChange={() => choose(qi, oi)}
                          disabled={submitted}
                          className="mt-1 accent-[var(--color-forest)]"
                        />
                        <span className="flex-1 leading-relaxed text-ink">{opt}</span>
                        {submitted && isCorrect && <Check className="mt-1 h-4 w-4 shrink-0 text-moss" aria-label="Helyes válasz" />}
                        {submitted && isChosen && !isCorrect && (
                          <X className="mt-1 h-4 w-4 shrink-0 text-red-700" aria-label="A te válaszod, nem helyes" />
                        )}
                      </label>
                    );
                  })}
                </div>
                {submitted && (
                  <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                    <span className={`font-medium ${right ? "text-moss" : "text-red-700"}`}>
                      {right ? "Helyes. " : "Nem egészen. "}
                    </span>
                    {q.explanation}
                  </p>
                )}
              </fieldset>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col items-center gap-3 text-center">
        {!submitted ? (
          <>
            <button type="button" onClick={submit} disabled={!allAnswered} className={buttonPrimary}>
              Kiértékelés
            </button>
            {!allAnswered && (
              <p className="text-sm text-ink-soft">
                Válaszolj mind a {total} kérdésre ({answers.filter((a) => a !== null).length} / {total} kész).
              </p>
            )}
          </>
        ) : (
          <button type="button" onClick={retry} className={buttonSecondary}>
            Újrakezdem a kvízt
          </button>
        )}
      </div>
    </div>
  );
}
