import { createPublicClient } from "@/lib/supabase/public";
import { excerptOf } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo";

// RSS-hírcsatorna a bloghoz (hírolvasók, Feedly, és a keresők is gyorsabban értesülnek az új bejegyzésről).
export const revalidate = 300;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const { data } = await createPublicClient()
    .from("blog_posts")
    .select("slug, title, excerpt, body, published_at")
    .order("published_at", { ascending: false })
    .limit(30);
  const items = (data ?? [])
    .map((p) => {
      const url = absoluteUrl(`/blog/${p.slug}`);
      return `<item><title>${esc(p.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${new Date(p.published_at ?? Date.now()).toUTCString()}</pubDate><description>${esc(excerptOf(p))}</description></item>`;
    })
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Kardos Bálint blogja</title><link>${absoluteUrl("/blog")}</link><atom:link href="${absoluteUrl("/blog/rss.xml")}" rel="self" type="application/rss+xml"/><description>Írások a légzésről, a meditációról és a nyugalomról a hétköznapokban.</description><language>hu</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
