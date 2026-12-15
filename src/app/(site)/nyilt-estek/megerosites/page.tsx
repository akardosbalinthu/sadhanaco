import { z } from "zod";
import { GildedCard, PageHeader, linkClass } from "@/components/ornaments";
import { createAdminClient } from "@/lib/supabase/admin";
import { WaitlistConfirmForm } from "./confirm-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Értesítés megerősítése · Kardos Bálint", robots: { index: false, follow: false } };

type State = { status: "pending" | "confirmed" | "invalid"; firstName?: string };

/**
 * A Meditációs Est értesítési lista megerősítő levelének linkje ide visz (dupla megerősítés, biztonsági audit H-2,
 * 2026. december 15.). Az oldal megnyitása nem módosít semmit: a levelezők linkszkennerei előre megnyitják a linkeket,
 * ezért a megerősítés gombnyomásra történik (`confirmOpenEveningWaitlist`).
 */
async function lookup(raw: unknown): Promise<State> {
  const token = z.string().uuid().safeParse(raw);
  if (!token.success) return { status: "invalid" };
  const { data, error } = await createAdminClient()
    .from("open_evening_waitlist")
    .select("first_name, confirmed_at, unsubscribed_at, confirm_sent_at")
    .eq("confirm_token", token.data)
    .maybeSingle();
  if (error || !data || data.unsubscribed_at) return { status: "invalid" };
  if (data.confirmed_at) return { status: "confirmed", firstName: data.first_name };
  const sent = data.confirm_sent_at ? Date.parse(data.confirm_sent_at) : 0;
  if (Date.now() - sent > 7 * 86_400_000) return { status: "invalid" };
  return { status: "pending", firstName: data.first_name };
}

export default async function WaitlistConfirmPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const token = typeof sp.t === "string" ? sp.t : "";
  const s = await lookup(token);

  if (s.status === "invalid") {
    return (
      <main className="py-16">
        <PageHeader eyebrow="Meditációs Estek" title="Ez a link nem érvényes.">
          <p>
            Lehet, hogy a link elírással érkezett, vagy már lejárt. Iratkozz fel újra az{" "}
            <a href="/elo-esemenyek" className={linkClass}>
              Élő események oldalán
            </a>
            , és küldök egy új megerősítő levelet.
          </p>
        </PageHeader>
      </main>
    );
  }

  if (s.status === "pending") {
    return (
      <main className="py-16">
        <PageHeader eyebrow="Meditációs Estek" title={`Még egy kattintás${s.firstName ? `, ${s.firstName}` : ""}.`}>
          <p>Kattints a gombra, és onnantól szólok, amikor új Meditációs Estet írok ki. Más levelet erre a címre nem küldök.</p>
        </PageHeader>
        <GildedCard className="mt-10 max-w-xl p-8">
          <WaitlistConfirmForm token={token} />
        </GildedCard>
      </main>
    );
  }

  return (
    <main className="py-16">
      <PageHeader eyebrow="Meditációs Estek" title={`Köszönöm${s.firstName ? `, ${s.firstName}` : ""}!`}>
        <p>
          {sp.kesz === "1" ? "Megerősítetted a feliratkozást." : "A feliratkozásodat már korábban megerősítetted."} Amikor kiírok egy
          új Meditációs Estet, küldök róla egy rövid levelet. A meghirdetett alkalmakat addig is megtalálod az{" "}
          <a href="/elo-esemenyek" className={linkClass}>
            Élő események oldalán
          </a>
          .
        </p>
      </PageHeader>
    </main>
  );
}
