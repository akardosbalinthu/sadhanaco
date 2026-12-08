import "server-only";
import { unstable_cache } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { excerptOf } from "@/lib/blog";
import { linkedBlogSlugs, techniquesIn } from "@/lib/blog-links";

/** A közzétett cikkek rövid adatai a belső linkekhez (Tudástár-adatlapok, kapcsolódó cikkek). */
export type BlogIndexItem = {
  slug: string;
  title: string;
  excerpt: string;
  published_at: string | null;
  /** Az említett Tudástár-adatlapok útvonala, az első előfordulás sorrendjében. */
  techs: string[];
  /** A cikkből linkelt más blogcikkek. */
  blogLinks: string[];
};

/** Ezzel a címkével frissül minden oldal, amely a blogindexet használja (admin mentés: revalidateTag). */
export const BLOG_TAG = "blog";

const load = unstable_cache(
  async (): Promise<BlogIndexItem[]> => {
    const { data, error } = await createPublicClient()
      .from("blog_posts")
      .select("slug, title, excerpt, body, published_at")
      .order("published_at", { ascending: false })
      .limit(500);
    // Hibánál kivételt dobunk, hogy az üres eredmény ne kerüljön a gyorsítótárba.
    if (error) throw new Error(error.message);
    return (data ?? []).map((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: excerptOf(p, 160),
      published_at: p.published_at,
      techs: techniquesIn(p.body).map((t) => t.href),
      blogLinks: [...linkedBlogSlugs(p.body)],
    }));
  },
  ["blog-index-v1"],
  { tags: [BLOG_TAG], revalidate: 3600 },
);

export async function blogIndex(): Promise<BlogIndexItem[]> {
  try {
    return await load();
  } catch {
    return [];
  }
}

/** A Tudástár-adatlapot említő cikkek, a legfrissebb elöl. */
export async function postsMentioning(href: string, limit = 4): Promise<BlogIndexItem[]> {
  return (await blogIndex()).filter((p) => p.techs.includes(href)).slice(0, limit);
}
