import { requireAdmin } from "@/lib/admin";
import { AdminNav } from "./admin-nav";

export const metadata = { title: "Admin · Kardos Bálint", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { supabase } = await requireAdmin();
  // Jelvények helyett csendes számok: mennyi dolog vár rád az egyes részeken.
  const [notes, inv, drafts] = await Promise.all([
    supabase.from("admin_notifications").select("id", { count: "exact", head: true }).is("read_at", null),
    supabase.from("invoices").select("id", { count: "exact", head: true }).is("provider_invoice_number", null),
    supabase.from("blog_posts").select("id", { count: "exact", head: true }).eq("status", "draft"),
  ]);
  const counts: Record<string, number> = {
    "": notes.count ?? 0,
    "/blog": drafts.count ?? 0,
    "/szamlak": inv.count ?? 0,
  };
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <AdminNav counts={counts} />
      {children}
    </main>
  );
}
