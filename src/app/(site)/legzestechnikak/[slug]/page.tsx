import Link from "next/link";
import { createGlossaryLinker } from "@/components/glossary-text";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ShieldAlert, TriangleAlert } from "lucide-react";
import { cycleSeconds, formatSeconds, getBreathwork, levelOf, normalizeSearch, BREATHWORKS } from "@/data/breathwork";
import { lowerFirst } from "@/data/breathwork/format";
import { BREATH_DIFFICULTY, CAUTION, EFFECTS, EVIDENCE, GOALS, LEVELS, RISKS, ROUTES, SCHOOLS } from "@/data/breathwork/taxonomy";
import { Crosslinks } from "@/components/crosslinks";
import { PracticeCta } from "@/components/practice-cta";
import { FromTheBlog } from "@/components/blog-links";
import type { Breathwork } from "@/types/breathwork";
import { DifficultyMeter } from "@/components/difficulty-meter";
import { RhythmBar } from "@/components/breath-rhythm";
import { BreathPacer } from "@/components/breath-pacer";
import { linkClass } from "@/components/ornaments";
import { absoluteUrl, extraNames, fitTitle, jsonLd, nameParts, pageMeta } from "@/lib/seo";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { SeatingNote } from "@/components/seating-note";
import { needsSeatingNote } from "@/data/seating";
import { articleDates } from "@/data/revisions";

/** Igaz, ha a nemzetközi név már szerepel az eredeti megnevezésben (pl. angol nyelvű technikáknál). */
function sameName(original: string, international: string): boolean {
  const o = normalizeSearch(original);
  return international.split("·").every((part) => o.includes(normalizeSearch(part)));
}

export const dynamicParams = false;
// Az „Erről a blogon írtam” blokk miatt: cikk közzétételekor a blog címkéje frissíti, egyébként óránként.
export const revalidate = 3600;

export function generateStaticParams() {
  return BREATHWORKS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = getBreathwork((await params).slug);
  if (!b) return {};
  return pageMeta({
    title: fitTitle([
      ...(sameName(b.name, b.international) || nameParts(b.name).paren ? [] : [`${b.name} (${b.international.split(" · ")[0]}): ritmus, hatások, ellenjavallatok`]),
      `${b.name}: ritmus, hatások, ellenjavallatok`,
      `${b.name}: ritmus és hatások`,
      b.name,
      `${nameParts(b.name).base}: ritmus és hatások`,
      nameParts(b.name).base,
    ]),
    description: b.summary.length > 155 ? `${b.summary.slice(0, 152).replace(/\s+\S*$/, "")}…` : b.summary,
    path: `/legzestechnikak/${b.slug}`,
    shareTitle: `${b.name} · A Légzéstechnikák Gyűjteménye`,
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

function SafetyBlock({ b }: { b: Breathwork }) {
  const c = b.contraindications;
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
            Kontraindikációk és óvintézkedések
          </h2>
          <p className={`mt-1 text-sm font-medium ${strong ? "text-alert" : "text-gold-ink"}`}>{CAUTION[c.level].label}</p>
          <p className="mt-1 text-sm text-ink-soft">{CAUTION[c.level].description}</p>
        </div>
      </div>

      {c.risks.length > 0 && (
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {c.risks.map((r) => (
            <li key={r} className="rounded-lg border border-alert/30 bg-paper p-4 text-sm leading-relaxed">
              <p className="flex items-center gap-1.5 font-medium text-alert">
                <TriangleAlert className="h-3.5 w-3.5" aria-hidden /> {RISKS[r].label}
              </p>
              <p className="mt-1 text-ink-soft">{RISKS[r].warning}</p>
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
        <p className="text-sm font-medium text-forest">Mikor hagyd abba azonnal?</p>
        <p className="mt-1">
          Szédülésnél, látászavarnál, a kéz vagy a száj körüli zsibbadásnál, izomgörcsnél, fülzúgásnál, mellkasi szorításnál,
          szapora vagy rendetlen szívverésnél, légszomjnál, pánikérzésnél, vagy ha erős érzelmek árasztanak el: állj meg, nyisd ki
          a szemed, és térj vissza a nyugodt, természetes orrlégzéshez. Ha a panasz néhány perc alatt nem múlik el, vagy mellkasi
          fájdalom jelentkezik, kérj orvosi segítséget.
          {c.level !== "alap" && !c.risks.includes("viz")
            ? " Ülve vagy fekve gyakorolj, soha ne vízben, járművezetés vagy gépkezelés közben."
            : ""}
        </p>
      </div>
      <div className="mt-5 border-t border-line pt-4 leading-relaxed text-ink-soft">
        <p className="text-sm font-medium text-forest">A biztonságos gyakorlás feltételei</p>
        <p className="mt-1">{c.safety}</p>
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

export default async function BreathworkDetail({ params }: { params: Promise<{ slug: string }> }) {
  const b = getBreathwork((await params).slug);
  if (!b) notFound();
  const gl = createGlossaryLinker();

  const s = SCHOOLS[b.school];
  const idx = BREATHWORKS.indexOf(b);
  const prev = BREATHWORKS[idx - 1];
  const next = BREATHWORKS[idx + 1];
  const related = (b.related ?? []).map(getBreathwork).filter((r): r is Breathwork => Boolean(r));
  const url = absoluteUrl(`/legzestechnikak/${b.slug}`);
  const r = b.rhythm;
  const showPacer = r.pacer && r.steps && b.contraindications.level !== "magas";
  // Ahol ütemező van, a kontraindikációk mindig előtte állnak: a nyilatkozat ezek elolvasását igazoltatja (lektori audit, 2026. december 12.).
  const safetyFirst = b.contraindications.level !== "alap" || Boolean(showPacer);

  return (
    <main className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            {
              "@context": "https://schema.org",
              "@type": "Article",
              ...articleDates("/legzestechnikak"),
              headline: `${b.name} (${b.international})`,
              description: b.summary,
              url,
              inLanguage: "hu-HU",
              about: { "@type": "Thing", name: b.international, alternateName: [b.name, b.original.text, ...b.synonyms] },
              author: { "@id": absoluteUrl("/#balint") },
              publisher: { "@id": absoluteUrl("/#organization") },
              isPartOf: { "@type": "CollectionPage", name: "A Légzéstechnikák Gyűjteménye", url: absoluteUrl("/legzestechnikak") },
              image: [absoluteUrl("/opengraph-image.png")],
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Tudástár", item: absoluteUrl("/tudastar") },
                { "@type": "ListItem", position: 2, name: "A Légzéstechnikák Gyűjteménye", item: absoluteUrl("/legzestechnikak") },
                { "@type": "ListItem", position: 3, name: s.label, item: absoluteUrl(`/legzestechnikak/iranyzatok#${b.school}`) },
                { "@type": "ListItem", position: 4, name: b.name, item: url },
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
            <Link prefetch={false} href="/legzestechnikak" className={linkClass}>
              A Légzéstechnikák Gyűjteménye
            </Link>
          </li>
          <li aria-hidden>·</li>
          <li>
            <Link prefetch={false} href={`/legzestechnikak/iranyzatok#${b.school}`} className={linkClass}>
              {s.short}
            </Link>
          </li>
        </ol>
      </nav>

      <article className="mt-8 max-w-3xl space-y-12">
        <header>
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">
            {s.letter}.{b.number} · {b.lineage}
          </p>
          <h1 className="mt-3 text-balance break-words hyphens-auto font-serif text-4xl leading-tight text-forest sm:text-5xl">{b.name}</h1>
          <p className="mt-3 text-lg text-ink-soft">
            <span className="italic">{b.original.text}</span> <span className="text-sm">({b.original.language})</span>
            {extraNames(b.original.text, b.international) && (
              <>
                <span aria-hidden> · </span>
                <span>{extraNames(b.original.text, b.international)}</span>
              </>
            )}
          </p>
          {b.synonyms.length > 0 && <p className="mt-2 text-sm text-ink-soft">Más néven: {b.synonyms.join(", ")}</p>}

          <div className="mt-6 space-y-5 rounded-lg border border-line p-4 sm:p-5">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.14em] text-gold-ink">Légzési ritmus</p>
              {r.steps ? <RhythmBar steps={r.steps} size="lg" /> : null}
              <dl className="mt-3 grid gap-x-6 gap-y-1.5 text-sm text-ink-soft sm:grid-cols-[9rem_1fr]">
                <dt className="font-medium text-forest">Arány</dt>
                <dd>
                  {r.ratio}
                  <span className="text-xs"> (be : bent tartás : ki : kint tartás)</span>
                </dd>
                {r.steps && (
                  <>
                    <dt className="font-medium text-forest">Egy ciklus</dt>
                    <dd>{formatSeconds(cycleSeconds(r.steps))}</dd>
                  </>
                )}
                <dt className="font-medium text-forest">Útvonal</dt>
                <dd>
                  {ROUTES[r.route]}
                  {r.routeNote ? `: ${r.routeNote}` : ""}
                </dd>
                <dt className="font-medium text-forest">Légzésszám</dt>
                <dd>{r.rate}</dd>
              </dl>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{r.pattern}</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-4">
              <div>
                <p className="mb-1.5 text-xs uppercase tracking-[0.14em] text-gold-ink">Nehézség</p>
                <DifficultyMeter value={b.difficulty} size="lg" />
              </div>
              <p className="max-w-xs text-sm text-ink-soft">
                {BREATH_DIFFICULTY[b.difficulty].description}
                <span className="block pt-1 text-xs">Szűrőben: {LEVELS[levelOf(b.difficulty)].label}</span>
              </p>
            </div>
          </div>

          <ul className="mt-4 flex flex-wrap gap-1.5 text-xs">
            {b.effects.map((e) => (
              <li key={e} className="rounded-full border border-line px-2.5 py-1 text-ink-soft">
                {EFFECTS[e].label}
              </li>
            ))}
          </ul>

          <p className="mt-8 font-serif text-xl leading-relaxed text-ink">{b.summary}</p>
          <p className="mt-4 text-sm text-ink-soft">Céljai: {b.goals.map((g) => lowerFirst(GOALS[g])).join(", ")}.</p>
        </header>

        {safetyFirst && <SafetyBlock b={b} />}

        {showPacer && r.steps ? (
          <BreathPacer steps={r.steps} dose={r.dose} advanced={b.difficulty >= 4} />
        ) : (
          <p className="rounded-lg border border-line p-4 text-sm leading-relaxed text-ink-soft">
            {b.contraindications.level === "magas"
              ? "Ehhez a technikához nem kínálok légzésütemezőt: a kockázata miatt képzett oktató jelenlétében, személyes vezetéssel tanulható biztonságosan."
              : b.difficulty >= 4
                ? "Ehhez a technikához nem kínálok légzésütemezőt: a fázisok fokozatos nyújtása tanári útmutatást igényel, és a kezdő ritmusnál hosszabb tartásokat önállóan nem érdemes gyakorolni."
                : "Ennek a technikának a ritmusa nem követhető egyenletes ütemezővel (túl gyors, szabad vagy mozgáshoz kötött), ezért itt nincs légzésütemező."}
          </p>
        )}

        <Section id="eredet" title="Történeti eredet és szakirodalmi háttér">
          <Facts
            rows={[
              ["Kor", b.history.period],
              ["Kulcsfigurák", b.history.figures.join(", ")],
              ["Alapművek", <span key="t" className="italic">{b.history.texts.join(" · ")}</span>],
            ]}
          />
          <Paragraphs parts={gl(b.history.body)} />
        </Section>

        <Section id="modszer" title="Módszertani anatómia: hogyan zajlik?">
          <Paragraphs parts={gl(b.method.body)} />
          <ul className="list-disc space-y-1.5 pl-5 marker:text-gold">
            {b.method.mechanics.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p>
            <span className="font-medium text-forest">A ciklusok felépítése: </span>
            {b.method.cycle}
          </p>
        </Section>

        <Section id="hatasok" title="Idegtudományi és légzésélettani hatások">
          <p className="inline-flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-full bg-moss-tint px-2.5 py-1 text-moss">{EVIDENCE[b.science.evidence].label}</span>
            <span>{EVIDENCE[b.science.evidence].description}</span>
          </p>
          <Paragraphs parts={gl(b.science.body)} />
          <ul className="list-disc space-y-1.5 pl-5 marker:text-gold">
            {b.science.mechanisms.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>

        <Section id="javallatok" title="Javallatok: kinek és mire ajánlott?">
          <ul className="list-disc space-y-1.5 pl-5 marker:text-gold">
            {b.indications.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>

        {!safetyFirst && <SafetyBlock b={b} />}

        <Section id="keretek" title="Gyakorlási keretek">
          <Facts
            rows={[
              ["Testtartás", b.practice.posture],
              ["Kezdőknek", b.practice.beginner],
              ["Haladóknak", b.practice.advanced],
              ["Előfeltételek", b.practice.prerequisites],
            ]}
          />
          {needsSeatingNote(b.practice.posture) && <SeatingNote />}
        </Section>

        <PracticeCta source="legzes" />
        <Crosslinks from={`b:${b.slug}`} targets={["a", "m", "t"]} />
        <FromTheBlog href={`/legzestechnikak/${b.slug}`} />

        {related.length > 0 && (
          <section aria-labelledby="rokon" className="space-y-4">
            <h2 id="rokon" className="font-serif text-2xl text-forest">
              Rokon technikák
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {related.map((rel) => (
                <li key={rel.slug}>
                  <Link href={`/legzestechnikak/${rel.slug}`} className="block h-full rounded-lg border border-line p-4 transition-colors duration-500 hover:border-gold/60">
                    <span className="block text-forest">{rel.name}</span>
                    <span className="mt-1 flex items-center justify-between gap-2 text-sm text-ink-soft">
                      {rel.rhythm.ratio}
                      <DifficultyMeter value={rel.difficulty} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="border-t border-line pt-6 text-sm leading-relaxed text-ink-soft">
          Ez az adatlap ismeretterjesztő célú: a technika szerkezetét és élettani hátterét mutatja be, nem orvosi tanács, és
          nem helyettesíti a képzett oktatót vagy az orvosi ellátást.
        </p>
      </article>

      <nav aria-label="Lapozás" className="mt-12 flex max-w-3xl flex-wrap justify-between gap-4 text-sm">
        {prev ? (
          <Link href={`/legzestechnikak/${prev.slug}`} className="inline-flex min-h-11 items-center gap-2 text-forest hover:text-gold-ink">
            <ArrowLeft className="h-4 w-4" aria-hidden /> {prev.name}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/legzestechnikak/${next.slug}`} className="inline-flex min-h-11 items-center gap-2 text-forest hover:text-gold-ink">
            {next.name} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        )}
      </nav>
      <EncyclopediaFeedback collection={`A Légzéstechnikák Gyűjteménye · ${b.name}`} />
    </main>
  );
}
