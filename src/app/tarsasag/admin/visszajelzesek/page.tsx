import { allRows } from "@/lib/all-rows";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { formatEventDate } from "@/lib/site";
import { Empty, H2 } from "../ui";

/**
 * Résztvevői visszajelzések a Meditációs Est és a Tréning után (2026. december 19., Bálint kérése). A link a másnapi
 * köszönőlevélben érkezik (src/lib/event-feedback.ts). Idézni csak azt a választ szabad, amelynél a résztvevő
 * hozzájárult (névtelenül vagy keresztnévvel), és csak tartalmi változtatás nélkül (src/lib/testimonials.ts).
 */
export const dynamic = "force-dynamic";

type Row = {
  id: string;
  event_id: string | null;
  event_kind: string;
  overall: number;
  practice: number;
  recommend: number;
  liked: string | null;
  improve: string | null;
  testimonial: string;
  display_name: string | null;
  created_at: string;
  updated_at: string;
};
type Ev = { id: string; title: string; kind: string; starts_at: string };

const avg = (xs: number[]) => (xs.length ? (xs.reduce((a, b) => a + b, 0) / xs.length).toFixed(2).replace(".", ",") : "nincs");
const TESTIMONIAL: Record<string, string> = { nem: "Nem idézhető", nevtelen: "Idézhető névtelenül", keresztnev: "Idézhető keresztnévvel" };

export default async function AdminFeedback() {
  const { supabase } = await requireAdmin();
  const { data } = await allRows((a, b) =>
    supabase
      .from("event_feedback")
      .select("id, event_id, event_kind, overall, practice, recommend, liked, improve, testimonial, display_name, created_at, updated_at")
      .order("created_at", { ascending: false })
      .order("id")
      .range(a, b),
  );
  const rows = (data ?? []) as Row[];
  const ids = [...new Set(rows.map((r) => r.event_id).filter((x): x is string => !!x))];
  const { data: evs } = ids.length ? await supabase.from("events").select("id, title, kind, starts_at").in("id", ids) : { data: [] };
  const events = new Map(((evs ?? []) as Ev[]).map((e) => [e.id, e]));
  const groups = new Map<string, Row[]>();
  for (const r of rows) {
    const k = r.event_id ?? "ismeretlen";
    groups.set(k, [...(groups.get(k) ?? []), r]);
  }
  const ordered = [...groups.entries()].sort(
    ([a], [b]) => (events.get(b)?.starts_at ?? "").localeCompare(events.get(a)?.starts_at ?? ""),
  );
  const all = (k: "overall" | "practice" | "recommend") => avg(rows.map((r) => r[k]));

  return (
    <div className="space-y-10">
      <section>
        <H2>Visszajelzések</H2>
        <p className="mt-2 max-w-3xl text-sm text-ink-soft">
          A Meditációs Est és a Tréning résztvevői a másnapi köszönőlevélben kapnak egy egyedi linket. Jelentkezésenként egy kitöltés,
          amelyet 90 napig módosíthatnak. Idézni csak azt a választ szabad, amelynél hozzájárultak, és csak tartalmi változtatás nélkül. A nem
          idézhető válaszok 2 év után törlődnek; az idézhetők a hozzájárulás visszavonásáig maradnak.
        </p>
        <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {(
            [
              ["Kitöltés", String(rows.length)],
              ["Összbenyomás (átlag)", all("overall")],
              ["Vezetett gyakorlás (átlag)", all("practice")],
              ["Ajánlás (átlag)", all("recommend")],
            ] as [string, string][]
          ).map(([k, v]) => (
            <div key={k} className="rounded-lg border border-line bg-paper p-4">
              <dt className="text-xs uppercase tracking-[0.1em] text-ink-soft">{k}</dt>
              <dd className="mt-1 font-serif text-2xl text-forest">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {rows.length === 0 && <Empty>Még nem érkezett visszajelzés.</Empty>}

      {ordered.map(([id, list]) => {
        const e = events.get(id);
        return (
          <section key={id}>
            <h3 className="font-serif text-xl text-forest">
              {e ? `${e.kind === "kepzes" ? "Tréning" : "Meditációs Est"}: ${e.title} · ${formatEventDate(e.starts_at)}` : "Törölt esemény"}
            </h3>
            <p className="mt-1 text-sm text-ink-soft">
              {list.length} kitöltés · összbenyomás {avg(list.map((r) => r.overall))} · gyakorlás {avg(list.map((r) => r.practice))} ·
              ajánlás {avg(list.map((r) => r.recommend))}
            </p>
            <ul className="mt-4 divide-y divide-line">
              {list.map((r) => (
                <li key={r.id} className="py-4 text-sm">
                  <p className="text-xs text-ink-soft">
                    {fmtDateTime(r.created_at)}
                    {r.updated_at !== r.created_at ? ` (módosítva: ${fmtDateTime(r.updated_at)})` : ""} · {r.overall} / {r.practice} /{" "}
                    {r.recommend} ·{" "}
                    <span className={r.testimonial === "nem" ? "" : "text-moss"}>
                      {TESTIMONIAL[r.testimonial] ?? r.testimonial}
                      {r.testimonial === "keresztnev" && r.display_name ? ` (${r.display_name})` : ""}
                    </span>
                  </p>
                  {r.liked && (
                    <p className="mt-2">
                      <span className="text-ink-soft">Ami tetszett: </span>
                      {r.liked}
                    </p>
                  )}
                  {r.improve && (
                    <p className="mt-1">
                      <span className="text-ink-soft">Min változtatna: </span>
                      {r.improve}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
