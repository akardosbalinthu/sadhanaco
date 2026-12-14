import Link from "next/link";
import { Phone } from "lucide-react";
import { PageHeader, linkClass } from "@/components/ornaments";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { HELPLINES, HELP_ASK_FIRST, HELP_CHECKED, HELP_DIFFICULTIES, HELP_PROFESSIONALS } from "@/data/help";
import { createGlossaryLinker } from "@/components/glossary-text";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { REVISIONS, huDate, articleDates } from "@/data/revisions";

/** „Mikor kérj segítséget?” (2026. december 13.): segélyvonalak, a gyakorlás lehetséges nehézségei, kihez fordulj. */
export const metadata = pageMeta({
  title: "Mikor kérj segítséget? Elsősegély a meditáció nehézségeihez",
  description: "Segélyvonalak éjjel-nappal (112, 116-123, 116-111), a meditáció és a légzőgyakorlatok lehetséges nehézségei, és hogy kihez fordulj, ha baj van.",
  path: "/tudastar/segitseg",
});

const h2 = "font-serif text-3xl text-forest";

export default function HelpPage() {
  const revision = REVISIONS.find((r) => r.href === "/tudastar/segitseg");
  const link = createGlossaryLinker();
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            ...articleDates("/tudastar/segitseg"),
            headline: "Mikor kérj segítséget?",
            url: absoluteUrl("/tudastar/segitseg"),
            inLanguage: "hu-HU",
            author: { "@id": absoluteUrl("/#balint") },
            isPartOf: { "@type": "CollectionPage", name: "Tudástár", url: absoluteUrl("/tudastar") },
            ...(revision ? { dateModified: revision.date, datePublished: revision.first } : {}),
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Mikor kérj segítséget?">
        <p>
          A légzés és a meditáció sokaknak segít, de nem helyettesíti az orvost vagy a terapeutát. Ezen az oldalon egy helyen találod,
          kit hívhatsz, ha baj van, milyen jelekre figyelj gyakorlás közben, és kihez fordulhatsz.
        </p>
      </PageHeader>

      <section
        aria-labelledby="azonnal"
        className="mt-10 max-w-3xl rounded-xl border border-alert/40 bg-paper-deep/50 p-5 sm:p-7"
      >
        <h2 id="azonnal" className="font-serif text-2xl text-forest">
          Ha most veszélyben vagy
        </h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Ha bántanád magad, vagy valaki más élete van veszélyben, hívd a{" "}
          <a href="tel:112" className={`${linkClass} font-medium`}>
            112-t
          </a>
          . Ha beszélni szeretnél valakivel, a lelki elsősegély éjjel-nappal, ingyenesen hívható:{" "}
          <a href="tel:116123" className={`${linkClass} font-medium`}>
            116-123
          </a>
          .
        </p>
      </section>

      <section className="mt-16" aria-labelledby="vonalak">
        <h2 id="vonalak" className={h2}>
          Segélyvonalak
        </h2>
        <ul className="mt-6 grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
          {HELPLINES.map((h) => (
            <li key={h.number} className="min-w-0 rounded-lg border border-line p-5">
              <p className="font-serif text-xl text-forest">{h.name}</p>
              <p className="mt-2">
                <a href={`tel:${h.tel}`} className={`${linkClass} inline-flex min-h-11 items-center gap-2 text-lg font-medium`}>
                  <Phone className="h-4 w-4 text-gold-ink" aria-hidden />
                  {h.number}
                </a>
              </p>
              <p className="text-sm text-gold-ink">{h.when}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{h.for}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-soft">
          A számokat {huDate(HELP_CHECKED)} ellenőriztem kormányzati és intézményi forrásokból. Ha valamelyik nem működik, a lelki
          elsősegély-szolgálatok teljes listáját az{" "}
          <a href="https://egeszsegvonal.gov.hu/maradj-egeszseges/lelki-egeszseg/lelkisegely/lelkisegely-szolgalatok.html" className={linkClass} rel="noopener">
            Egészségvonal oldalán
          </a>{" "}
          találod.
        </p>
      </section>

      <section className="mt-16 max-w-3xl" aria-labelledby="nehezsegek">
        <h2 id="nehezsegek" className={h2}>
          Ha a gyakorlás közben nehéz lesz
        </h2>
        <div className="mt-4 space-y-4 leading-relaxed text-ink-soft">
          {HELP_DIFFICULTIES.intro.map((p) => (
            <p key={p.slice(0, 24)}>{link(p)}</p>
          ))}
        </div>
        <h3 className="mt-8 font-medium text-forest">Jelek, amelyekre figyelj</h3>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-ink-soft marker:text-gold">
          {HELP_DIFFICULTIES.signs.map((s) => (
            <li key={s}>{link(s)}</li>
          ))}
        </ul>
        <h3 className="mt-8 font-medium text-forest">Mit tehetsz?</h3>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 leading-relaxed text-ink-soft marker:text-gold-ink">
          {HELP_DIFFICULTIES.whatToDo.map((s) => (
            <li key={s}>{link(s)}</li>
          ))}
        </ol>
        <p className="mt-6 text-sm leading-relaxed text-ink-soft">
          Az adatlapokon a „Ha túl sok lesz”, a „Mikor hagyd abba azonnal?” és a „Mikor állj meg?” rész technikánként is leírja a
          megállás jeleit. A{" "}
          <Link href="/fogalomtar/tolerancia-ablak" className={linkClass}>
            tolerancia-ablak
          </Link>{" "}
          fogalma segít megérteni, miért.
        </p>
      </section>

      <section className="mt-16 max-w-3xl" aria-labelledby="elobb">
        <h2 id="elobb" className={h2}>
          Kinek érdemes előbb orvossal beszélnie?
        </h2>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Elmélyültebb meditáció vagy erőteljesebb légzőgyakorlat előtt egyeztess az orvosoddal vagy a terapeutáddal, ha ezek közül
          valamelyik rád illik:
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-ink-soft marker:text-gold">
          {HELP_ASK_FIRST.map((s) => (
            <li key={s}>{link(s)}</li>
          ))}
        </ul>
      </section>

      <section className="mt-16" aria-labelledby="kihez">
        <h2 id="kihez" className={h2}>
          Kihez fordulhatsz?
        </h2>
        <dl className="mt-6 grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
          {HELP_PROFESSIONALS.map((p) => (
            <div key={p.title} className="min-w-0 rounded-lg border border-line p-5">
              <dt className="font-serif text-xl text-forest">{p.title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink-soft">{p.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="mt-16 max-w-3xl text-sm leading-relaxed text-ink-soft">
        Ez az oldal tájékoztató jellegű, nem orvosi tanács. Ha bizonytalan vagy, inkább kérdezz meg egy szakembert még egyszer.{" "}
        <Link href="/tudastar/modszertan" className={linkClass}>
          Hogyan készülnek az adatlapok?
        </Link>
      </p>

      <EncyclopediaFeedback collection="Mikor kérj segítséget?" />
    </main>
  );
}
