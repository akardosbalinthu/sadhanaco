import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { PageHeader, linkClass } from "@/components/ornaments";
import { absoluteUrl, jsonLd, nameParts, pageMeta } from "@/lib/seo";
import { getAsana } from "@/data/asanas";

import { SEATING_MODES, SEATING_PAGE_INTRO, SEATING_PRINCIPLES, SEATING_PROPS, SEATING_SITUATIONS } from "@/data/seating";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { REVISIONS, articleDates } from "@/data/revisions";
import type { CautionLevel } from "@/types/seating";

/** Ülés és kellékek (2026. december 13.): ülésmódok, kellékek és helyzet szerinti választó, ízületvédelmi szempontból. */
export const metadata = pageMeta({
  title: "Hogyan ülj meditációhoz? Ülésmódok és kellékek",
  description: "Szék, párna, térdelőpad vagy lótusz? 12 meditációs ülésmód és 7 kellék, ízületvédelmi szempontból, panasz szerinti választóval.",
  path: "/tudastar/ules",
});

const CAUTION_LABEL: Record<CautionLevel, string> = {
  alap: "Általános óvatosság",
  fokozott: "Fokozott óvatosság",
  magas: "Felügyeletet igényel",
};

const h2 = "font-serif text-3xl text-forest";
const modeName = new Map(SEATING_MODES.map((m) => [m.slug, m.name]));

function ModeLinks({ slugs }: { slugs: string[] }) {
  return (
    <>
      {slugs.map((s, i) => (
        <span key={s}>
          {i > 0 && " · "}
          <a href={`#${s}`} className={linkClass}>
            {modeName.get(s)}
          </a>
        </span>
      ))}
    </>
  );
}

export default function SeatingPage() {
  const revision = REVISIONS.find((r) => r.href === "/tudastar/ules");
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            ...articleDates("/tudastar/ules"),
            headline: "Hogyan ülj meditációhoz? Ülésmódok és kellékek",
            url: absoluteUrl("/tudastar/ules"),
            inLanguage: "hu-HU",
            author: { "@id": absoluteUrl("/#balint") },
            isPartOf: { "@type": "CollectionPage", name: "Tudástár", url: absoluteUrl("/tudastar") },
            ...(revision ? { dateModified: revision.date, datePublished: revision.first } : {}),
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Hogyan ülj meditációhoz?">
        {SEATING_PAGE_INTRO.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </PageHeader>

      <nav aria-label="Az oldal részei" className="mt-10 max-w-3xl text-sm">
        <ul className="flex flex-wrap gap-x-6 gap-y-1 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
          <li>
            <a href="#alapelvek" className={linkClass}>Alapelvek</a>
          </li>
          <li>
            <a href="#valaszto" className={linkClass}>Melyik ülés való neked?</a>
          </li>
          <li>
            <a href="#ulesmodok" className={linkClass}>Ülésmódok</a>
          </li>
          <li>
            <a href="#kellekek" className={linkClass}>Kellékek</a>
          </li>
        </ul>
      </nav>

      <section className="mt-12 max-w-3xl" aria-labelledby="alapelvek">
        <h2 id="alapelvek" className={h2}>
          Öt alapelv
        </h2>
        <ol className="mt-6 space-y-5">
          {SEATING_PRINCIPLES.map((p, i) => (
            <li key={p.title} className="flex gap-4">
              <span className="font-serif text-2xl leading-none text-gold-ink" aria-hidden>
                {i + 1}.
              </span>
              <div>
                <h3 className="font-medium text-forest">{p.title}</h3>
                <p className="mt-1 leading-relaxed text-ink-soft">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16" aria-labelledby="valaszto">
        <h2 id="valaszto" className={h2}>
          Melyik ülés való neked?
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          Ha van ízületi panaszod, vagy különleges élethelyzetben vagy, innen indulhatsz. Ha orvosod vagy gyógytornászod ettől eltérő
          szabályt adott, az az irányadó.
        </p>
        <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {SEATING_SITUATIONS.map((s) => (
            <li key={s.slug} id={s.slug} className="min-w-0 scroll-mt-24 rounded-lg border border-line p-5">
              <h3 className="font-serif text-xl text-forest">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.text}</p>
              <p className="mt-3 text-sm leading-relaxed">
                <span className="font-medium text-forest">Jó választás: </span>
                <ModeLinks slugs={s.recommended} />
              </p>
              <p className="mt-1 text-sm leading-relaxed">
                <span className="font-medium text-forest">Inkább kerüld: </span>
                <ModeLinks slugs={s.avoid} />
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16" aria-labelledby="ulesmodok">
        <h2 id="ulesmodok" className={h2}>
          {SEATING_MODES.length} ülésmód
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          A legkevésbé terhelőtől a legtöbb mozgékonyságot igénylőig. Ahol van, a testhelyzet anatómiáját az Ászanák Gyűjteményének
          adatlapja írja le részletesen.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SEATING_MODES.map((m) => {
            const asana = m.asana ? getAsana(m.asana) : undefined;
            return (
              <article key={m.slug} id={m.slug} className="min-w-0 scroll-mt-24 rounded-xl border border-line p-5 sm:p-7">
                <h3 className="font-serif text-2xl leading-snug text-forest">{m.name}</h3>
                <p className={`mt-2 text-xs uppercase tracking-[0.14em] ${m.caution === "alap" ? "text-ink-soft" : "text-alert"}`}>
                  {CAUTION_LABEL[m.caution]}
                </p>
                <p className="mt-4 leading-relaxed text-ink-soft">{m.summary}</p>
                <dl className="mt-5 space-y-4 text-sm leading-relaxed">
                  <div>
                    <dt className="font-medium text-forest">Kinek való</dt>
                    <dd className="mt-1 text-ink-soft">{m.goodFor.join(", ")}.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-forest">Kellékek</dt>
                    <dd className="mt-1 text-ink-soft">{m.props.join(", ")}.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-forest">Mire figyelj</dt>
                    <dd className="mt-1">
                      <ul className="list-disc space-y-1 pl-5 text-ink-soft">
                        {m.watch.map((w) => (
                          <li key={w.slice(0, 24)}>{w}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-forest">Mikor válassz mást</dt>
                    <dd className="mt-1">
                      <ul className="list-disc space-y-1 pl-5 text-ink-soft">
                        {m.avoidIf.map((w) => (
                          <li key={w.slice(0, 24)}>{w}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
                {asana && (
                  <p className="mt-5 text-sm">
                    <Link href={`/asanak/${asana.slug}`} className={`${linkClass} inline-flex min-h-11 items-center`}>
                      Az adatlap: {nameParts(asana.name).base}
                    </Link>
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-16" aria-labelledby="kellekek">
        <h2 id="kellekek" className={h2}>
          Kellékek
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          Semmit nem kell megvenned ahhoz, hogy elkezdj: takaróval, párnával és egy székkel minden ülésmód kipróbálható.
        </p>
        <dl className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {SEATING_PROPS.map((p) => (
            <div key={p.slug} id={p.slug} className="min-w-0 scroll-mt-24 rounded-lg border border-line p-5">
              <dt className="font-serif text-xl text-forest">{p.name}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink-soft">
                <p>{p.purpose}</p>
                <p className="mt-2">{p.choose}</p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <aside className="mt-16 flex max-w-3xl gap-3 rounded-lg border border-alert/30 bg-paper-deep/50 p-4 text-sm leading-relaxed text-ink-soft">
        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-alert" aria-hidden />
        <p>
          Ez az oldal ismeretterjesztő célú, nem orvosi tanács. Ízületi betegség, műtét vagy sérülés után a gyakorlás előtt beszélj az
          orvosoddal vagy a gyógytornászoddal.{" "}
          <Link href="/tudastar/modszertan" className={linkClass}>
            Hogyan készülnek az adatlapok?
          </Link>
        </p>
      </aside>

      <EncyclopediaFeedback collection="Ülés és kellékek" />
    </main>
  );
}
