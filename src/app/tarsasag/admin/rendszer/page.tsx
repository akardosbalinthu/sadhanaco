import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { Empty, H2 } from "../ui";

export const dynamic = "force-dynamic";

const HEARTBEAT_LABEL: Record<string, string> = {
  bevezeto: "Napi ütemezett futás (rendszerjelentés, lemaradt levelek)",
  "reggeli-levelek": "Negyedórás levélküldés",
};

/**
 * Üzemeltetési áttekintés (2026. december 19., rendszeraudit): szerveroldali hibák, a háttérfeladatok életjelei és a
 * sikertelen ütemezett hívások. Ugyanezekről óránként riasztó levél megy (src/lib/ops-alerts.ts).
 */
export default async function AdminSystem() {
  const { supabase } = await requireAdmin();
  const weekAgo = new Date(Date.now() - 7 * 86400e3).toISOString();
  const [errors, beats, http, csp] = await Promise.all([
    supabase.from("app_errors").select("fingerprint, route, message, kind, hits, first_at, last_at").gte("last_at", weekAgo).order("last_at", { ascending: false }).limit(100),
    supabase.from("ops_heartbeats").select("name, last_at, max_gap").order("name"),
    supabase.from("ops_http_failures").select("response_id, status_code, error, created_at").gte("created_at", weekAgo).order("created_at", { ascending: false }).limit(50),
    supabase.from("csp_reports").select("fingerprint, directive, blocked, page, disposition, hits, first_at, last_at").order("hits", { ascending: false }).limit(50),
  ]);
  return (
    <div className="space-y-10">
      <section>
        <H2>Háttérfeladatok</H2>
        {(beats.data ?? []).length === 0 ? (
          <Empty>Még nem jelentkezett egy háttérfeladat sem.</Empty>
        ) : (
          <ul className="mt-4 divide-y divide-line text-sm">
            {beats.data!.map((b) => (
              <li key={b.name} className="flex flex-wrap justify-between gap-x-4 py-2">
                <span className="text-forest">{HEARTBEAT_LABEL[b.name] ?? b.name}</span>
                <span className="text-ink-soft">utoljára: {fmtDateTime(b.last_at)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section>
        <H2>Szerveroldali hibák (7 nap)</H2>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft">Az azonos hibák össze vannak vonva; az üzenetekből az e-mail-címek és az azonosítók kikerülnek.</p>
        {(errors.data ?? []).length === 0 ? (
          <Empty>Nem volt hiba.</Empty>
        ) : (
          <ul className="mt-4 divide-y divide-line text-sm">
            {errors.data!.map((e) => (
              <li key={e.fingerprint} className="py-3">
                <p className="text-forest">
                  {e.route} <span className="text-xs text-ink-soft">({e.kind}, {e.hits}×)</span>
                </p>
                <p className="mt-1 break-words text-ink-soft">{e.message}</p>
                <p className="mt-1 text-xs text-ink-soft">
                  először: {fmtDateTime(e.first_at)} · utoljára: {fmtDateTime(e.last_at)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section>
        <H2>Sikertelen ütemezett hívások (7 nap)</H2>
        {(http.data ?? []).length === 0 ? (
          <Empty>Minden hívás sikeres volt.</Empty>
        ) : (
          <ul className="mt-4 divide-y divide-line text-sm">
            {http.data!.map((h) => (
              <li key={h.response_id} className="flex flex-wrap gap-x-4 py-2">
                <span className="text-ink-soft">{fmtDateTime(h.created_at)}</span>
                <span className="text-forest">{h.status_code ?? "nem válaszolt"}</span>
                <span className="break-words text-ink-soft">{h.error}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section>
        <H2>Tartalombiztonsági (CSP) jelzések (60 nap)</H2>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft">
          A fő weboldal szkriptszabálya jelentő módban fut („report”): a böngésző nem tilt le semmit, csak jelzi, mit tiltana. Ha
          két hétig csak ismert forrásból vagy bővítményből érkezik jelzés, a szabály élesíthető.
        </p>
        {(csp.data ?? []).length === 0 ? (
          <Empty>Nem érkezett jelzés.</Empty>
        ) : (
          <ul className="mt-4 divide-y divide-line text-sm">
            {csp.data!.map((c) => (
              <li key={c.fingerprint} className="flex flex-wrap gap-x-4 py-2">
                <span className="text-forest">{c.blocked}</span>
                <span className="text-ink-soft">
                  {c.directive} · {c.disposition} · {c.page} · {c.hits}× · utoljára: {fmtDateTime(c.last_at)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
