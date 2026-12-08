import { notFound } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin";
import { BlogArticle } from "@/components/blog";

/** A bejegyzés előnézete úgy, ahogy a blogon fog kinézni (piszkozatnál is). */
export default async function AdminBlogPreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!z.string().uuid().safeParse(id).success) notFound();
  const { supabase } = await requireAdmin();
  const { data: post } = await supabase.from("blog_posts").select("*").eq("id", id).maybeSingle();
  if (!post) notFound();
  return (
    <div>
      <p className="mb-10 rounded-md border border-gold/50 px-4 py-3 text-sm text-forest">
        Előnézet{post.status === "draft" ? ": ez a bejegyzés még piszkozat, a blogon nem látszik." : "."} A változtatások mentés után jelennek meg itt.
      </p>
      <BlogArticle post={{ ...post, published_at: post.published_at ?? new Date().toISOString() }} />
    </div>
  );
}
