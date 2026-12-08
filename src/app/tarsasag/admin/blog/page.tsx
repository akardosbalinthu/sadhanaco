import Link from "next/link";
import { fmtDate, requireAdmin } from "@/lib/admin";
import { resolvedSiteUrl, tp } from "@/lib/site";
import { GildedCard } from "@/components/ornaments";
import { createPost } from "./actions";
import { Empty, Flash, H2, label, smallInput, smallPrimary, type SP } from "../ui";
import { SubmitButton } from "../submit-button";

export default async function AdminBlogPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data: posts, error } = await supabase
    .from("blog_posts")
    .select("id, title, slug, status, published_at, updated_at")
    .order("status", { ascending: true })
    .order("updated_at", { ascending: false });

  return (
    <div>
      <Flash sp={sp} />
      <H2>Blog</H2>
      <p className="mt-2 max-w-2xl text-sm text-ink-soft">
        Itt írod a blogbejegyzéseket. Egy bejegyzés addig piszkozat, amíg közzé nem teszed; közzétételkor azonnal megjelenik a
        blogon és a főoldalon. Levél nem megy ki róla.
      </p>

      <GildedCard className="mt-6">
        <form action={createPost} className="flex flex-wrap items-end gap-3">
          <label className="min-w-64 flex-1">
            <span className={label}>Új bejegyzés címe</span>
            <input name="title" required maxLength={200} className={`${smallInput} mt-1 w-full`} placeholder="Például: Miért segít a hosszú kilégzés?" />
          </label>
          <SubmitButton className={smallPrimary}>Új piszkozat</SubmitButton>
        </form>
      </GildedCard>

      <div className="mt-10">
        {error && <Empty>A bejegyzések nem tölthetők be: {error.message}</Empty>}
        {!error && (posts ?? []).length === 0 && <Empty>Még nincs bejegyzés.</Empty>}
        <ul className="divide-y divide-line">
          {(posts ?? []).map((p) => (
            <li key={p.id} className="flex flex-wrap items-baseline justify-between gap-3 py-4">
              <div>
                <Link href={tp(`/admin/blog/${p.id}`)} className="font-serif text-xl text-forest hover:text-gold-ink">
                  {p.title}
                </Link>
                <p className="mt-1 text-xs text-ink-soft">
                  {p.status === "published" ? `Közzétéve: ${fmtDate(p.published_at)}` : "Piszkozat"} · utoljára módosítva: {fmtDate(p.updated_at)}
                </p>
              </div>
              <div className="flex gap-4 text-sm">
                {p.status === "published" && (
                  <a href={`${resolvedSiteUrl().replace(/\/$/, "")}/blog/${p.slug}`} target="_blank" rel="noopener" className="text-ink-soft hover:text-gold-ink">
                    Megnézem a blogon
                  </a>
                )}
                <Link href={tp(`/admin/blog/${p.id}`)} className="text-forest hover:text-gold-ink">
                  Szerkesztés
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
