import Link from "next/link";
import { GildedCard, PageHeader, linkClass } from "@/components/ornaments";
import { verifyToken } from "@/lib/arm/links";
import { HAND_RAISES, isHandRaiseKey } from "@/lib/arm/hand-raise";
import { MARKETING_CONSENT_BUTTON_NOTE } from "@/lib/arm/consent";
import { KeremForm } from "./form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Egy gombnyomás · Kardos Bálint", robots: { index: false, follow: false } };

/**
 * Gombos jelentkezés (hand-raise) a levelekből. Az oldal megnyitása nem rögzít semmit: a levelezők biztonsági
 * szkennerei a linkeket előre megnyitják, ezért a jelentkezés és a hozzájárulás csak a gomb megnyomásával rögzül.
 */
export default async function KeremPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { token } = await params;
  const kesz = (await searchParams).kesz;
  const done = kesz === "1" || kesz === "varolista";
  const t = verifyToken(token);

  if (!t || !isHandRaiseKey(t.k)) {
    return (
      <main className="py-16">
        <PageHeader title="Ez a link nem érvényes.">
          <p>
            Lehet, hogy a link sérülten érkezett. Ha a leveleimet szeretnéd kapni, iratkozz fel az{" "}
            <a href="/ingyenes" className={linkClass}>
              ingyenes alapozó oldalán
            </a>
            .
          </p>
        </PageHeader>
      </main>
    );
  }

  const h = HAND_RAISES[t.k];
  if (done) {
    return (
      <main className="py-16">
        <PageHeader title="Köszönöm!">
          <p>{kesz === "varolista" && "doneNoEvent" in h ? h.doneNoEvent : h.done}</p>
        </PageHeader>
        <p className="mt-8">
          <Link href="/" className={linkClass}>
            Vissza a főoldalra
          </Link>
        </p>
      </main>
    );
  }

  return (
    <main className="py-16">
      <PageHeader title={h.title}>
        <p>{h.lead}</p>
      </PageHeader>
      <GildedCard className="mt-10 max-w-xl p-8">
        <KeremForm token={token} label={h.button} />
        {h.consent && <p className="mt-4 text-sm leading-relaxed text-ink-soft">{MARKETING_CONSENT_BUTTON_NOTE}</p>}
      </GildedCard>
    </main>
  );
}
