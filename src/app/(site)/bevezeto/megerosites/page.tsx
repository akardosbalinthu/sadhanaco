import { headers } from "next/headers";
import { z } from "zod";
import { PathCta } from "@/components/path-cta-server";
import { GildedCard, PageHeader } from "@/components/ornaments";
import { createAdminClient } from "@/lib/supabase/admin";
import { INTRO } from "@/lib/intro";
import { sendIntroLetters } from "@/lib/intro-send";

export const dynamic = "force-dynamic";
export const metadata = { title: "Feliratkozás megerősítése · Kardos Bálint", robots: { index: false, follow: false } };

type Result = {
  status: "confirmed" | "already" | "invalid";
  id?: string;
  email?: string;
  first_name?: string;
  unsubscribe_token?: string;
};

/** A látogató időzónája az IP-címe alapján (Vercel); ha nem ismert vagy érvénytelen, null (ilyenkor Budapest szerint megy). */
async function visitorTimeZone(): Promise<string | null> {
  const tz = (await headers()).get("x-vercel-ip-timezone");
  if (!tz || tz.length > 64) return null;
  try {
    new Intl.DateTimeFormat("en", { timeZone: tz });
    return tz;
  } catch {
    return null;
  }
}

/**
 * Megerősítés; az első megerősítéskor az 1. levél azonnal kimegy (hiba esetén a kiküldő pótolja), a többi minden reggel
 * 4:30-kor a feliratkozó helyi ideje szerint.
 */
async function confirm(raw: unknown): Promise<Result> {
  const token = z.string().uuid().safeParse(raw);
  if (!token.success) return { status: "invalid" };
  const { data, error } = await createAdminClient().rpc("confirm_intro", {
    p_token: token.data,
    p_time_zone: (await visitorTimeZone()) ?? undefined,
  });
  if (error || !data) return { status: "invalid" };
  const r = data as Result;
  if (r.status === "confirmed" && r.id && r.email && r.first_name && r.unsubscribe_token) {
    await sendIntroLetters([{ id: r.id, email: r.email, first_name: r.first_name, step: 1, unsubscribe_token: r.unsubscribe_token }]);
  }
  return r;
}

/** A megerősítő levél linkje ide visz: a megnyitás egyben megerősíti a feliratkozást. */
export default async function IntroConfirmPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const r = await confirm(sp.t);
  const ok = r.status !== "invalid";
  return (
    <main className="py-16">
      <PageHeader eyebrow={INTRO.name} title={ok ? `Köszönöm${r.first_name ? `, ${r.first_name}` : ""}!` : "Ez a link nem érvényes."}>
        {ok ? (
          <p>
            {r.status === "already" ? "A feliratkozásodat már korábban megerősítetted." : "A feliratkozásod megerősítve, az első levelet már el is küldtem."}{" "}
            Utána két héten át minden reggel fél ötkor (a te időd szerint) érkezik egy rövid levél, egy pár perces feladattal, hogy már a nap elején ott legyen.
          </p>
        ) : (
          <p>
            Lehet, hogy a link elírással érkezett, vagy már lejárt. Iratkozz fel újra az oldal alján, és küldök egy új megerősítő
            levelet.
          </p>
        )}
      </PageHeader>
      {ok && (
        <GildedCard className="mt-10 max-w-2xl p-8">
          <p className="font-serif text-xl text-forest">Az első feladatod egy perc.</p>
          <p className="mt-3 leading-relaxed text-ink-soft">
            Ülj le kényelmesen, és figyeld meg egy percig, hogy érzi magát a tested, változtatás nélkül. A részleteket az
            első levélben találod.
          </p>
          <p className="mt-6 text-sm leading-relaxed text-ink-soft">
            Ha személyesen is szeretnéd megtanulni az alapokat, gyere el egy teljes napra.
          </p>
          <PathCta className="mt-4" event="bevezeto-megerosites" />
        </GildedCard>
      )}
    </main>
  );
}
