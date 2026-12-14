import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { READING_CATEGORIES, READING_CATEGORY_ORDER, READING_CHECKED, READING_LIST } from "@/data/reading-list";

/** Magyarul olvasható (Tudástár, 2026. december 13.): olvasólista magyarul megjelent könyvekből és ingyenes szövegekből. */
export const metadata = pageMeta({
  title: "Magyarul olvasható könyvek a meditációról, a jógáról és a légzésről",
  description: `${READING_LIST.length} magyarul megjelent könyv és ingyenes szöveg: klasszikusok, meditáció, alvás- és légzéskutatás, nyolchetes programok.`,
  path: "/tudastar/olvasolista",
});

const checked = new Date(READING_CHECKED).toLocaleDateString("hu-HU", { year: "numeric", month: "long", day: "numeric" });

export default function ReadingListPage() {
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Magyarul olvasható könyvek",
            url: absoluteUrl("/tudastar/olvasolista"),
            inLanguage: "hu-HU",
            itemListElement: READING_LIST.map((b, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@type": "Book", name: b.title, author: b.author, inLanguage: "hu", publisher: b.publisher },
            })),
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Magyarul olvasható könyvek">
        <p>
          Könyvek, amelyek magyarul is megjelentek, és amelyekből többet megtudhatsz a Tudástár témáiról. A klasszikus szövegek
          közül néhányat ingyen, jogtisztán olvashatsz a Magyar Elektronikus Könyvtárban.
        </p>
        <p>
          A lista nem reklám, és nem kapok jutalékot. Egy könyv attól, hogy itt szerepel, nem gyakorlási útmutató; a technikákat a
          legjobb képzett tanártól tanulni.
        </p>
      </PageHeader>

      <nav aria-label="Témák" className="mt-10 flex max-w-4xl flex-wrap gap-2">
        {READING_CATEGORY_ORDER.map((c) => (
          <a
            key={c}
            href={`#${c}`}
            className="inline-flex min-h-11 items-center rounded-full border border-line px-3.5 text-sm text-ink-soft transition-colors duration-300 hover:border-gold hover:text-forest"
          >
            {READING_CATEGORIES[c].label}
          </a>
        ))}
      </nav>

      {READING_CATEGORY_ORDER.map((c) => (
        <section key={c} id={c} aria-labelledby={`${c}-cim`} className="mt-14 max-w-4xl scroll-mt-24">
          <h2 id={`${c}-cim`} className="font-serif text-3xl text-forest">
            {READING_CATEGORIES[c].label}
          </h2>
          <p className="mt-2 leading-relaxed text-ink-soft">{READING_CATEGORIES[c].description}</p>
          <ul className="mt-6 space-y-5">
            {READING_LIST.filter((b) => b.category === c).map((b) => (
              <li key={b.title} className="border-l-2 border-gold/50 pl-4">
                <p className="font-serif text-xl text-forest">{b.title}</p>
                <p className="mt-0.5 text-sm text-ink">
                  {b.author}
                  {b.translator && <span className="text-ink-soft"> · fordította: {b.translator}</span>}
                </p>
                <p className="text-sm text-ink-soft">
                  {b.publisher}, {b.year}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{b.note}</p>
                {(b.free || b.related) && (
                  <p className="mt-1 flex flex-wrap gap-x-5 text-sm">
                    {b.free && (
                      <a href={b.free} className={`${linkClass} inline-flex min-h-11 items-center`} rel="noopener noreferrer" target="_blank">
                        Ingyen olvasható a MEK-ben
                      </a>
                    )}
                    {b.related && (
                      <Link href={b.related.href} className={`${linkClass} inline-flex min-h-11 items-center`}>
                        {b.related.label}
                      </Link>
                    )}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="mt-14 max-w-3xl text-sm leading-relaxed text-ink-soft">
        A megjelenési adatokat könyvesbolti és könyvtári katalógusokban ellenőriztem ({checked}). Egy-egy kötet közben elfogyhat vagy
        új kiadásban jelenhet meg; ha hibát találsz, vagy ajánlanál egy magyarul megjelent könyvet, az oldal alján jelezheted.
      </p>
      <EncyclopediaFeedback collection="Magyarul olvasható könyvek" />
    </main>
  );
}
