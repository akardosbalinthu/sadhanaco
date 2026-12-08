import { fmtDate, requireAdmin } from "@/lib/admin";
import { GildedCard } from "@/components/ornaments";
import { setRole } from "../actions";
import { Empty, Flash, H2, smallButton, type SP } from "../ui";

const ROLE_LABEL: Record<string, string> = { superadmin: "superadmin", admin: "admin", member: "nincs admin jog" };

/** Kik léphetnek be az admin felületre. Szerepkört csak superadmin oszthat (CLAUDE.md 7.8). */
export default async function AdminAccounts({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase, isSuperadmin, user } = await requireAdmin();
  const { data: accounts } = await supabase
    .from("profiles")
    .select("id, display_name, email, role, created_at")
    .order("created_at", { ascending: true })
    .limit(200);

  return (
    <div className="space-y-10">
      <Flash sp={sp} />
      <section>
        <H2>Fiókok</H2>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft">
          Az admin felületre csak admin jogú fiókkal lehet belépni: a belépő linket is csak ők kapják meg.
          {isSuperadmin ? " Admin jogot te adhatsz és vonhatsz vissza." : " Admin jogot csak a superadmin adhat."}
        </p>
        {(accounts ?? []).length === 0 ? (
          <Empty>Nincs fiók.</Empty>
        ) : (
          <GildedCard className="mt-6 p-0">
            <ul className="divide-y divide-line text-sm">
              {accounts!.map((a) => (
                <li key={a.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3">
                  <span className="text-forest">{a.display_name || a.email}</span>
                  {a.display_name && <span className="text-ink-soft">{a.email}</span>}
                  <span className={a.role === "member" ? "text-ink-soft" : "text-gold-ink"}>{ROLE_LABEL[a.role] ?? a.role}</span>
                  <span className="text-xs text-ink-soft">létrehozva: {fmtDate(a.created_at)}</span>
                  {isSuperadmin && a.id !== user.id && a.role !== "superadmin" && (
                    <form action={setRole} className="ml-auto">
                      <input type="hidden" name="id" value={a.id} />
                      <input type="hidden" name="role" value={a.role === "admin" ? "member" : "admin"} />
                      <button className={smallButton}>{a.role === "admin" ? "Admin jog visszavonása" : "Admin jogot adok"}</button>
                    </form>
                  )}
                </li>
              ))}
            </ul>
          </GildedCard>
        )}
      </section>
    </div>
  );
}
