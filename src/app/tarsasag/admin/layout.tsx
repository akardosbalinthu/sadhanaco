import { requireAdmin } from "@/lib/admin";
import { AdminNav } from "./admin-nav";

export const metadata = { title: "Admin · Programom", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { supabase } = await requireAdmin();
  // Jelvények helyett csendes számok: mennyi dolog vár rád az egyes részeken.
  const [apps, msgs, inv, notes, reports, inquiries] = await Promise.all([
    supabase.from("applications").select("id", { count: "exact", head: true }).eq("qualified", true).eq("status", "uj"),
    supabase.rpc("admin_kind_message_queue"),
    supabase.from("invoices").select("id", { count: "exact", head: true }).is("provider_invoice_number", null),
    supabase.from("admin_notifications").select("id", { count: "exact", head: true }).is("read_at", null),
    supabase.from("weekly_reports").select("id", { count: "exact", head: true }).is("admin_reply", null),
    supabase.from("business_inquiries").select("id", { count: "exact", head: true }).eq("status", "uj"),
  ]);
  const counts: Record<string, number> = {
    "": notes.count ?? 0,
    "/jelentkezesek": apps.count ?? 0,
    "/resztvevok": reports.count ?? 0,
    "/ajanlatkeresek": inquiries.count ?? 0,
    "/kedves-uzenetek": msgs.data?.length ?? 0,
    "/szamlak": inv.count ?? 0,
  };
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Admin</p>
      <AdminNav counts={counts} />
      {children}
    </main>
  );
}
