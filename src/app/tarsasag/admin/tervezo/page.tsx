import { allRows } from "@/lib/all-rows";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { tp } from "@/lib/site";
import { describePlanCode, type PlanRequest } from "@/lib/plan-requests";
import { Empty, H2 } from "../ui";

/**
 * Az ászana-gyakorlástervező tervkérői (2026. december 10., Bálint kérése): akik a teljes tervet
 * e-mailben kérték. A megjelölt panaszokat (egészségi adat) nem tároljuk; az utolsó kérés után 2 évvel törlődnek.
 */
export const dynamic = "force-dynamic";

export default async function AdminPlanRequests() {
  const { supabase } = await requireAdmin();
  const { data } = await allRows((a, b) =>
    supabase.from("asana_plan_requests").select("first_name, email, plan_code, intro_requested, request_count, created_at, last_requested_at").order("last_requested_at", { ascending: false }).order("email").range(a, b),
  );
  const rows = (data ?? []) as PlanRequest[];
  const intro = rows.filter((r) => r.intro_requested).length;
  const since = Date.now() - 30 * 86_400_000;
  const last30 = rows.filter((r) => new Date(r.last_requested_at).getTime() >= since).length;

  const cards: [string, number][] = [
    ["Tervkérő összesen", rows.length],
    ["Az elmúlt 30 napban", last30],
    ["A bevezetőt is kérte", intro],
    ["Csak a tervet kérte", rows.length - intro],
  ];

  return (
    <div className="space-y-10">
      <section>
        <H2>Ászana-gyakorlástervező: tervkérők</H2>
        <p className="mt-2 max-w-3xl text-sm text-ink-soft">
          Akik a teljes tervet e-mailben kérték. A hozzájárulásuk arra szól, hogy a tervvel kapcsolatban írhatsz nekik; hírlevelet
          vagy ajánlatot csak annak küldj, aki a bevezetőre is feliratkozott (ott külön megerősítette). A megjelölt panaszokat nem
          tároljuk. Az adat az utolsó kérés után 2 évvel automatikusan törlődik.
        </p>
        <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {cards.map(([k, v]) => (
            <div key={k} className="rounded-lg border border-line bg-paper p-4">
              <dt className="text-xs uppercase tracking-[0.1em] text-ink-soft">{k}</dt>
              <dd className="mt-1 font-serif text-2xl text-forest">{v}</dd>
            </div>
          ))}
        </dl>
        {rows.length > 0 && (
          <a href={tp("/admin/tervezo/tervkerok.csv")} className="mt-6 inline-block text-sm text-forest underline decoration-gold/60 underline-offset-4 hover:text-gold-ink">
            Letöltés CSV-ben
          </a>
        )}
      </section>

      <section>
        {rows.length === 0 ? (
          <Empty>Még senki nem kérte a teljes tervet.</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[48rem] text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.1em] text-ink-soft">
                <tr className="border-b border-line">
                  <th className="py-2 pr-3 font-normal">Név</th>
                  <th className="py-2 pr-3 font-normal">E-mail</th>
                  <th className="py-2 pr-3 font-normal">Terv</th>
                  <th className="py-2 pr-3 font-normal">Bevezető</th>
                  <th className="py-2 text-right font-normal">Utolsó kérés</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const p = describePlanCode(r.plan_code);
                  return (
                    <tr key={r.email} className="border-b border-line/60 align-top">
                      <td className="py-2 pr-3 text-forest">{r.first_name}</td>
                      <td className="py-2 pr-3">{r.email}</td>
                      <td className="py-2 pr-3 text-ink-soft">
                        {p ? (
                          <>
                            <span className="text-ink">{p.level}, {p.time}, {p.goal}</span>
                            <span className="block text-xs">{p.rest}</span>
                          </>
                        ) : (
                          "?"
                        )}
                      </td>
                      <td className="py-2 pr-3">{r.intro_requested ? "kérte" : "–"}</td>
                      <td className="py-2 text-right text-ink-soft">
                        {fmtDateTime(r.last_requested_at)}
                        {r.request_count > 1 && <span className="block text-xs">{r.request_count} kérés</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
