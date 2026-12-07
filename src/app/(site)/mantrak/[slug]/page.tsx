import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ShieldAlert, ShieldCheck, TriangleAlert } from "lucide-react";
import { getMantra, MANTRAS } from "@/data/mantras";
import { FORMS, GOALS, MODES, TRADITIONS } from "@/data/mantras/taxonomy";
import { CAUTION, DIFFICULTY, EVIDENCE } from "@/data/meditations/taxonomy";
import { getMeditation } from "@/data/meditations";
import { getBreathwork } from "@/data/breathwork";
import type { Mantra } from "@/types/mantra";
import { DifficultyMeter } from "@/components/difficulty-meter";
import { linkClass } from "@/components/ornaments";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";

export const dynamicParams = false;

export function generateStaticParams() {
  return MANTRAS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = getMantra((await params).slug);
  if (!m) return {};
  return pageMeta({
    title: `${m.name}: szöveg, kiejtés, jelentés · A Világ Mantraenciklopédiája`,
    description: m.summary.length > 155 ? `${m.summary.slice(0, 152).replace(/\s+\S*$/, "")}…` : m.summary,
    path: `/mantrak/${m.slug}`,
    shareTitle: `${m.name} · A Világ Mantraenciklopédiája`,
  });
}

/** A hosszabb szövegmezők üres sorral tagolt bekezdései. */
function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n\s*\n/).map((p, i) => (
        <p key={i}>{p.trim()}</p>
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

function SafetyBlock({ m }: { m: Mantra }) {
  const c = m.cautions;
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
            Óvintézkedések
          </h2>
          <p className={`mt-1 text-sm font-medium ${strong ? "text-alert" : "text-gold-ink"}`}>{CAUTION[c.level].label}</p>
          <p className="mt-1 text-sm text-ink-soft">{CAUTION[c.level].description}</p>
        </div>
      </div>
      <ul className="mt-5 space-y-2.5 pl-1 leading-relaxed text-ink">
        {c.items.map((item) => (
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
    </section>
  );
}

export default async function MantraPage({ params }: { params: Promise<{ slug: string }> }) {
  const m = getMantra((await params).slug);
  if (!m) notFound();

  const t = TRADITIONS[m.tradition];
  const idx = MANTRAS.indexOf(m);
  const prev = MANTRAS[idx - 1];
  const next = MANTRAS[idx + 1];
  const related = (m.related ?? []).map(getMantra).filter((r): r is Mantra => Boolean(r));
  const meditation = m.meditation ? getMeditation(m.meditation) : undefined;
  const breathwork = m.breathwork ? getBreathwork(m.breathwork) : undefined;
  const url = absoluteUrl(`/mantrak/${m.slug}`);

  return (
    <main className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: m.name,
              description: m.summary,
              url,
              inLanguage: "hu-HU",
              about: { "@type": "Thing", name: m.international, alternateName: [m.name, m.original.text] },
              author: { "@id": absoluteUrl("/#balint") },
              publisher: { "@id": absoluteUrl("/#organization") },
              isPartOf: { "@type": "CollectionPage", name: "A Világ Mantraenciklopédiája", url: absoluteUrl("/mantrak") },
              image: [absoluteUrl("/opengraph-image.png")],
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Tudástár", item: absoluteUrl("/tudastar") },
                { "@type": "ListItem", position: 2, name: "A Világ Mantraenciklopédiája", item: absoluteUrl("/mantrak") },
                { "@type": "ListItem", position: 3, name: t.label, item: absoluteUrl(`/mantrak/hagyomanyok#${m.tradition}`) },
                { "@type": "ListItem", position: 4, name: m.name, item: url },
              ],
            },
          ]),
        }}
      />

      <nav aria-label="Morzsamenü" className="text-sm text-ink-soft">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <li>
            <Link href="/tudastar" className={linkClass}>
              Tudástár
            </Link>
          </li>
          <li aria-hidden>·</li>
          <li>
            <Link href="/mantrak" className={linkClass}>
              A Világ Mantraenciklopédiája
            </Link>
          </li>
          <li aria-hidden>·</li>
          <li>
            <Link href={`/mantrak/hagyomanyok#${m.tradition}`} className={linkClass}>
              {t.short}
            </Link>
          </li>
        </ol>
      </nav>

      <article className="mt-8 max-w-3xl space-y-12">
        <header>
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">
            {t.letter}.{m.number} · {t.short}
          </p>
          <h1 className="mt-3 text-balance font-serif text-4xl leading-tight text-forest sm:text-5xl">{m.name}</h1>
          <p className="mt-3 text-lg text-ink-soft">
            <span>{m.international}</span>
            <span className="text-sm"> · {m.original.language}</span>
          </p>
          <p className="mt-2 text-sm text-ink-soft">{m.lineage}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-lg border border-line p-4">
            <div>
              <p className="mb-1.5 text-xs uppercase tracking-[0.14em] text-gold-ink">Nehézség</p>
              <DifficultyMeter value={m.difficulty} size="lg" />
            </div>
            <p className="max-w-xs text-sm text-ink-soft">{DIFFICULTY[m.difficulty].description}</p>
          </div>

          <ul className="mt-4 flex flex-wrap gap-1.5 text-xs">
            {m.forms.map((f) => (
              <li key={f} className="rounded-full border border-line px-2.5 py-1 text-ink-soft">
                {FORMS[f].label}
              </li>
            ))}
            {m.modes.map((md) => (
              <li key={md} className="rounded-full border border-line px-2.5 py-1 text-ink-soft">
                {MODES[md].label}
              </li>
            ))}
          </ul>

          <p className="mt-8 font-serif text-xl leading-relaxed text-ink">{m.summary}</p>
          <p className="mt-4 text-sm text-ink-soft">Céljai: {m.goals.map((g) => GOALS[g].toLowerCase()).join(", ")}.</p>
        </header>

        <section aria-labelledby="szoveg" className="space-y-5 rounded-xl border border-line bg-paper-deep/40 p-5 sm:p-7">
          <h2 id="szoveg" className="font-serif text-2xl text-forest sm:text-3xl">
            A mantra szövege
          </h2>
          {m.script && (
            <p lang="und" className="text-2xl leading-relaxed text-forest">
              {m.script}
            </p>
          )}
          <ol className="space-y-3">
            {m.text.lines.map((line, i) => (
              <li key={i}>
                <p className="font-serif text-xl italic text-ink">{line}</p>
                <p className="mt-0.5 text-ink-soft">
                  <span className="sr-only">Kiejtés: </span>
                  {m.text.pronunciation[i]}
                </p>
              </li>
            ))}
          </ol>
          <div className="border-t border-line pt-4">
            <p className="text-sm font-medium text-forest">Jelentés</p>
            <p className="mt-1 leading-relaxed text-ink">{m.text.translation}</p>
          </div>
          <dl className="grid gap-x-6 gap-y-2 border-t border-line pt-4 sm:grid-cols-[10rem_1fr]">
            {m.text.words.map((w) => (
              <div key={w.term} className="contents">
                <dt className="italic text-forest">{w.term}</dt>
                <dd className="text-ink-soft">{w.meaning}</dd>
              </div>
            ))}
          </dl>
          <p className="text-xs text-ink-soft">
            A kiejtés magyar átírás, a hagyományos ejtés közelítése.{" "}
            <Link href="/mantrak#kiejtes" className={linkClass}>
              Kiejtési kulcs
            </Link>
          </p>
        </section>

        <section aria-labelledby="nyitott" className="flex gap-3 rounded-xl border border-moss/30 bg-moss-tint/40 p-5 sm:p-7">
          <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-moss" aria-hidden />
          <div className="space-y-3 leading-relaxed text-ink-soft">
            <h2 id="nyitott" className="font-serif text-2xl text-forest">
              Miért nyílt mantra?
            </h2>
            <Paragraphs text={m.openness} />
          </div>
        </section>

        <Section id="eredet" title="Eredet és források">
          <Facts
            rows={[
              ["Kor", m.history.period],
              ...(m.history.figures.length ? [["Kulcsfigurák", m.history.figures.join(", ")] as [string, React.ReactNode]] : []),
              ...(m.history.texts.length
                ? [["Források", <span key="t" className="italic">{m.history.texts.join(" · ")}</span>] as [string, React.ReactNode]]
                : []),
            ]}
          />
          <Paragraphs text={m.history.body} />
        </Section>

        <Section id="jelentes" title="Jelentés és értelmezés">
          <Paragraphs text={m.meaning} />
        </Section>

        <Section id="gyakorlas" title="Hogyan recitálják?">
          <Paragraphs text={m.practice.body} />
          <Facts
            rows={[
              ["Ismétlésszám", m.practice.count],
              ["Testtartás", m.practice.posture],
              ["Időtartam", m.practice.duration],
              ["Eszközök", m.practice.equipment],
            ]}
          />
        </Section>

        <Section id="hatasok" title="Mit mond a kutatás?">
          <p className="inline-flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-full bg-moss-tint px-2.5 py-1 text-moss">{EVIDENCE[m.science.evidence].label}</span>
            <span>{EVIDENCE[m.science.evidence].description}</span>
          </p>
          <Paragraphs text={m.science.body} />
          <ul className="list-disc space-y-1.5 pl-5 marker:text-gold">
            {m.science.mechanisms.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>

        <Section id="javallatok" title="Mikor lehet hasznos?">
          <ul className="list-disc space-y-1.5 pl-5 marker:text-gold">
            {m.indications.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>

        <SafetyBlock m={m} />

        <Section id="tisztelet" title="Tisztelet és kulturális háttér">
          <Paragraphs text={m.respect} />
        </Section>

        {(meditation || breathwork) && (
          <section aria-labelledby="kapcsolodo" className="space-y-4">
            <h2 id="kapcsolodo" className="font-serif text-2xl text-forest">
              Kapcsolódó gyakorlatok a Tudástárban
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {breathwork && (
                <li>
                  <Link href={`/legzestechnikak/${breathwork.slug}`} className="block h-full rounded-lg border border-line p-4 transition-colors duration-500 hover:border-gold/60">
                    <span className="block text-xs uppercase tracking-[0.14em] text-gold-ink">Légzéstechnika</span>
                    <span className="mt-1 block text-forest">{breathwork.name}</span>
                  </Link>
                </li>
              )}
              {meditation && (
                <li>
                  <Link href={`/meditaciok/${meditation.slug}`} className="block h-full rounded-lg border border-line p-4 transition-colors duration-500 hover:border-gold/60">
                    <span className="block text-xs uppercase tracking-[0.14em] text-gold-ink">Meditáció</span>
                    <span className="mt-1 block text-forest">{meditation.name}</span>
                  </Link>
                </li>
              )}
            </ul>
          </section>
        )}

        {related.length > 0 && (
          <section aria-labelledby="rokon" className="space-y-4">
            <h2 id="rokon" className="font-serif text-2xl text-forest">
              Rokon mantrák
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/mantrak/${r.slug}`} className="block h-full rounded-lg border border-line p-4 transition-colors duration-500 hover:border-gold/60">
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
          Ez az adatlap ismeretterjesztő célú: a mantra szövegét, jelentését és hagyományát mutatja be. Nem vallási
          tanítás, nem helyettesíti a hagyomány képzett tanítóit, sem az orvosi vagy pszichológiai ellátást.
        </p>
      </article>

      <nav aria-label="Lapozás" className="mt-12 flex max-w-3xl flex-wrap justify-between gap-4 text-sm">
        {prev ? (
          <Link href={`/mantrak/${prev.slug}`} className="inline-flex min-h-11 items-center gap-2 text-forest hover:text-gold-ink">
            <ArrowLeft className="h-4 w-4" aria-hidden /> {prev.name}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/mantrak/${next.slug}`} className="inline-flex min-h-11 items-center gap-2 text-forest hover:text-gold-ink">
            {next.name} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        )}
      </nav>
      <EncyclopediaFeedback collection={`A Világ Mantraenciklopédiája · ${m.name}`} />
    </main>
  );
}
