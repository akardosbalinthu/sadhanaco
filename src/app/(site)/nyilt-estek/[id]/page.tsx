import Link from "next/link";
import { notFound } from "next/navigation";
import { createPublicClient } from "@/lib/supabase/public";
import { formatEventDate, formatTime } from "@/lib/site";
import { OpenEveningForm } from "./google-form";
import { CompassDivider, GildedCard } from "@/components/ornaments";

export const metadata = { title: "Jelentkezés · Nyílt Meditációs Est" };

export default async function OpenEveningPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = createPublicClient();
  const { data } = await supabase.rpc("public_open_evenings");
  const event = (data ?? []).find((e) => e.id === id);
  if (!event) notFound();

  return (
    <main className="py-16">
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
