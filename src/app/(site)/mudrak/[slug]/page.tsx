import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, TriangleAlert } from "lucide-react";
import { linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { createGlossaryLinker } from "@/components/glossary-text";
import { absoluteUrl, fitTitle, jsonLd, nameParts, pageMeta } from "@/lib/seo";
import { CAUTION, EVIDENCE } from "@/data/breathwork/taxonomy";
import { getAsana } from "@/data/asanas";
import { getBreathwork } from "@/data/breathwork";
import { getMeditation } from "@/data/meditations";
import { MUDRAS, MUDRA_KINDS, getMudra } from "@/data/mudras";
import type { MudraRef } from "@/types/mudras";

export const dynamicParams = false;

export function generateStaticParams() {
  return MUDRAS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = getMudra((await params).slug);
  if (!m) return {};
  const { base } = nameParts(m.name);
  return pageMeta({
    title: fitTitle([`${base}: eredet, élettan, óvatosság`, base]),
    description: m.summary.length > 158 ? `${m.summary.slice(0, 155).replace(/\s+\S*$/, "")}…` : m.summary,
    path: `/mudrak/${m.slug}`,
    shareTitle: `${base} · Mudrák és bandhák`,
  });
}

const REF_BASE = { legzes: ["/legzestechnikak", "Légzéstechnika"], meditacio: ["/meditaciok", "Meditáció"], aszana: ["/asanak", "Ászana"] } as const;

function resolve(r: MudraRef) {
  const item = r.kind === "legzes" ? getBreathwork(r.slug) : r.kind === "meditacio" ? getMeditation(r.slug) : getAsana(r.slug);
  if (!item) throw new Error(`mudrak: hiányzó adatlap: ${r.kind}/${r.slug}`);
  return { href: `${REF_BASE[r.kind][0]}/${r.slug}`, title: nameParts(item.name).base, kind: REF_BASE[r.kind][1] };
}

const h2 = "font-serif text-2xl text-forest sm:text-3xl";

export default async function MudraPage({ params }: { params: Promise<{ slug: string }> }) {
  const m = getMudra((await params).slug);
  if (!m) notFound();
  const link = createGlossaryLinker({ exclude: m.kind === "bandha" ? "/fogalomtar/bandha" : "/fogalomtar/mudra" });
  const { base, paren } = nameParts(m.name);
  const caution = CAUTION[m.contraindications.level];
  const related = (m.related ?? []).map(resolve);
  const siblings = MUDRAS.filter((x) => x.kind === m.kind && x.slug !== m.slug);

  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: base,
            alternativeHeadline: m.international,
            description: m.summary,
            url: absoluteUrl(`/mudrak/${m.slug}`),
            inLanguage: "hu-HU",
            isPartOf: { "@type": "CollectionPage", name: "Mudrák és bandhák", url: absoluteUrl("/mudrak") },
          }),
        }}
      />
      <article className="max-w-3xl">
        <Link href="/mudrak" className={`${linkClass} inline-flex min-h-11 items-center gap-2 text-sm`}>
          <ArrowLeft className="size-4" aria-hidden /> Mudrák és bandhák
        </Link>
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-gold-ink">{MUDRA_KINDS[m.kind].label}</p>
        <h1 className="mt-2 font-serif text-4xl text-forest sm:text-5xl">{base}</h1>
        {paren && <p className="mt-2 text-lg text-ink-soft">{paren}</p>}
        <p className="mt-3 text-ink-soft">
          <span lang="sa">{m.original.text}</span> <span className="text-sm">({m.original.language})</span> · {m.international}
        </p>
        <p className="mt-6 text-lg leading-relaxed text-ink">{m.summary}</p>

        {m.contraindications.level !== "alap" && (
          <aside aria-label="Óvatosság" className="mt-8 flex gap-3 rounded-xl border border-gold/60 p-5">
            <TriangleAlert className="mt-0.5 size-5 shrink-0 text-gold-ink" aria-hidden />
            <div>
              <p className="font-medium text-forest">{caution.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                {m.kind === "bandha" || m.contraindications.level === "magas"
                  ? "Tanárral tanulandó. Ez az adatlap a hátteret és a tiltó helyzeteket írja le, végrehajtási útmutatót nem ad."
                  : caution.description}
              </p>
            </div>
          </aside>
        )}

        <section aria-labelledby="forma" className="mt-10">
          <h2 id="forma" className={h2}>
            {m.kind === "bandha" ? "Hol történik?" : "Milyen a tartás?"}
          </h2>
          <p className="mt-3 leading-relaxed text-ink-soft">{m.form}</p>
        </section>

        <section aria-labelledby="tortenet" className="mt-10">
          <h2 id="tortenet" className={h2}>
            Eredet és hagyományos jelentés
          </h2>
          <div className="mt-3 space-y-4 leading-relaxed text-ink-soft">
            {link(m.history).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            <span className="font-medium text-forest">Források: </span>
            {m.sources.join("; ")}
          </p>
        </section>

        <section aria-labelledby="elettan" className="mt-10">
          <h2 id="elettan" className={h2}>
            Mit tudunk róla?
          </h2>
          <div className="mt-3 space-y-4 leading-relaxed text-ink-soft">
            {link(m.science.body).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            <span className="font-medium text-forest">{EVIDENCE[m.science.evidence].label}.</span> {EVIDENCE[m.science.evidence].description}
          </p>
        </section>

        <section aria-labelledby="ovatossag" className="mt-10 rounded-xl border border-line bg-paper-deep/40 p-5 sm:p-7">
          <h2 id="ovatossag" className="font-serif text-2xl text-forest">
            Mikor kerüld, mire figyelj?
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-ink-soft">
            {m.contraindications.items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-soft">
            {caution.label}:{" "}
            {m.contraindications.level === "magas"
              ? "Eszméletvesztés, szívritmuszavar vagy erős nyomásváltozás lehetséges. Csak egészséges felnőtteknek, képzett tanár vezetésével."
              : caution.description}
          </p>
        </section>

        {related.length > 0 && (
          <section aria-labelledby="kapcsolodo" className="mt-10">
            <h2 id="kapcsolodo" className="font-serif text-2xl text-forest">
              Kapcsolódó adatlapok
            </h2>
            <ul className="mt-3 space-y-1">
              {related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className={`${linkClass} inline-flex min-h-11 items-center`}>
                    {r.title}
                  </Link>
                  <span className="ml-2 text-xs uppercase tracking-[0.12em] text-gold-ink">{r.kind}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-12 text-sm leading-relaxed text-ink-soft">
          Az adatlap ismeretterjesztő jellegű, nem ad lépésről lépésre vezetett gyakorlást, és nem helyettesíti a tanárt vagy az
          orvosi tanácsot.
        </p>

        {siblings.length > 0 && (
          <nav aria-labelledby="tovabbi" className="mt-10">
            <h2 id="tovabbi" className="font-serif text-xl text-forest">
              További {MUDRA_KINDS[m.kind].label.toLowerCase()}
            </h2>
            <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
              {siblings.map((s) => (
                <li key={s.slug}>
                  <Link href={`/mudrak/${s.slug}`} className={`${linkClass} inline-flex min-h-11 items-center`}>
                    {nameParts(s.name).base}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>
      <EncyclopediaFeedback collection={`Mudrák és bandhák: ${base}`} />
    </main>
  );
}
