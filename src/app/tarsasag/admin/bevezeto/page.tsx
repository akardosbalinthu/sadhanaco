import { allRows } from "@/lib/all-rows";
import Link from "next/link";
import { Search } from "lucide-react";
import { fetchIntroDaily, fmtDate, fmtDateTime, requireAdmin } from "@/lib/admin";
import { NOT_TRACKED, TRACKING_SINCE_LABEL, isEngagementTracked } from "@/lib/email-categories";
import { num, sourceLabel } from "@/lib/admin-metrics";
import { INTRO } from "@/lib/intro";
import { INTRO_LETTERS } from "@/lib/intro-letters";
import { tp } from "@/lib/site";
import { BarChart, Panel } from "../charts";
import { Drawer } from "../drawer";
import { Timeline, type TimelineItem } from "../timeline";
import { Empty, H2, one, smallInput, smallPrimary, type SP } from "../ui";

/**
 * Az ingyenes e-mailes bevezető admin nézete (2026. december 10.): feliratkozók, hol tartanak,
 * és levelenként a kézbesítés, megnyitás, kattintás (Resend webhook → intro_sends).
 * Szűrés, keresés és rendezés az URL-ben; egy feliratkozóra kattintva oldalsó fiókban
 * nyílik meg a teljes idővonala.
 */
export const dynamic = "force-dynamic";

type Sub = {
  id: string;
  first_name: string;
  email: string;
  source: string | null;
  created_at: string;
  confirm_sent_at: string | null;
  confirmed_at: string | null;
  next_step: number | null;
  next_send_at: string | null;
  unsubscribed_at: string | null;
};
type Send = {
  subscriber_id: string | null;
  step: number;
  sent_at: string;
  delivered_at: string | null;
  opened_at: string | null;
  open_count: number;
  clicked_at: string | null;
  click_count: number;
  skool_clicked_at: string | null;
  bounced_at: string | null;
  complained_at: string | null;
};

type StatusKey = "var" | "folyamatban" | "befejezte" | "leiratkozott";
const STATUS_FILTERS: { key: string; label: string }[] = [
  { key: "", label: "Mind" },
  { key: "folyamatban", label: "Folyamatban" },
  { key: "befejezte", label: "Befejezte" },
  { key: "var", label: "Megerősítésre vár" },
  { key: "leiratkozott", label: "Leiratkozott" },
  { key: "skool", label: "Skoolra kattintott" },
  { key: "hiba", label: "Kézbesítési hiba" },
];
const SORTS: Record<string, string> = { uj: "Legújabb elöl", regi: "Legrégebbi elöl", nev: "Név szerint", megnyitas: "Megnyitások szerint" };

const pct = (n: number, of: number) => (of ? `${Math.round((n / of) * 100)}%` : "–");

function statusKey(s: Sub): StatusKey {
  if (s.unsubscribed_at) return "leiratkozott";
  if (!s.confirmed_at) return "var";
  return s.next_step == null ? "befejezte" : "folyamatban";
}

/** Hol tart a feliratkozó (a levelek száma a megerősítéssel indul). */
function status(s: Sub, sentSteps: number): { label: string; tone: string } {
  const k = statusKey(s);
  if (k === "leiratkozott") return { label: `Leiratkozott (${fmtDate(s.unsubscribed_at)})`, tone: "text-ink-soft line-through" };
  if (k === "var") return { label: "Megerősítésre vár", tone: "text-ink-soft" };
  if (k === "befejezte") return { label: `Befejezte (${INTRO.letters}/${INTRO.letters})`, tone: "text-gold-ink" };
  const got = Math.max((s.next_step ?? 1) - 1, sentSteps);
  return { label: `${got}/${INTRO.letters}. levélnél tart`, tone: "text-forest" };
}

export default async function AdminIntro({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const q = one(sp.q).trim().toLowerCase();
  const allapot = one(sp.allapot);
  const forras = one(sp.forras);
  const rendez = SORTS[one(sp.rendez)] ? one(sp.rendez) : "uj";
  const selectedId = one(sp.feliratkozo);

  const { supabase } = await requireAdmin();
  const [subsRes, sendsRes, daily] = await Promise.all([
    allRows((a, b) =>
      supabase
        .from("intro_subscribers")
        .select("id, first_name, email, source, created_at, confirm_sent_at, confirmed_at, next_step, next_send_at, unsubscribed_at")
        .order("created_at", { ascending: false })
        .order("id")
        .range(a, b),
    ),
    allRows((a, b) =>
      supabase
        .from("intro_sends")
        .select("subscriber_id, step, sent_at, delivered_at, opened_at, open_count, clicked_at, click_count, skool_clicked_at, bounced_at, complained_at")
        .order("sent_at", { ascending: false })
        .order("id")
        .range(a, b),
    ),
    fetchIntroDaily(supabase),
  ]);
  if (subsRes.error || sendsRes.error) throw new Error(`A bevezető adatai nem tölthetők be: ${(subsRes.error ?? sendsRes.error)!.message}`);
  const subs = (subsRes.data ?? []) as Sub[];
  const sends = (sendsRes.data ?? []) as Send[];

  const confirmed = subs.filter((s) => s.confirmed_at);
  const active = subs.filter((s) => statusKey(s) === "folyamatban");
  const done = subs.filter((s) => statusKey(s) === "befejezte");
  const unsub = subs.filter((s) => s.unsubscribed_at);
  const pending = subs.filter((s) => statusKey(s) === "var");
  const skoolClickers = new Set(sends.filter((x) => x.skool_clicked_at && x.subscriber_id).map((x) => x.subscriber_id));

  // Levelenkénti összesítő. A megnyitás és a kattintás aránya csak a mért (a követés bekapcsolása után kiküldött)
  // és kézbesített levelekből számol, hogy a korábbi, nem mérhető levelek ne húzzák le.
  const measured = (x: Send) => isEngagementTracked(x) && Boolean(x.delivered_at || x.opened_at || x.clicked_at);
  const perStep = INTRO_LETTERS.map((l, i) => {
    const rows = sends.filter((x) => x.step === i + 1);
    const m = rows.filter(measured);
    return {
      step: i + 1,
      subject: l.subject,
      sent: rows.length,
      delivered: rows.filter((x) => x.delivered_at).length,
      tracked: m.length,
      opened: m.filter((x) => x.opened_at).length,
      clicked: m.filter((x) => x.clicked_at).length,
      skool: rows.filter((x) => x.skool_clicked_at).length,
      bounced: rows.filter((x) => x.bounced_at || x.complained_at).length,
    };
  });
  const totalSent = sends.length;
  const trackedSends = sends.filter(measured);
  const totalTracked = trackedSends.length;
  const totalOpened = trackedSends.filter((x) => x.opened_at).length;
  const totalClicked = trackedSends.filter((x) => x.clicked_at).length;
  const rate = (n: number, of: number) => (of ? `${n} (${pct(n, of)})` : NOT_TRACKED);
  // Minden idők összesítője a név nélküli napi táblából (a törölt feliratkozókkal együtt).
  const allSignups = daily ? daily.reduce((n, d) => n + d.signups, 0) : subs.length;
  const allConfirmed = daily ? daily.reduce((n, d) => n + d.confirmations, 0) : confirmed.length;

  // Feliratkozónkénti adatok
  const bySub = new Map<string, Send[]>();
  for (const x of sends) if (x.subscriber_id) bySub.set(x.subscriber_id, [...(bySub.get(x.subscriber_id) ?? []), x]);
  const openedOf = (id: string) => (bySub.get(id) ?? []).filter((x) => measured(x) && x.opened_at).length;

  // Szűrés, keresés, rendezés
  const sourcePages = [...new Set(subs.map((s) => sourceLabel(s.source).split(" · ")[0]))].sort((a, b) => a.localeCompare(b, "hu"));
  let rows = subs.filter((s) => {
    if (q && !`${s.first_name} ${s.email}`.toLowerCase().includes(q)) return false;
    if (forras && sourceLabel(s.source).split(" · ")[0] !== forras) return false;
    const mine = bySub.get(s.id) ?? [];
    if (allapot === "skool") return mine.some((x) => x.skool_clicked_at);
    if (allapot === "hiba") return mine.some((x) => x.bounced_at || x.complained_at);
    return !allapot || statusKey(s) === allapot;
  });
  rows = [...rows].sort((a, b) => {
    if (rendez === "regi") return a.created_at.localeCompare(b.created_at);
    if (rendez === "nev") return a.first_name.localeCompare(b.first_name, "hu");
    if (rendez === "megnyitas") return openedOf(b.id) - openedOf(a.id) || b.created_at.localeCompare(a.created_at);
    return b.created_at.localeCompare(a.created_at);
  });

  /** URL a jelenlegi szűrőkkel, felülírásokkal (üres érték = törlés). */
  const href = (over: Record<string, string>) => {
    const p = new URLSearchParams();
    const base: Record<string, string> = { q: one(sp.q), allapot, forras, rendez: rendez === "uj" ? "" : rendez, feliratkozo: selectedId };
    for (const [k, v] of Object.entries({ ...base, ...over })) if (v) p.set(k, v);
    const s = p.toString();
    return tp(`/admin/bevezeto${s ? `?${s}` : ""}`);
  };

  const cards: [string, number | string, string][] = [
    ["Feliratkozott (összesen)", num(allSignups), ""],
    ["Megerősítette (összesen)", num(allConfirmed), ""],
    ["Folyamatban", num(active.length), "folyamatban"],
    ["Befejezte", num(done.length), "befejezte"],
    ["Leiratkozott", num(unsub.length), "leiratkozott"],
    ["Megerősítésre vár", num(pending.length), "var"],
    ["Megnyitási arány", totalTracked ? pct(totalOpened, totalTracked) : NOT_TRACKED, ""],
    ["Kattintott a Skoolra", totalTracked ? num(skoolClickers.size) : NOT_TRACKED, "skool"],
  ];

  const reachBuckets = perStep.map((r) => ({
    key: String(r.step),
    label: `${r.step}.`,
    title: `${r.step}. levél: ${r.subject}`,
    value: r.sent,
  }));

  const selected = selectedId ? subs.find((s) => s.id === selectedId) : undefined;

  return (
    <div className="space-y-12">
      <section>
        <H2>{INTRO.name}: ingyenes bevezető</H2>
        <p className="mt-2 max-w-3xl text-sm text-ink-soft">
          {INTRO.letters} levél: üdvözlő levél a megerősítéskor, {INTRO.days} napig naponta egy lecke, a {INTRO.days + 1}. napon a
          továbblépő levél. A megnyitás és a kattintás a levélküldő (Resend) jelzéseiből jön, {TRACKING_SINCE_LABEL} óta: az arányok
          csak az azóta kiküldött, kézbesített leveleket számolják (a „mért” levelek). A megnyitás tájékoztató jellegű: egyes levelezők
          (például az Apple Mail) minden levelet automatikusan „megnyitnak”, mások a képek letiltásával elrejtik a megnyitást. A
          visszapattanás és a levélszemétnek jelölés leállítja a további leveleket. Az „összesen” számok a név nélküli napi
          összesítőből jönnek, így a 30 nap után törölt feliratkozókat is tartalmazzák.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {cards.map(([k, v, filter]) => {
            const body = (
              <>
                <p className="text-xs uppercase tracking-[0.12em] text-ink-soft">{k}</p>
                <p className="mt-1 font-serif text-2xl text-forest tabular-nums">{v}</p>
              </>
            );
            return filter ? (
              <Link
                key={k}
                href={href({ allapot: filter, feliratkozo: "" }) + "#feliratkozok"}
                className={`rounded-lg px-4 py-3 transition-colors duration-300 hover:bg-gold-soft/40 ${allapot === filter ? "bg-gold-soft/40 ring-1 ring-gold/60" : "bg-paper-deep/70"}`}
              >
                {body}
              </Link>
            ) : (
              <div key={k} className="rounded-lg bg-paper-deep/70 px-4 py-3">
                {body}
              </div>
            );
          })}
        </div>
      </section>

      <Panel title="Lemorzsolódás levelenként" sub="Hány feliratkozónak ment ki az adott levél (a sorozat elejétől a végéig)">
        <BarChart buckets={reachBuckets} label="Kiküldött levelek" unit="levél" empty="Még nincs naplózott kiküldés." />
      </Panel>

      <section>
        <H2>Levelenként</H2>
        {totalSent === 0 ? (
          <Empty>Még nincs naplózott kiküldés. Az első adatok a következő kiküldéskor jelennek meg.</Empty>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[42rem] text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.1em] text-ink-soft">
                <tr className="border-b border-line">
                  <th className="py-2 pr-3 font-normal">#</th>
                  <th className="py-2 pr-3 font-normal">Tárgy</th>
                  <th className="py-2 pr-3 text-right font-normal">Kiküldve</th>
                  <th className="py-2 pr-3 text-right font-normal">Kézbesítve</th>
                  <th className="py-2 pr-3 text-right font-normal">Mért</th>
                  <th className="py-2 pr-3 text-right font-normal">Megnyitva</th>
                  <th className="py-2 pr-3 text-right font-normal">Kattintás</th>
                  <th className="py-2 pr-3 text-right font-normal">Skool</th>
                  <th className="py-2 text-right font-normal">Hiba</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {perStep.map((r) => (
                  <tr key={r.step} className="border-b border-line/60">
                    <td className="py-2 pr-3 text-ink-soft">{r.step}.</td>
                    <td className="py-2 pr-3 text-forest">{r.subject}</td>
                    <td className="py-2 pr-3 text-right">{r.sent || "–"}</td>
                    <td className="py-2 pr-3 text-right">{r.sent ? pct(r.delivered, r.sent) : "–"}</td>
                    <td className="py-2 pr-3 text-right">{r.tracked || "–"}</td>
                    <td className="py-2 pr-3 text-right">{r.sent ? rate(r.opened, r.tracked) : "–"}</td>
                    <td className="py-2 pr-3 text-right">{r.sent ? rate(r.clicked, r.tracked) : "–"}</td>
                    <td className="py-2 pr-3 text-right">{r.skool || "–"}</td>
                    <td className={`py-2 text-right ${r.bounced ? "text-alert" : ""}`}>{r.bounced || "–"}</td>
                  </tr>
                ))}
                <tr className="text-ink-soft">
                  <td className="py-2 pr-3" />
                  <td className="py-2 pr-3">Összesen</td>
                  <td className="py-2 pr-3 text-right">{num(totalSent)}</td>
                  <td className="py-2 pr-3" />
                  <td className="py-2 pr-3 text-right">{totalTracked ? num(totalTracked) : "–"}</td>
                  <td className="py-2 pr-3 text-right">{totalTracked ? pct(totalOpened, totalTracked) : NOT_TRACKED}</td>
                  <td className="py-2 pr-3 text-right">{totalTracked ? pct(totalClicked, totalTracked) : NOT_TRACKED}</td>
                  <td className="py-2 pr-3 text-right">{skoolClickers.size}</td>
                  <td className="py-2" />
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section id="feliratkozok" className="scroll-mt-24">
        <H2>Feliratkozók</H2>

        <form method="get" action={tp("/admin/bevezeto")} className="mt-5 flex flex-wrap items-end gap-3" role="search">
          <label className="relative min-w-56 flex-1">
            <span className="sr-only">Keresés névre vagy e-mail-címre</span>
            <Search aria-hidden className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
            <input name="q" defaultValue={one(sp.q)} placeholder="Keresés névre vagy e-mail-címre" className={`${smallInput} w-full pl-8`} />
          </label>
          <label>
            <span className="sr-only">Állapot</span>
            <select name="allapot" defaultValue={allapot} className={smallInput}>
              {STATUS_FILTERS.map((f) => (
                <option key={f.key} value={f.key}>
                  {f.key ? f.label : "Minden állapot"}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Forrás</span>
            <select name="forras" defaultValue={forras} className={smallInput}>
              <option value="">Minden forrás</option>
              {sourcePages.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Rendezés</span>
            <select name="rendez" defaultValue={rendez} className={smallInput}>
              {Object.entries(SORTS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <button className={smallPrimary}>Szűrés</button>
          {(q || allapot || forras || rendez !== "uj") && (
            <Link href={tp("/admin/bevezeto#feliratkozok")} className="text-xs text-ink-soft underline underline-offset-4 hover:text-gold-ink">
              Szűrők törlése
            </Link>
          )}
        </form>
        <p className="mt-3 text-xs text-ink-soft">
          {num(rows.length)} találat {num(subs.length)} feliratkozóból · egy sorra kattintva megnyílik a teljes idővonal
        </p>

        {subs.length === 0 ? (
          <Empty>Még nincs feliratkozó.</Empty>
        ) : rows.length === 0 ? (
          <Empty>Ezekkel a szűrőkkel nincs találat.</Empty>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[48rem] text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.1em] text-ink-soft">
                <tr className="border-b border-line">
                  <th className="py-2 pr-3 font-normal">
                    <Link href={href({ rendez: rendez === "nev" ? "" : "nev", feliratkozo: "" })} className="hover:text-gold-ink">
                      Név és e-mail{rendez === "nev" ? " ↓" : ""}
                    </Link>
                  </th>
                  <th className="py-2 pr-3 font-normal">Honnan</th>
                  <th className="py-2 pr-3 font-normal">
                    <Link href={href({ rendez: rendez === "uj" ? "regi" : "", feliratkozo: "" })} className="hover:text-gold-ink">
                      Feliratkozott{rendez === "uj" ? " ↓" : rendez === "regi" ? " ↑" : ""}
                    </Link>
                  </th>
                  <th className="py-2 pr-3 font-normal">Állapot</th>
                  <th className="py-2 pr-3 font-normal">Következő levél</th>
                  <th className="py-2 font-normal">
                    <Link href={href({ rendez: rendez === "megnyitas" ? "" : "megnyitas", feliratkozo: "" })} className="hover:text-gold-ink">
                      Megnyitott{rendez === "megnyitas" ? " ↓" : ""}
                    </Link>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((s) => {
                  const mine = bySub.get(s.id) ?? [];
                  const maxStep = mine.reduce((m, x) => Math.max(m, x.step), 0);
                  const st = status(s, maxStep);
                  const mineTracked = mine.filter(measured);
                  const opened = mineTracked.filter((x) => x.opened_at).length;
                  const lastOpen = mine.map((x) => x.opened_at).filter(Boolean).sort().pop();
                  const isSel = s.id === selectedId;
                  return (
                    <tr key={s.id} className={`border-b border-line/60 align-top transition-colors duration-200 hover:bg-paper-deep/60 ${isSel ? "bg-gold-soft/30" : ""}`}>
                      <td className="py-2 pr-3">
                        <Link href={href({ feliratkozo: s.id })} scroll={false} className="block text-forest underline decoration-gold/40 underline-offset-4 hover:text-gold-ink">
                          {s.first_name}
                        </Link>
                        <span className="text-xs text-ink-soft">{s.email}</span>
                      </td>
                      <td className="py-2 pr-3 text-ink-soft">{sourceLabel(s.source)}</td>
                      <td className="py-2 pr-3 text-ink-soft">{fmtDate(s.created_at)}</td>
                      <td className={`py-2 pr-3 ${st.tone}`}>
                        {st.label}
                        {mine.some((x) => x.skool_clicked_at) && <span className="block text-xs text-gold-ink">rákattintott a Skoolra</span>}
                        {mine.some((x) => x.bounced_at || x.complained_at) && <span className="block text-xs text-alert">kézbesítési hiba vagy spamjelzés</span>}
                      </td>
                      <td className="py-2 pr-3 text-ink-soft">
                        {statusKey(s) === "folyamatban" ? (
                          <>
                            {s.next_step}. levél
                            <span className="block text-xs">{fmtDateTime(s.next_send_at)}</span>
                          </>
                        ) : (
                          "–"
                        )}
                      </td>
                      <td className="py-2 text-ink-soft tabular-nums">
                        {!mine.length ? "–" : mineTracked.length ? `${opened}/${mineTracked.length}` : NOT_TRACKED}
                        {lastOpen && <span className="block text-xs">utoljára {fmtDate(lastOpen)}</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-4 text-xs text-ink-soft">
          A meg nem erősített feliratkozás 30 nap után, a leiratkozott és a befejezett feliratkozó 30 nap után törlődik
          (adatkezelési tájékoztató). A levelenkénti összesítő név nélkül megmarad.
        </p>
      </section>

      {selected && (
        <Drawer title={selected.first_name} subtitle={selected.email} closeHref={href({ feliratkozo: "" })}>
          <SubscriberDetail sub={selected} sends={bySub.get(selected.id) ?? []} measured={measured} />
        </Drawer>
      )}
      {selectedId && !selected && (
        <Drawer title="Nem található" closeHref={href({ feliratkozo: "" })}>
          <Empty>Ez a feliratkozó már nincs az adatbázisban (a megőrzési idő lejártával törlődhetett).</Empty>
        </Drawer>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Részletes adatlap az oldalsó fiókban
// ---------------------------------------------------------------------------

function SubscriberDetail({ sub, sends, measured }: { sub: Sub; sends: Send[]; measured: (x: Send) => boolean }) {
  const sorted = [...sends].sort((a, b) => a.step - b.step);
  const tracked = sorted.filter(measured);
  const opened = tracked.filter((x) => x.opened_at).length;
  const clicks = sorted.reduce((n, x) => n + (x.click_count ?? 0), 0);
  const st = status(sub, sorted.reduce((m, x) => Math.max(m, x.step), 0));

  const items: TimelineItem[] = [{ at: sub.created_at, title: "Feliratkozott", detail: sourceLabel(sub.source) }];
  if (sub.confirm_sent_at) items.push({ at: sub.confirm_sent_at, title: "Megerősítő levél kiküldve" });
  if (sub.confirmed_at) items.push({ at: sub.confirmed_at, title: "Megerősítette a címét" });
  for (const x of sorted) {
    const parts: string[] = [];
    if (x.delivered_at) parts.push("kézbesítve");
    if (x.opened_at) parts.push(`megnyitva ${fmtDateTime(x.opened_at)}${x.open_count > 1 ? ` (${x.open_count}×)` : ""}`);
    if (x.clicked_at) parts.push(`kattintás ${x.click_count > 1 ? `${x.click_count}×` : ""}`.trim());
    if (x.skool_clicked_at) parts.push("Skoolra kattintott");
    if (x.bounced_at) parts.push("visszapattant");
    if (x.complained_at) parts.push("spamnek jelölte");
    items.push({
      at: x.sent_at,
      title: `${x.step}. levél: ${INTRO_LETTERS[x.step - 1]?.subject ?? "–"}`,
      detail: parts.join(" · ") || "kiküldve, még nincs visszajelzés",
      tone: x.bounced_at || x.complained_at ? "alert" : x.skool_clicked_at ? "gold" : undefined,
    });
  }
  if (sub.unsubscribed_at) items.push({ at: sub.unsubscribed_at, title: "Leiratkozott", tone: "alert" });
  items.sort((a, b) => a.at.localeCompare(b.at));
  if (statusKey(sub) === "folyamatban" && sub.next_send_at) {
    items.push({ at: sub.next_send_at, title: `Következő: ${sub.next_step}. levél`, detail: "ütemezve", tone: "future" });
  }

  const facts: [string, string][] = [
    ["Állapot", st.label],
    ["Forrás", sourceLabel(sub.source)],
    ["Megnyitott levelek", !sorted.length ? "–" : tracked.length ? `${opened}/${tracked.length} mért levélből` : NOT_TRACKED],
    ["Kattintások", clicks ? num(clicks) : "–"],
  ];

  return (
    <div className="space-y-8">
      <dl className="grid grid-cols-2 gap-3">
        {facts.map(([k, v]) => (
          <div key={k} className="rounded-lg bg-paper-deep/70 px-3 py-2.5">
            <dt className="text-xs uppercase tracking-[0.12em] text-ink-soft">{k}</dt>
            <dd className="mt-1 text-sm text-forest">{v}</dd>
          </div>
        ))}
      </dl>
      <div>
        <h3 className="text-xs uppercase tracking-[0.14em] text-ink-soft">Idővonal</h3>
        <Timeline items={items} />
      </div>
      <a href={`mailto:${sub.email}`} className="inline-block text-sm text-forest underline decoration-gold/60 underline-offset-4 hover:text-gold-ink">
        Levelet írok neki
      </a>
    </div>
  );
}
