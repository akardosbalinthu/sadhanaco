import type { Metadata } from "next";
import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createPublicClient } from "@/lib/supabase/public";
import { formatEventDate, formatTime } from "@/lib/site";
import { OpenEveningForm } from "./google-form";
import { CompassDivider, GildedCard } from "@/components/ornaments";
import { jsonLd, openEveningLd, pageMeta } from "@/lib/seo";

/** Az alkalom adatai; a cache miatt a metaadat és az oldal egyetlen lekérdezésen osztozik. */
const loadEvent = cache(async (id: string) => {
  const { data } = await createPublicClient().rpc("public_open_evenings");
  return (data ?? []).find((e) => e.id === id) ?? null;
});

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const event = await loadEvent(id);
  if (!event) return { title: "Az alkalom nem található · Kardos Bálint", robots: { index: false, follow: true } };
  const when = `${formatEventDate(event.starts_at)}, ${formatTime(event.starts_at)}`;
  const where = event.is_online ? "online" : (event.location ?? "Budapest");
  return pageMeta({
    title: `${event.title} · ${when} · Nyílt Meditációs Est`,
    description: `Nyílt Meditációs Est ${when}, helyszín: ${where}. Vezetett légzés- és figyelemgyakorlás kis csoportban, előzetes tapasztalat nélkül.`,
    path: `/nyilt-estek/${event.id}`,
  });
}

export default async function OpenEveningPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = await loadEvent(id);
  if (!event) notFound();

  return (
    <main className="py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(openEveningLd(event)) }} />
      <Link href="/nyilt-estek" className="text-sm text-ink-soft transition-colors duration-300 hover:text-gold-ink">
        ← Vissza az alkalmakhoz
      </Link>
      <p className="mt-10 text-xs uppercase tracking-[0.18em] text-gold-ink">
        {formatEventDate(event.starts_at)} · {formatTime(event.starts_at)}
        {event.ends_at ? ` és ${formatTime(event.ends_at)} között` : ""}
      </p>
      <h1 className="mt-3 font-serif text-4xl text-forest">{event.title}</h1>
      {event.location && <p className="mt-2 text-ink-soft">{event.is_online ? "Online" : event.location}</p>}
      {event.description && <p className="mt-6 max-w-2xl whitespace-pre-line text-ink-soft">{event.description}</p>}

      <CompassDivider className="my-12" />

      <GildedCard ornate className="max-w-lg p-8">
        {event.registration_open ? (
          <>
            {event.donation_based && (
              <p className="mb-6 text-sm leading-relaxed text-ink-soft">
                Ez az est <span className="text-forest">adomány alapú</span>: a részvétel díjmentes, a helyszínen pedig
                belátásod szerint támogathatod.
              </p>
            )}
            <OpenEveningForm eventId={event.id} />
          </>
        ) : (
          <p className="text-ink-soft">Erre az alkalomra most nem lehet jelentkezni.</p>
        )}
      </GildedCard>
    </main>
  );
}
