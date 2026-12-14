import Link from "next/link";
import { PathCta } from "@/components/path-cta-server";
import { SkoolLink } from "@/components/path-cta";
import { planAsanas } from "@/data/asanas";
import { ASANA_COLLECTION } from "@/data/asanas/taxonomy";
import { PageHeader, buttonSecondary, linkClass } from "@/components/ornaments";
import { SafetyBox, SessionView } from "@/components/plan-view";
import { PROGRESSION, WEEKDAYS, buildPlan, decodeAnswers, GOAL_OPTIONS } from "@/lib/asana-planner";
import { verifyPlanCode } from "@/lib/plan-link";
import { PrintButton } from "@/components/print-button";

export const metadata = {
  title: `Az egyéni gyakorlásterved · ${ASANA_COLLECTION}`,
  robots: { index: false, follow: false },
};

export default async function PlanPage({ searchParams }: { searchParams: Promise<{ k?: string; s?: string }> }) {
  const { k = "", s = "" } = await searchParams;
  const answers = verifyPlanCode(k, s) ? decodeAnswers(k) : null;
  const plan = answers ? buildPlan(planAsanas(true), answers) : null;

  if (!answers || !plan || plan.blocked) {
    return (
      <main className="py-16">
        <PageHeader eyebrow={`Tudástár · ${ASANA_COLLECTION}`} eyebrowHref="/asanak" title="Ez a link nem érvényes">
          <p>A tervhez tartozó link hiányos vagy hibás. Nézd meg, hogy a teljes linket nyitottad-e meg a levélből, vagy készíts új tervet.</p>
        </PageHeader>
        <Link href="/asanak/tervezo" className={`${buttonSecondary} mt-8`}>
          Új terv készítése
        </Link>
      </main>
    );
  }

  const first = plan.sessions[0];
  return (
    <main className="py-16 print:py-0">
      <PageHeader eyebrow={`Tudástár · ${ASANA_COLLECTION}`} eyebrowHref="/asanak" title="Az egyéni gyakorlásterved">
        <p>
          {first.minutes} perces gyakorlások, a fő cél: {GOAL_OPTIONS[answers.goal].label.toLowerCase()}. A helyzetek a jóga
          hagyományos sorrendjét követik: ráhangolódás, bemelegítés, álló helyzetek, a talajon végzett rész, végül pihenés.
        </p>
      </PageHeader>

      <ul className="mt-6 flex flex-wrap gap-2 text-sm">
        {plan.summary.map((x) => (
          <li key={x} className="rounded-full border border-line px-3 py-1 text-ink-soft">
            {x}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3 print:hidden">
        <PrintButton />
        <Link href={`/lap/aszanaterv?k=${k}&s=${encodeURIComponent(s)}`} className={buttonSecondary}>
          Tömör lap a matrac mellé
        </Link>
        <Link href="/asanak/tervezo" className={buttonSecondary}>
          Új terv más válaszokkal
        </Link>
      </div>

      <div className="mt-10">
        <SafetyBox flags={answers.flags} />
      </div>

      <section className="mt-14" aria-labelledby="het-cim">
        <h2 id="het-cim" className="font-serif text-2xl text-forest sm:text-3xl">
          Heti beosztás
        </h2>
        <ol className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {plan.week.map((d, i) => (
            <li key={WEEKDAYS[i]} className={`rounded-lg border p-3 text-center ${d ? "border-gold/50 bg-paper" : "border-line text-ink-soft"}`}>
              <span className="block text-xs uppercase tracking-[0.12em] text-ink-soft">{WEEKDAYS[i]}</span>
              <span className={`mt-1 block font-serif text-lg ${d ? "text-forest" : ""}`}>{d ? `„${d}”` : "pihenő"}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-ink-soft">
          A napok cserélhetők; az a lényeg, hogy a gyakorlások között legyen pihenőnap, és a változatok váltakozzanak.
        </p>
      </section>

      {plan.sessions.map((s) => (
        <section key={s.id} className="mt-14 break-before-page" aria-labelledby={`gyak-${s.id}`}>
          <h2 id={`gyak-${s.id}`} className="font-serif text-2xl text-forest sm:text-3xl">
            {s.title} <span className="text-lg text-ink-soft">· kb. {s.minutes} perc</span>
          </h2>
          <div className="mt-5">
            <SessionView session={s} />
          </div>
        </section>
      ))}

      <section className="mt-14" aria-labelledby="iv-cim">
        <h2 id="iv-cim" className="font-serif text-2xl text-forest sm:text-3xl">
          A négyhetes menetrend
        </h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {PROGRESSION.map((p) => (
            <li key={p.week} className="rounded-lg border border-line bg-paper p-5">
              <p className="font-serif text-lg text-forest">{p.week}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{p.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-ink-soft">
          Minden helyzet adatlapján megtalálod az anatómiáját, a könnyebb változatát és azt, kinek nem ajánlott. Egy légzés
          körülbelül 5-6 másodperc; ha a légzésed rövidebb vagy hosszabb, a légzésszámot kövesd, ne az órát.
        </p>
      </section>

      <section className="band mt-16 py-12 print:hidden" aria-labelledby="tovabb-cim">
        <div className="max-w-3xl">
          <h2 id="tovabb-cim" className="font-serif text-2xl leading-snug text-forest sm:text-3xl">
            Ha vezetve gyakorolnál
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Egy teljes napon személyesen, kis csoportban tanulod meg a légzés és a figyelem alapjait, és azonnal kapsz
            visszajelzést. Otthon a többi ingyenes eszközzel is folytathatod.
          </p>
          <PathCta
            className="mt-6"
            event="tervezo"
            skoolNote={
              <>
                Vezetett ászana-gyakorlásokat keresel? <SkoolLink event="tervezo">Az Upāya Társaságban</SkoolLink> átmozgató
                videótár vár (reggeli és esti rutin, 10, 15 és 30 perces gyakorlások), és hetente élő közös meditáció.
              </>
            }
          />
          <p className="mt-6 text-sm text-ink-soft">
            Vagy böngészd tovább <Link prefetch={false} href="/asanak" className={linkClass}>Az Ászanák Gyűjteményét</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
