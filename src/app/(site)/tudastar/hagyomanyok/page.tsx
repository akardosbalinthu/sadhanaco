import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { absoluteUrl, jsonLd, nameParts, pageMeta } from "@/lib/seo";
import { TRADITION_FAMILIES, familyHasEvent, type TraditionFamily } from "@/data/tradition-guide";
import { MEDITATIONS } from "@/data/meditations";
import { TRADITIONS as MED_TRADITIONS } from "@/data/meditations/taxonomy";
import { MANTRAS } from "@/data/mantras";
import { TRADITIONS as MANTRA_TRADITIONS } from "@/data/mantras/taxonomy";
import { BREATHWORKS } from "@/data/breathwork";
import { SCHOOLS } from "@/data/breathwork/taxonomy";
import { ASANAS } from "@/data/asanas";
import { CLASSIC_TEXTS, TEXT_TRADITIONS } from "@/data/texts";
import { TIMELINE } from "@/data/timeline";
import { GLOSSARY, GLOSSARY_CATEGORIES } from "@/data/glossary";
import { PEOPLE } from "@/data/people";

/** A hagyományok kalauza (Tudástár, 2026. december 13.): hagyománycsaládonként minden, ami a gyűjteményekben hozzá tartozik. */
export const metadata = pageMeta({
  title: "A hagyományok kalauza: jóga, buddhizmus, taoizmus és a többi",
  description:
    "Hat hagyománycsalád egy helyen: meditációk, légzéstechnikák, mantrák, klasszikus szövegek, fogalmak és történeti állomások, a Tudástár adatlapjaira linkelve.",
  path: "/tudastar/hagyomanyok",
});

type Item = { href: string; name: string };
type Group = { title: string; items: Item[]; overview?: Item[] };

function groupsOf(f: TraditionFamily): Group[] {
  const groups: Group[] = [];
  const med = MEDITATIONS.filter((m) => f.meditations.includes(m.tradition));
  if (med.length)
    groups.push({
      title: "Meditációk",
      items: med.map((m) => ({ href: `/meditaciok/${m.slug}`, name: nameParts(m.name).base })),
      overview: f.meditations.map((t) => ({ href: `/meditaciok/hagyomanyok#${t}`, name: MED_TRADITIONS[t].short })),
    });
  const breath = BREATHWORKS.filter((b) => f.breath.includes(b.school));
  if (breath.length)
    groups.push({
      title: "Légzéstechnikák",
      items: breath.map((b) => ({ href: `/legzestechnikak/${b.slug}`, name: nameParts(b.name).base })),
      overview: f.breath.map((s) => ({ href: `/legzestechnikak/iranyzatok#${s}`, name: SCHOOLS[s].short })),
    });
  const mantras = MANTRAS.filter((m) => f.mantras.includes(m.tradition));
  if (mantras.length)
    groups.push({
      title: "Mantrák",
      items: mantras.map((m) => ({ href: `/mantrak/${m.slug}`, name: nameParts(m.name).base })),
      overview: f.mantras.map((t) => ({ href: `/mantrak/hagyomanyok#${t}`, name: MANTRA_TRADITIONS[t].short })),
    });
  const texts = CLASSIC_TEXTS.filter((t) => f.texts.includes(t.tradition));
  if (texts.length)
    groups.push({
      title: "Klasszikus szövegek",
      items: texts.map((t) => ({ href: `/klasszikus-szovegek/${t.slug}`, name: t.title })),
      overview: f.texts.map((t) => ({ href: `/klasszikus-szovegek#${t}`, name: TEXT_TRADITIONS[t].label })),
    });
  const people = PEOPLE.filter((p) => p.family === f.id);
  if (people.length)
    groups.push({
      title: "Személyek",
      items: people.map((p) => ({ href: `/tudastar/ki-kicsoda#${p.slug}`, name: p.name })),
    });
  const terms = GLOSSARY.filter((g) => f.glossary.includes(g.category)).sort((a, b) => a.term.localeCompare(b.term, "hu"));
  if (terms.length)
    groups.push({
      title: "Fogalmak",
      items: terms.map((g) => ({ href: `/fogalomtar/${g.slug}`, name: g.term })),
      overview: f.glossary.map((c) => ({ href: `/fogalomtar#${c}`, name: GLOSSARY_CATEGORIES[c].label })),
    });
  return groups;
}

export default function TraditionGuidePage() {
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "A hagyományok kalauza",
            url: absoluteUrl("/tudastar/hagyomanyok"),
            inLanguage: "hu-HU",
            isPartOf: { "@type": "CollectionPage", name: "Tudástár", url: absoluteUrl("/tudastar") },
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="A hagyományok kalauza">
        <p>
          A Tudástár gyűjteményei technika szerint rendeznek: külön az ászanák, a légzéstechnikák, a meditációk és a mantrák. Itt
          fordítva látod: egy-egy hagyománycsaládhoz mi tartozik a gyűjteményekből, melyik klasszikus szöveg, fogalom és történeti
          állomás.
        </p>
        <p>
          A csoportosítás áttekintést segít, nem rangsor és nem tanítási sorrend. Egy gyakorlat több hagyományban is élhet; itt
          ott szerepel, ahová az adatlapja sorolja.
        </p>
      </PageHeader>

      <nav aria-label="Hagyománycsaládok" className="mt-10 flex max-w-4xl flex-wrap gap-2">
        {TRADITION_FAMILIES.map((f) => (
          <a
            key={f.id}
            href={`#${f.id}`}
            className="inline-flex min-h-11 items-center rounded-full border border-line px-3.5 text-sm text-ink-soft transition-colors duration-300 hover:border-gold hover:text-forest"
          >
            {f.name}
          </a>
        ))}
      </nav>

      {TRADITION_FAMILIES.map((f) => {
        const groups = groupsOf(f);
        const events = TIMELINE.filter((e) => familyHasEvent(f, e)).length;
        return (
          <section key={f.id} id={f.id} aria-labelledby={`${f.id}-cim`} className="mt-16 max-w-4xl scroll-mt-24">
            <h2 id={`${f.id}-cim`} className="font-serif text-3xl text-forest">
              {f.name}
            </h2>
            <p className="mt-3 leading-relaxed text-ink-soft">{f.intro}</p>

            {groups.map((g) => (
              <details key={g.title} className="group mt-4 rounded-lg border border-line px-4 py-1">
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 font-medium text-forest">
                  <span>
                    {g.title} <span className="font-normal text-ink-soft">({g.items.length})</span>
                  </span>
                  <span aria-hidden className="text-ink-soft transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
                  {g.items.map((i) => (
                    <li key={i.href}>
                      <Link href={i.href} className={`${linkClass} inline-flex min-h-11 items-center text-sm`}>
                        {i.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                {g.overview && g.overview.length > 0 && (
                  <p className="mb-3 mt-2 text-sm text-ink-soft">
                    Áttekintés:{" "}
                    {g.overview.map((o, idx) => (
                      <span key={o.href}>
                        {idx > 0 && ", "}
                        <Link href={o.href} className={linkClass}>
                          {o.name}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}
              </details>
            ))}

            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
              {f.asanas && (
                <li>
                  <Link prefetch={false} href="/asanak" className={linkClass}>
                    Az Ászanák Gyűjteménye ({ASANAS.length} testhelyzet)
                  </Link>
                </li>
              )}
              {events > 0 && (
                <li>
                  <Link href="/tudastar/idovonal" className={linkClass}>
                    A gyakorlatok története ({events} állomás)
                  </Link>
                </li>
              )}
              {f.extra.map((x) => (
                <li key={x.href}>
                  <Link href={x.href} className={linkClass}>
                    {x.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <p className="mt-14 max-w-3xl text-sm leading-relaxed text-ink-soft">
        A kalauz a gyűjtemények meglévő adatlapjait rendezi egy helyre; tájékoztató jellegű, nem gyakorlási útmutató. Egy hagyomány
        gyakorlatait a legjobb képzett tanártól, a hagyomány saját keretei között megtanulni.
      </p>
      <EncyclopediaFeedback collection="A hagyományok kalauza" />
    </main>
  );
}
