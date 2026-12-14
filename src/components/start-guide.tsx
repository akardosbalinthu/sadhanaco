"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { track } from "@/components/analytics";
import { INTRO } from "@/lib/intro";

/**
 * „Hol kezdjem?” útválasztó (2026. december 10.): két kérdés, egy fő ajánlás, mellette élő alkalmak (tréning, Meditációs Est).
 * Determinisztikus, adat nélkül; csak kezdőknek is biztonságos (alap óvatosságú) adatlapra visz.
 */
type Need = "megnyugvas" | "alvas" | "mozgas" | "attekintes" | "meditacio" | "kozosseg";
type Time = "rovid" | "kozepes" | "hosszu";

const NEEDS: { id: Need; label: string }[] = [
  { id: "megnyugvas", label: "Gyorsan meg szeretnék nyugodni" },
  { id: "alvas", label: "Jobban szeretnék aludni" },
  { id: "mozgas", label: "Át szeretném mozgatni a testem" },
  { id: "meditacio", label: "Meditálni szeretnék tanulni" },
  { id: "attekintes", label: "Átfogó képet szeretnék az életmódomról" },
  { id: "kozosseg", label: "Másokkal együtt gyakorolnék" },
];
const TIMES: { id: Time; label: string }[] = [
  { id: "rovid", label: "Pár percem van" },
  { id: "kozepes", label: "Nagyjából negyedórám van" },
  { id: "hosszu", label: "Szánnék rá rendszeresen időt" },
];

type Also = { href: string; label: string };
type Pick = { title: string; text: string; href: string; cta: string; also: Also[] };

/** A másodlagos ajánlás mindig élő alkalom (2026. december 12., Bálint kérése): tréning, Meditációs Est; a Skool csak harmadik. */
const TRAINING: Also = { href: "/elo-esemenyek#trening", label: "Személyesen tanulnád meg? Egynapos élő Tréning" };
const EVENING: Also = { href: "/elo-esemenyek#nyilt-estek", label: "Vagy gyere el egy Meditációs Estre" };
const LIVE = [TRAINING, EVENING];

function recommend(need: Need, time: Time): Pick {
  switch (need) {
    case "megnyugvas":
      return time === "rovid"
        ? {
            title: "Fiziológiás sóhaj",
            text: "Két belégzés orron át, egy hosszú kilégzés szájon át. Egy-két perc alatt érezhetően oldja a feszültséget; az adatlapon a kutatási hátteret és az ütemezőt is megtalálod.",
            href: "/legzestechnikak/fiziologias-sohaj",
            cta: "Megnézem a technikát",
            also: LIVE,
          }
        : {
            title: "Koherens légzés ütemezővel",
            text: "Percenként nagyjából hat lassú, egyenletes légzés. A legjobban kutatott nyugtató légzésminták egyike; az adatlapon az ütemező végigvezet rajta 5 vagy 10 percig.",
            href: "/legzestechnikak/koherens-legzes",
            cta: "Elindítom az ütemezőt",
            also: LIVE,
          };
    case "alvas":
      return time === "rovid"
        ? {
            title: "Megnyújtott kilégzés",
            text: "Ha a kilégzés hosszabb a belégzésnél, a szívverés lassul, és a test a pihenés felé billen. Lefekvés előtt, akár az ágyban is végezheted.",
            href: "/legzestechnikak/megnyujtott-kilegzes",
            cta: "Megnézem a technikát",
            also: LIVE,
          }
        : {
            title: "Esti levezető ászanasorozat",
            text: "Nyolc kérdés után összeállítom a talajon végzett, csendesítő helyzetekből álló esti gyakorlásodat, az alvás céljával előre kitöltve.",
            href: "/asanak/tervezo?cel=5&napszak=2",
            cta: "Összeállítom az esti gyakorlásom",
            also: LIVE,
          };
    case "mozgas":
      return {
        title: "Ászana-gyakorlástervező",
        text: "Nyolc rövid kérdés a szintedről, az idődről és a célodról, és kapsz egy egyéni ászanasorozatot rajzokkal, kitartási időkkel.",
        href: "/asanak/tervezo",
        cta: "Összeállítom a gyakorlásom",
        also: LIVE,
      };
    case "meditacio":
      return time === "hosszu"
        ? {
            title: "Bevezetés a Jelenlétbe: egynapos élő Tréning",
            text: "Egy teljes napon személyesen, kis csoportban tanulod meg a meditáció és a légzés alapjait, azonnali visszajelzéssel. Nem kell hozzá tapasztalat.",
            href: "/elo-esemenyek#trening",
            cta: "Megnézem a Bevezető Tréninget",
            also: [EVENING, { href: "/ingyenes", label: `Otthon kezdenéd? ${INTRO.days} napos ingyenes bevezető` }],
          }
        : {
            title: "Háromperces légzőtér",
            text: "Három rövid lépés: rápillantás arra, ami most jelen van, a figyelem összegyűjtése a légzésen, majd kitágítása az egész testre. Napközben, egy feszült pillanatban is elfér; az adatlapon a kutatási hátteret és a biztonsági tudnivalókat is megtalálod.",
            href: "/meditaciok/haromperces-legzoter",
            cta: "Megnézem a gyakorlatot",
            also: [...LIVE, { href: "/meditaciok", label: "Vagy válassz a Meditációk Gyűjteményéből" }],
          };
    case "attekintes":
      return {
        title: "Életmód-térkép",
        text: "Tizennégy kérdés az életmódorvoslás hat pillére mentén, három perc alatt. Rögtön látod, hol állsz, és mivel érdemes kezdened.",
        href: "/eletmod-terkep",
        cta: "Kitöltöm a térképet",
        also: LIVE,
      };
    case "kozosseg":
      return {
        title: "Meditációs Est Budapesten",
        text: "Havonta egy este kis csoportban, vezetett légzéssel és meditációval. Nem kell hozzá tapasztalat.",
        href: "/elo-esemenyek#nyilt-estek",
        cta: "Megnézem az időpontokat",
        also: [
          { href: "/elo-esemenyek#trening", label: "Egy teljes nap velem: egynapos élő Tréning" },
          { href: "/upaya-tarsasag", label: "Online, hétről hétre: az Upāya Társaság" },
        ],
      };
  }
}

const chip =
  "inline-flex min-h-11 items-center rounded-3xl border px-4 py-2 text-left text-[15px] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-gold";

export function StartGuide({ className = "" }: { className?: string }) {
  const [need, setNeed] = useState<Need | null>(null);
  const [time, setTime] = useState<Time | null>(null);
  const pick = need && time ? recommend(need, time) : null;

  const choose = (t: Time) => {
    setTime(t);
    if (need) track(`hol-kezdjem-${need}`);
  };

  return (
    <section aria-labelledby="hol-kezdjem" className={`rounded-2xl border border-line bg-paper p-6 sm:p-8 ${className}`}>
      <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Hol kezdjem?</p>
      <h2 id="hol-kezdjem" className="mt-2 scroll-mt-32 font-serif text-2xl leading-snug text-forest sm:text-3xl">
        Két kérdés, és megmutatom, mivel érdemes indulnod.
      </h2>

      <fieldset className="mt-6">
        <legend className="text-sm text-ink-soft">1. Mi most a legfontosabb?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {NEEDS.map((n) => (
            <button
              key={n.id}
              type="button"
              aria-pressed={need === n.id}
              onClick={() => setNeed(n.id)}
              className={`${chip} ${need === n.id ? "border-forest bg-forest text-paper" : "border-line text-ink hover:border-gold"}`}
            >
              {n.label}
            </button>
          ))}
        </div>
      </fieldset>

      {need && (
        <fieldset className="mt-6">
          <legend className="text-sm text-ink-soft">2. Mennyi időd van?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {TIMES.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={time === t.id}
                onClick={() => choose(t.id)}
                className={`${chip} ${time === t.id ? "border-forest bg-forest text-paper" : "border-line text-ink hover:border-gold"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div aria-live="polite">
        {pick && (
          <div className="mt-8 rounded-xl border border-gold/50 bg-paper-deep/40 p-5 sm:p-6">
            <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">Ezzel kezdd</p>
            <h3 className="mt-1 font-serif text-2xl text-forest">{pick.title}</h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">{pick.text}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={pick.href}
                data-track="hol-kezdjem-ajanlas"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest px-5 text-sm font-medium text-paper transition-colors duration-300 hover:bg-forest/85"
              >
                {pick.cta} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              {pick.also.map((a) => (
                <Link key={a.href} href={a.href} className="text-sm text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink">
                  {a.label}
                </Link>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setNeed(null);
                setTime(null);
              }}
              className="mt-5 inline-flex min-h-10 items-center gap-1.5 text-sm text-ink-soft hover:text-forest"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Újrakezdem
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
