import type { Metadata } from "next";
import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, CalendarPlus, Clock, MapPin, ShieldCheck, Ticket } from "lucide-react";
import { formatEventDate, formatHuf, resolvedSiteUrl } from "@/lib/site";
import { OpenEveningForm, TrackPaidRegistration } from "../../../nyilt-estek/[id]/registration-form";
import { buttonPrimary, CompassDivider, GildedCard } from "@/components/ornaments";
import { CtaLabel, trainingCtaLabel } from "@/components/path-cta";
import { EventDescription } from "@/components/event-description";
import { Testimonials } from "@/components/testimonials";
import { jsonLd, openEveningLd, pageMeta, TRAINING_SHARE_IMAGE } from "@/lib/seo";
import { googleCalendarUrl, mapsUrl, trainingCalendar } from "@/lib/calendar";
import {
  loadTraining,
  TRAINING_BENEFITS,
  TRAINING_FLOW,
  TRAINING_GUARANTEE,
  TRAINING_INCLUDES,
  TRAINING_PRACTICES,
  TRAINING_PRACTICES_NOTE,
  TRAINING_SCHEDULE,
  trainingPath,
} from "@/lib/trainings";
import { venueAddress, venueOf } from "@/lib/venues";

export const dynamic = "force-dynamic"; // a betelt állapot mindig friss legyen

/** A tréning adatai; a cache miatt a metaadat és az oldal egyetlen lekérdezésen osztozik. */
const load = cache(loadTraining);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const t = await load(id);
  if (!t) return { title: "A Tréning nem található · Kardos Bálint", robots: { index: false, follow: true } };
  return pageMeta({
    title: `${t.title}: egynapos Tréning Budapesten, ${formatEventDate(t.starts_at)} · Kardos Bálint`,
    description: `Egynapos élő Tréning (${t.location ?? "Budapest"}, ${formatEventDate(t.starts_at)}): egy kíméletes légzés, egy kezdőbarát meditáció és egy vezetett mély pihenés, kis csoportban, előzetes tapasztalat nélkül.`,
    path: trainingPath(id),
    image: TRAINING_SHARE_IMAGE,
  });
}

const link = "inline-flex min-h-10 items-center gap-1.5 text-forest underline decoration-gold/50 underline-offset-4 hover:text-gold-ink";

export default async function TrainingPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ fizetes?: string }>;
}) {
  const { id } = await params;
  const { fizetes } = await searchParams;
  const t = await load(id);
  if (!t?.id) notFound();
  const price = t.price_external_huf ?? 0;
  // A jelentkezési űrlap ugyanezzel a feltétellel jelenik meg (lásd lent); a felső és a középső gomb csak ekkor látszik.
  const canRegister = t.seats_left !== 0 && t.registration_open && price > 0;
  const page = `${resolvedSiteUrl().replace(/\/$/, "")}${trainingPath(t.id)}`;
  const cal = trainingCalendar({ ...t, id: t.id }, page);

  return (
    <main className="py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(openEveningLd({ ...t, id: t.id }, trainingPath(t.id))) }} />
      <Link href="/elo-esemenyek#trening" className="text-sm text-ink-soft transition-colors duration-300 hover:text-gold-ink">
        ← Vissza az élő eseményekhez
      </Link>

      <p className="mt-10 text-xs uppercase tracking-[0.18em] text-gold-ink">Egynapos élő Tréning · Budapest</p>
      <h1 className="mt-3 font-serif text-4xl text-forest sm:text-5xl">{t.title}</h1>
      <p className="mt-4 max-w-2xl text-balance font-serif text-xl leading-snug text-ink">
        Egy nap, amely után másképp veszed a levegőt. Személyesen, kis csoportban, velem.
      </p>

      {/* Definíciós lista egyszintű div-ekkel (audit, 2026. december 12.): a címke a dd-ben látszik, a dt az ikon és a rejtett címke. */}
      <dl className="mt-8 grid max-w-3xl gap-4 text-[15px] sm:grid-cols-2">
        <div className="flex gap-3">
          <dt className="shrink-0">
            <CalendarDays className="mt-0.5 h-5 w-5 text-gold-ink" strokeWidth={1.25} aria-hidden />
            <span className="sr-only">Időpont</span>
          </dt>
          <dd>
            <span aria-hidden className="block text-xs uppercase tracking-[0.14em] text-ink-soft">Időpont</span>
            <span className="block text-forest">{formatEventDate(t.starts_at)}</span>
          </dd>
        </div>
        <div className="flex gap-3">
          <dt className="shrink-0">
            <Clock className="mt-0.5 h-5 w-5 text-gold-ink" strokeWidth={1.25} aria-hidden />
            <span className="sr-only">A nap ritmusa</span>
          </dt>
          <dd>
            <span aria-hidden className="block text-xs uppercase tracking-[0.14em] text-ink-soft">A nap ritmusa</span>
            <span className="block text-forest">{TRAINING_SCHEDULE}</span>
          </dd>
        </div>
        <div className="flex gap-3">
          <dt className="shrink-0">
            <MapPin className="mt-0.5 h-5 w-5 text-gold-ink" strokeWidth={1.25} aria-hidden />
            <span className="sr-only">Helyszín</span>
          </dt>
          <dd>
            <span aria-hidden className="block text-xs uppercase tracking-[0.14em] text-ink-soft">Helyszín</span>
            <span className="block text-forest">{t.is_online ? "Online" : (venueOf(t.location)?.name ?? t.location ?? "Budapest")}</span>
            {!t.is_online && venueAddress(t.location) && <span className="block text-sm text-ink-soft">{venueAddress(t.location)}</span>}
          </dd>
        </div>
        <div className="flex gap-3">
          <dt className="shrink-0">
            <Ticket className="mt-0.5 h-5 w-5 text-gold-ink" strokeWidth={1.25} aria-hidden />
            <span className="sr-only">Részvételi díj</span>
          </dt>
          <dd>
            <span aria-hidden className="block text-xs uppercase tracking-[0.14em] text-ink-soft">Részvételi díj</span>
            <span className="block text-forest">{formatHuf(price)}/fő</span>
          </dd>
        </div>
      </dl>

      <p className="mt-6 flex max-w-3xl gap-3 rounded-xl border border-gold/50 px-5 py-4 text-[15px] leading-relaxed text-ink">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" strokeWidth={1.25} aria-hidden />
        <span>{TRAINING_GUARANTEE}</span>
      </p>

      {/* Fő felhívás már az első képernyőn (audit, 2026. december 12.): gomb a jelentkezéshez, a naptár csak csendes link. */}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        {canRegister && (
          <a href="#jelentkezes" className={`${buttonPrimary} w-full min-[440px]:w-auto`} data-track="trening-fent-jelentkezes">
            <CtaLabel label={trainingCtaLabel(t.starts_at)} />
          </a>
        )}
        <a href={`${trainingPath(t.id)}/naptar.ics`} className={`${link} text-sm`}>
          <CalendarPlus className="h-4 w-4" aria-hidden /> Naptárba mentem
        </a>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <section aria-labelledby="miert" className="space-y-4 leading-relaxed text-ink-soft">
          <h2 id="miert" className="font-serif text-3xl text-forest">Miről szól ez a nap?</h2>
          <p>
            Mindenki helyett helytállsz, és közben a tested folyamatos készenlétben van. Ezen a napon megtanulod, hogyan veszed ezt
            észre, és hogyan hozod vissza magad nyugalomba a légzéssel, a figyelemmel és a testérzékeléssel.
          </p>
          <p>
            Ősi jógikus gyakorlatokkal dolgozunk, de mindent az életmódorvoslás szemével magyarázok el: mi történik közben a
            szívveréseddel, a légzéseddel, az idegrendszereddel, és miért működik. Nem kell hinned semmiben, elég kipróbálnod.
          </p>
          <p>
            Az alapokat tanuljuk: egy kíméletes, a legtöbb ember számára biztonságos légzést, amely a stresszes helyzetekben is jól használható, és egy könnyű,
            kezdőbarát meditációt, amelyet ébredés után és lefekvés előtt használhatsz. A napot egy vezetett mély pihenéssel zárjuk.
            Este úgy mész haza, hogy másnap reggeltől tudod, hogyan kezdj hozzá a rendszeres gyakorláshoz.
          </p>
        </section>
        <section aria-labelledby="mit-kapsz">
          <h2 id="mit-kapsz" className="font-serif text-2xl text-forest">Mit viszel haza?</h2>
          <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink-soft">
            {TRAINING_INCLUDES.map((x) => (
              <li key={x} className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {x}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="mit-tanulunk" className="mt-16">
        <h2 id="mit-tanulunk" className="font-serif text-3xl text-forest">Mit tanulunk ezen a napon?</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-3">
          {TRAINING_PRACTICES.map((p) => (
            <div key={p.title} className="rounded-xl border border-line p-6">
              <h3 className="font-serif text-xl text-forest">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{p.text}</p>
              <p className="mt-4 text-xs uppercase tracking-[0.14em] text-gold-ink">Kinek és mire ajánlott?</p>
              <ul className="mt-2 space-y-2 text-[15px] leading-relaxed text-ink-soft">
                {p.forWhom.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">{TRAINING_PRACTICES_NOTE}</p>
      </section>

      <section aria-labelledby="elonyok" className="mt-16">
        <h2 id="elonyok" className="font-serif text-3xl text-forest">Miért élőben?</h2>
        <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {TRAINING_BENEFITS.map(({ title, text }) => (
            <div key={title}>
              <h3 className="font-serif text-xl text-forest">{title}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="ritmus" className="mt-16">
        <h2 id="ritmus" className="font-serif text-3xl text-forest">A nap ritmusa</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          {TRAINING_SCHEDULE.charAt(0).toUpperCase() + TRAINING_SCHEDULE.slice(1)}. A gyakorlás és a rövid magyarázatok
          váltakoznak, hogy a figyelmed egész nap friss maradjon.
        </p>
        <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TRAINING_FLOW.map((s, i) => (
            <li key={s.title} className="border-t border-gold/40 pt-4">
              <span className="text-xs uppercase tracking-[0.16em] text-gold-ink">{i + 1}.</span>
              <h3 className="mt-1 font-serif text-xl text-forest">{s.title}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {canRegister && (
        <p className="mt-10">
          <a href="#jelentkezes" className={`${buttonPrimary} w-full min-[440px]:w-auto`} data-track="trening-kozep-jelentkezes">
            <CtaLabel label={trainingCtaLabel(t.starts_at)} />
          </a>
        </p>
      )}

      {t.description && (
        <section aria-label="Tudnivalók" className="mt-16">
          <EventDescription text={t.description} className="max-w-2xl" />
        </section>
      )}

      <section aria-labelledby="jo-tudni" className="mt-16">
        <h2 id="jo-tudni" className="font-serif text-3xl text-forest">Jó tudni</h2>
        <ul className="mt-4 max-w-2xl space-y-3 text-[15px] leading-relaxed text-ink-soft">
          <li>Nem kell előzetes tapasztalat, és semmilyen különleges felszerelés.</li>
          <li>
            Az időpontot{" "}
            <a href={googleCalendarUrl(cal)} target="_blank" rel="noopener" className="text-forest underline decoration-gold/50 underline-offset-4">
              elmentheted a Google Naptárba<span className="sr-only"> (új lapon nyílik)</span>
            </a>
            {!t.is_online && t.location && (
              <>
                , a helyszínt pedig{" "}
                <a href={mapsUrl(t.location)} target="_blank" rel="noopener" className="text-forest underline decoration-gold/50 underline-offset-4">
                  megnézheted a térképen<span className="sr-only"> (új lapon nyílik)</span>
                </a>
              </>
            )}
            .
          </li>
          <li>
            A részvételi díjat a jelentkezéskor bankkártyával fizeted (Stripe). Ha mégsem tudsz eljönni, a helyedet átadhatod
            valaki másnak; ha a Tréninget én mondom le, a teljes díjat visszakapod.
          </li>
          <li>
            Ha úgy érzed, nem érte meg, szólj nekem a Tréning végén, és kérdés nélkül visszaadom a teljes
            részvételi díjat.
          </li>
          <li>
            A Tréning gyorsan ad eszközöket, amelyekkel megalapozod a későbbi gyakorlásodat. Ha tovább mennél, az{" "}
            <Link href="/upaya-tarsasag" className="text-forest underline decoration-gold/50 underline-offset-4">
              Upāya Társaságban
            </Link>{" "}
            hétről hétre, felépített programban és heti élő közös meditációval folytathatod. A Társaság tananyaga más,
            és a Tréningre épül, de a Tréning nélkül is elkezdheted.
          </li>
        </ul>
      </section>

      {/* Valódi visszajelzések a döntés előtt (2026. december 12., audit). A tréning új, ezért a Meditációs Estek idézetei szerepelnek, így jelölve. */}
      <section className="mt-16">
        <Testimonials eyebrow="Visszajelzések a Meditációs Estekről" title="Akik már gyakoroltak velem" />
      </section>

      <CompassDivider className="my-14" />

      <GildedCard ornate className="mx-auto max-w-lg p-8">
        <div id="jelentkezes" className="scroll-mt-24">
          {fizetes === "sikeres" ? (
            <div role="status" className="space-y-3 leading-relaxed">
              <TrackPaidRegistration event="trening-jelentkezes" />
              <p className="font-serif text-2xl text-forest">Köszönöm, megkaptam a jelentkezésed.</p>
              <p className="text-ink-soft">
                A fizetés sikeres volt. Néhány percen belül e-mailben is elküldöm a visszaigazolást. Nagyon örülök, hogy jössz!
              </p>
            </div>
          ) : t.seats_left === 0 ? (
            <p className="text-ink-soft">Erre a Tréningre minden hely betelt. Ha szeretnéd, hogy szóljak a következőről, írj nekem.</p>
          ) : t.registration_open && price > 0 ? (
            <>
              <h2 className="mb-5 text-center font-serif text-3xl text-forest">Foglald le a helyed</h2>
              {fizetes === "megszakitva" && (
                <p role="status" className="mb-6 rounded-md border border-line px-4 py-3 text-sm text-ink-soft">
                  A fizetés nem fejeződött be, ezért a helyed nincs lefoglalva. Ha szeretnél jönni, küldd el újra az űrlapot.
                </p>
              )}
              <p className="mb-6 text-sm leading-relaxed text-ink-soft">
                A részvételi díj <span className="text-forest">{formatHuf(price)}/fő</span>, amelyet a jelentkezéskor bankkártyával
                fizetsz (Stripe). Ha valakivel együtt jönnél, ő is töltse ki az űrlapot. Ha úgy érzed, nem érte meg, szólj a Tréning végén,
                és visszakapod a teljes díjat.
              </p>
              <OpenEveningForm eventId={t.id} price={price} training />
            </>
          ) : (
            <p className="text-ink-soft">Erre a Tréningre most nem lehet jelentkezni.</p>
          )}
        </div>
      </GildedCard>

    </main>
  );
}
