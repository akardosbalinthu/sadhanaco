import Link from "next/link";
import { SkoolCta } from "@/components/skool-cta";
import { MapPin, Shirt, Sprout as SproutIcon, Ticket, Users } from "lucide-react";
import { createPublicClient } from "@/lib/supabase/public";
import { formatEventDate, formatHuf, formatTime } from "@/lib/site";
import { buttonPrimary, CompassDivider, GildedCard, PageHeader, SectionTitle } from "@/components/ornaments";
import { EveningLamp } from "@/components/illustrations";
import { Testimonials } from "@/components/testimonials";
import { OpenEveningWaitlistForm } from "./waitlist-form";
import { jsonLd, openEveningLd, pageMeta } from "@/lib/seo";
import { OPEN_EVENING_PRICE_HUF } from "@/lib/open-evening-form";

const FLOW = [
  { title: "Megérkezel", text: "Leülsz, és leteszed a napot. Nem kell bemutatkoznod, és semmit nem kell tudnod előre." },
  { title: "Megérted, mi történik", text: "Néhány percben elmondom, mi zajlik a testedben stressz alatt, és miért éppen a légzés a kulcs a megnyugváshoz." },
  { title: "Együtt gyakorlunk", text: "Vezetett légzés, figyelem, testérzékelés. Lépésről lépésre, a saját tempódban. Közben megérzed, milyen az, amikor az idegrendszered visszavált nyugalomba." },
  { title: "Csendben zárunk", text: "A végén egy kis csend. Aki szeretné, elmondhatja, mit tapasztalt, vagy kérdezhet." },
];

const GOOD_TO_KNOW = [
  { Icon: Users, title: "Kis csoport", text: "Legfeljebb 15 fő, hogy mindenkire jusson figyelem." },
  { Icon: SproutIcon, title: "Nem kell tapasztalat", text: "Ha még sosem meditáltál, éppen jó helyen vagy. Ha már gyakorolsz, itt elmélyítheted a gyakorlásodat." },
  { Icon: Shirt, title: "Kényelmes ruha", text: "Olyat vegyél fel, amelyben nyugodtan tudsz ülni és szabadon lélegezni." },
  {
    Icon: Ticket,
    title: `${formatHuf(OPEN_EVENING_PRICE_HUF)} / fő`,
    text: "A részvételi díjat a jelentkezéskor bankkártyával fizeted. Egyszerre két jegyet is vehetsz, és ha mégsem tudsz eljönni, a jegyed átadhatod valaki másnak.",
  },
];

export const metadata = pageMeta({
  title: "Meditáció Budapesten: Nyílt Meditációs Estek · Kardos Bálint",
  description:
    "Havonta egy nyugodt este Budapesten, legfeljebb 15 fővel: vezetett légzés- és figyelemgyakorlás, előzetes tapasztalat nélkül. Meditáció kezdőknek is.",
  path: "/nyilt-estek",
  shareTitle: "Nyílt Meditációs Estek Budapesten · Kardos Bálint",
});
export const dynamic = "force-dynamic"; // a szabad helyek mindig frissek legyenek

export default async function OpenEveningsPage() {
  const supabase = createPublicClient();
  const { data: events, error } = await supabase.rpc("public_open_evenings");

  return (
    <main className="py-16">
      {/* Az alkalmak strukturált adatként is (Event), hogy a Google eseménytalálatai között megjelenhessenek. */}
      {(events ?? []).length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd((events ?? []).map(openEveningLd)) }} />
      )}
      <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <PageHeader eyebrow="Havonta egyszer, Budapesten" title="Nyílt Meditációs Estek">
          <p className="font-serif text-xl text-ink">Egy este, amikor nem kell megfelelned semminek.</p>
          <p>
            Egy hét rohanás után nehéz egyedül megállni: otthon mindig akad még egy üzenet, egy feladat, egy képernyő. Itt
            kis csoportban, telefon nélkül, vezetett légzés- és figyelemgyakorlással tapasztalod meg, milyen, amikor a
            tested a készenlétből visszavált nyugalomba.
          </p>
          <p>Ha még sosem meditáltál, ez a legjobb kezdőpont. Hazafelé figyeld meg, mi változott benned.</p>
        </PageHeader>
        <EveningLamp className="mx-auto hidden h-44 w-44 lg:block" />
      </div>

      <section data-reveal className="mt-14" aria-labelledby="alkalmak">
        <h2 id="alkalmak" className="sr-only">
          Közelgő alkalmak
        </h2>
        <div className="space-y-4">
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
                <OpenEveningWaitlistForm source={empty ? "/nyilt-estek#ures" : "/nyilt-estek#lista"} />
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
