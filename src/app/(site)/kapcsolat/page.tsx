import Link from "next/link";
import { Mail } from "lucide-react";
import { CompassDivider, GildedCard, PageHeader, linkClass } from "@/components/ornaments";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { ContactForm } from "./contact-form";

export const metadata = pageMeta({
  title: "Kapcsolatfelvétel · Kardos Bálint",
  description:
    "Kérdésed van a Bevezető Tréningről, a Meditációs Estekről vagy az Upāya Társaságról? Írj nekem az űrlapon vagy e-mailben, minden üzenetre én válaszolok.",
  path: "/kapcsolat",
});

/** Gyakori kérdések helye: ha a válasz már megvan valahol, a látogatónak nem kell várnia rá. */
const SHORTCUTS: [string, string][] = [
  ["/elo-esemenyek", "Időpontok, helyszín és árak: Élő események"],
  ["/ut", "Melyik lehetőség való nekem? Az út négy lépésben"],
  ["/upaya-tarsasag#tagsag", "A tagság részletei: Rendszeres gyakorlás"],
  ["/ingyenes", "Az ingyenes bevezető levelek: Ingyenes alapozó"],
];

/** Kapcsolati oldal (audit, 5. kör). */
const CONTACT_LD = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: absoluteUrl("/kapcsolat"),
  name: "Kapcsolatfelvétel",
  inLanguage: "hu-HU",
  isPartOf: { "@id": `${absoluteUrl("/")}#website` },
  about: { "@id": `${absoluteUrl("/")}#organization` },
};

/** Kapcsolatfelvétel (2026. december 14., Bálint kérése): űrlap, közvetlen e-mail, közösségi oldalak, biztonsági megjegyzés. */
export default function ContactPage() {
  return (
    <main className="py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(CONTACT_LD) }} />
      <PageHeader eyebrow="Kapcsolat" title="Kapcsolatfelvétel">
        <p>
          Kérdésed van a Bevezető Tréningről, a Meditációs Estekről vagy az Upāya Társaságról? Elakadtál a gyakorlásban, vagy
          csak nem tudod, hol kezdj? Írj nekem. Minden üzenetet én magam olvasok el, és válaszolok rá.
        </p>
      </PageHeader>
      <CompassDivider className="my-12" />
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
        <GildedCard>
          <h2 className="font-serif text-2xl text-forest">Írj nekem</h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </GildedCard>
        <div className="space-y-10 text-ink-soft">
          <section aria-labelledby="kozvetlenul">
            <h2 id="kozvetlenul" className="text-xs uppercase tracking-[0.18em] text-gold-ink">
              Közvetlenül is írhatsz
            </h2>
            <a href={`mailto:${SITE.email}`} className={`${linkClass} mt-3 inline-flex min-h-11 items-center gap-2 break-all`} data-track="kapcsolat-email">
              <Mail className="h-4 w-4 shrink-0" aria-hidden />
              {SITE.email}
            </a>
            <p className="mt-2 text-sm leading-relaxed">
              A bevezető leveleimre is válaszolhatsz, azok is hozzám érkeznek.
            </p>
          </section>
          <section aria-labelledby="kovess">
            <h2 id="kovess" className="text-xs uppercase tracking-[0.18em] text-gold-ink">
              Közösségi oldalak
            </h2>
            <ul className="mt-3 space-y-1">
              <li>
                <a href={SITE.social.facebook} target="_blank" rel="noopener" className={`${linkClass} inline-flex min-h-11 items-center`} data-track="facebook">
                  Upāya Társaság a Facebookon
                </a>
              </li>
              <li>
                <a href={SITE.social.instagram} target="_blank" rel="noopener" className={`${linkClass} inline-flex min-h-11 items-center`} data-track="instagram-upaya">
                  @upayatarsasag az Instagramon
                </a>
              </li>
              <li>
                <a href={SITE.social.instagramBalint} target="_blank" rel="noopener" className={`${linkClass} inline-flex min-h-11 items-center`} data-track="instagram-balint">
                  @akardosbalint az Instagramon
                </a>
              </li>
            </ul>
          </section>
          <section aria-labelledby="sajto">
            <h2 id="sajto" className="text-xs uppercase tracking-[0.18em] text-gold-ink">
              Sajtó és együttműködés
            </h2>
            <p className="mt-3 text-sm leading-relaxed">
              Újságíróként, szerkesztőként vagy jógaiskolaként bemutatkozást, fotókat, témákat és a Tudástár hivatkozási módját
              itt találod:
            </p>
            <Link href="/sajto" className={`${linkClass} mt-1 inline-flex min-h-11 items-center`} data-track="kapcsolat-sajto">
              Sajtó és együttműködés
            </Link>
          </section>
          <section aria-labelledby="gyors">
            <h2 id="gyors" className="text-xs uppercase tracking-[0.18em] text-gold-ink">
              Lehet, hogy itt már megvan a válasz
            </h2>
            <ul className="mt-3 space-y-1">
              {SHORTCUTS.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className={`${linkClass} inline-flex min-h-11 items-center`}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="fontos" className="rounded-lg border border-line px-5 py-4 text-sm leading-relaxed">
            <h2 id="fontos" className="font-medium text-ink">
              Fontos
            </h2>
            <p className="mt-2">
              E-mailben orvosi vagy pszichológiai tanácsot nem tudok adni. Ha lelki krízisben vagy, hívd a <span className="whitespace-nowrap">116-123-as</span> lelki
              elsősegély-vonalat, vagy a <span className="whitespace-nowrap">112-t</span>. Arról, hogy mikor kérj szakmai segítséget, itt olvashatsz:{" "}
              <Link href="/tudastar/segitseg" className={linkClass}>
                Mikor kérj segítséget?
              </Link>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
