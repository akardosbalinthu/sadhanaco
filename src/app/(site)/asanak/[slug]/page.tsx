import Link from "next/link";
import { createGlossaryLinker } from "@/components/glossary-text";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ShieldAlert, TriangleAlert } from "lucide-react";
import { ASANAS, asanaLevelOf, getAsana, variantsOf } from "@/data/asanas";
import { SEQUENCES, STYLES, sequencesOf, stylesOf } from "@/data/asanas/styles";
import { AREAS, ASANA_CAUTION, ASANA_COLLECTION, ASANA_DIFFICULTY, ASANA_EVIDENCE, CATEGORIES, GOALS, LEVELS, RISKS } from "@/data/asanas/taxonomy";
import { lowerFirst } from "@/data/breathwork/format";
import type { Asana } from "@/types/asana";
import { AsanaFigure } from "@/components/asana-figure";
import { figureCues } from "@/lib/asana-figure";
import { Crosslinks } from "@/components/crosslinks";
import { PracticeCta } from "@/components/practice-cta";
import { FromTheBlog } from "@/components/blog-links";
import { DifficultyMeter } from "@/components/difficulty-meter";
import { linkClass } from "@/components/ornaments";
import { absoluteUrl, fitTitle, jsonLd, metaDescription, nameParts, pageMeta } from "@/lib/seo";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { BREATH_REASON, DRISHTI } from "@/data/asanas/breath-gaze";
import { articleDates } from "@/data/revisions";

export const dynamicParams = false;
// Az „Erről a blogon írtam” blokk miatt: cikk közzétételekor a blog címkéje frissíti, egyébként óránként.
export const revalidate = 3600;

export function generateStaticParams() {
  return ASANAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getAsana((await params).slug);
  if (!a) return {};
  return pageMeta({
    // A név már tartalmazza a szanszkrit nevet zárójelben; az angol név csak az adatlapon szerepel.
    title: fitTitle([
      `${a.name}: anatómia, hatások, ellenjavallatok`,
      `${a.name}: anatómia és hatások`,
      `${nameParts(a.name).base}: anatómia és hatások`,
      a.name,
      nameParts(a.name).base,
    ]),
    description: metaDescription(a.summary, "Anatómia, változatok és ellenjavallatok."),
    path: `/asanak/${a.slug}`,
    shareTitle: `${a.name} · ${ASANA_COLLECTION}`,
  });
}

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

function SafetyBlock({ a }: { a: Asana }) {
  const c = a.contraindications;
  const strong = c.level !== "alap";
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
            Kinek nem ajánlott, és mire figyelj?
          </h2>
          <p className={`mt-1 text-sm font-medium ${strong ? "text-alert" : "text-gold-ink"}`}>{ASANA_CAUTION[c.level].label}</p>
          <p className="mt-1 text-sm text-ink-soft">{ASANA_CAUTION[c.level].description}</p>
        </div>
      </div>
      {c.risks.length > 0 && (
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {c.risks.map((r) => (
            <li key={r} className="rounded-lg border border-alert/30 bg-paper p-4 text-sm leading-relaxed">
              <p className="flex items-center gap-1.5 font-medium text-alert">
                <TriangleAlert className="h-3.5 w-3.5" aria-hidden /> {RISKS[r].label}
              </p>
              <p className="mt-1 text-ink-soft">{RISKS[r].text}</p>
            </li>
          ))}
        </ul>
      )}
      <ul className="mt-5 space-y-2.5 pl-1 leading-relaxed text-ink">
        {c.items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${strong ? "bg-alert" : "bg-gold"}`} aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 border-t border-line pt-4 leading-relaxed text-ink-soft">
        <p className="text-sm font-medium text-forest">Mikor állj meg?</p>
        <p className="mt-1">
          Az izom nyúlásának tompa, egyenletes érzése rendben van. Éles, szúró vagy az ízületben jelentkező fájdalomnál, kisugárzó
          fájdalomnál, zsibbadásnál vagy bizsergésnél, szédülésnél, illetve ha a légzésed elakad vagy kapkodóvá válik, lazíts, és
          lépj ki a helyzetből. A fájdalmon soha ne nyomd át magad; a következő alkalommal válassz könnyebb változatot vagy kelléket.
        </p>
      </div>
    </section>
  );
}

export default async function AsanaDetail({ params }: { params: Promise<{ slug: string }> }) {
  const a = getAsana((await params).slug);
  if (!a) notFound();
  const gl = createGlossaryLinker();

  const cat = CATEGORIES[a.category];
  const idx = ASANAS.indexOf(a);
  const prev = ASANAS[idx - 1];
  const next = ASANAS[idx + 1];
  const base = a.variantOf ? getAsana(a.variantOf) : undefined;
  const variants = variantsOf(a.slug);
  const styles = stylesOf(a);
  const sequences = sequencesOf(a.slug);
  const otherNames = a.synonyms.filter((x) => !(a.common ?? []).some((c) => c.toLowerCase() === x.toLowerCase()));
  const shown = new Set([base?.slug, ...variants.map((v) => v.slug)]);
  const related = (a.related ?? []).filter((r) => !shown.has(r)).map(getAsana).filter((r): r is Asana => Boolean(r));
  const url = absoluteUrl(`/asanak/${a.slug}`);
  const cues = figureCues(a.pose);
  const safetyFirst = a.contraindications.level !== "alap";

  return (
    <main className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            {
              "@context": "https://schema.org",
              "@type": "Article",
              ...articleDates("/asanak"),
              headline: `${a.name} (${a.international})`,
              description: a.summary,
              url,
              inLanguage: "hu-HU",
              about: { "@type": "ExercisePlan", name: a.international, alternateName: [a.name, ...(a.common ?? []), a.original, ...otherNames] },
              author: { "@id": absoluteUrl("/#balint") },
              publisher: { "@id": absoluteUrl("/#organization") },
              isPartOf: { "@type": "CollectionPage", name: ASANA_COLLECTION, url: absoluteUrl("/asanak") },
              image: [absoluteUrl("/opengraph-image.png")],
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Tudástár", item: absoluteUrl("/tudastar") },
                { "@type": "ListItem", position: 2, name: ASANA_COLLECTION, item: absoluteUrl("/asanak") },
                { "@type": "ListItem", position: 3, name: cat.label, item: absoluteUrl(`/asanak/csoportok#${a.category}`) },
                { "@type": "ListItem", position: 4, name: a.name, item: url },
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
            <Link prefetch={false} href="/asanak" className={linkClass}>
              {ASANA_COLLECTION}
            </Link>
          </li>
          <li aria-hidden>·</li>
          <li>
            <Link prefetch={false} href={`/asanak/csoportok#${a.category}`} className={linkClass}>
              {cat.label}
            </Link>
          </li>
        </ol>
      </nav>

      <article className="mt-8 max-w-3xl space-y-12">
        <header>
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">
            {a.number} · {cat.label}
          </p>
          <h1 className="mt-3 text-balance break-words hyphens-auto font-serif text-4xl leading-tight text-forest sm:text-5xl">{a.name}</h1>
          <p className="mt-3 text-lg text-ink-soft">
            <span className="italic">{a.original}</span>
            <span aria-hidden> · </span>
            <span>{a.international}</span>
          </p>
          {a.common && (
            <p className="mt-3 text-lg text-forest">
              <span className="text-sm uppercase tracking-[0.14em] text-gold-ink">Köznapi nevén </span>
              <span className="font-serif text-xl">{a.common.join(", ")}</span>
            </p>
          )}
          {otherNames.length > 0 && <p className="mt-2 text-sm text-ink-soft">Más néven: {otherNames.join(", ")}</p>}

          <figure className="mt-6 rounded-lg border border-line bg-paper-deep/30 p-4 sm:p-6">
            <AsanaFigure pose={a.pose} title={`${a.name}: vonalas illusztráció`} size="lg" className="mx-auto h-auto w-full max-w-md" />
            <figcaption className="mt-3 space-y-2 text-xs text-ink-soft">
              <p className="text-center">
                Sematikus rajz a testhelyzet fő vonalairól{a.pose.view === "side" ? "; a távolabbi végtagok halványabbak" : ""}
                {a.pose.view === "top" ? " (felülnézet)" : ""}.
              </p>
              <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1.5" aria-label="Jelmagyarázat">
                <li className="inline-flex items-center gap-1.5">
                  <svg viewBox="0 0 24 6" className="h-1.5 w-6" aria-hidden>
                    <line x1="1" y1="3" x2="23" y2="3" stroke="var(--color-gold)" strokeWidth="2" strokeDasharray="4 3" strokeLinecap="round" />
                  </svg>
                  a gerinc íve
                </li>
                {cues.contacts && (
                  <li className="inline-flex items-center gap-1.5">
                    <svg viewBox="0 0 12 6" className="h-1.5 w-3" aria-hidden>
                      <ellipse cx="6" cy="3" rx="5.5" ry="2.5" fill="var(--color-gold)" />
                    </svg>
                    a testsúlyt viselő talajpontok
                  </li>
                )}
                {cues.plumb && (
                  <li className="inline-flex items-center gap-1.5">
                    <svg viewBox="0 0 6 14" className="h-3.5 w-1.5" aria-hidden>
                      <line x1="3" y1="1" x2="3" y2="13" stroke="var(--color-gold)" strokeWidth="1.6" strokeDasharray="1 2.4" strokeLinecap="round" />
                    </svg>
                    térd a boka fölött
                  </li>
                )}
                {cues.upright && (
                  <li className="inline-flex items-center gap-1.5">
                    <svg viewBox="0 0 10 12" className="h-3 w-2.5" aria-hidden>
                      <path d="M5 11V2M2 5l3-3 3 3" fill="none" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    a gerinc nyúlásának iránya
                  </li>
                )}
              </ul>
            </figcaption>
          </figure>

          <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-lg border border-line p-4 sm:p-5">
            <div>
              <p className="mb-1.5 text-xs uppercase tracking-[0.14em] text-gold-ink">Nehézség</p>
              <DifficultyMeter value={a.difficulty} size="lg" />
            </div>
            <p className="max-w-xs text-sm text-ink-soft">
              {ASANA_DIFFICULTY[a.difficulty]}
              <span className="block pt-1 text-xs">Szűrőben: {LEVELS[asanaLevelOf(a.difficulty)].label}</span>
            </p>
          </div>

          <ul className="mt-4 flex flex-wrap gap-1.5 text-xs">
            {a.areas.map((x) => (
              <li key={x} className="rounded-full border border-line px-2.5 py-1 text-ink-soft">
                {AREAS[x]}
              </li>
            ))}
          </ul>

          {(styles.length > 0 || sequences.length > 0 || base) && (
            <div className="mt-4 space-y-2 text-sm text-ink-soft">
              {base && (
                <p>
                  Alapforma:{" "}
                  <Link href={`/asanak/${base.slug}`} className={linkClass}>
                    {base.name}
                  </Link>
                </p>
              )}
              {styles.length > 0 && (
                <p className="flex flex-wrap items-center gap-1.5">
                  <span>Hagyomány:</span>
                  {styles.map((st) => (
                    <Link
                      key={st}
                      href={`/asanak?hagyomany=${st}`}
                      className="rounded-full border border-gold/50 px-2.5 py-1 text-xs text-gold-ink transition-colors duration-300 hover:border-forest hover:text-forest"
                    >
                      {STYLES[st].short}
                    </Link>
                  ))}
                </p>
              )}
              {sequences.length > 0 && (
                <p className="flex flex-wrap items-center gap-1.5">
                  <span>Sorozat:</span>
                  {sequences.map((sq) => (
                    <Link
                      key={sq}
                      href={`/asanak?sorozat=${sq}`}
                      className="rounded-full border border-gold/50 px-2.5 py-1 text-xs text-gold-ink transition-colors duration-300 hover:border-forest hover:text-forest"
                    >
                      {SEQUENCES[sq].short}
                    </Link>
                  ))}
                </p>
              )}
            </div>
          )}

          <p className="mt-8 font-serif text-xl leading-relaxed text-ink">{a.summary}</p>
          <p className="mt-4 text-sm text-ink-soft">Céljai: {a.goals.map((g) => lowerFirst(GOALS[g])).join(", ")}.</p>
        </header>

        {safetyFirst && <SafetyBlock a={a} />}

        <Section id="testhelyzet" title="A testhelyzet anatómiája">
          <Paragraphs parts={gl(a.form.body)} />
          <ul className="list-disc space-y-1.5 pl-5 marker:text-gold">
            {a.form.keyPoints.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p>
            <span className="font-medium text-forest">Légzés: </span>
            {a.form.breath}
          </p>
          {a.practice && <BreathGaze p={a.practice} />}
        </Section>

        <Section id="eredet" title="Eredet és szakirodalmi háttér">
          <Facts
            rows={[
              ["Kor", a.history.period],
              ...(a.history.texts.length > 0 ? ([["Források", <span key="t" className="italic">{a.history.texts.join(" · ")}</span>]] as [string, React.ReactNode][]) : []),
            ]}
          />
          <Paragraphs parts={gl(a.history.body)} />
        </Section>

        <Section id="hatasok" title="Mit mond a kutatás?">
          <p className="inline-flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-full bg-moss-tint px-2.5 py-1 text-moss">{ASANA_EVIDENCE[a.science.evidence].label}</span>
            <span>{ASANA_EVIDENCE[a.science.evidence].description}</span>
          </p>
          <Paragraphs parts={gl(a.science.body)} />
        </Section>

        <Section id="javallatok" title="Mire jó?">
          <ul className="list-disc space-y-1.5 pl-5 marker:text-gold">
            {a.indications.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>

        {!safetyFirst && <SafetyBlock a={a} />}

        <Section id="valtozatok" title="Változatok és kellékek">
          <Facts
            rows={[
              ["Könnyebb változat", a.variations.easier],
              ...(a.variations.harder ? ([["Nehezebb változat", a.variations.harder]] as [string, React.ReactNode][]) : []),
              ...(a.variations.props ? ([["Kellékek", a.variations.props]] as [string, React.ReactNode][]) : []),
            ]}
          />
        </Section>

        {(base || variants.length > 0) && (
          <section aria-labelledby="csalad" className="space-y-4">
            <h2 id="csalad" className="font-serif text-2xl text-forest">
              {variants.length > 0 ? "Változatai a gyűjteményben" : "Az alapforma és társai"}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-3">
              {(variants.length > 0 ? variants : [base!, ...variantsOf(base!.slug).filter((v) => v.slug !== a.slug)]).map((v) => (
                <li key={v.slug}>
                  <Link href={`/asanak/${v.slug}`} className="block h-full rounded-lg border border-line p-3 transition-colors duration-500 hover:border-gold/60">
                    <AsanaFigure pose={v.pose} title={v.name} size="sm" className="h-24 w-full" />
                    <span className="mt-2 block text-forest">{v.name}</span>
                    {v.slug === base?.slug && <span className="block text-xs text-gold-ink">Alapforma</span>}
                    <span className="mt-1 block">
                      <DifficultyMeter value={v.difficulty} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <PracticeCta source="aszana" />
        <Crosslinks from={`a:${a.slug}`} targets={["b", "m", "t"]} />
        <FromTheBlog href={`/asanak/${a.slug}`} />

        {related.length > 0 && (
          <section aria-labelledby="rokon" className="space-y-4">
            <h2 id="rokon" className="font-serif text-2xl text-forest">
              Rokon ászanák
            </h2>
            <ul className="grid gap-3 sm:grid-cols-3">
              {related.map((rel) => (
                <li key={rel.slug}>
                  <Link href={`/asanak/${rel.slug}`} className="block h-full rounded-lg border border-line p-3 transition-colors duration-500 hover:border-gold/60">
                    <AsanaFigure pose={rel.pose} title={rel.name} size="sm" className="h-24 w-full" />
                    <span className="mt-2 block text-forest">{rel.name}</span>
                    <span className="mt-1 block">
                      <DifficultyMeter value={rel.difficulty} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="border-t border-line pt-6 text-sm leading-relaxed text-ink-soft">
          Ez az adatlap ismeretterjesztő célú: a testhelyzet szerkezetét és hátterét mutatja be, nem vezetett gyakorlás,
          nem orvosi tanács, és nem helyettesíti a képzett oktatót vagy az orvosi ellátást.
        </p>
      </article>

      <nav aria-label="Lapozás" className="mt-12 flex max-w-3xl flex-wrap justify-between gap-4 text-sm">
        {prev ? (
          <Link href={`/asanak/${prev.slug}`} className="inline-flex min-h-11 items-center gap-2 text-forest hover:text-gold-ink">
            <ArrowLeft className="h-4 w-4" aria-hidden /> {prev.name}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/asanak/${next.slug}`} className="inline-flex min-h-11 items-center gap-2 text-forest hover:text-gold-ink">
            {next.name} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        )}
      </nav>
      <EncyclopediaFeedback collection={`${ASANA_COLLECTION} · ${a.name}`} />
    </main>
  );
}

const BREATH_WORD = { be: "belégzéssel", ki: "kilégzéssel" } as const;

/** Belépési és kilépési légzés és a tekintetpont (drishti), egy kis táblázatban. */
function BreathGaze({ p }: { p: NonNullable<Asana["practice"]> }) {
  const d = DRISHTI[p.drishti];
  return (
    <div className="rounded-lg border border-line bg-paper-deep/50 px-5 py-4 text-[15px]">
      <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[auto_1fr]">
        <dt className="font-medium text-forest">Belépés</dt>
        <dd>
          {BREATH_WORD[p.entry]} <span className="text-ink-soft">({BREATH_REASON[p.entry]})</span>
        </dd>
        <dt className="font-medium text-forest">Kilépés</dt>
        <dd>{BREATH_WORD[p.exit]}</dd>
        <dt className="font-medium text-forest">Tekintet (drishti)</dt>
        <dd>
          {d.name} <span className="italic text-ink-soft">({d.sanskrit})</span>
        </dd>
      </dl>
      {p.note && <p className="mt-3 text-sm text-ink-soft">{p.note}</p>}
    </div>
  );
}
