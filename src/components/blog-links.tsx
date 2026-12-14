import Link from "next/link";
import { KIND_LABEL, shortSummary, techniquesIn } from "@/lib/blog-links";
import { postsMentioning } from "@/lib/blog-index";
import { formatPostDate } from "@/lib/blog";

/** A cikk alján: a szövegben említett technikák adatlapja a Tudástárban. */
export function MentionedTechniques({ body }: { body: string }) {
  const items = techniquesIn(body).slice(0, 9);
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="emlitett-technikak" className="mt-14">
      <h2 id="emlitett-technikak" className="font-serif text-2xl text-forest">
        A cikkben említett technikák a Tudástárban
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        Ritmus, élettani háttér és ellenjavallatok az adatlapokon. Az összes technikát a{" "}
        <Link prefetch={false} href="/tudastar" target="_blank" rel="noopener noreferrer" className="underline decoration-gold/50 underline-offset-4 hover:decoration-gold">
          Tudástárban
          <span className="sr-only"> (új lapon nyílik meg)</span>
        </Link>{" "}
        találod.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map((t) => (
          <li key={t.href} className="min-w-0">
            <Link href={t.href} target="_blank" rel="noopener noreferrer" className="block h-full rounded-lg border border-line p-4 transition-colors duration-500 hover:border-gold/60">
              <span className="block text-xs uppercase tracking-[0.14em] text-gold-ink">
                {KIND_LABEL[t.kind]} · {t.tradition}
              </span>
              <span className="mt-1 block text-forest">{t.name}</span>
              <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{shortSummary(t.summary, 130)}</span>
              <span className="sr-only"> (új lapon nyílik meg)</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Az adatlapokon: a technikát említő blogcikkek. Ha nincs ilyen, nem jelenik meg. */
export async function FromTheBlog({ href }: { href: string }) {
  const posts = await postsMentioning(href, 4);
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="a-blogon" className="space-y-4">
      <h2 id="a-blogon" className="font-serif text-2xl text-forest">
        Erről a blogon írtam
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {posts.map((p) => (
          <li key={p.slug} className="min-w-0">
            <Link href={`/blog/${p.slug}`} className="block h-full rounded-lg border border-line p-4 transition-colors duration-500 hover:border-gold/60">
              <span className="block text-xs uppercase tracking-[0.14em] text-gold-ink">Blog{p.published_at ? ` · ${formatPostDate(p.published_at)}` : ""}</span>
              <span className="mt-1 block text-forest">{p.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{shortSummary(p.excerpt, 140)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
