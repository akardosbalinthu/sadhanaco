import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { PageHeader, linkClass } from "@/components/ornaments";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import {
  EVIDENCE_CELLS,
  EVIDENCE_LEVEL_ORDER,
  EVIDENCE_LEVELS,
  EVIDENCE_OUTCOMES,
  EVIDENCE_PRACTICES,
  evidenceCell,
  type EvidenceLevel,
} from "@/data/evidence-map";
import { STUDY_TYPES, citationLabel, getResearch } from "@/data/research";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { REVISIONS, articleDates } from "@/data/revisions";

/** Bizonyítéktérkép (2026. december 13.): panaszonként és gyakorlattípusonként, a Kutatástár összefoglaló elemzéseiből. */
export const metadata = pageMeta({
  title: "Bizonyítéktérkép: mire hat a meditáció, a jóga és a légzés?",
  description: "Stressz, szorongás, alvás, vérnyomás, fájdalom: mennyire erős a bizonyíték a meditációra, a jógára és a légzőgyakorlatokra? Összefoglaló elemzések alapján.",
  path: "/tudastar/bizonyitekterkep",
});

const h2 = "font-serif text-3xl text-forest";

function LevelMark({ level }: { level: EvidenceLevel }) {
  const filled = level === "erosebb" ? 3 : level === "kozepes" ? 2 : level === "gyenge" ? 1 : 0;
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-flex gap-0.5" aria-hidden>
        {level === "vegyes" ? (
          <span className="font-serif text-base leading-none text-gold-ink">±</span>
        ) : (
          [0, 1, 2].map((i) => (
            <span key={i} className={`h-2 w-2 rounded-full ${i < filled ? "bg-moss" : "border border-moss/40"}`} />
          ))
        )}
      </span>
      <span>{EVIDENCE_LEVELS[level].label}</span>
    </span>
  );
}

const cellId = (outcome: string, practice: string) => `${outcome}-${practice}`;

export default function EvidenceMapPage() {
  const revision = REVISIONS.find((r) => r.href === "/tudastar/bizonyitekterkep");
  const sourceCount = new Set(EVIDENCE_CELLS.flatMap((c) => c.sources)).size;
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            ...articleDates("/tudastar/bizonyitekterkep"),
            headline: "Bizonyítéktérkép: mire hat a meditáció, a jóga és a légzés?",
            url: absoluteUrl("/tudastar/bizonyitekterkep"),
            inLanguage: "hu-HU",
            author: { "@id": absoluteUrl("/#balint") },
            isPartOf: { "@type": "CollectionPage", name: "Tudástár", url: absoluteUrl("/tudastar") },
            ...(revision ? { dateModified: revision.date, datePublished: revision.first } : {}),
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Bizonyítéktérkép">
        <p>
          Mire hat a meditáció, a jóga vagy a lassú légzés, és mennyire biztosan? Ezen a térképen panaszonként látod, mit mutatnak az
          összefoglaló elemzések, vagyis azok a vizsgálatok, amelyek sok kutatás eredményét értékelik együtt.
        </p>
        <p>
          A térkép a Kutatástár {sourceCount} forrására épül. Egyetlen kis vizsgálat nem elég egy cellához. Az üres cella azt jelenti,
          hogy erre nincs összefoglaló elemzés a Kutatástárban, és nem azt, hogy biztosan nincs hatás.
        </p>
      </PageHeader>

      <section className="mt-12 max-w-3xl" aria-labelledby="szintek">
        <h2 id="szintek" className={h2}>
          Mit jelentenek a szintek?
        </h2>
        <dl className="mt-6 space-y-3 text-sm leading-relaxed text-ink-soft">
          {EVIDENCE_LEVEL_ORDER.map((l) => (
            <div key={l} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
              <dt className="w-28 shrink-0 font-medium text-forest">
                <LevelMark level={l} />
              </dt>
              <dd>{EVIDENCE_LEVELS[l].description}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm leading-relaxed text-ink-soft">
          A szint a bizonyíték biztosságát mutatja, nem a hatás nagyságát. Egy erős bizonyíték is szólhat kis hatásról, és a legtöbb
          cellában a gyakorlat kiegészítője a kezelésnek, nem helyettesítője.
        </p>
      </section>

      <section className="mt-16" aria-labelledby="terkep">
        <h2 id="terkep" className={h2}>
          A térkép
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Kattints egy cellára a részletekért és a forrásokért.
        </p>
        <div
          className="relative mt-6 overflow-x-auto rounded-lg border border-line"
          tabIndex={0}
          role="region"
          aria-label="Bizonyítéktérkép táblázat, oldalra görgethető"
        >
          <table className="w-full min-w-[56rem] border-collapse text-sm">
            <caption className="sr-only">A bizonyítékok erőssége panaszonként és gyakorlattípusonként</caption>
            <thead>
              <tr className="bg-paper-deep/60 text-left align-bottom">
                <th scope="col" className="sticky left-0 z-10 bg-paper-deep p-3 font-medium text-forest">
                  Panasz vagy cél
                </th>
                {EVIDENCE_PRACTICES.map((p) => (
                  <th key={p.id} scope="col" className="p-3 font-medium text-forest">
                    {p.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {EVIDENCE_OUTCOMES.map((o) => (
                <tr key={o.id} className="border-t border-line">
                  <th scope="row" className="sticky left-0 z-10 bg-paper p-3 text-left font-medium text-forest">
                    <a href={`#${o.id}`} className={`${linkClass} inline-flex min-h-6 items-center`}>
                      {o.label}
                    </a>
                  </th>
                  {EVIDENCE_PRACTICES.map((p) => {
                    const c = evidenceCell(o.id, p.id);
                    return (
                      <td key={p.id} className="p-3 text-ink-soft">
                        {c ? (
                          <a href={`#${cellId(o.id, p.id)}`} className="inline-flex min-h-11 items-center hover:text-forest">
                            <LevelMark level={c.level} />
                          </a>
                        ) : (
                          <span className="text-ink-soft/50">
                            <span aria-hidden>·</span>
                            <span className="sr-only">nincs összefoglaló elemzés</span>
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <dl className="mt-6 grid max-w-4xl grid-cols-1 gap-x-8 gap-y-2 text-sm leading-relaxed text-ink-soft md:grid-cols-2">
          {EVIDENCE_PRACTICES.map((p) => (
            <div key={p.id}>
              <dt className="inline font-medium text-forest">{p.label}: </dt>
              <dd className="inline">{p.note}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-16" aria-labelledby="reszletek">
        <h2 id="reszletek" className={h2}>
          Részletek panaszonként
        </h2>
        <div className="mt-8 space-y-12">
          {EVIDENCE_OUTCOMES.map((o) => {
            const cells = EVIDENCE_PRACTICES.map((p) => evidenceCell(o.id, p.id)).filter((c) => c !== undefined);
            return (
              <section key={o.id} id={o.id} aria-labelledby={`${o.id}-cim`} className="max-w-4xl scroll-mt-24">
                <h3 id={`${o.id}-cim`} className="font-serif text-2xl text-forest">
                  {o.label}
                </h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {cells.map((c) => (
                    <li key={c.practice} id={cellId(c.outcome, c.practice)} className="scroll-mt-24 py-4">
                      <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <span className="font-medium text-forest">{EVIDENCE_PRACTICES.find((p) => p.id === c.practice)!.label}</span>
                        <span className="text-xs uppercase tracking-[0.12em] text-gold-ink">
                          <LevelMark level={c.level} />
                        </span>
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.summary}</p>
                      <p className="mt-2 text-sm leading-relaxed">
                        <span className="text-ink-soft">Források: </span>
                        {c.sources.map((s, i) => {
                          const r = getResearch(s)!;
                          return (
                            <span key={s}>
                              {i > 0 && " · "}
                              <Link href={`/kutatastar/${s}`} className={linkClass}>
                                {citationLabel(r)}
                              </Link>{" "}
                              <span className="text-xs text-ink-soft">({STUDY_TYPES[r.type].label.toLowerCase()})</span>
                            </span>
                          );
                        })}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </section>

      <section className="mt-16 max-w-3xl" aria-labelledby="hogyan">
        <h2 id="hogyan" className={h2}>
          Hogyan készült?
        </h2>
        <div className="mt-4 space-y-4 leading-relaxed text-ink-soft">
          <p>
            Csak metaanalízis, szisztematikus áttekintés, ernyő-áttekintés vagy szakmai irányelv alapozhat meg egy cellát. A szintet a
            szerzők saját minősítése (például a GRADE-értékelés), a vizsgálatok száma és mérete, valamint az eredmények egyezése adja. Ha a
            hatás a szigorúbb vizsgálatokban eltűnik, a cella „vegyes”.
          </p>
          <p>
            A rendszeres mozgás oszlopa viszonyítási pont: segít látni, hogy egy gyakorlat hatása a mozgáséhoz képest hol áll. A térkép
            akkor bővül, amikor a Kutatástárba új összefoglaló elemzés kerül.
          </p>
        </div>
      </section>

      <aside className="mt-16 flex max-w-3xl gap-3 rounded-lg border border-alert/30 bg-paper-deep/50 p-4 text-sm leading-relaxed text-ink-soft">
        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-alert" aria-hidden />
        <p>
          Ez az oldal ismeretterjesztő célú, nem orvosi tanács, és nem helyettesíti a kezelést. Ha panaszod van, beszélj az orvosoddal.
          Ha a gyakorlás közben szorongás, levertség vagy szokatlan élmény jelentkezik, olvasd el,{" "}
          <Link href="/tudastar/segitseg" className={linkClass}>
            mikor és hol kérj segítséget
          </Link>
          .{" "}
          <Link href="/tudastar/modszertan" className={linkClass}>
            Hogyan készülnek az adatlapok?
          </Link>
        </p>
      </aside>

      <EncyclopediaFeedback collection="Bizonyítéktérkép" />
    </main>
  );
}
