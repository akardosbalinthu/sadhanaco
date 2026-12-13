import { cache } from "react";
import { PathCta } from "@/components/path-cta-server";
import { notFound } from "next/navigation";
import { BlogArticle, BlogPostCard } from "@/components/blog";
import { CompassDivider } from "@/components/ornaments";
import { BLOG_LIST_COLUMNS, excerptOf, type BlogListItem } from "@/lib/blog";
import { linkedBlogSlugs, techniquesIn } from "@/lib/blog-links";
import { createPublicClient } from "@/lib/supabase/public";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";

export const revalidate = 300;

// Az oldalak az első megnyitáskor készülnek el, és közzétételkor frissülnek.
export function generateStaticParams() {
  return [];
}

const getPost = cache(async (slug: string) => {
  const { data } = await createPublicClient().from("blog_posts").select("*").eq("slug", slug).maybeSingle();
  return data;
});

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return pageMeta({
    title: `${post.title} · Kardos Bálint`,
    description: excerptOf(post, 160),
    path: `/blog/${post.slug}`,
    shareTitle: post.title,
    image: post.cover_image_url ? { url: post.cover_image_url, alt: post.cover_alt ?? post.title } : undefined,
    article: { publishedTime: post.published_at ?? post.created_at, modifiedTime: post.updated_at },
  });
}

/**
 * Kapcsolódó cikkek: a közös Tudástár-technikák és a kölcsönös linkek alapján, egyenlőségnél a frissebb elöl
 * (a lista már dátum szerint rendezett, a rendezés stabil). Ha kevés a kapcsolódó, a legfrissebbek töltik ki.
 */
function relatedPosts(post: { slug: string; body: string }, others: BlogListItem[], n: number): BlogListItem[] {
  const mine = new Set(techniquesIn(post.body).map((t) => t.href));
  const myLinks = linkedBlogSlugs(post.body);
  const scored = others.map((o) => {
    let score = 0;
    for (const t of techniquesIn(o.body)) if (mine.has(t.href)) score += 2;
    if (myLinks.has(o.slug)) score += 3;
    if (linkedBlogSlugs(o.body).has(post.slug)) score += 3;
    return { o, score };
  });
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((s) => s.o);
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  const { data: others } = await createPublicClient()
    .from("blog_posts")
    .select(BLOG_LIST_COLUMNS)
    .neq("id", post.id)
    .order("published_at", { ascending: false })
    .limit(60);
  const more = relatedPosts(post, others ?? [], 3);

  const url = absoluteUrl(`/blog/${post.slug}`);
  const site = absoluteUrl("/").replace(/\/$/, "");
  // A szerző és a kiadó a gyökér gráfjára hivatkozik (src/app/layout.tsx: #balint, #organization).
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: excerptOf(post, 160),
        datePublished: post.published_at,
        dateModified: post.updated_at,
        inLanguage: "hu-HU",
        mainEntityOfPage: url,
        wordCount: post.body.split(/\s+/).filter(Boolean).length,
        // Borítókép nélkül az általános megosztókép áll, hogy a cikk képes találatot is kaphasson (audit, 3. kör).
        image: [post.cover_image_url ?? absoluteUrl("/opengraph-image.png")],
        author: { "@type": "Person", "@id": `${site}/#balint`, name: "Kardos Bálint", url: absoluteUrl("/rolam") },
        publisher: { "@id": `${site}/#organization` },
        isPartOf: { "@type": "Blog", "@id": `${absoluteUrl("/blog")}#blog`, name: "Kardos Bálint blogja", url: absoluteUrl("/blog") },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Kezdőlap", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <main className="py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <BlogArticle post={post} />

      <div className="mx-auto mt-16 max-w-2xl">
        <CompassDivider className="mx-auto max-w-xs" />
        <div className="mt-10 rounded-lg border border-line bg-paper-deep/50 p-8 text-center">
          <p className="font-serif text-2xl text-forest">Kezdd el a gyakorlást</p>
          <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink-soft">
            Kezdd ingyenes eszközökkel otthon, vagy gyere el egy teljes napra, és tanuld meg személyesen, velem.
          </p>
          <PathCta className="mt-6" center event="blog" />
        </div>
      </div>

      {more.length > 0 && (
        <section className="mt-20" aria-labelledby="tovabbi">
          <h2 id="tovabbi" className="font-serif text-3xl text-forest">
            További írások
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <BlogPostCard key={p.id} post={p} headingLevel="h3" />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
