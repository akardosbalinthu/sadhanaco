import { PageHeader } from "@/components/ornaments";
import { BlogPostCard } from "@/components/blog";
import { BLOG_LIST_COLUMNS } from "@/lib/blog";
import { createPublicClient } from "@/lib/supabase/public";
import { absoluteUrl, pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta({
    title: "Blog: légzés, meditáció, nyugalom a hétköznapokban · Kardos Bálint",
    description: "Írások a légzőgyakorlatokról, a meditációról és a stresszről, az életmódorvoslás szemével. Hogyan tarthatod meg a nyugalmad a hétköznapokban.",
    path: "/blog",
  }),
  alternates: { canonical: absoluteUrl("/blog"), types: { "application/rss+xml": absoluteUrl("/blog/rss.xml") } },
};

// Közzétételkor az admin azonnal frissíti (revalidatePath); ez csak a biztonsági frissítés.
export const revalidate = 300;

export default async function BlogPage() {
  const { data: posts, error } = await createPublicClient()
    .from("blog_posts")
    .select(BLOG_LIST_COLUMNS)
    .order("published_at", { ascending: false })
    .limit(100);

  return (
    <main className="py-16">
      <PageHeader eyebrow="Írások" title="Blog">
        <p>Szakmai cikkek a légzésről, a meditációról, a stresszről és az alvásról: mit tanít a hagyomány, és mit mond róla a kutatás. Forrásokkal, gyakorlati tanácsokkal, hogy a nyugalmad a hétköznapokban is megmaradjon.</p>
      </PageHeader>

      <section className="mt-14" aria-label="Bejegyzések">
        {error && <p className="text-ink-soft">A bejegyzések most nem érhetők el. Kérlek, nézz vissza egy kicsit később.</p>}
        {!error && (posts ?? []).length === 0 && <p className="text-ink-soft">Hamarosan itt olvashatod az első bejegyzést.</p>}
        <div className="grid gap-6 sm:grid-cols-2">
          {(posts ?? []).map((p) => (
            <BlogPostCard key={p.id} post={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
