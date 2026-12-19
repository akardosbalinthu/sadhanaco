"use client";

import { EmailInput } from "@/components/email-input";
import { MARKETING_CONSENT_TEXT } from "@/lib/arm/consent";
import { Turnstile } from "@/components/turnstile";
import Link from "next/link";
import { useActionState, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Check, Lock } from "lucide-react";
import { track } from "@/components/analytics";
import { buttonPrimary, buttonSecondary, inputClass, linkClass } from "@/components/ornaments";
import { SafetyBox, SessionView } from "@/components/plan-view";
import { keepFields } from "@/lib/keep-fields";
import { INTRO } from "@/lib/intro";
import { INTRO_SUBSCRIBED_KEY } from "@/components/intro-signup";
import {
  AREA_OPTIONS, BLOCK_TEXT, FLAG_OPTIONS, FREQ_OPTIONS, GOAL_OPTIONS, LEVEL_OPTIONS, MOMENT_OPTIONS, PACE_OPTIONS, TIME_OPTIONS, type PlannerFlagId,
  buildPlan, encodeAnswers, type Answers, type PlanAsana,
} from "@/lib/asana-planner";
import { sendPlan, type PlanSendState } from "./actions";

type SingleKey = Exclude<keyof Answers, "flags">;
type Step = { key: SingleKey; question: string; options: { label: string; hint?: string }[] };

const STEPS: Step[] = [
  { key: "level", question: "Mennyi tapasztalatod van a jógában?", options: LEVEL_OPTIONS },
  { key: "time", question: "Mennyi időd van egy gyakorlásra?", options: TIME_OPTIONS.map((t) => ({ label: `${t} perc` })) },
  { key: "goal", question: "Mi most a legfontosabb célod?", options: GOAL_OPTIONS },
  { key: "area", question: "Melyik testtájra figyeljünk kiemelten?", options: AREA_OPTIONS },
  { key: "moment", question: "Mikor szoktál vagy szeretnél gyakorolni?", options: MOMENT_OPTIONS },
  { key: "pace", question: "Milyen tempó áll közelebb hozzád?", options: PACE_OPTIONS },
  { key: "freq", question: "Hetente hányszor tudsz gyakorolni?", options: FREQ_OPTIONS },
];
const TOTAL = STEPS.length + 1;

const optionClass =
  "flex w-full items-start gap-3 rounded-lg border px-4 py-3.5 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-gold";

export function Planner({ asanas, initial = {} }: { asanas: PlanAsana[]; initial?: Partial<Pick<Answers, SingleKey>> }) {
  const [step, setStep] = useState(0);
  const [partial, setPartial] = useState<Partial<Answers>>(initial);
  const [flags, setFlags] = useState<PlannerFlagId[]>([]);
  const [done, setDone] = useState(false);

  const answers = useMemo(() => (done ? ({ ...(partial as Omit<Answers, "flags">), flags } as Answers) : null), [done, partial, flags]);
  const plan = useMemo(() => (answers ? buildPlan(asanas, answers) : null), [asanas, answers]);

  useEffect(() => {
    if (done) {
      track("tervezo-kitoltes");
      document.getElementById("tervezo")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [done]);

  const choose = (key: SingleKey, v: number) => {
    setPartial((p) => ({ ...p, [key]: v }));
    setStep((s) => s + 1);
  };
  const toggleFlag = (id: PlannerFlagId) => setFlags((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  const restart = () => {
    setDone(false);
    setStep(0);
    setPartial(initial);
    setFlags([]);
  };

  if (done && plan && answers) {
    if (plan.blocked) {
      return (
        <section id="tervezo" className="mx-auto max-w-3xl scroll-mt-28 space-y-5 rounded-lg border border-line bg-paper p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-forest">{BLOCK_TEXT[plan.blockedBy ?? "varandossag"].title}</h2>
          {BLOCK_TEXT[plan.blockedBy ?? "varandossag"].paragraphs.map((t) => (
            <p key={t} className="leading-relaxed text-ink-soft">
              {t}
            </p>
          ))}
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={restart} className={buttonSecondary}>
              Újrakezdem
            </button>
            <Link prefetch={false} href="/asanak" className={buttonSecondary}>
              Vissza a gyűjteményhez
            </Link>
          </div>
        </section>
      );
    }
    const a = plan.sessions[0];
    return (
      <section id="tervezo" className="scroll-mt-28 space-y-10" aria-labelledby="terv-cim">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Az egyéni terved vázlata</p>
          <h2 id="terv-cim" className="mt-2 font-serif text-3xl leading-snug text-forest">
            {a.minutes} perces gyakorlás: {GOAL_OPTIONS[answers.goal].label.toLowerCase()}
          </h2>
          <ul className="mt-4 space-y-1 text-[15px] leading-relaxed text-ink-soft">
            {plan.summary.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <button type="button" onClick={restart} className={`${linkClass} mt-4 text-sm`}>
            Módosítom a válaszaimat
          </button>
        </div>

        <SafetyBox flags={answers.flags} />

        <div>
          <h3 className="mb-4 font-serif text-2xl text-forest">Az „A” gyakorlás sorrendje</h3>
          <SessionView session={a} locked />
        </div>

        <PlanGate code={encodeAnswers(answers)} sessions={plan.sessions.length} />
      </section>
    );
  }

  const isFlags = step === STEPS.length;
  const current = STEPS[step];
  return (
    <section id="tervezo" className="mx-auto max-w-2xl scroll-mt-28" aria-live="polite">
      <div className="mb-6 flex items-center justify-between gap-3 text-sm text-ink-soft">
        {step > 0 ? (
          <button type="button" onClick={() => setStep((s) => s - 1)} className="inline-flex min-h-10 items-center gap-1.5 text-forest hover:text-gold-ink">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Vissza
          </button>
        ) : (
          <span />
        )}
        <span>
          {step + 1}. kérdés a {TOTAL}-ből
        </span>
      </div>
      <div className="mb-8 h-1 overflow-hidden rounded-full bg-line" aria-hidden>
        <div className="h-full bg-forest transition-all duration-500" style={{ width: `${((step + 1) / TOTAL) * 100}%` }} />
      </div>

      {step === 0 && Object.keys(initial).length > 0 && (
        <p className="mb-6 rounded-lg border border-gold/40 bg-paper p-4 text-sm leading-relaxed text-ink-soft">
          Az Életmód-térkép eredményed alapján néhány választ előre bejelöltem. Mindegyiket megnézheted és módosíthatod.
        </p>
      )}
      {!isFlags ? (
        <fieldset>
          <legend className="font-serif text-2xl leading-snug text-forest sm:text-3xl">{current.question}</legend>
          <div className="mt-6 space-y-3">
            {current.options.map((o, i) => {
              const on = partial[current.key] === i;
              return (
                <button
                  key={o.label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(current.key, i)}
                  className={`${optionClass} ${on ? "border-forest bg-forest/5" : "border-line hover:border-gold"}`}
                >
                  <span className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${on ? "border-forest bg-forest" : "border-ink-soft/50"}`} aria-hidden />
                  <span>
                    <span className="block text-[16px] text-ink">{o.label}</span>
                    {o.hint && <span className="mt-0.5 block text-sm text-ink-soft">{o.hint}</span>}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      ) : (
        <fieldset>
          <legend className="font-serif text-2xl leading-snug text-forest sm:text-3xl">Van valami, amire figyelnem kell?</legend>
          <p className="mt-2 text-sm text-ink-soft">Többet is jelölhetsz. A megjelölt panaszokat terhelő helyzeteket kihagyom vagy módosítom. A válaszaidat csak a terv összeállításához használom, nem tárolom őket.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {FLAG_OPTIONS.map((f) => {
              const on = flags.includes(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleFlag(f.id)}
                  className={`${optionClass} ${on ? "border-forest bg-forest/5" : "border-line hover:border-gold"}`}
                >
                  <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${on ? "border-forest bg-forest text-paper" : "border-ink-soft/50"}`} aria-hidden>
                    {on && <Check className="h-3.5 w-3.5" />}
                  </span>
                  <span className="text-[16px] text-ink">{f.label}</span>
                </button>
              );
            })}
          </div>
          <button type="button" onClick={() => setDone(true)} className={`${buttonPrimary} mt-8`}>
            {flags.length ? "Elkészítem a tervem" : "Nincs ilyen, elkészítem a tervem"}
          </button>
        </fieldset>
      )}
    </section>
  );
}

const label = "mb-1.5 block text-sm text-ink";

/** A teljes terv kérése: e-mail-cím, és ha kéri, feliratkozás a bevezetőre. */
function PlanGate({ code, sessions }: { code: string; sessions: number }) {
  const [state, action, pending] = useActionState(sendPlan, { status: "idle" } as PlanSendState);
  useEffect(() => {
    if (state.status !== "done") return;
    track("tervezo-terv-keres");
    if (state.intro === "pending" || state.intro === "already") {
      track("bevezeto-feliratkozas");
      try {
        window.localStorage.setItem(INTRO_SUBSCRIBED_KEY, "1");
      } catch {
        /* privát mód */
      }
    }
  }, [state]);

  return (
    <div className="band py-12">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-gold-ink">
            <Lock className="h-3.5 w-3.5" aria-hidden /> A teljes terv
          </p>
          <h3 className="mt-3 font-serif text-3xl leading-snug text-forest">Kérd el a részletes tervet e-mailben</h3>
          <ul className="mt-5 space-y-2 text-[15px] leading-relaxed text-ink-soft">
            <li>
              {sessions === 3 ? "Három gyakorlás (A, B és egy pihenőnapi C)" : "Két váltakozó gyakorlás (A és B)"}, hogy ne unj bele, és
              több helyzetet kipróbálj
            </li>
            <li>Kitartási idő és légzésszám minden helyzethez</li>
            <li>A legfontosabb anatómiai tudnivalók helyzetenként, rajzzal</li>
            <li>Heti beosztás és négyhetes menetrend a fokozatos mélyítéshez</li>
          </ul>
          <p className="mt-4 text-sm text-ink-soft">Díjmentes. A levélben egy link visz a tervedhez, bármikor újra megnyithatod.</p>
        </div>

        {state.status === "done" ? (
          <div role="status" className="space-y-3 leading-relaxed text-forest">
            <p className="font-serif text-xl">Elküldtem a terved.</p>
            <p>
              Nézd meg a postafiókod{state.email ? ` (${state.email})` : ""}: a levélben egy gomb nyitja meg a teljes tervet. Ha pár
              percen belül nem érkezik meg, nézd meg a Promóciók vagy a Spam mappát is.
            </p>
            {state.intro === "pending" && (
              <p>
                {INTRO.name}: külön levélben kérem, hogy erősítsd meg a feliratkozásod; utána rögtön indul az első nap.
              </p>
            )}
            {state.intro === "already" && <p>{INTRO.name}: erre a címre már jönnek a bevezető levelei.</p>}
            {state.intro === "letters" && <p>A leveleimhez még meg kell erősítened a címed: erről külön levelet küldtem.</p>}
            {state.intro === "failed" && (
              <p className="text-alert">
                A bevezetőre most nem sikerült feliratkoznod; később az oldal alján lévő űrlappal megpróbálhatod újra.
              </p>
            )}
          </div>
        ) : (
          <form onSubmit={keepFields(action)} className="space-y-4">
            <input type="hidden" name="code" value={code} />
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Weboldal
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-[1fr_1.4fr]">
              <label className="block">
                <span className={label}>Keresztnév</span>
                <input name="firstName" required maxLength={60} autoComplete="given-name" className={inputClass} />
              </label>
              <label className="block">
                <span className={label}>E-mail-cím</span>
                <EmailInput name="email" required maxLength={200} autoComplete="email" className={inputClass} />
              </label>
            </div>
            <label className="flex items-start gap-3 rounded-lg border border-gold/40 bg-paper p-4 text-sm leading-relaxed text-ink-soft">
              <input name="intro" type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
              <span>
                <strong className="block font-serif text-base font-normal text-forest">
                  Ajándékba kérem {INTRO.name} című, {INTRO.days} napos ingyenes bevezetőt is
                </strong>
                Két héten át naponta egy rövid levél, néhány perces gyakorlattal: előbb a test átmozgatása, aztán a nyugodt
                légzés, végül a meditáció alapjai. Bármikor leiratkozhatsz.
              </span>
            </label>
            <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
              <input name="marketing" type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
              <span>{MARKETING_CONSENT_TEXT}</span>
            </label>
            <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
              <input name="privacy" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
              <span>
                Elolvastam az{" "}
                <a href="/adatkezeles" className={linkClass} target="_blank" rel="noopener">
                  adatkezelési tájékoztatót
                </a>
                , és hozzájárulok, hogy a tervet elküldd, a nevemet és az e-mail-címemet pedig megőrizd, hogy a tervvel
                kapcsolatban írhass nekem. A megjelölt panaszaimat nem tárolod.
              </span>
            </label>
            {state.status === "error" && (
              <p role="alert" className="text-sm text-alert">
                {state.message}
              </p>
            )}
            <Turnstile action="aszanaterv" resetKey={state} />
            <button type="submit" disabled={pending} className={buttonPrimary}>
              {pending ? "Küldöm…" : "Kérem a teljes tervet"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
