import type { Metadata } from "next";
import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createPublicClient } from "@/lib/supabase/public";
import { formatEventDate, formatHuf, formatTime } from "@/lib/site";
import { Suspense } from "react";
import { OpenEveningForm, PaymentCancelNotice, PaymentOutcome, TrackPaidRegistration } from "./registration-form";
import { CompassDivider, GildedCard } from "@/components/ornaments";
import { EventDescription } from "@/components/event-description";
import { EVENING_SHARE_IMAGE, jsonLd, openEveningLd, pageMeta } from "@/lib/seo";
import { googleCalendarUrl, mapsUrl, openEveningCalendar } from "@/lib/calendar";
import { CalendarPlus, MapPin } from "lucide-react";
import { resolvedSiteUrl } from "@/lib/site";
import { venueAddress, venueOf } from "@/lib/venues";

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
    title: `${event.title} · ${when} · Meditációs Est`,
    description: `Meditációs Est ${when}, helyszín: ${where}. Vezetett légzés- és figyelemgyakorlás kis csoportban, előzetes tapasztalat nélkül.`,
    path: `/nyilt-estek/${event.id}`,
    image: EVENING_SHARE_IMAGE,
  });
}

// Percenként frissül, fizetés és admin-módosítás után azonnal (revalidatePath); a `?fizetes=` jelzést a böngésző kezeli.
export const revalidate = 60;

export default async function OpenEveningPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = await loadEvent(id);
  if (!event) notFound();
  const price = event.price_external_huf ?? 0;
  const paid = price > 0 && !event.donation_based;

  return (
    <main className="py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(openEveningLd(event)) }} />
      <Link href="/elo-esemenyek#nyilt-estek" className="text-sm text-ink-soft transition-colors duration-300 hover:text-gold-ink">
        ← Vissza az alkalmakhoz
      </Link>
      <p className="mt-10 text-xs uppercase tracking-[0.18em] text-gold-ink">
        {formatEventDate(event.starts_at)} · {formatTime(event.starts_at)}
        {event.ends_at ? ` és ${formatTime(event.ends_at)} között` : ""}
      </p>
      <h1 className="mt-3 font-serif text-4xl text-forest">{event.title}</h1>
      {event.location && (
        <p className="mt-2 text-ink-soft">
          {event.is_online ? "Online" : (venueOf(event.location)?.name ?? event.location)}
          {!event.is_online && venueAddress(event.location) && <span className="block text-sm">{venueAddress(event.location)}</span>}
        </p>
      )}
      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <a href={`/nyilt-estek/${event.id}/naptar.ics`} className="inline-flex min-h-10 items-center gap-1.5 text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink">
          <CalendarPlus className="h-4 w-4" aria-hidden /> Naptárba mentem
        </a>
        <a
          href={googleCalendarUrl(openEveningCalendar(event, `${resolvedSiteUrl().replace(/\/$/, "")}/nyilt-estek/${event.id}`))}
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-10 items-center gap-1.5 text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink"
        >
          Google Naptár
        </a>
        {!event.is_online && event.location && (
          <a href={mapsUrl(event.location)} target="_blank" rel="noopener" className="inline-flex min-h-10 items-center gap-1.5 text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink">
            <MapPin className="h-4 w-4" aria-hidden /> Megnyitom a térképen
          </a>
        )}
      </p>
      {event.description && <EventDescription text={event.description} className="mt-6 max-w-2xl" />}

      <CompassDivider className="my-12" />

      <GildedCard ornate className="mx-auto max-w-lg p-8">
        {(() => {
          const success = (
            <div role="status" className="space-y-3 leading-relaxed">
              <TrackPaidRegistration />
              <p className="font-serif text-2xl text-forest">Köszönöm, megkaptam a jelentkezésed.</p>
              <p className="text-ink-soft">
                A fizetés sikeres volt. Néhány percen belül e-mailben is elküldöm a visszaigazolást. Szeretettel várlak!
              </p>
            </div>
          );
          const rest = event.seats_left === 0 ? (
          <p className="text-ink-soft">Erre az alkalomra minden hely betelt. A következő estekről a Meditációs Estek oldalán kérhetsz értesítést.</p>
        ) : event.registration_open && paid ? (
          <>
            <h2 className="mb-5 text-center font-serif text-3xl text-forest">Foglald le a helyed</h2>
            <Suspense fallback={null}>
              <PaymentCancelNotice />
            </Suspense>
            <p className="mb-6 text-sm leading-relaxed text-ink-soft">
              A részvételi díj <span className="text-forest">{formatHuf(price)}/fő</span>, amelyet a jelentkezéskor
              bankkártyával fizetsz (Stripe). Egy jelentkezéssel legfeljebb két jegyet vehetsz. Ha mégsem tudsz eljönni,
              a jegyed átadhatod valaki másnak.
            </p>
            <OpenEveningForm eventId={event.id} price={price} />
          </>
        ) : (
          <p className="text-ink-soft">Erre az alkalomra most nem lehet jelentkezni.</p>
          );
          return (
            <Suspense fallback={rest}>
              <PaymentOutcome success={success}>{rest}</PaymentOutcome>
            </Suspense>
          );
        })()}
      </GildedCard>
    </main>
  );
}
