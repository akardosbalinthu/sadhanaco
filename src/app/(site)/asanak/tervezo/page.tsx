import { planAsanas } from "@/data/asanas";
import { ASANA_COLLECTION } from "@/data/asanas/taxonomy";
import { PageHeader } from "@/components/ornaments";
import { pageMeta } from "@/lib/seo";
import { Planner } from "./planner";

export const metadata = pageMeta({
  title: `Ászana-gyakorlástervező: egyéni jógaterv 8 kérdés alapján · ${ASANA_COLLECTION}`,
  description:
    "Nyolc rövid kérdés a szintedről, az idődről, a célodról és arról, mire kell figyelned: ebből készül egyéni ászanasorod, rajzokkal, kitartási időkkel és heti beosztással.",
  path: "/asanak/tervezo",
});

export default function PlannerPage() {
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
        <Planner asanas={planAsanas(false)} />
      </div>
    </main>
  );
}
