"use client";

import { EmailInput } from "@/components/email-input";
import { Turnstile } from "@/components/turnstile";
import { useActionState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/components/analytics";
import { buttonPrimary, inputClass, linkClass } from "@/components/ornaments";
import { keepFields } from "@/lib/keep-fields";
import { INTRO, INTRO_HIDDEN_PATHS } from "@/lib/intro";
import { subscribeIntro, type IntroState } from "@/app/(site)/bevezeto/actions";

const label = "mb-1.5 block text-sm text-ink";

/** Feliratkozás után ezt jegyezzük meg a böngészőben, hogy a kilépési ablak többé ne jelenjen meg. */
export const INTRO_SUBSCRIBED_KEY = "upaya-intro-subscribed";

/** A feliratkozási űrlap: keresztnév, e-mail-cím, hozzájárulás. */
export function IntroSignupForm({ source, onDone }: { source: string; onDone?: () => void }) {
  const [state, action, pending] = useActionState(subscribeIntro, { status: "idle" } as IntroState);
  useEffect(() => {
    if (state.status !== "done") return;
    if (!state.already) track("bevezeto-feliratkozas");
    try {
      window.localStorage.setItem(INTRO_SUBSCRIBED_KEY, "1");
    } catch {
      /* privát mód */
    }
    onDone?.();
  }, [state, onDone]);

  if (state.status === "done") {
    return (
      <div role="status" className="space-y-2 leading-relaxed text-forest">
        {state.already ? (
          <p>Erre a címre már jönnek a bevezető levelei. Ha egyet sem találsz, nézd meg a Promóciók vagy a Spam mappát is.</p>
        ) : (
          <>
            <p className="font-serif text-xl">Már csak egy lépés.</p>
            <p>
              Elküldtem egy megerősítő levelet{state.email ? ` erre a címre: ${state.email}` : ""}. Kattints a benne lévő gombra, és
              indul az első levél.
            </p>
            <p className="text-sm text-ink-soft">Ha pár percen belül nem érkezik meg, nézd meg a Promóciók vagy a Spam mappát is.</p>
          </>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={keepFields(action)} className="space-y-4">
      <input type="hidden" name="source" value={source} />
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
      <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
        <input name="privacy" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
        <span>
          Elolvastam az{" "}
          <a href="/adatkezeles" className={linkClass} target="_blank" rel="noopener">
            adatkezelési tájékoztatót
          </a>
          , és kérem a bevezető leveleit.
        </span>
      </label>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
        <input name="marketing" type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
        <span>
          A bevezető után is kérek leveleket az új Meditációs Estekről, Tréningekről, szakmai cikkekről, egyéb ingyenes
          anyagokról és az Upāya Társaságról.
        </span>
      </label>
      {state.status === "error" && (
        <p role="alert" className="text-sm text-alert">
          {state.message}
        </p>
      )}
      <Turnstile action="bevezeto" resetKey={state} />
      <button type="submit" disabled={pending} className={buttonPrimary} data-consent-avoid>
        {pending ? "Küldöm…" : "Kérem az ingyenes 14 napos bevezetőt"}
      </button>
    </form>
  );
}

/**
 * A feliratkozási szakasz minden oldal alján (a láblécnél), #bevezeto horgonnyal.
 * A főoldal nyitó részének egyik gombja ide visz.
 */
export function IntroSignupSection() {
  const pathname = usePathname();
  if (INTRO_HIDDEN_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"))) return null;
  return (
    <aside id={INTRO.anchor} aria-labelledby="bevezeto-cim" className="mx-auto mt-24 max-w-5xl scroll-mt-24 px-6">
      <div className="band py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Ingyenes alapozó</p>
            <h2 id="bevezeto-cim" className="mt-3 text-balance font-serif text-3xl leading-snug text-forest">
              {INTRO.name}: {`${INTRO.days}\u00a0nap, ${INTRO.days}\u00a0rövid lecke.`}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Ha még ismerkedsz a témával, kezdd itt. Két héten át minden reggel küldök egy rövid levelet, egy egyszerű, pár perces
              feladattal, a jóga sorrendjében: előbb a tested átmozgatása, aztán a nyugodt, lassú légzés, végül a meditáció alapjai.
              Mindegyikhez elmondom, mit mond róla az életmódorvoslás.
            </p>
            <p className="mt-4 text-sm text-ink-soft">Díjmentes, és bármikor leiratkozhatsz.</p>
          </div>
          <IntroSignupForm source={`${pathname}#${INTRO.anchor}`} />
        </div>
      </div>
    </aside>
  );
}
