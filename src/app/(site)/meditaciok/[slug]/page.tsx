import Link from "next/link";
import { createGlossaryLinker } from "@/components/glossary-text";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Lock, ShieldAlert, TriangleAlert } from "lucide-react";
import { getMeditation, levelOf, MEDITATIONS } from "@/data/meditations";
import { CATEGORIES, CAUTION, DIFFICULTY, EVIDENCE, GOALS, LEVELS, TRADITIONS } from "@/data/meditations/taxonomy";
import type { Meditation } from "@/types/meditation";
import { DifficultyMeter } from "@/components/difficulty-meter";
import { linkClass } from "@/components/ornaments";
import { absoluteUrl, extraNames, fitTitle, jsonLd, nameParts, pageMeta } from "@/lib/seo";
import { Crosslinks } from "@/components/crosslinks";
import { PracticeCta } from "@/components/practice-cta";
import { FromTheBlog } from "@/components/blog-links";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { SeatingNote } from "@/components/seating-note";
import { needsSeatingNote } from "@/data/seating";
import { articleDates } from "@/data/revisions";

export const dynamicParams = false;
// Az „Erről a blogon írtam” blokk miatt: cikk közzétételekor a blog címkéje frissíti, egyébként óránként.
export const revalidate = 3600;

export function generateStaticParams() {
  return MEDITATIONS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = getMeditation((await params).slug);
  if (!m) return {};
  return pageMeta({
    // Két zárójel egymás után nem állhat (audit, 2026. december 12.): ha a név már zárójeles, a nemzetközi név kimarad.
    title: fitTitle([
      nameParts(m.name).paren ? "" : `${m.name} (${m.international.split(" · ")[0]}): eredet, módszer, hatások`,
      `${m.name}: eredet, módszer, hatások`,
      nameParts(m.name).paren ? "" : `${m.name} (${m.international.split(" · ")[0]})`,
      m.name,
      nameParts(m.name).base,
      // Hosszú, felsoroló név rövidítése a keresőtalálathoz: „X, Y és Z alapú …” → „X alapú …” (audit, 3. kör).
      m.name.replace(/,\s[^,]*?\s(?=alapú\s)/, " "),
    ]),
    description: m.summary.length > 155 ? `${m.summary.slice(0, 152).replace(/\s+\S*$/, "")}…` : m.summary,
    path: `/meditaciok/${m.slug}`,
    shareTitle: `${m.name} · A Meditációk Gyűjteménye`,
  });
}

/** A hosszabb szövegmezők üres sorral tagolt bekezdései. */
/** Bekezdések a Fogalomtár-linkelő kimenetéből (`createGlossaryLinker`). */
function Paragraphs({ parts }: { parts: React.ReactNode[] }) {
  return (
    <>
      {parts.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </>
  );
}

/** Intenzív vagy magas kockázatú technikánál a trauma-figyelmeztetés akkor is megjelenik, ha az adatlap tételei nem említik. */
const TRAUMA_ITEM =
  "Feldolgozatlan trauma, poszttraumás stressz zavar (PTSD) vagy disszociációra való hajlam esetén az intenzív gyakorlás nehéz élményeket hozhat felszínre: csak traumatudatos szakemberrel egyeztetve, képzett vezetővel kezdj bele.";

function SafetyBlock({ m }: { m: Meditation }) {
  const c = m.contraindications;
  const strong = c.level !== "alap";
  const needsTrauma = (m.intense || c.level === "magas") && !c.items.some((i) => /trauma|PTSD/i.test(i));
  const items = needsTrauma ? [...c.items, TRAUMA_ITEM] : c.items;
  return (
    <section
      aria-labelledby="biztonsag"
      className={`rounded-xl border p-5 sm:p-7 ${
        c.level === "magas" ? "border-alert/60 border-l-4 bg-alert/5" : strong ? "border-alert/40 bg-paper-deep/60" : "border-line bg-paper-deep/40"
      }`}
    >
      <div className="flex items-start gap-3">
        {c.level === "magas" ? (
          <TriangleAlert className="mt-1 h-5 w-5 shrink-0 text-alert" aria-hidden />
        ) : (
          <ShieldAlert className={`mt-1 h-5 w-5 shrink-0 ${strong ? "text-alert" : "text-gold-ink"}`} aria-hidden />
        )}
        <div>
          <h2 id="biztonsag" className="font-serif text-2xl text-forest">
            Kontraindikációk és óvintézkedések
          </h2>
          <p className={`mt-1 text-sm font-medium ${strong ? "text-alert" : "text-gold-ink"}`}>{CAUTION[c.level].label}</p>
          <p className="mt-1 text-sm text-ink-soft">{CAUTION[c.level].description}</p>
        </div>
      </div>
      <ul className="mt-5 space-y-2.5 pl-1 leading-relaxed text-ink">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${strong ? "bg-alert" : "bg-gold"}`} aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 border-t border-line pt-4 leading-relaxed text-ink-soft">
        <p className="text-sm font-medium text-forest">A biztonságos gyakorlás feltételei</p>
        <p className="mt-1">{c.safety}</p>
      </div>
      {/* Tolerancia-ablak: minden meditációs adatlapon (szakmai lektori audit, 2026. december 12.). */}
      <div className="mt-4 border-t border-line pt-4 leading-relaxed text-ink-soft">
        <p className="text-sm font-medium text-forest">Ha túl sok lesz</p>
        <p className="mt-1">
          A gyakorlás akkor jó, ha közben elég nyugodt maradsz ahhoz, hogy figyelni tudj. Ha erős félelem, pánik, régi
          emlékek vagy a testedtől való elszakadás érzése jön, nyisd ki a szemed, érezd a talpadat és az ülésedet, nézz körül,
          és nevezz meg magadban néhány tárgyat. Ha nem csillapodik, hagyd abba a mai gyakorlást, és mozogj egy kicsit. Ha ez
          rendszeresen előfordul,{" "}
          <Link href="/tudastar/segitseg" className={linkClass}>
            kérj segítséget szakembertől
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="space-y-4">
      <h2 id={id} className="font-serif text-2xl text-forest sm:text-3xl">
        {title}
      </h2>
      <div className="space-y-4 leading-relaxed text-ink-soft">{children}</div>
    </section>
  );
}

function Facts({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="grid gap-x-6 gap-y-3 rounded-lg border border-line p-5 sm:grid-cols-[11rem_1fr]">
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="text-sm font-medium text-forest">{k}</dt>
          <dd className="text-ink-soft">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function MeditationPage({ params }: { params: Promise<{ slug: string }> }) {
  const m = getMeditation((await params).slug);
  if (!m) notFound();
  const gl = createGlossaryLinker();

  const t = TRADITIONS[m.tradition];
  const idx = MEDITATIONS.indexOf(m);
  const prev = MEDITATIONS[idx - 1];
  const next = MEDITATIONS[idx + 1];
  const related = (m.related ?? []).map(getMeditation).filter((r): r is Meditation => Boolean(r));
  const url = absoluteUrl(`/meditaciok/${m.slug}`);
  const safetyFirst = m.contraindications.level !== "alap";

  return (
    <main className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            {
              "@context": "https://schema.org",
              "@type": "Article",
              ...articleDates("/meditaciok"),
              headline: `${m.name} (${m.international})`,
              description: m.summary,
              url,
              inLanguage: "hu-HU",
              about: { "@type": "Thing", name: m.international, alternateName: [m.name, m.original.text] },
              author: { "@id": absoluteUrl("/#balint") },
              publisher: { "@id": absoluteUrl("/#organization") },
              isPartOf: { "@type": "CollectionPage", name: "A Meditációk Gyűjteménye", url: absoluteUrl("/meditaciok") },
              image: [absoluteUrl("/opengraph-image.png")],
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Tudástár", item: absoluteUrl("/tudastar") },
                { "@type": "ListItem", position: 2, name: "A Meditációk Gyűjteménye", item: absoluteUrl("/meditaciok") },
                { "@type": "ListItem", position: 3, name: t.label, item: absoluteUrl(`/meditaciok/hagyomanyok#${m.tradition}`) },
                { "@type": "ListItem", position: 4, name: m.name, item: url },
              ],
            },
          ]),
        }}
      />

      <nav aria-label="Morzsamenü" className="text-sm text-ink-soft">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <li>
            <Link prefetch={false} href="/tudastar" className={linkClass}>
              Tudástár
            </Link>
          </li>
          <li aria-hidden>·</li>
          <li>
            <Link prefetch={false} href="/meditaciok" className={linkClass}>
              A Meditációk Gyűjteménye
            </Link>
          </li>
          <li aria-hidden>·</li>
          <li>
            <Link prefetch={false} href={`/meditaciok/hagyomanyok#${m.tradition}`} className={linkClass}>
              {t.short}
            </Link>
          </li>
        </ol>
      </nav>

      <article className="mt-8 max-w-3xl space-y-12">
        <header>
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">
            {t.letter}.{m.number} · {m.lineage}
          </p>
          <h1 className="mt-3 text-balance break-words hyphens-auto font-serif text-4xl leading-tight text-forest sm:text-5xl">{m.name}</h1>
          <p className="mt-3 text-lg text-ink-soft">
            <span className="italic">{m.original.text}</span> <span className="text-sm">({m.original.language})</span>
            {extraNames(m.original.text, m.international) && (
              <>
                <span aria-hidden> · </span>
                <span>{extraNames(m.original.text, m.international)}</span>
              </>
            )}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-lg border border-line p-4">
            <div>
              <p className="mb-1.5 text-xs uppercase tracking-[0.14em] text-gold-ink">Nehézség</p>
              <DifficultyMeter value={m.difficulty} size="lg" />
            </div>
            <p className="max-w-xs text-sm text-ink-soft">
              {DIFFICULTY[m.difficulty].description}
              <span className="block pt-1 text-xs">Szűrőben: {LEVELS[levelOf(m.difficulty)].label}</span>
            </p>
          </div>

          <ul className="mt-4 flex flex-wrap gap-1.5 text-xs">
            {m.categories.map((c) => (
              <li key={c} className="rounded-full border border-line px-2.5 py-1 text-ink-soft">
                {CATEGORIES[c].label}
              </li>
            ))}
            {m.requiresInitiation && (
              <li className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-ink-soft">
                <Lock className="h-3 w-3" aria-hidden /> Hagyományosan átadáshoz, tanárhoz kötött
              </li>
            )}
          </ul>

          <p className="mt-8 font-serif text-xl leading-relaxed text-ink">{m.summary}</p>
          <p className="mt-4 text-sm text-ink-soft">
            Céljai: {m.goals.map((g) => GOALS[g].toLowerCase()).join(", ")}.
          </p>
        </header>

        {safetyFirst && <SafetyBlock m={m} />}

        <Section id="eredet" title="Történeti eredet és források">
          <Facts
            rows={[
              ["Kor", m.history.period],
              ...(m.history.figures.length ? [["Kulcsfigurák", m.history.figures.join(", ")] as [string, React.ReactNode]] : []),
              ...(m.history.texts.length
                ? [["Alapművek", <span key="t" className="italic">{m.history.texts.join(" · ")}</span>] as [string, React.ReactNode]]
                : []),
            ]}
          />
          <Paragraphs parts={gl(m.history.body)} />
        </Section>

        <Section id="modszer" title="Módszertani anatómia">
          <p>
            <span className="font-medium text-forest">A figyelem horgonya: </span>
            {m.method.anchor}
          </p>
          <Paragraphs parts={gl(m.method.body)} />
          {m.method.phases && m.method.phases.length > 0 && (
            <ol className="space-y-3">
              {m.method.phases.map((ph, i) => (
                <li key={ph.name} className="flex gap-4 rounded-lg border border-line p-4">
                  <span className="font-serif text-2xl leading-none text-gold-ink">{i + 1}</span>
                  <div>
                    <p className="font-medium text-forest">
                      {ph.name}
                      {ph.duration && <span className="font-normal text-ink-soft"> · {ph.duration}</span>}
                    </p>
                    <p className="mt-1">{ph.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
          <p>
            <span className="font-medium text-forest">Gondolatok, érzelmek, feszültség kezelése: </span>
            {m.method.handling}
          </p>
        </Section>

        <Section id="hatasok" title="Idegtudományi és élettani hatások">
          <p className="inline-flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-full bg-moss-tint px-2.5 py-1 text-moss">{EVIDENCE[m.science.evidence].label}</span>
            <span>{EVIDENCE[m.science.evidence].description}</span>
          </p>
          <Paragraphs parts={gl(m.science.body)} />
          <ul className="list-disc space-y-1.5 pl-5 marker:text-gold">
            {m.science.mechanisms.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>

        <Section id="javallatok" title="Javallatok: kinek és mire ajánlott?">
          <ul className="list-disc space-y-1.5 pl-5 marker:text-gold">
            {m.indications.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>

        {!safetyFirst && <SafetyBlock m={m} />}

        <Section id="keretek" title="Gyakorlási keretek">
          <Facts
            rows={[
              ["Testtartás, mozgás", m.practice.posture],
              ["Időtartam", m.practice.duration],
              ["Eszközök", m.practice.equipment],
              ["Előfeltételek", m.practice.prerequisites],
            ]}
          />
          {needsSeatingNote(m.practice.posture) && <SeatingNote />}
        </Section>

        <PracticeCta source="meditacio" />
        <Crosslinks from={`m:${m.slug}`} targets={["a", "b", "t"]} />
        <FromTheBlog href={`/meditaciok/${m.slug}`} />

        {related.length > 0 && (
          <section aria-labelledby="rokon" className="space-y-4">
            <h2 id="rokon" className="font-serif text-2xl text-forest">
              Rokon technikák
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/meditaciok/${r.slug}`} className="block h-full rounded-lg border border-line p-4 transition-colors duration-500 hover:border-gold/60">
                    <span className="block text-forest">{r.name}</span>
                    <span className="mt-1 flex items-center justify-between gap-2 text-sm text-ink-soft">
                      {TRADITIONS[r.tradition].short}
                      <DifficultyMeter value={r.difficulty} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="border-t border-line pt-6 text-sm leading-relaxed text-ink-soft">
          Ez az adatlap ismeretterjesztő célú: a technika szerkezetét mutatja be, nem gyakorlási útmutató, és nem
          helyettesíti a képzett tanárt, az orvosi vagy pszichológiai ellátást.
        </p>
      </article>

      <nav aria-label="Lapozás" className="mt-12 flex max-w-3xl flex-wrap justify-between gap-4 text-sm">
        {prev ? (
          <Link href={`/meditaciok/${prev.slug}`} className="inline-flex min-h-11 items-center gap-2 text-forest hover:text-gold-ink">
            <ArrowLeft className="h-4 w-4" aria-hidden /> {prev.name}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/meditaciok/${next.slug}`} className="inline-flex min-h-11 items-center gap-2 text-forest hover:text-gold-ink">
            {next.name} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        )}
      </nav>
      <EncyclopediaFeedback collection={`A Meditációk Gyűjteménye · ${m.name}`} />
    </main>
  );
}
