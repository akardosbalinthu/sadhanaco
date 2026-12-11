import Link from "next/link";
import { channelOf, daysOf, fmtDuration, fmtNum, parsePeriod } from "@/lib/admin-stats";
import { fmtDate, requireAdmin } from "@/lib/admin";
import { tp } from "@/lib/site";
import { H2, type SP } from "../../ui";
import { TrendChart } from "../charts";
import { fillDays, siteStatsWithPrev } from "../data";
import { BarList, Panel, PeriodPicker, StatTile, StatsNav, base, periodQuery } from "../parts";
import { readingStats } from "./reading";

export const dynamic = "force-dynamic";

/** A blog statisztikája: cikkenként megtekintés, látogató, olvasási idő, görgetés, érkezés és feliratkozás. */
export default async function BlogStats({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const period = parsePeriod(sp);
  const { supabase } = await requireAdmin();

  const [{ now, prev, failed }, { data: posts }, { data: subs }] = await Promise.all([
    siteStatsWithPrev(supabase, period, { prefix: "/blog" }),
    supabase.from("blog_posts").select("id, slug, title, status, published_at, body").order("published_at", { ascending: false, nullsFirst: true }),
    supabase.from("intro_subscribers").select("source, confirmed_at").like("source", "/blog%").gte("created_at", period.from).lt("created_at", period.to),
  ]);

  const byPath = new Map(now.pages.map((p) => [p.path, p]));
  const prevByPath = new Map(prev.pages.map((p) => [p.path, p]));
  const signups = new Map<string, number>();
  for (const s of subs ?? []) {
    const path = (s.source ?? "").split("#")[0];
    signups.set(path, (signups.get(path) ?? 0) + 1);
  }

  const rows = (posts ?? []).map((p) => {
    const path = `/blog/${p.slug}`;
    const s = byPath.get(path);
    const reading = readingStats(p.body);
    return {
      ...p,
      path,
      views: s?.views ?? 0,
      prevViews: prevByPath.get(path)?.views ?? 0,
      visitors: s?.visitors ?? 0,
      avg_s: s?.avg_s ?? null,
      avg_scroll: s?.avg_scroll ?? null,
      entries: s?.entries ?? 0,
      signups: signups.get(path) ?? 0,
      ...reading,
    };
  });
  rows.sort((a, b) => b.views - a.views || (b.published_at ?? "").localeCompare(a.published_at ?? ""));
  const published = rows.filter((r) => r.status === "published");
  const t = now.totals;
  const pt = prev.totals;
  const listViews = byPath.get("/blog")?.views ?? 0;
  const articleViews = rows.reduce((n, r) => n + r.views, 0);
  const channels = new Map<string, number>();
  for (const r of now.referrers) channels.set(channelOf(r.k), (channels.get(channelOf(r.k)) ?? 0) + r.n);

  return (
    <div>
      <H2>Statisztika: blog</H2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft">
        A blog oldalai (a cikkek és a /blog lista). Az olvasási idő a látható állapotban töltött idő; a görgetés azt mutatja, meddig jutottak a
        cikkben.
      </p>
      <div className="mt-8">
        <StatsNav current="/blog" period={period} />
        <PeriodPicker period={period} path={`${base()}/blog`} />
      </div>
      {failed && <p className="mb-6 text-sm text-alert">A mérési adatok most nem tölthetők be.</p>}

      <p className="mb-3 text-sm text-ink-soft">{period.label}</p>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        <StatTile label="Megtekintések" value={fmtNum(t.views)} now={t.views} prev={pt.views} />
        <StatTile label="Látogatók" value={fmtNum(t.visitors)} now={t.visitors} prev={pt.visitors} />
        <StatTile label="Átlagos olvasási idő" value={fmtDuration(t.avg_s)} now={t.avg_s} prev={pt.avg_s} />
        <StatTile label="Átlagos görgetés" value={t.avg_scroll == null ? "–" : `${t.avg_scroll}%`} now={t.avg_scroll} prev={pt.avg_scroll} />
        <StatTile label="Megjelent cikkek" value={fmtNum(published.length)} hint={`${rows.length - published.length} piszkozat`} />
        <StatTile label="Feliratkozás a blogról" value={fmtNum(rows.reduce((n, r) => n + r.signups, 0))} hint="a bevezetőre, ebben az időszakban" />
      </div>
      <p className="mt-3 text-xs text-ink-soft">
        Cikkek megtekintése: {fmtNum(articleViews)} · a /blog lista megtekintése: {fmtNum(listViews)}
      </p>

      <Panel title="Napról napra" className="mt-6">
        <TrendChart
          points={fillDays(daysOf(period), now.daily)}
          metrics={[
            { key: "views", label: "Megtekintések" },
            { key: "visitors", label: "Látogatók" },
          ]}
        />
      </Panel>

      <Panel title="Cikkek" className="mt-6" note="Kattints a cikk címére a részletes statisztikáért. A nyíl az előző, ugyanolyan hosszú időszakhoz mért változást mutatja.">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="text-left text-xs text-ink-soft">
              <tr>
                <th className="py-2 pr-3 font-normal">Cikk</th>
                <th className="py-2 pr-3 text-right font-normal">Megtekintés</th>
                <th className="py-2 pr-3 text-right font-normal">Látogató</th>
                <th className="py-2 pr-3 text-right font-normal">Olvasási idő</th>
                <th className="py-2 pr-3 text-right font-normal">Görgetés</th>
                <th className="py-2 pr-3 text-right font-normal">Innen indult</th>
                <th className="py-2 pr-3 text-right font-normal">Feliratkozás</th>
                <th className="py-2 text-right font-normal">Terjedelem</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {rows.map((r) => {
                const diff = r.views - r.prevViews;
                return (
                  <tr key={r.id} className="border-t border-line align-top">
                    <td className="py-2 pr-3">
                      <Link href={`${base()}/oldal${periodQuery(period, { p: r.path })}`} className="text-forest hover:underline">
                        {r.title}
                      </Link>
                      <p className="text-xs text-ink-soft">
                        {r.status === "published" ? fmtDate(r.published_at) : "piszkozat"} ·{" "}
                        <Link href={tp(`/admin/blog/${r.id}`)} className="underline decoration-gold/50 underline-offset-2">
                          szerkesztés
                        </Link>
                      </p>
                    </td>
                    <td className="py-2 pr-3 text-right">
                      {fmtNum(r.views)}
                      {diff !== 0 && (
                        <span className={`ml-1 text-xs ${diff > 0 ? "text-moss" : "text-alert"}`}>
                          {diff > 0 ? "▲" : "▼"}
                          {fmtNum(Math.abs(diff))}
                        </span>
                      )}
                    </td>
                    <td className="py-2 pr-3 text-right">{fmtNum(r.visitors)}</td>
                    <td className="py-2 pr-3 text-right">{fmtDuration(r.avg_s)}</td>
                    <td className="py-2 pr-3 text-right">{r.avg_scroll == null ? "–" : `${r.avg_scroll}%`}</td>
                    <td className="py-2 pr-3 text-right">{fmtNum(r.entries)}</td>
                    <td className="py-2 pr-3 text-right">{fmtNum(r.signups)}</td>
                    <td className="py-2 text-right text-xs text-ink-soft">
                      {fmtNum(r.words)} szó
                      <br />
                      {r.minutes} perc
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Honnan érkeznek a blogra" note="Azok, akik egy blogoldalon kezdték a látogatást.">
          <BarList rows={[...channels].sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ key: k, label: k, n }))} />
          <h4 className="mb-2 mt-6 text-xs uppercase tracking-[0.15em] text-ink-soft">Hivatkozó oldalak</h4>
          <BarList rows={now.referrers.filter((r) => r.k).map((r) => ({ key: r.k, label: r.k, n: r.n }))} empty="Még nem érkezett látogató más oldalról." />
        </Panel>
        <Panel title="Meddig olvasnak" note="Az összes cikkmegtekintés hány százalékában görgettek legalább eddig.">
          {now.scroll.n ? (
            <BarList
              unit="%"
              rows={[
                { key: "25", label: "a cikk negyedéig", n: Math.round((now.scroll.p25 / now.scroll.n) * 100) },
                { key: "50", label: "a feléig", n: Math.round((now.scroll.p50 / now.scroll.n) * 100) },
                { key: "75", label: "háromnegyedéig", n: Math.round((now.scroll.p75 / now.scroll.n) * 100) },
                { key: "100", label: "a végéig", n: Math.round((now.scroll.p100 / now.scroll.n) * 100) },
              ]}
            />
          ) : (
            <p className="text-sm text-ink-soft">Még nincs adat.</p>
          )}
        </Panel>
      </div>
    </div>
  );
}
