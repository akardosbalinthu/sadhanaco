"use client";

import { EmailInput } from "@/components/email-input";
import { MARKETING_CONSENT_TEXT } from "@/lib/arm/consent";
import { Turnstile } from "@/components/turnstile";
import { PathCtaView, SkoolLink } from "@/components/path-cta";
import { useActionState, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Mail } from "lucide-react";
import { track } from "@/components/analytics";
import { buttonPrimary, inputClass, linkClass } from "@/components/ornaments";
import { CompassPillars, CompassRadar } from "@/components/compass-view";
import { keepFields } from "@/lib/keep-fields";
import { INTRO } from "@/lib/intro";
import { INTRO_SUBSCRIBED_KEY } from "@/components/intro-signup";
import { decodeCompass, encodeCompass, PILLAR_BY_ID, QUESTIONS, scoreCompass, type PillarId } from "@/lib/lifestyle-compass";
import type { CompassLink } from "@/data/compass-links";
import { sendCompassResult, type CompassSendState } from "./actions";

const TOTAL = QUESTIONS.length;
const optionClass =
  "flex w-full items-start gap-3 rounded-lg border px-4 py-3.5 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-gold";

type Previous = { code: string; sig: string } | null;

export function Compass({ links, previous }: { links: Record<PillarId, CompassLink[]>; previous: Previous }) {
  const prevResult = useMemo(() => {
    const a = previous ? decodeCompass(previous.code) : null;
    return a ? scoreCompass(a) : null;
  }, [previous]);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const done = answers.length === TOTAL && step >= TOTAL;
  const result = useMemo(() => (done ? scoreCompass(answers) : null), [done, answers]);

  useEffect(() => {
    if (step === 1 && answers.length === 1) track("terkep-kezdes");
    if (done) {
      track(prevResult ? "terkep-visszameres" : "terkep-kitoltes");
      document.getElementById("terkep")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [done, step, answers.length, prevResult]);

  const choose = (i: number) => {
    setAnswers((a) => {
      const next = a.slice(0, step);
      next[step] = i;
      return next;
    });
    setStep((s) => s + 1);
  };
  const restart = () => {
    setAnswers([]);
    setStep(0);
  };

  if (result) {
    const weak = PILLAR_BY_ID[result.weakest];
    return (
      <section id="terkep" className="scroll-mt-28 space-y-12" aria-labelledby="eredmeny-cim">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <CompassRadar result={result} previous={prevResult} />
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Az eredményed</p>
            <h2 id="eredmeny-cim" className="mt-2 font-serif text-3xl leading-snug text-forest">
              {result.even
                ? `A hat pillér most egyforma szinten áll. Kezdd itt: ${weak.name.toLowerCase()}.`
                : `A legerősebb pontod: ${PILLAR_BY_ID[result.strongest].name.toLowerCase()}. A legtöbb lehetőség: ${weak.name.toLowerCase()}.`}
            </h2>
            {prevResult && (
              <p className="mt-4 leading-relaxed text-ink">
                Az átlagod {prevResult.average.toLocaleString("hu-HU")} volt, most {result.average.toLocaleString("hu-HU")}. Fél pontnál
                kisebb eltérést nem jelzek külön: egy önfelmérés ennyit a hangulattól is mozdulhat.
              </p>
            )}
            <p className="mt-4 leading-relaxed text-ink-soft">
              Ez pillanatkép arról, honnan indulsz, nem minősítés. A hat pillér összefügg: ha egyiken javítasz, az a többire is hat.
              Ezért elég egyetlen helyen elkezdeni.
            </p>
            <button type="button" onClick={restart} className={`${linkClass} mt-4 text-sm`}>
              Újra kitöltöm
            </button>
          </div>
        </div>

        <CompassPillars result={result} links={links} previous={prevResult} />

        <div className="rounded-lg border border-gold/50 bg-paper p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Ha továbblépnél: {weak.name.toLowerCase()}</p>
          <h3 className="mt-2 font-serif text-2xl text-forest">Élőben, velem</h3>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">
            Egy teljes napon személyesen, kis csoportban tanulod meg a légzés és a figyelem alapjait. Otthon a többi ingyenes
            eszközzel is folytathatod.
          </p>
          <PathCtaView
            className="mt-5"
            event="terkep"
            skoolNote={
              <>
                Ha inkább online, hétről hétre haladnál: <SkoolLink event="terkep">az Upāya Társaságban</SkoolLink>{" "}
                {weak.skool.title.toLowerCase()} is vár. {weak.skool.text}
              </>
            }
          />
        </div>

        <ResultGate code={encodeCompass(answers)} weakName={weak.name.toLowerCase()} previous={prevResult ? previous : null} />

        <p className="max-w-3xl text-sm leading-relaxed text-ink-soft">
          Az Életmód-térkép önfelmérés, nem orvosi vizsgálat, és nem helyettesíti az orvosi tanácsot. Ha egészségi panaszod van, vagy
          a szerekkel kapcsolatban segítségre van szükséged, fordulj a háziorvosodhoz.
        </p>
      </section>
    );
  }

  const q = QUESTIONS[step];
  return (
    <section id="terkep" className="mx-auto max-w-2xl scroll-mt-28" aria-live="polite">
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
      <fieldset>
        <legend className="font-serif text-2xl leading-snug text-forest sm:text-3xl">
          <span className="mb-2 block font-sans text-xs uppercase tracking-[0.18em] text-gold-ink">{PILLAR_BY_ID[q.pillar].name}</span>
          {q.text}
        </legend>
        {q.hint && <p className="mt-2 text-sm text-ink-soft">{q.hint}</p>}
        <div className="mt-6 space-y-3">
          {q.options.map((o, i) => {
            const on = answers[step] === i;
            return (
              <button
                key={o.label}
                type="button"
                aria-pressed={on}
                onClick={() => choose(i)}
                className={`${optionClass} ${on ? "border-forest bg-forest/5" : "border-line hover:border-gold"}`}
              >
                <span className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${on ? "border-forest bg-forest" : "border-ink-soft/50"}`} aria-hidden />
                <span className="text-[16px] text-ink">{o.label}</span>
              </button>
            );
          })}
        </div>
      </fieldset>
      {step === 0 && (
        <p className="mt-8 text-sm text-ink-soft">
          A válaszaidat a böngésződ dolgozza fel; nem tárolom őket. A kérdések az elmúlt hetekre vonatkoznak: a megszokott hetedet
          vedd alapul.
        </p>
      )}
    </section>
  );
}

const label = "mb-1.5 block text-sm text-ink";

/** A részletes eredmény kérése e-mailben, és ha kéri, feliratkozás a bevezetőre. */
function ResultGate({ code, weakName, previous }: { code: string; weakName: string; previous: Previous }) {
  const [state, action, pending] = useActionState(sendCompassResult, { status: "idle" } as CompassSendState);
  useEffect(() => {
    if (state.status !== "done") return;
    track("terkep-eredmeny-keres");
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
            <Mail className="h-3.5 w-3.5" aria-hidden /> A részletes eredmény
          </p>
          <h3 className="mt-3 font-serif text-3xl leading-snug text-forest">Kérd el e-mailben a teljes eredményed</h3>
          <ul className="mt-5 space-y-2 text-[15px] leading-relaxed text-ink-soft">
            <li>Pillérenként három konkrét lépés, a saját szintedhez igazítva</li>
            <li>Hétnapos terv napi egy apró lépéssel ahhoz a pillérhez, ahol most a legtöbbet nyerhetsz ({weakName})</li>
            <li>A kutatási háttér a forrásokkal együtt</li>
            <li>
              {previous ? "Az összevetés az előző kitöltéseddel, pillérenként" : "Egy link, amellyel négy hét múlva összevetheted, mi változott"}
            </li>
          </ul>
          <p className="mt-4 text-sm text-ink-soft">Díjmentes. A levélben egy link visz az eredményedhez, bármikor újra megnyithatod.</p>
        </div>

        {state.status === "done" ? (
          <div role="status" className="space-y-3 leading-relaxed text-forest">
            <p className="font-serif text-xl">Elküldtem az eredményed.</p>
            <p>
              Nézd meg a postafiókod{state.email ? ` (${state.email})` : ""}: a levélben egy gomb nyitja meg a részletes eredményt. Ha pár
              percen belül nem érkezik meg, nézd meg a Promóciók vagy a Spam mappát is.
            </p>
            {state.intro === "pending" && (
              <p>{INTRO.name}: külön levélben kérem, hogy erősítsd meg a feliratkozásod; utána rögtön indul az első nap.</p>
            )}
            {state.intro === "already" && <p>{INTRO.name}: erre a címre már jönnek a bevezető levelei.</p>}
            {state.intro === "letters" && <p>A leveleimhez még meg kell erősítened a címed: erről külön levelet küldtem.</p>}
            {state.intro === "failed" && (
              <p className="text-alert">A bevezetőre most nem sikerült feliratkoznod; később az oldal alján lévő űrlappal megpróbálhatod újra.</p>
            )}
          </div>
        ) : (
          <form onSubmit={keepFields(action)} className="space-y-4">
            <input type="hidden" name="code" value={code} />
            {previous && (
              <>
                <input type="hidden" name="prev" value={previous.code} />
                <input type="hidden" name="prevSig" value={previous.sig} />
              </>
            )}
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
                Két héten át naponta egy rövid levél, néhány perces gyakorlattal: előbb a test átmozgatása, aztán a nyugodt légzés,
                végül a meditáció alapjai. Bármikor leiratkozhatsz.
              </span>
            </label>
            <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
              <input name="marketing" type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
              <span>{MARKETING_CONSENT_TEXT}</span>
            </label>
            <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
              <input name="remind" type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
              <span>
                Négy hét múlva emlékeztess egyetlen levélben, hogy töltsem ki újra, és vessem össze az eredményt. Ehhez a válaszaim
                kódját az emlékeztető elküldéséig megőrizheted; utána törlöd.
              </span>
            </label>
            <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
              <input name="privacy" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
              <span>
                Elolvastam az{" "}
                <a href="/adatkezeles" className={linkClass} target="_blank" rel="noopener">
                  adatkezelési tájékoztatót
                </a>
                , és hozzájárulok, hogy az eredményt elküldd, a nevemet és az e-mail-címemet pedig megőrizd, hogy a térképpel
                kapcsolatban írhass nekem. A válaszaimat nem tárolod (kivéve, ha fent kérem az emlékeztetőt).
              </span>
            </label>
            {state.status === "error" && (
              <p role="alert" className="text-sm text-alert">
                {state.message}
              </p>
            )}
            <Turnstile action="eletmod_terkep" resetKey={state} />
            <button type="submit" disabled={pending} className={buttonPrimary}>
              {pending ? "Küldöm…" : "Kérem a részletes eredményt"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

