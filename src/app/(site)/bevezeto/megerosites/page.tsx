import { z } from "zod";
import { PathCta } from "@/components/path-cta-server";
import { GildedCard, PageHeader, linkClass } from "@/components/ornaments";
import { createAdminClient } from "@/lib/supabase/admin";
import { INTRO } from "@/lib/intro";
import { IntroConfirmForm } from "./confirm-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Feliratkozás megerősítése · Kardos Bálint", robots: { index: false, follow: false } };

type State = { status: "pending" | "confirmed" | "invalid"; firstName?: string; intro?: boolean };

/**
 * A megerősítő levél linkje ide visz. Az oldal megnyitása nem módosít semmit (2026. december 14., Resend-audit 5.1): a
 * levelezők biztonsági szkennerei a linkeket előre megnyitják, ezért a megerősítés gombnyomásra történik (`confirmIntro`).
 */
async function lookup(raw: unknown): Promise<State> {
  const token = z.string().uuid().safeParse(raw);
  if (!token.success) return { status: "invalid" };
  const { data, error } = await createAdminClient()
    .from("intro_subscribers")
    .select("first_name, confirmed_at, unsubscribed_at, intro_requested")
    .eq("confirm_token", token.data)
    .maybeSingle();
  if (error || !data || data.unsubscribed_at) return { status: "invalid" };
  return { status: data.confirmed_at ? "confirmed" : "pending", firstName: data.first_name, intro: data.intro_requested };
}

export default async function IntroConfirmPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const token = typeof sp.t === "string" ? sp.t : "";
  const s = await lookup(token);
  const justConfirmed = sp.kesz === "1";

  if (s.status === "invalid") {
    return (
      <main className="py-16">
        <PageHeader eyebrow={INTRO.name} title="Ez a link nem érvényes.">
          <p>
            Lehet, hogy a link elírással érkezett, vagy már lejárt. Iratkozz fel újra az{" "}
            <a href="/ingyenes" className={linkClass}>
              ingyenes alapozó oldalán
            </a>
            , és küldök egy új megerősítő levelet.
          </p>
        </PageHeader>
      </main>
    );
  }

  // Bevezető nélküli névjegy (csak az egységes hozzájárulással kért levelek).
  if (s.intro === false) {
    return (
      <main className="py-16">
        <PageHeader eyebrow="Levelek" title={s.status === "pending" ? `Még egy kattintás${s.firstName ? `, ${s.firstName}` : ""}.` : `Köszönöm${s.firstName ? `, ${s.firstName}` : ""}!`}>
          <p>
            {s.status === "pending"
              ? "Kattints a gombra, és megerősíted, hogy ez a te e-mail-címed."
              : "A címed megerősítve. Időnként írok, ha van valami, amit érdemes elmondanom. Bármelyik levél alján leiratkozhatsz."}
          </p>
        </PageHeader>
        {s.status === "pending" && (
          <GildedCard className="mt-10 max-w-xl p-8">
            <IntroConfirmForm token={token} label="Megerősítem a címem" />
          </GildedCard>
        )}
      </main>
    );
  }

  if (s.status === "pending") {
    return (
      <main className="py-16">
        <PageHeader eyebrow={INTRO.name} title={`Még egy kattintás${s.firstName ? `, ${s.firstName}` : ""}.`}>
          <p>
            Kattints a gombra, és rögtön küldöm az első levelet. Utána két héten át minden reggel 6 órakor (a te helyi időd szerint)
            érkezik egy rövid levél, néhány perces feladattal.
          </p>
        </PageHeader>
        <GildedCard className="mt-10 max-w-xl p-8">
          <IntroConfirmForm token={token} />
        </GildedCard>
      </main>
    );
  }

  return (
    <main className="py-16">
      <PageHeader eyebrow={INTRO.name} title={`Köszönöm${s.firstName ? `, ${s.firstName}` : ""}!`}>
        <p>
          {justConfirmed ? "A feliratkozásod megerősítve, az első levelet már el is küldtem." : "A feliratkozásodat már korábban megerősítetted."}{" "}
          Két héten át minden reggel 6 órakor (a te helyi időd szerint) érkezik egy rövid levél, néhány perces feladattal, hogy már
          a nap elején ott legyen.
        </p>
      </PageHeader>
      <GildedCard className="mt-10 max-w-2xl p-8">
        <p className="font-serif text-xl text-forest">Az első feladatod egy perc.</p>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Ülj le kényelmesen, és figyeld meg egy percig, hogy érzi magát a tested, változtatás nélkül. A részleteket az első
          levélben találod.
        </p>
        <p className="mt-6 text-sm leading-relaxed text-ink-soft">Ha személyesen is szeretnéd megtanulni az alapokat, gyere el egy teljes napra.</p>
        <PathCta className="mt-4" event="bevezeto-megerosites" />
      </GildedCard>
    </main>
  );
}
