import Link from "next/link";
import { channelOf, countryName, daysOf, eventLabel, fmtDuration, fmtNum, parsePeriod } from "@/lib/admin-stats";
import { fmtDate, requireAdmin } from "@/lib/admin";
import { publicEnv } from "@/lib/env";
import { H2, one, type SP } from "../../ui";
import { TrendChart } from "../charts";
import { fillDays, labelsOf, siteStatsWithPrev } from "../data";
import { BarList, Panel, PeriodPicker, StatTile, StatsNav, base, periodQuery } from "../parts";
import { readingStats } from "../blog/reading";

export const dynamic = "force-dynamic";

const DEVICE: Record<string, string> = { mobil: "Telefon", tablet: "Táblagép", asztali: "Számítógép", "": "Ismeretlen" };

/** Egy oldal (vagy blogcikk) részletes statisztikája: ?p=/útvonal. */
export default async function PageStats({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const path = one(sp.p) || "/";
  const period = parsePeriod(sp);
  const { supabase } = await requireAdmin();
  const slug = path.startsWith("/blog/") ? path.slice("/blog/".length) : null;

  const [{ now, prev, failed }, post] = await Promise.all([
    siteStatsWithPrev(supabase, period, { path }),
    slug
      ? supabase.from("blog_posts").select("title, slug, status, published_at, updated_at, body, excerpt").eq("slug", slug).maybeSingle().then((r) => r.data)
      : Promise.resolve(null),
  ]);
  const t = now.totals;
  const pt = prev.totals;
  const page = now.pages[0];
  const entries = page?.entries ?? 0;
  const sc = now.scroll;
  const readThrough = sc.n ? Math.round((sc.p75 / sc.n) * 100) : null;
  const prevRead = prev.scroll.n ? Math.round((prev.scroll.p75 / prev.scroll.n) * 100) : null;
  const channels = new Map<string, number>();
  for (const r of now.referrers) channels.set(channelOf(r.k), (channels.get(channelOf(r.k)) ?? 0) + r.n);
  const reading = post ? readingStats(post.body) : null;
  const site = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const back = slug ? `${base()}/blog${periodQuery(period)}` : `${base()}${periodQuery(period)}`;

  return (
    <div>
      <p className="text-sm">
        <Link href={back} className="text-ink-soft hover:text-gold-ink">
          ← {slug ? "Blog-statisztika" : "Statisztika"}
        </Link>
      </p>
      <H2>{post?.title ?? page?.title ?? path}</H2>
      <p className="mt-1 text-sm text-ink-soft [overflow-wrap:anywhere]">
        <a href={`${site}${path}`} target="_blank" rel="noreferrer" className="underline decoration-gold/50 underline-offset-4">
          {path}
        </a>
        {post && (
          <>
            {" · "}
            {post.status === "published" ? `megjelent: ${fmtDate(post.published_at)}` : "piszkozat"}
            {reading && ` · ${fmtNum(reading.words)} szó, kb. ${reading.minutes} perc olvasás`}
          </>
        )}
      </p>

      <div className="mt-8">
        <StatsNav current={slug ? "/blog" : ""} period={period} />
        <PeriodPicker period={period} path={`${base()}/oldal`} extra={{ p: path }} />
      </div>
      {failed && <p className="mb-6 text-sm text-alert">A mérési adatok most nem tölthetők be.</p>}

      <p className="mb-3 text-sm text-ink-soft">{period.label}</p>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        <StatTile label="Megtekintések" value={fmtNum(t.views)} now={t.views} prev={pt.views} />
        <StatTile label="Látogatók" value={fmtNum(t.visitors)} now={t.visitors} prev={pt.visitors} />
        <StatTile label="Átlagos idő az oldalon" value={fmtDuration(t.avg_s)} now={t.avg_s} prev={pt.avg_s} />
        <StatTile label="Átlagos görgetés" value={t.avg_scroll == null ? "–" : `${t.avg_scroll}%`} now={t.avg_scroll} prev={pt.avg_scroll} />
        <StatTile
          label={slug ? "Végigolvasás" : "Lent a 75%-nál"}
          value={readThrough == null ? "–" : `${readThrough}%`}
          now={readThrough}
          prev={prevRead}
          hint="legalább 75%-ig görgetett"
        />
        <StatTile label="Ezzel kezdték a látogatást" value={fmtNum(entries)} hint={t.views ? `${Math.round((entries / t.views) * 100)}% a megtekintésekből` : undefined} />
      </div>
      {reading && t.avg_s != null && (
        <p className="mt-3 text-xs text-ink-soft">
          A becsült olvasási idő {reading.minutes} perc; az átlagos idő az oldalon ennek {Math.round((t.avg_s / 60 / reading.minutes) * 100)}%-a.
        </p>
      )}

      <Panel title="Napról napra" className="mt-6">
        <TrendChart
          points={fillDays(daysOf(period), now.daily)}
          metrics={[
            { key: "views", label: "Megtekintések" },
            { key: "visitors", label: "Látogatók" },
          ]}
        />
      </Panel>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Meddig olvasták" note="A megtekintések hány százalékában görgettek legalább eddig.">
          {sc.n ? (
            <BarList
              unit="%"
              rows={[
                { key: "25", label: "az oldal negyedéig", n: Math.round((sc.p25 / sc.n) * 100) },
                { key: "50", label: "a feléig", n: Math.round((sc.p50 / sc.n) * 100) },
                { key: "75", label: "háromnegyedéig", n: Math.round((sc.p75 / sc.n) * 100) },
                { key: "100", label: "a végéig", n: Math.round((sc.p100 / sc.n) * 100) },
              ]}
            />
          ) : (
            <p className="text-sm text-ink-soft">Még nincs adat.</p>
          )}
        </Panel>
        <Panel title="Honnan érkeztek" note="Azok, akik ezen az oldalon kezdték a látogatást.">
          <BarList rows={[...channels].sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ key: k, label: k, n }))} />
          <h4 className="mb-2 mt-6 text-xs uppercase tracking-[0.15em] text-ink-soft">Hivatkozó oldalak</h4>
          <BarList rows={now.ref_pages.map((r) => ({ key: r.k, label: r.k, n: r.n }))} empty="Még nem érkezett látogató más oldalról." />
        </Panel>
        <Panel title="Kattintások ezen az oldalon">
          <BarList
            rows={now.events.filter((e) => !["kimeno", "kereses", "404"].includes(e.name)).map((e) => ({ key: e.name, label: eventLabel(e.name), n: e.n }))}
            empty="Nem volt mért kattintás."
          />
          <h4 className="mb-2 mt-6 text-xs uppercase tracking-[0.15em] text-ink-soft">Kimenő linkek</h4>
          <BarList rows={labelsOf(now, "kimeno").map((o) => ({ key: o.k, label: o.k, n: o.n }))} empty="Nem kattintottak külső linkre." />
        </Panel>
        <Panel title="Eszközök és országok">
          <BarList rows={now.devices.map((r) => ({ key: r.k, label: DEVICE[r.k] ?? r.k, n: r.n }))} />
          <h4 className="mb-2 mt-6 text-xs uppercase tracking-[0.15em] text-ink-soft">Országok</h4>
          <BarList limit={6} rows={now.countries.map((r) => ({ key: r.k, label: countryName(r.k), n: r.n }))} />
        </Panel>
      </div>
    </div>
  );
}
