import { GildedCard, PageHeader } from "@/components/ornaments";
import { INTRO } from "@/lib/intro";
import { IntroUnsubscribeForm } from "./form";

export const metadata = { title: "Leiratkozás a levelekről · Kardos Bálint", robots: { index: false, follow: false } };

/** A bevezető leveleinek alján lévő leiratkozó link ide visz (gombnyomással iratkozik le, hogy a linkellenőrzők ne tegyék meg). */
export default async function IntroUnsubscribePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const token = typeof sp.t === "string" ? sp.t : "";
  return (
    <main className="py-16">
      <PageHeader eyebrow={INTRO.name} title="Leiratkozás a levelekről">
        <p>Ha nem szeretnél több levelet kapni tőlem, egy kattintással leiratkozhatsz. Ezzel a bevezető leveleiről és a későbbi értesítésekről is leiratkozol.</p>
      </PageHeader>
      <GildedCard className="mt-10 max-w-xl p-8">
        {token ? <IntroUnsubscribeForm token={token} /> : <p className="text-sm text-ink-soft">Ez a link nem érvényes.</p>}
      </GildedCard>
    </main>
  );
}
