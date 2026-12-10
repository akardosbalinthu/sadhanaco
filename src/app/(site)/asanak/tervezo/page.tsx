import { planAsanas } from "@/data/asanas";
import { ASANA_COLLECTION } from "@/data/asanas/taxonomy";
import { PageHeader } from "@/components/ornaments";
import { pageMeta } from "@/lib/seo";
import { GOAL_OPTIONS, MOMENT_OPTIONS } from "@/lib/asana-planner";
import { Planner } from "./planner";

export const metadata = pageMeta({
  title: `Ászana-gyakorlástervező: egyéni jógaterv 8 kérdés alapján · ${ASANA_COLLECTION}`,
  description:
    "Nyolc rövid kérdés a szintedről, az idődről, a célodról és arról, mire kell figyelned: ebből készül egyéni ászanasorod, rajzokkal, kitartási időkkel és heti beosztással.",
  path: "/asanak/tervezo",
});

/** Előtöltés más eszközökből (pl. az Életmód-iránytű kezdőcsomagjából): ?cel=N&napszak=N; csak érvényes indexet veszünk át. */
function prefill(q: { cel?: string; napszak?: string }) {
  const pick = (v: string | undefined, max: number) => {
    const n = Number(v);
    return v !== undefined && Number.isInteger(n) && n >= 0 && n < max ? n : undefined;
  };
  const goal = pick(q.cel, GOAL_OPTIONS.length);
  const moment = pick(q.napszak, MOMENT_OPTIONS.length);
  return { ...(goal !== undefined && { goal }), ...(moment !== undefined && { moment }) };
}

export default async function PlannerPage({ searchParams }: { searchParams: Promise<{ cel?: string; napszak?: string }> }) {
  const initial = prefill(await searchParams);
  return (
    <main className="py-16">
      <PageHeader eyebrow={`Tudástár · ${ASANA_COLLECTION}`} eyebrowHref="/asanak" title="Ászana-gyakorlástervező">
        <p>
          Nyolc rövid kérdés, és összeállítom neked az egyéni ászanasorodat: a szintedhez, az idődhöz és a célodhoz illő
          testhelyzeteket, a jóga hagyományos sorrendjében, ráhangolódástól a pihenésig.
        </p>
        <p>A kitöltés körülbelül egy perc. A terv vázlatát rögtön látod, a teljes, részletes tervet e-mailben küldöm el.</p>
      </PageHeader>
      <div className="mt-12">
        <Planner asanas={planAsanas(false)} initial={initial} />
      </div>
    </main>
  );
}
