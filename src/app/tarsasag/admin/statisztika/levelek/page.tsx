import Link from "next/link";
import { EMAIL_ENGAGEMENT_TRACKED as TRACKED, NOT_TRACKED } from "@/lib/email-categories";
import { daysOf, fmtNum, parsePeriod } from "@/lib/admin-stats";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { EMAIL_CATEGORIES, categoryLabel } from "@/lib/email-categories";
import { H2, one, smallInput, type SP } from "../../ui";
import { TrendChart } from "../charts";
import { BarList, Panel, PeriodPicker, StatTile, StatsNav, base, periodQuery } from "../parts";

export const dynamic = "force-dynamic";

type Row = {
  id: number;
  category: string;
  to_email: string;
  subject: string;
  sent_at: string;
  failed: boolean;
  delivered_at: string | null;
  opened_at: string | null;
  open_count: number;
  clicked_at: string | null;
  click_count: number;
  bounced_at: string | null;
  complained_at: string | null;
  suppressed_at: string | null;
  delayed_at: string | null;
};

const STATES = {
  "": "Minden állapot",
  kezbesitve: "Kézbesítve",
  megnyitva: "Megnyitva",
  kattintva: "Kattintott",
  nem_nyitotta: "Kézbesítve, nem nyitotta meg",
  visszapattant: "Visszapattant vagy letiltva",
  spam: "Spamnek jelölte",
  hiba: "Nem ment ki",
} as const;

const pct = (n: number, of: number) => (of ? `${(Math.round((n / of) * 1000) / 10).toLocaleString("hu-HU")}%` : "–");

function summarize(rows: Row[]) {
  const sent = rows.filter((r) => !r.failed).length;
  const delivered = rows.filter((r) => r.delivered_at).length;
  return {
    total: rows.length,
    sent,
    delivered,
    opened: rows.filter((r) => r.opened_at).length,
    clicked: rows.filter((r) => r.clicked_at).length,
    bounced: rows.filter((r) => r.bounced_at || r.suppressed_at).length,
    complained: rows.filter((r) => r.complained_at).length,
    failed: rows.filter((r) => r.failed).length,
  };
}

/** Egy levél állapota rövid címkékkel. */
function StatusBadges({ r }: { r: Row }) {
  const items: { t: string; tone: "ok" | "muted" | "bad" }[] = [];
  if (r.failed) items.push({ t: "nem ment ki", tone: "bad" });
  else if (r.bounced_at) items.push({ t: "visszapattant", tone: "bad" });
  else if (r.suppressed_at) items.push({ t: "letiltva", tone: "bad" });
  else if (r.delivered_at) items.push({ t: "kézbesítve", tone: "ok" });
  else items.push({ t: r.delayed_at ? "késik" : "elküldve", tone: "muted" });
  if (r.opened_at) items.push({ t: r.open_count > 1 ? `megnyitva ×${r.open_count}` : "megnyitva", tone: "ok" });
  if (r.clicked_at) items.push({ t: r.click_count > 1 ? `kattintott ×${r.click_count}` : "kattintott", tone: "ok" });
  if (r.complained_at) items.push({ t: "spam", tone: "bad" });
  return (
    <span className="flex flex-wrap gap-1">
      {items.map((i) => (
        <span
          key={i.t}
          className={`rounded-full border px-2 py-0.5 text-[11px] ${i.tone === "bad" ? "border-alert/40 text-alert" : i.tone === "ok" ? "border-moss/40 text-moss" : "border-line text-ink-soft"}`}
        >
          {i.t}
        </span>
      ))}
    </span>
  );
}

const PAGE = 50;

export default async function EmailStats({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const period = parsePeriod(sp);
  const cat = one(sp.kat);
  const state = (one(sp.allapot) in STATES ? one(sp.allapot) : "") as keyof typeof STATES;
  const search = one(sp.q).trim();
  const page = Math.max(1, Number(one(sp.oldal)) || 1);
  const { supabase } = await requireAdmin();

  const cols = "id, category, to_email, subject, sent_at, failed, delivered_at, opened_at, open_count, clicked_at, click_count, bounced_at, complained_at, suppressed_at, delayed_at";
  const [{ data: allData, error }, { data: prevData }] = await Promise.all([
    supabase.from("email_log").select(cols).gte("sent_at", period.from).lt("sent_at", period.to).order("sent_at", { ascending: false }).limit(50000),
    supabase.from("email_log").select(cols).gte("sent_at", period.prevFrom).lt("sent_at", period.prevTo).limit(50000),
  ]);
  const all = (allData ?? []) as Row[];
  const prevAll = (prevData ?? []) as Row[];
  const s = summarize(all);
  const ps = summarize(prevAll);

  // Kattintott linkek az időszak leveleiből
  const ids = all.filter((r) => r.clicked_at).map((r) => r.id);
  const linkCounts = new Map<string, number>();
  for (let i = 0; i < ids.length; i += 500) {
    const { data } = await supabase.from("email_log_events").select("link").eq("type", "email.clicked").in("log_id", ids.slice(i, i + 500));
    for (const e of data ?? []) {
      const k = (e.link ?? "").replace(/^https?:\/\/(www\.)?/, "").replace(/[?#].*$/, "");
      if (k) linkCounts.set(k, (linkCounts.get(k) ?? 0) + 1);
    }
  }

  // Kategóriánként
  const cats = new Map<string, Row[]>();
  for (const r of all) cats.set(r.category, [...(cats.get(r.category) ?? []), r]);
  const catRows = [...cats].map(([k, rows]) => ({ k, ...summarize(rows) })).sort((a, b) => b.total - a.total);

  // Napi kiküldés
  const daily = new Map<string, { sent: number; opened: number }>();
  const dayOf = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Budapest" }).format(new Date(iso));
  for (const r of all) {
    const d = dayOf(r.sent_at);
    const v = daily.get(d) ?? { sent: 0, opened: 0 };
    v.sent++;
    if (r.opened_at) v.opened++;
    daily.set(d, v);
  }
  const points = daysOf(period).map((d) => ({ d, values: { sent: daily.get(d)?.sent ?? 0, opened: daily.get(d)?.opened ?? 0 } }));

  // Szűrt lista
  const needle = search.toLowerCase();
  const filtered = all.filter((r) => {
    if (cat && r.category !== cat) return false;
    if (needle && !r.to_email.toLowerCase().includes(needle) && !r.subject.toLowerCase().includes(needle)) return false;
    switch (state) {
      case "kezbesitve": return Boolean(r.delivered_at);
      case "megnyitva": return Boolean(r.opened_at);
      case "kattintva": return Boolean(r.clicked_at);
      case "nem_nyitotta": return Boolean(r.delivered_at) && !r.opened_at;
      case "visszapattant": return Boolean(r.bounced_at || r.suppressed_at);
      case "spam": return Boolean(r.complained_at);
      case "hiba": return r.failed;
      default: return true;
    }
  });
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const shown = filtered.slice((page - 1) * PAGE, page * PAGE);
  const filterQuery = (extra: Record<string, string>) =>
    periodQuery(period, Object.fromEntries(Object.entries({ kat: cat, allapot: state, q: search, ...extra }).filter(([, v]) => v)));

  return (
    <div>
      <H2>Statisztika: levelek</H2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft">
        Minden levél, amit a weboldal küld: bevezető, visszaigazolások, tervek, értesítések. A kézbesítést, a megnyitást és a kattintást a
        levélküldő (Resend) jelzi vissza. A megnyitás tájékoztató jellegű: egyes levelezők (például az Apple Mail) automatikusan megnyitják a
        leveleket, mások a képeket tiltják, ezért a valós arány ettől eltérhet. A naplót 13 hónapig őrizzük.{TRACKED ? "" : " A megnyitás- és kattintáskövetés 2026. december 14. óta ki van kapcsolva (adatvédelmi okból, és mert a megnyitás amúgy is megbízhatatlan jel); ezért ezek az oszlopok „nincs mérve” feliratot mutatnak. A visszapattanás és a levélszemétnek jelölés továbbra is látszik, és leállítja a további leveleket."}
      </p>
      <div className="mt-8">
        <StatsNav current="/levelek" period={period} />
        <PeriodPicker period={period} path={`${base()}/levelek`} />
      </div>
      {error && <p className="mb-6 text-sm text-alert">A levélnapló most nem tölthető be. Lehet, hogy az adatbázis-része még nincs élesítve.</p>}

      <p className="mb-3 text-sm text-ink-soft">{period.label}</p>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatTile label="Kiküldött levél" value={fmtNum(s.total)} now={s.total} prev={ps.total} />
        <StatTile label="Kézbesítve" value={pct(s.delivered, s.sent)} hint={`${fmtNum(s.delivered)} levél`} />
        <StatTile label="Megnyitási arány" value={TRACKED ? pct(s.opened, s.delivered) : NOT_TRACKED} hint={TRACKED ? `${fmtNum(s.opened)} megnyitott levél` : "a követés ki van kapcsolva"} />
        <StatTile label="Kattintási arány" value={TRACKED ? pct(s.clicked, s.delivered) : NOT_TRACKED} hint={TRACKED ? `${fmtNum(s.clicked)} levélben kattintottak` : "a követés ki van kapcsolva"} />
        <StatTile label="Visszapattant vagy letiltva" value={fmtNum(s.bounced)} now={s.bounced} prev={ps.bounced} upGood={false} />
        <StatTile label="Spamnek jelölte" value={fmtNum(s.complained)} now={s.complained} prev={ps.complained} upGood={false} />
        <StatTile label="Nem ment ki (hiba)" value={fmtNum(s.failed)} now={s.failed} prev={ps.failed} upGood={false} />
        <StatTile label="Kattintás a megnyitottakban" value={TRACKED ? pct(s.clicked, s.opened) : NOT_TRACKED} hint="kattintott / megnyitott" />
      </div>

      <Panel title="Napról napra" className="mt-6">
        <TrendChart
          points={points}
          metrics={[
            { key: "sent", label: "Kiküldött" },
            { key: "opened", label: "Megnyitott" },
          ]}
        />
      </Panel>

      <Panel title="Kategóriánként" className="mt-6" note="Az arányok a kézbesített levelekhez viszonyítanak.">
        {catRows.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="text-left text-xs text-ink-soft">
                <tr>
                  <th className="py-2 pr-3 font-normal">Kategória</th>
                  <th className="py-2 pr-3 text-right font-normal">Kiküldve</th>
                  <th className="py-2 pr-3 text-right font-normal">Kézbesítve</th>
                  <th className="py-2 pr-3 text-right font-normal">Megnyitva</th>
                  <th className="py-2 pr-3 text-right font-normal">Kattintott</th>
                  <th className="py-2 text-right font-normal">Hiba / visszapattant / spam</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {catRows.map((c) => (
                  <tr key={c.k} className="border-t border-line">
                    <td className="py-2 pr-3">
                      <Link href={`${base()}/levelek${filterQuery({ kat: c.k, oldal: "" })}#lista`} className="text-forest hover:underline">
                        {categoryLabel(c.k)}
                      </Link>
                    </td>
                    <td className="py-2 pr-3 text-right">{fmtNum(c.total)}</td>
                    <td className="py-2 pr-3 text-right">{pct(c.delivered, c.sent)}</td>
                    <td className="py-2 pr-3 text-right">{TRACKED ? pct(c.opened, c.delivered) : NOT_TRACKED}</td>
                    <td className="py-2 pr-3 text-right">{TRACKED ? pct(c.clicked, c.delivered) : NOT_TRACKED}</td>
                    <td className="py-2 text-right">
                      {fmtNum(c.failed)} / {fmtNum(c.bounced)} / {fmtNum(c.complained)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-ink-soft">Ebben az időszakban nem ment ki levél.</p>
        )}
      </Panel>

      <Panel title="Legtöbbet kattintott linkek a levelekben" className="mt-6">
        <BarList limit={12} rows={[...linkCounts].sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ key: k, label: k, n }))} empty="Ebben az időszakban nem kattintottak a levelekben." />
      </Panel>

      <section id="lista" className="mt-10">
        <h3 className="font-serif text-lg text-forest">Levelek egyenként</h3>
        <form method="get" action={`${base()}/levelek`} className="mt-4 flex flex-wrap items-end gap-3 text-sm">
          {period.key === "egyedi" ? (
            <>
              <input type="hidden" name="tol" value={new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Budapest" }).format(new Date(period.from))} />
              <input type="hidden" name="ig" value={new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Budapest" }).format(new Date(Date.parse(period.to) - 1))} />
            </>
          ) : (
            period.key !== "30" && <input type="hidden" name="n" value={period.key} />
          )}
          <label className="flex flex-col gap-1 text-xs text-ink-soft">
            Kategória
            <select name="kat" defaultValue={cat} className={smallInput}>
              <option value="">Minden kategória</option>
              {Object.entries(EMAIL_CATEGORIES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs text-ink-soft">
            Állapot
            <select name="allapot" defaultValue={state} className={smallInput}>
              {Object.entries(STATES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs text-ink-soft">
            Címzett vagy tárgy
            <input type="search" name="q" defaultValue={search} className={smallInput} />
          </label>
          <button type="submit" className="rounded-md border border-forest px-3 py-1.5 text-forest hover:border-gold">
            Szűrés
          </button>
          {(cat || state || search) && (
            <Link href={`${base()}/levelek${periodQuery(period)}#lista`} className="text-xs text-ink-soft underline">
              Szűrés törlése
            </Link>
          )}
        </form>
        <p className="mt-3 text-xs text-ink-soft">{fmtNum(filtered.length)} levél</p>
        {shown.length ? (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead className="text-left text-xs text-ink-soft">
                <tr>
                  <th className="py-2 pr-3 font-normal">Kiküldve</th>
                  <th className="py-2 pr-3 font-normal">Címzett</th>
                  <th className="py-2 pr-3 font-normal">Tárgy</th>
                  <th className="py-2 font-normal">Állapot</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((r) => (
                  <tr key={r.id} className="border-t border-line align-top">
                    <td className="whitespace-nowrap py-2 pr-3 text-xs tabular-nums text-ink-soft">{fmtDateTime(r.sent_at)}</td>
                    <td className="py-2 pr-3 [overflow-wrap:anywhere]">{r.to_email || "–"}</td>
                    <td className="py-2 pr-3">
                      <Link href={`${base()}/levelek/${r.id}`} className="text-forest hover:underline">
                        {r.subject || "(tárgy nélkül)"}
                      </Link>
                      <p className="text-xs text-ink-soft">{categoryLabel(r.category)}</p>
                    </td>
                    <td className="py-2">
                      <StatusBadges r={r} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="mt-3 text-sm text-ink-soft">Nincs a szűrésnek megfelelő levél.</p>
        )}
        {pages > 1 && (
          <nav className="mt-4 flex items-center gap-3 text-sm" aria-label="Lapozás">
            {page > 1 && (
              <Link href={`${base()}/levelek${filterQuery({ oldal: String(page - 1) })}#lista`} className="text-forest underline">
                ← Előző
              </Link>
            )}
            <span className="text-ink-soft">
              {page}. oldal / {pages}
            </span>
            {page < pages && (
              <Link href={`${base()}/levelek${filterQuery({ oldal: String(page + 1) })}#lista`} className="text-forest underline">
                Következő →
              </Link>
            )}
          </nav>
        )}
      </section>
    </div>
  );
}
