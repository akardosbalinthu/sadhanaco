import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { absoluteUrl, jsonLd, nameParts, pageMeta } from "@/lib/seo";
import { TIMELINE, TIMELINE_ERAS, TIMELINE_TRADITIONS, TIMELINE_TRADITION_ORDER, type TimelineEvent } from "@/data/timeline";
import { getBreathwork } from "@/data/breathwork";
import { getMeditation } from "@/data/meditations";
import { getGlossaryEntry } from "@/data/glossary";
import { getClassicText } from "@/data/texts";
import { RESEARCH } from "@/data/research";
import { TimelineView, type TimelineRow } from "./timeline-view";

/** Idővonal (Tudástár, 2026. december 13.). */
export const metadata = pageMeta({
  title: "A gyakorlatok története: a meditáció és a légzés idővonala",
  description: `${TIMELINE.length} esemény a védikus kortól a mai kutatásig: jóga, buddhizmus, taoizmus, zsidó, keresztény és szúfi hagyomány, modern módszerek.`,
  path: "/tudastar/idovonal",
});

function row(e: TimelineEvent): TimelineRow {
  const base = { year: e.year, title: e.title, body: e.body, tradition: e.tradition };
  const fail = (): never => {
    throw new Error(`idovonal: hiányzó lap: ${e.ref.kind}/${e.ref.slug}`);
  };
  const year = e.label ?? (e.year < 0 ? `Kr. e. ${-e.year}` : String(e.year));
  switch (e.ref.kind) {
    case "kutatas": {
      const r = RESEARCH.find((x) => x.slug === e.ref.slug) ?? fail();
      return { ...base, date: String(r.year), href: `/kutatastar/${r.slug}`, refTitle: `${r.authors}, ${r.year}`, refKind: "Kutatás" };
    }
    case "szoveg": {
      const t = getClassicText(e.ref.slug) ?? fail();
      return { ...base, date: t.period, href: `/klasszikus-szovegek/${t.slug}`, refTitle: t.title, refKind: "Klasszikus szöveg" };
    }
    case "legzes": {
      const b = getBreathwork(e.ref.slug) ?? fail();
      return { ...base, date: year, href: `/legzestechnikak/${b.slug}`, refTitle: nameParts(b.name).base, refKind: "Légzéstechnika" };
    }
    case "meditacio": {
      const m = getMeditation(e.ref.slug) ?? fail();
      return { ...base, date: year, href: `/meditaciok/${m.slug}`, refTitle: nameParts(m.name).base, refKind: "Meditáció" };
    }
    case "fogalom": {
      const g = getGlossaryEntry(e.ref.slug) ?? fail();
      return { ...base, date: year, href: `/fogalomtar/${g.slug}`, refTitle: g.term, refKind: "Fogalom" };
    }
  }
}

export default function TimelinePage() {
  const rows = TIMELINE.map(row);
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "A gyakorlatok története: a meditáció és a légzés idővonala",
            url: absoluteUrl("/tudastar/idovonal"),
            inLanguage: "hu-HU",
            isPartOf: { "@type": "CollectionPage", name: "Tudástár", url: absoluteUrl("/tudastar") },
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="A gyakorlatok története">
        <p>
          A meditáció és a légzésgyakorlatok története {TIMELINE.length} eseményben, a védikus kortól a mai kutatásig. Minden
          esemény egy adatlapra, klasszikus szövegre vagy a Kutatástár egy forrására mutat, ahol a részleteket is megtalálod.
        </p>
        <p>
          A régi korok évszámai becslések: ahol a kutatás csak évszázadot vagy korszakot tud megadni, ott azt írom ki. Az
          események válogatottak, a teljesség igénye nélkül.
        </p>
      </PageHeader>

      <TimelineView
        rows={rows}
        traditions={TIMELINE_TRADITION_ORDER.map((id) => ({ id, label: TIMELINE_TRADITIONS[id].short }))}
        eras={TIMELINE_ERAS}
      />

      <p className="mt-14 max-w-3xl text-sm leading-relaxed text-ink-soft">
        A keletkezési időkről és a szövegekről bővebben a{" "}
        <Link prefetch={false} href="/klasszikus-szovegek" className={linkClass}>
          Klasszikus szövegek
        </Link>{" "}
        oldalon olvashatsz.
      </p>
      <EncyclopediaFeedback collection="A gyakorlatok története" />
    </main>
  );
}
