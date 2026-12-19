import { allRows } from "@/lib/all-rows";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { tp } from "@/lib/site";
import { Empty, H2 } from "../ui";

/**
 * Az Életmód-térkép kitöltői közül azok, akik a részletes eredményt e-mailben kérték (2026. december 10., Bálint kérése).
 * A válaszokat és a pontszámokat nem tároljuk; az adat az utolsó kérés után 2 évvel törlődik.
 */
export const dynamic = "force-dynamic";

type Row = { first_name: string; email: string; intro_requested: boolean; request_count: number; created_at: string; last_requested_at: string };

export default async function AdminCompass() {
  const { supabase } = await requireAdmin();
  const { data } = await allRows((a, b) =>
    supabase.from("compass_requests").select("first_name, email, intro_requested, request_count, created_at, last_requested_at").order("last_requested_at", { ascending: false }).order("email").range(a, b),
  );
  const rows = (data ?? []) as Row[];
  const intro = rows.filter((r) => r.intro_requested).length;
  const since = Date.now() - 30 * 86_400_000;
  const last30 = rows.filter((r) => new Date(r.last_requested_at).getTime() >= since).length;
  const cards: [string, number][] = [
    ["Eredményt kért", rows.length],
    ["Az elmúlt 30 napban", last30],
    ["A bevezetőt is kérte", intro],
    ["Újra kitöltötte", rows.filter((r) => r.request_count > 1).length],
  ];

  return (
    <div className="space-y-10">
      <section>
        <H2>Életmód-térkép: eredményt kérők</H2>
        <p className="mt-2 max-w-3xl text-sm text-ink-soft">
          Akik a részletes eredményt e-mailben kérték. A hozzájárulásuk arra szól, hogy a térképpel kapcsolatban írhatsz nekik;
          hírlevelet vagy ajánlatot csak annak küldj, aki a bevezetőre is feliratkozott (ott külön megerősítette). A válaszokat és a
          pontszámokat nem tároljuk. Az adat az utolsó kérés után 2 évvel automatikusan törlődik. A kitöltések számát (az
          e-mailt nem kérőkkel együtt) a látogatottsági mérésben az „terkep-kitoltes” esemény mutatja.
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
          <a href={tp("/admin/terkep/kitoltok.csv")} className="mt-6 inline-block text-sm text-forest underline decoration-gold/60 underline-offset-4 hover:text-gold-ink">
            Letöltés CSV-ben
          </a>
        )}
      </section>

      <section>
        {rows.length === 0 ? (
          <Empty>Még senki nem kérte a részletes eredményt.</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.1em] text-ink-soft">
                <tr className="border-b border-line">
                  <th className="py-2 pr-3 font-normal">Név</th>
                  <th className="py-2 pr-3 font-normal">E-mail</th>
                  <th className="py-2 pr-3 font-normal">Bevezető</th>
                  <th className="py-2 text-right font-normal">Utolsó kérés</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.email} className="border-b border-line/60 align-top">
                    <td className="py-2 pr-3 text-forest">{r.first_name}</td>
                    <td className="py-2 pr-3">{r.email}</td>
                    <td className="py-2 pr-3">{r.intro_requested ? "kérte" : "–"}</td>
                    <td className="py-2 text-right text-ink-soft">
                      {fmtDateTime(r.last_requested_at)}
                      {r.request_count > 1 && <span className="block text-xs">{r.request_count} kérés</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
