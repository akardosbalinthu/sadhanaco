import Link from "next/link";
import { BlogBody } from "@/components/blog-body";
import { MentionedTechniques } from "@/components/blog-links";
import { excerptOf, formatPostDate, readingMinutes, type BlogListItem, type BlogPost } from "@/lib/blog";

/** Bejegyzéskártya a bloglistán és a főoldalon; az egész kártya kattintható. */
export function BlogPostCard({ post, headingLevel = "h2" }: { post: BlogListItem; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg border border-line bg-paper transition-colors duration-500 hover:border-gold/60">
      {post.cover_image_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.cover_image_url} alt={post.cover_alt ?? ""} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" />
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs uppercase tracking-[0.16em] text-gold-ink">
          {formatPostDate(post.published_at)} · {readingMinutes(post.body)} perc olvasás
        </p>
        <Heading className="mt-2 text-balance font-serif text-2xl leading-snug text-forest">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </Heading>
        <p className="mt-3 leading-relaxed text-ink-soft">{excerptOf(post)}</p>
        <p className="mt-auto pt-4 text-sm text-forest underline decoration-gold/50 underline-offset-4 transition-colors duration-500 group-hover:decoration-gold">
          Elolvasom
        </p>
      </div>
    </article>
  );
}

/** A bejegyzés teljes megjelenése (a nyilvános oldal és az admin előnézet is ezt használja). */
export function BlogArticle({ post }: { post: Pick<BlogPost, "title" | "body" | "cover_image_url" | "cover_alt" | "published_at"> }) {
  return (
    <article className="mx-auto max-w-2xl">
      <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">
        <Link prefetch={false} href="/blog" className="underline decoration-gold/40 underline-offset-4 transition-colors duration-300 hover:text-forest">
          Blog
        </Link>
      </p>
      <h1 className="mt-4 text-balance font-serif text-4xl leading-tight text-forest sm:text-5xl">{post.title}</h1>
      <p className="mt-5 text-sm text-ink-soft">
        Kardos Bálint
        {post.published_at && (
          <>
            {" · "}
            <time dateTime={post.published_at}>{formatPostDate(post.published_at)}</time>
          </>
        )}
        {" · "}
        {readingMinutes(post.body)} perc olvasás
      </p>
      {post.cover_image_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.cover_image_url} alt={post.cover_alt ?? ""} className="mt-10 aspect-[16/9] w-full rounded-lg object-cover" />
      )}
      <div className="mt-10">
        <BlogBody text={post.body} />
      </div>
      <MentionedTechniques body={post.body} />
    </article>
  );
}
