import Link from "next/link";
import { SkoolCta } from "@/components/skool-cta";
import { CalendarDays, Eye, Hourglass, Mail, MapPin, MessageCircle, Shirt, Sprout as SproutIcon, Ticket, Users } from "lucide-react";
import { createPublicClient } from "@/lib/supabase/public";
import { formatEventDate, formatHuf, formatTime, SITE } from "@/lib/site";
import { buttonPrimary, CompassDivider, GildedCard, PageHeader, SectionTitle } from "@/components/ornaments";
import { EveningLamp } from "@/components/illustrations";
import { Testimonials } from "@/components/testimonials";
import { OpenEveningWaitlistForm } from "../nyilt-estek/waitlist-form";
import { absoluteUrl, jsonLd, openEveningLd, pageMeta } from "@/lib/seo";
import { trainingDate, upcomingTrainings, type Training } from "@/lib/trainings";
import { OPEN_EVENING_PRICE_HUF } from "@/lib/open-evening-form";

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
    title: `${formatHuf(OPEN_EVENING_PRICE_HUF)} / fő`,
    text: "A részvételi díjat a jelentkezéskor bankkártyával fizeted. Egyszerre két jegyet is vehetsz, és ha mégsem tudsz eljönni, a jegyed átadhatod valaki másnak.",
  },
];

/** Miért érdemes élőben elvégezni a képzést (a Skoolon ugyanez a tananyag a saját tempódban is elérhető). */
const WHY_LIVE = [
  { Icon: Eye, title: "Látom, hogyan lélegzel", text: "A légzést és a testtartást videón nehéz ellenőrizni. Élőben észreveszem, ha valami nem úgy megy, ahogy kellene, és ott helyben segítek." },
  { Icon: Hourglass, title: "Egy nap, megszakítás nélkül", text: "Telefon és teendők nélkül a figyelmed eljut olyan mélységig, ami rövid, napi alkalmakkal nehezen érhető el." },
  { Icon: MessageCircle, title: "Kérdezhetsz, amikor felmerül", text: "A kérdések gyakorlás közben jönnek. Azonnal választ kapsz, és nem bizonytalanul gyakorolsz tovább." },
];

export const metadata = pageMeta({
  title: "Élő események Budapesten: egynapos képzés és Nyílt Meditációs Estek · Kardos Bálint",
  description:
    "Személyesen, Budapesten: egynapos Jelenlét-képzés a légzés, a figyelem és a testérzékelés alapjairól, és havonta Nyílt Meditációs Est kis csoportban, előzetes tapasztalat nélkül.",
  path: "/elo-esemenyek",
  shareTitle: "Élő események Budapesten · Kardos Bálint",
});

/** Egynapos képzés strukturált adata (Event); a pontos időpont és a díj megadásáig csak a nap és a helyszín. */
function trainingLd(t: Training) {
  const url = absoluteUrl(`/elo-esemenyek#${t.id}`);
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${t.stage}: egynapos képzés`,
    description: "Egynapos élő képzés kis csoportban a légzés, a figyelem és a testérzékelés alapjairól.",
    startDate: t.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: t.location, address: { "@type": "PostalAddress", streetAddress: t.location, addressLocality: "Budapest", addressCountry: "HU" } },
    image: [absoluteUrl("/opengraph-image.png")],
    url,
    inLanguage: "hu-HU",
    organizer: { "@type": "Person", name: "Kardos Bálint", url: absoluteUrl("/rolam") },
    performer: { "@type": "Person", name: "Kardos Bálint" },
  };
}
export const dynamic = "force-dynamic"; // a szabad helyek mindig frissek legyenek

export default async function LiveEventsPage() {
  const supabase = createPublicClient();
  const { data: events, error } = await supabase.rpc("public_open_evenings");
  const trainings = upcomingTrainings();

  return (
    <main className="py-16">
      {/* Az alkalmak strukturált adatként is (Event), hogy a Google eseménytalálatai között megjelenhessenek. */}
      {((events ?? []).length > 0 || trainings.length > 0) && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd([...trainings.map(trainingLd), ...(events ?? []).map(openEveningLd)]) }}
        />
      )}
      <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <PageHeader eyebrow="Személyesen, Budapesten" title="Élő események">
          <p className="font-serif text-xl text-ink">Ahol együtt, egy teremben gyakorlunk.</p>
          <p>
            Kétféle alkalmat tartok. Az <a href="#kepzes" className="text-forest underline decoration-gold/50 underline-offset-4">egynapos képzésen</a> egy
            nap alatt, kis csoportban tanulod meg egy szakasz alapjait. A{" "}
            <a href="#nyilt-estek" className="text-forest underline decoration-gold/50 underline-offset-4">Nyílt Meditációs Esten</a> egy estére
            leteszed a hetet, és megtapasztalod, milyen, amikor a tested a készenlétből visszavált nyugalomba.
          </p>
          <p>Egyikhez sem kell előzetes tapasztalat.</p>
        </PageHeader>
        <EveningLamp className="mx-auto hidden h-44 w-44 lg:block" />
      </div>

      {trainings.length > 0 && (
        <section id="kepzes" aria-labelledby="kepzes-cim" className="mt-14 scroll-mt-24">
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Egynapos képzés</p>
          <h2 id="kepzes-cim" className="mt-3 text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
            Egy nap alatt megtanulod. 8 hét alatt a tiéd lesz.
          </h2>
          <div className="mt-8 space-y-4">
            {trainings.map((t) => (
              <GildedCard key={t.id} ornate className="scroll-mt-24 sm:p-8">
                <div id={t.id} className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">Az Upāya Társaság első szakasza</p>
                    <h3 className="mt-2 font-serif text-3xl text-forest">{t.stage}: egynapos képzés</h3>
                    <p className="mt-4 leading-relaxed text-ink-soft">
                      A Jelenlét az alap, amelyre minden további gyakorlás épül: a légzés, a figyelem és a testérzékelés. Ezen a napon
                      élőben, kis csoportban, velem tanulod meg, telefon nélkül, egyetlen nyugodt napon.
                    </p>
                    <p className="mt-3 leading-relaxed text-ink-soft">
                      A képzés után az Upāya Társaság Skool-közösségében folytathatod: a 8+1 hetes integrációs programban a tanultakból
                      mindennapi gyakorlás lesz, heti élő közös meditációval.
                    </p>
                  </div>
                  <dl className="space-y-4 border-t border-gold/30 pt-6 text-[15px] lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <div className="flex gap-3">
                      <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" strokeWidth={1.25} aria-hidden />
                      <div>
                        <dt className="sr-only">Időpont</dt>
                        <dd className="font-medium text-forest">{trainingDate(t)}</dd>
                        <dd className="text-ink-soft">{t.time ?? "A pontos időbeosztást hamarosan közzéteszem."}</dd>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" strokeWidth={1.25} aria-hidden />
                      <div>
                        <dt className="sr-only">Helyszín</dt>
                        <dd className="text-forest">{t.location}</dd>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Ticket className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" strokeWidth={1.25} aria-hidden />
                      <div>
                        <dt className="sr-only">Részvétel</dt>
                        <dd className="text-ink-soft">
                          {t.priceHuf ? `${formatHuf(t.priceHuf)} / fő` : "A részvételi díjat és a jelentkezés módját hamarosan itt közzéteszem."}
                        </dd>
                      </div>
                    </div>
                    {t.registrationUrl ? (
                      <a href={t.registrationUrl} className={buttonPrimary}>
                        Jelentkezem
                      </a>
                    ) : (
                      <a
                        href={`mailto:${SITE.email}?subject=${encodeURIComponent(`${t.stage} képzés, ${trainingDate(t)}`)}`}
                        className={buttonPrimary}
                        data-umami-event="kepzes-erdeklodes"
                      >
                        <Mail className="h-4 w-4" aria-hidden /> Érdekel, szólj elsőként
                      </a>
                    )}
                  </dl>
                </div>
              </GildedCard>
            ))}
          </div>

          <h3 className="mt-14 font-serif text-2xl text-forest">Miért érdemes élőben?</h3>
          <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-3">
            {WHY_LIVE.map(({ Icon, title, text }) => (
              <div key={title}>
                <Icon className="h-5 w-5 text-gold-ink" strokeWidth={1.25} aria-hidden />
                <h4 className="mt-3 font-serif text-xl text-forest">{title}</h4>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
            Ha nem tudsz eljönni, ugyanezt a tananyagot a saját tempódban, bárhonnan is elvégezheted az{" "}
            <Link href="/upaya-tarsasag" className="text-forest underline decoration-gold/50 underline-offset-4">
              Upāya Társaságban
            </Link>
            .
          </p>
        </section>
      )}

      {trainings.length > 0 && <CompassDivider className="my-20" />}

      <section id="nyilt-estek" data-reveal className={`${trainings.length > 0 ? "" : "mt-14 "}scroll-mt-24`} aria-labelledby="alkalmak">
        <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Havonta egyszer</p>
        <h2 id="alkalmak" className="mt-3 text-balance font-serif text-3xl leading-snug text-forest sm:text-4xl">
          Nyílt Meditációs Estek
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
          Egy este, amikor nem kell megfelelned semminek. Kis csoportban, telefon nélkül, vezetett légzés- és figyelemgyakorlással.
          Ha még sosem meditáltál, ez a legjobb kezdőpont.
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
                      {e.donation_based ? "Adomány alapú" : e.price_external_huf === 0 ? "Díjmentes" : `${formatHuf(e.price_external_huf)} / fő`}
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
          Egy este jó kezdet. De a nyugalom a hétköznapokban dől el. Az Upāya Társaságban hétről hétre együtt gyakorlunk
          online, tréningekkel, integrációs programokkal és élő közös alkalmakkal.
        </p>
        <div className="mt-8 flex justify-center">
          <SkoolCta variant="secondary" />
        </div>
      </section>
    </main>
  );
}
