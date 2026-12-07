import { GildedCard, PageHeader } from "@/components/ornaments";
import { WaitlistUnsubscribeForm } from "./form";

export const metadata = { title: "Leiratkozás a Nyílt Est értesítőkről · Kardos Bálint", robots: { index: false, follow: false } };

/** A Nyílt Est értesítők alján lévő leiratkozó link ide visz (gombnyomással iratkozik le, hogy a linkellenőrzők ne tegyék meg). */
export default async function WaitlistUnsubscribePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const token = typeof sp.t === "string" ? sp.t : "";
  return (
    <main className="py-16">
      <PageHeader eyebrow="Nyílt Meditációs Estek" title="Leiratkozás az értesítőkről">
        <p>Ha nem szeretnél több levelet kapni az új Nyílt Estekről, egy kattintással leiratkozhatsz.</p>
      </PageHeader>
      <GildedCard className="mt-10 max-w-xl p-8">
        {token ? <WaitlistUnsubscribeForm token={token} /> : <p className="text-sm text-ink-soft">Ez a link nem érvényes.</p>}
      </GildedCard>
    </main>
  );
}
