import Link from "next/link";
import { PathCta } from "@/components/path-cta-server";
import { eveningCtaLabel, PathCtaView, trainingCtaLabel } from "@/components/path-cta";
import { ArrowRight, CalendarDays, HeartHandshake, Lightbulb, Mail, MapPin, Shirt, Sprout as SproutIcon, Sunrise, Ticket, Users, Waves } from "lucide-react";
import { createPublicClient } from "@/lib/supabase/public";
import { formatEventDate, formatHuf, formatTime, SITE } from "@/lib/site";
import { buttonPrimary, CompassDivider, GildedCard, PageHeader, SectionTitle } from "@/components/ornaments";
import { EveningLamp } from "@/components/illustrations";
import { Testimonials } from "@/components/testimonials";
import { OpenEveningWaitlistForm } from "../nyilt-estek/waitlist-form";
import { jsonLd, openEveningLd, pageMeta, TRAINING_SHARE_IMAGE } from "@/lib/seo";
import { loadTrainings, TRAINING_BENEFITS, TRAINING_SCHEDULE, trainingPath, type TrainingItem } from "@/lib/trainings";
import { OPEN_EVENING_PRICE_HUF } from "@/lib/open-evening-form";
import { venueAddress, venueOf } from "@/lib/venues";

const FLOW = [
  { title: "Megérkezel", text: "Leülsz, és leteszed a napot. Nem kell bemutatkoznod, és semmit nem kell tudnod előre." },
  { title: "Megérted, mi történik", text: "Néhány percben elmondom, mi zajlik a testedben stressz alatt, és miért éppen a légzés a kulcs a megnyugváshoz." },
  { title: "Együtt gyakorlunk", text: "Vezetett légzés, figyelem, testérzékelés. Lépésről lépésre, a saját tempódban. Közben megérzed, milyen az, amikor az idegrendszered visszavált nyugalomba." },
  { title: "Csendben zárunk", text: "A végén egy kis csend. Aki szeretné, elmondhatja, mit tapasztalt, vagy kérdezhet." },
];

const GOOD_TO_KNOW = [
  { Icon: Users, title: "Kis csoport", text: "Legfeljebb 8 fő, hogy mindenkire jusson figyelem." },
  { Icon: SproutIcon, title: "Nem kell tapasztalat", text: "Ha még sosem meditáltál, éppen jó helyen vagy. Ha már gyakorolsz, itt elmélyítheted a gyakorlásodat." },
  { Icon: Shirt, title: "Kényelmes ruha", text: "Olyat vegyél fel, amelyben nyugodtan tudsz ülni és szabadon lélegezni." },
  {
    Icon: Ticket,
    title: `${formatHuf(OPEN_EVENING_PRICE_HUF)}/fő`,
    text: "A részvételi díjat a jelentkezéskor bankkártyával fizeted. Egyszerre két jegyet is vehetsz, és ha mégsem tudsz eljönni, a jegyed átadhatod valaki másnak.",
  },
];

const BENEFIT_ICONS = [Lightbulb, HeartHandshake, Sunrise, Waves, SproutIcon, Users];

export const metadata = pageMeta({
  title: "Élő Tréning és Meditációs Est Budapesten · Kardos Bálint",
  description:
    "Egynapos Tréning a légzés és a figyelem alapjairól, és havonta Meditációs Est kis csoportban, Budapesten. Előzetes tapasztalat nélkül is.",
  path: "/elo-esemenyek",
  shareTitle: "Élő események Budapesten · Kardos Bálint",
  image: TRAINING_SHARE_IMAGE,
});

// Percenként frissül (a betelt állapot legfeljebb egy percet késhet; a foglalást az adatbázis úgyis ellenőrzi),
// sikeres fizetés és admin-módosítás után azonnal (revalidatePath). Rendszeraudit, 2026. december 19.
export const revalidate = 60;

export default async function LiveEventsPage() {
  const supabase = createPublicClient();
  const [{ data: events, error }, trainings] = await Promise.all([supabase.rpc("public_open_evenings"), loadTrainings()]);

  return (
    <main className="py-16">
      {/* Az alkalmak strukturált adatként is (Event), hogy a Google eseménytalálatai között megjelenhessenek. */}
      {((events ?? []).length > 0 || trainings.length > 0) && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd([
              ...trainings.filter((t): t is TrainingItem & { id: string } => t.id !== null).map((t) => openEveningLd(t, trainingPath(t.id))),
              ...(events ?? []).map((e) => openEveningLd(e)),
            ]) }}
        />
      )}
      <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <PageHeader eyebrow="Személyesen, Budapesten" title="Élő események">
          <p className="font-serif text-xl text-ink">Ahol együtt, egy teremben gyakorlunk.</p>
          <p>
            Kétféle alkalmat tartok. Az <a href="#trening" className="text-forest underline decoration-gold/50 underline-offset-4">egynapos Tréningen</a> egy
            teljes napon át, kis csoportban ismered meg a légzés, a figyelem és a testérzékelés alapjait. A{" "}
            <a href="#nyilt-estek" className="text-forest underline decoration-gold/50 underline-offset-4">Meditációs Esten</a> egy estére
            leteszed a hetet, és megtapasztalod, milyen, amikor a tested a készenlétből visszavált nyugalomba.
          </p>
          {/* Az első képernyőn két gomb a következő alkalmakhoz (audit, 2026. december 14.), a főoldalhoz hasonlóan. */}
          <PathCtaView
            className="pt-2"
            event="esemenyek-nyito"
            trainingHref={trainings[0]?.id ? trainingPath(trainings[0].id) : "#trening"}
            trainingLabel={trainingCtaLabel(trainings[0]?.starts_at)}
            eveningHref={events?.[0] ? `/nyilt-estek/${events[0].id}` : "#nyilt-estek"}
            eveningLabel={eveningCtaLabel(events?.[0]?.starts_at)}
            skoolNote="Egyikhez sem kell előzetes tapasztalat."
          />
        </PageHeader>
        <EveningLamp className="mx-auto hidden h-44 w-44 lg:block" />
      </div>

      {trainings.length > 0 && (
        <section id="trening" aria-labelledby="trening-cim" className="mt-14 scroll-mt-24">
          <span id="kepzes" aria-hidden className="block" />
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Egynapos élő Tréning</p>
          <h2 id="trening-cim" className="mt-3 text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
            Egy nap, amely után másképp veszed a levegőt.
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
            Egy teremben, kis csoportban, velem. Megérted, mi történik a testedben feszültség alatt, és este néhány egyszerű
            eszközzel mész haza, amelyet másnap reggeltől használhatsz.
          </p>
          <div className="mt-8 space-y-4">
            {trainings.map((t) => (
              <TrainingCard key={t.id ?? t.starts_at} t={t} />
            ))}
          </div>

          <h3 className="mt-14 font-serif text-2xl text-forest">Miért érdemes élőben?</h3>
          <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {TRAINING_BENEFITS.map(({ title, text }, i) => {
              const Icon = BENEFIT_ICONS[i] ?? Lightbulb;
              return (
                <div key={title}>
                  <Icon className="h-5 w-5 text-gold-ink" strokeWidth={1.25} aria-hidden />
                  <h4 className="mt-3 font-serif text-xl text-forest">{title}</h4>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{text}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
            Ha a nap után tovább mennél, az{" "}
            <Link href="/upaya-tarsasag" className="text-forest underline decoration-gold/50 underline-offset-4">
              Upāya Társaságban
            </Link>{" "}
            hétről hétre, felépített programban folytathatod.
          </p>
        </section>
      )}

      {trainings.length > 0 && <CompassDivider className="my-20" />}

      <section id="nyilt-estek" data-reveal className={`${trainings.length > 0 ? "" : "mt-14 "}scroll-mt-24`} aria-labelledby="alkalmak">
        <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Havonta egyszer</p>
        <h2 id="alkalmak" className="mt-3 text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
          Meditációs Estek
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
          Egy este, amikor nem kell megfelelned semminek. Kis csoportban, telefon nélkül, vezetett légzés- és figyelemgyakorlással.
          Minden hónapban más témával és más meditációval készülök, így minden est új. Ha még sosem meditáltál, ez a legjobb
          kezdőpont.
        </p>
        <div className="mt-8 space-y-4">
          {error && <p className="text-ink-soft">Az alkalmak listája most nem érhető el. Kérlek, nézz vissza egy kicsit később.</p>}

          {(events ?? []).map((e) => {
            return (
              <GildedCard key={e.id} className="group flex flex-wrap items-center justify-between gap-5 transition-colors duration-500 hover:border-gold/60">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">
                    {formatEventDate(e.starts_at)} · {formatTime(e.starts_at)}
                    {e.ends_at ? ` és ${formatTime(e.ends_at)} között` : ""}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-forest">
                    {/* Az egész kártya kattintható: a cím linkje kitölti a dobozt. */}
                    <Link href={`/nyilt-estek/${e.id}`} className="after:absolute after:inset-0 after:rounded-lg">
                      {e.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] text-ink-soft">
                    {e.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                        {e.is_online ? "Online" : e.location}
                      </span>
                    )}
                    <span>
                      {e.donation_based ? "Adomány alapú" : e.price_external_huf === 0 ? "Díjmentes" : `${formatHuf(e.price_external_huf)}/fő`}
                    </span>
                  </p>
                </div>
                {e.registration_open && (
                  <Link href={`/nyilt-estek/${e.id}`} className={`${buttonPrimary} relative z-10`}>
                    Lefoglalom a helyem
                  </Link>
                )}
              </GildedCard>
            );
          })}
        </div>

        {/* Értesítéskérés: üres listánál ez a fő teendő, egyébként a lista alatt, ha egyik időpont sem jó. */}
        {(() => {
          const empty = (events ?? []).length === 0;
          return (
            <div
              className={
                empty
                  ? "mt-6 rounded-2xl border border-line bg-paper-deep/60 px-5 py-6 sm:px-8 sm:py-8"
                  : "mt-8 rounded-lg border border-line px-5 py-6 sm:px-8"
              }
            >
              <p className={empty ? "font-serif text-2xl text-forest" : "font-serif text-xl text-forest"}>
                {error ? "Kérj értesítést az új estekről." : empty ? "Most nincs meghirdetett alkalom." : "Egyik időpont sem jó?"}
              </p>
              <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">
                {empty
                  ? "Add meg a keresztneved és az e-mail-címed, és amint kiírom a következő estet, szólok, hogy időben lefoglalhasd a helyed. Más levelet nem küldök."
                  : "Szólok, amikor kiírom a következő estet. Más levelet nem küldök."}
              </p>
              <div className="mt-5 max-w-2xl">
                <OpenEveningWaitlistForm source={empty ? "/elo-esemenyek#ures" : "/elo-esemenyek#lista"} />
              </div>
            </div>
          );
        })()}
      </section>

      <CompassDivider className="my-20" />

      <section data-reveal>
        <SectionTitle eyebrow="Mi történik egy esten?" title="Egy nyugodt este, négy lépésben." />
        <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {FLOW.map((f, i) => (
            <li key={f.title} className="border-t border-gold/30 pt-5">
              <span className="font-serif text-2xl text-gold-ink">{i + 1}.</span>
              <h3 className="mt-2 font-serif text-xl text-forest">{f.title}</h3>
              <p className="mt-2 text-[15px] text-ink-soft">{f.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <CompassDivider className="my-20" />

      <section data-reveal>
        <Testimonials eyebrow="Visszajelzések" title="Így élték meg a résztvevők" />
      </section>
      <CompassDivider className="my-20" />

      <section data-reveal>
        <SectionTitle eyebrow="Jó tudni" title="Mielőtt jelentkezel" />
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {GOOD_TO_KNOW.map(({ Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <Icon className="mt-1 h-5 w-5 shrink-0 text-gold-ink" strokeWidth={1.25} aria-hidden />
              <div>
                <h3 className="font-serif text-xl text-forest">{title}</h3>
                <p className="mt-1 text-[15px] text-ink-soft">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CompassDivider className="my-20" />

      <section data-reveal className="text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Ha jólesett az este</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-balance font-serif text-3xl leading-snug text-forest">
          Vidd haza a nyugalmat, és tartsd is meg.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-ink-soft">
          Egy este jó kezdet. De a nyugalom a hétköznapokban dől el. Otthon az ingyenes eszközökkel folytathatod, egy teljes
          napon pedig személyesen, velem tanulod meg az alapokat.
        </p>
        <PathCta className="mt-8" center event="elo-esemenyek" />
      </section>
    </main>
  );
}

/** Egy meghirdetett tréning kártyája: a lényeg és a jelentkezés gombja (a részletek a tréning saját oldalán). */
function TrainingCard({ t }: { t: TrainingItem }) {
  const price = t.price_external_huf ?? 0;
  const full = t.seats_left === 0;
  return (
    <GildedCard ornate className="transition-colors duration-500 hover:border-gold/60 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">Egynapos Tréning · előzetes tapasztalat nélkül</p>
          <h3 className="mt-2 font-serif text-3xl text-forest">
            {/* Az egész kártya kattintható: a cím linkje kitölti a dobozt. */}
            {t.id ? (
              <Link href={trainingPath(t.id)} className="after:absolute after:inset-0 after:rounded-lg">
                {t.title}
              </Link>
            ) : (
              t.title
            )}
          </h3>
          <p className="mt-4 leading-relaxed text-ink-soft">
            A légzés, a figyelem és a testérzékelés alapjai egyetlen napon, ősi jógikus gyakorlatokkal és az életmódorvoslás
            érthető magyarázataival. Látom, hogyan lélegzel, ott helyben segítek, és minden kérdésedre azonnal választ kapsz.
          </p>
          <p className="mt-3 leading-relaxed text-ink-soft">
            Telefon és teendők nélkül, egy teljes napon át csak erre figyelsz. Ilyen mélységet otthon, rövid alkalmakkal nehéz
            elérni.
          </p>
        </div>
        {/* Definíciós lista: a dl alatt csak egyszintű div, benne dt és dd; a gomb a listán kívül (audit, 2026. december 12.). */}
        <div className="space-y-4 border-t border-gold/30 pt-6 text-[15px] lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <dl className="space-y-4">
            <div className="flex gap-3">
              <dt className="shrink-0">
                <CalendarDays className="mt-0.5 h-5 w-5 text-gold-ink" strokeWidth={1.25} aria-hidden />
                <span className="sr-only">Időpont</span>
              </dt>
              <dd>
                <span className="block font-medium text-forest">{formatEventDate(t.starts_at)}</span>
                <span className="block text-ink-soft">{TRAINING_SCHEDULE}</span>
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="shrink-0">
                <MapPin className="mt-0.5 h-5 w-5 text-gold-ink" strokeWidth={1.25} aria-hidden />
                <span className="sr-only">Helyszín</span>
              </dt>
              <dd className="text-forest">
                {venueOf(t.location)?.name ?? t.location ?? "Budapest"}
                {venueAddress(t.location) && <span className="block text-sm text-ink-soft">{venueAddress(t.location)}</span>}
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="shrink-0">
                <Ticket className="mt-0.5 h-5 w-5 text-gold-ink" strokeWidth={1.25} aria-hidden />
                <span className="sr-only">Részvételi díj</span>
              </dt>
              <dd>
                <span className="block text-forest">{formatHuf(price)}/fő</span>
                <span className="block text-ink-soft">
                  {full
                    ? "Minden hely betelt."
                    : "Elégedettségi garanciával: ha nem érte meg, visszakapod a díjat."}
                </span>
              </dd>
            </div>
          </dl>
          {t.id ? (
            <Link href={trainingPath(t.id)} className={`${buttonPrimary} relative z-10`} data-track="trening-reszletek">
              {full || !t.registration_open ? "Részletek" : "Részletek és jelentkezés"} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          ) : (
            <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(t.title)}`} className={buttonPrimary}>
              <Mail className="h-4 w-4" aria-hidden /> Írok, és jelentkezem
            </a>
          )}
        </div>
      </div>
    </GildedCard>
  );
}
