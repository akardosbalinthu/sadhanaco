import { fmtNum, fmtDuration, countryName, channelOf, eventLabel, daysOf, parsePeriod, type KV } from "@/lib/admin-stats";
import { budapestDay, fetchIntroDaily, huf, requireAdmin } from "@/lib/admin";
import { publicEnv } from "@/lib/env";
import type { SP } from "../ui";
import { H2 } from "../ui";
import { HeatMap, TrendChart } from "./charts";
import { fillDays, labelsOf, siteStatsWithPrev } from "./data";
import { BarList, Panel, PeriodPicker, StatTile, StatsNav, base, periodQuery } from "./parts";

export const dynamic = "force-dynamic";

/** Core Web Vitals határértékek (jó / javítandó), Google ajánlása szerint; a CLS ezerszeresen tárolva. */
const VITAL: Record<string, { name: string; good: number; poor: number; unit: "ms" | "cls" }> = {
  lcp: { name: "Legnagyobb tartalom megjelenése (LCP)", good: 2500, poor: 4000, unit: "ms" },
  inp: { name: "Válasz a kattintásra (INP)", good: 200, poor: 500, unit: "ms" },
  cls: { name: "Elcsúszó elemek (CLS)", good: 100, poor: 250, unit: "cls" },
  fcp: { name: "Első tartalom megjelenése (FCP)", good: 1800, poor: 3000, unit: "ms" },
  ttfb: { name: "Szerver első válasza (TTFB)", good: 800, poor: 1800, unit: "ms" },
};

const DEVICE: Record<string, string> = { mobil: "Telefon", tablet: "Táblagép", asztali: "Számítógép", "": "Ismeretlen" };

export default async function StatsOverview({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const period = parsePeriod(sp);
  const { supabase } = await requireAdmin();

  const count = (q: PromiseLike<{ count: number | null }>) => Promise.resolve(q).then((r) => r.count ?? 0);
  const range = <T extends { gte: (c: string, v: string) => T; lt: (c: string, v: string) => T }>(q: T, col: string, a: string, b: string) => q.gte(col, a).lt(col, b);

  // A bevezető feliratkozásai a név nélküli napi összesítőből (a 30 napos törlés után is pontos);
  // ha a tábla még nincs élesítve, az élő táblából számolunk.
  const dailyP = fetchIntroDaily(supabase);
  const dailySum = async (a: string, b: string, k: "signups" | "confirmations") => {
    const daily = await dailyP;
    if (!daily) return null;
    const [da, db] = [budapestDay(a), budapestDay(b)];
    return daily.filter((d) => d.day >= da && d.day < db).reduce((n, d) => n + d[k], 0);
  };

  const [{ now, prev, failed }, live, conv] = await Promise.all([
    siteStatsWithPrev(supabase, period),
    supabase.rpc("admin_site_live"),
    Promise.all(
      [
        [period.from, period.to],
        [period.prevFrom, period.prevTo],
      ].map(async ([a, b]) => {
        const [introNew, introConfirmed, plans, compass, regs, mails] = await Promise.all([
          dailySum(a, b, "signups").then(
            (n) => n ?? count(range(supabase.from("intro_subscribers").select("id", { count: "exact", head: true }), "created_at", a, b)),
          ),
          dailySum(a, b, "confirmations").then(
            (n) => n ?? count(range(supabase.from("intro_subscribers").select("id", { count: "exact", head: true }), "confirmed_at", a, b)),
          ),
          count(range(supabase.from("asana_plan_requests").select("id", { count: "exact", head: true }), "created_at", a, b)),
          count(range(supabase.from("compass_requests").select("id", { count: "exact", head: true }), "created_at", a, b)),
          range(supabase.from("event_registrations").select("seats, price_huf").eq("status", "confirmed"), "created_at", a, b).then((r) => r.data ?? []),
          count(range(supabase.from("email_log").select("id", { count: "exact", head: true }), "sent_at", a, b)),
        ]);
        return {
          introNew,
          introConfirmed,
          plans,
          compass,
          seats: regs.reduce((n, r) => n + (r.seats ?? 1), 0),
          revenue: regs.reduce((n, r) => n + (r.price_huf ?? 0), 0),
          mails,
        };
      }),
    ),
  ]);
  const [c, cp] = conv;
  const liveData = (live.data as unknown as { visitors: number; pages: KV[] } | null) ?? { visitors: 0, pages: [] };

  const points = fillDays(daysOf(period), now.daily);
  const t = now.totals;
  const pt = prev.totals;
  const outbound = labelsOf(now, "kimeno");
  const skool = outbound.filter((o) => o.k.startsWith("skool.com")).reduce((n, o) => n + o.n, 0);
  const skoolPrev = labelsOf(prev, "kimeno").filter((o) => o.k.startsWith("skool.com")).reduce((n, o) => n + o.n, 0);

  // Forráscsoportok a belépő látogatásokból
  const channels = new Map<string, number>();
  for (const r of now.referrers) channels.set(channelOf(r.k), (channels.get(channelOf(r.k)) ?? 0) + r.n);
  const q = periodQuery(period);
  const site = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");

  return (
    <div>
      <H2>Statisztika</H2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft">
        Saját, sütimentes mérés: oldalmegtekintések, az oldalon töltött idő, görgetés, források, kattintások és a weboldal sebessége. A
        látogatók a napi egyedi látogatók összegét jelentik (az azonosító naponta változik, ezért több napon át ugyanazt az embert nem
        követjük). Az adatok 2026. december 11-től gyűlnek.
      </p>
      <p className="mt-3 text-sm text-forest">
        <span className="mr-1 inline-block h-2 w-2 rounded-full bg-moss align-middle" aria-hidden />
        Most az oldalon (utolsó 30 perc): <strong>{fmtNum(liveData.visitors)}</strong> látogató
        {liveData.pages.length > 0 && <span className="text-ink-soft"> · {liveData.pages.slice(0, 3).map((p) => `${p.k} (${p.n})`).join(", ")}</span>}
      </p>

      <div className="mt-8">
        <StatsNav current="" period={period} />
        <PeriodPicker period={period} path={base()} />
      </div>
      {failed && (
        <p role="status" className="mb-6 rounded-md border border-alert/40 px-4 py-3 text-sm text-alert">
          A mérési adatok most nem tölthetők be. Lehet, hogy a statisztika adatbázis-része még nincs élesítve.
        </p>
      )}

      <p className="mb-3 text-sm text-ink-soft">{period.label}</p>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        <StatTile label="Látogatók" value={fmtNum(t.visitors)} now={t.visitors} prev={pt.visitors} />
        <StatTile label="Látogatások" value={fmtNum(t.sessions)} now={t.sessions} prev={pt.sessions} />
        <StatTile label="Oldalmegtekintések" value={fmtNum(t.views)} now={t.views} prev={pt.views} />
        <StatTile label="Oldal / látogatás" value={t.pages_per_session?.toLocaleString("hu-HU") ?? "–"} now={t.pages_per_session} prev={pt.pages_per_session} />
        <StatTile label="Átlagos idő egy oldalon" value={fmtDuration(t.avg_s)} now={t.avg_s} prev={pt.avg_s} />
        <StatTile label="Visszafordulás" value={t.bounce == null ? "–" : `${t.bounce.toLocaleString("hu-HU")}%`} now={t.bounce} prev={pt.bounce} upGood={false} hint="egy oldal után távozott" />
      </div>

      <Panel title="Napról napra" className="mt-6">
        <TrendChart
          points={points}
          metrics={[
            { key: "visitors", label: "Látogatók" },
            { key: "sessions", label: "Látogatások" },
            { key: "views", label: "Oldalmegtekintések" },
          ]}
        />
      </Panel>

      <Panel
        title="Eredmények"
        className="mt-6"
        note="Az adatbázisból: ebben az időszakban történt feliratkozások, kérések és jegyvásárlások. Az arány a látogatókhoz viszonyít."
      >
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatTile label="Bevezető: megerősített feliratkozás" value={fmtNum(c.introConfirmed)} now={c.introConfirmed} prev={cp.introConfirmed} />
          <StatTile label="Bevezető: új feliratkozás" value={fmtNum(c.introNew)} now={c.introNew} prev={cp.introNew} hint={t.visitors ? `${((c.introNew / t.visitors) * 100).toFixed(1)}% a látogatókból` : undefined} />
          <StatTile label="Ászanaterv-kérés" value={fmtNum(c.plans)} now={c.plans} prev={cp.plans} />
          <StatTile label="Életmód-térkép eredmény" value={fmtNum(c.compass)} now={c.compass} prev={cp.compass} />
          <StatTile label="Eladott jegy (Meditációs Est, Tréning)" value={fmtNum(c.seats)} now={c.seats} prev={cp.seats} />
          <StatTile label="Jegybevétel" value={huf(c.revenue)} now={c.revenue} prev={cp.revenue} />
          <StatTile label="Kattintás a Skoolra" value={fmtNum(skool)} now={skool} prev={skoolPrev} />
          <StatTile label="Kiküldött levél" value={fmtNum(c.mails)} now={c.mails} prev={cp.mails} />
        </div>
      </Panel>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Legnézettebb oldalak" note="Kattints egy oldalra a részletekért.">
          <BarList
            limit={12}
            rows={now.pages.map((p) => ({
              key: p.path,
              label: p.path,
              n: p.views,
              note: p.avg_s ? fmtDuration(p.avg_s) : undefined,
              href: `${base()}/oldal${periodQuery(period, { p: p.path })}`,
            }))}
          />
        </Panel>
        <Panel title="Honnan érkeznek" note="A látogatások első oldala alapján.">
          <BarList rows={[...channels].sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ key: k, label: k, n }))} />
          <h4 className="mb-2 mt-6 text-xs uppercase tracking-[0.15em] text-ink-soft">Hivatkozó oldalak</h4>
          <BarList rows={now.referrers.filter((r) => r.k).map((r) => ({ key: r.k, label: r.k, n: r.n }))} empty="Még nem érkezett látogató más oldalról." />
        </Panel>
        <Panel title="Érkezési oldalak" note="Ezen az oldalon kezdték a látogatást.">
          <BarList rows={now.entries.map((r) => ({ key: r.k, label: r.k, n: r.n, href: `${base()}/oldal${periodQuery(period, { p: r.k })}` }))} />
        </Panel>
        <Panel title="Kilépési oldalak" note="Ezen az oldalon fejezték be a látogatást.">
          <BarList rows={now.exits.map((r) => ({ key: r.k, label: r.k, n: r.n, href: `${base()}/oldal${periodQuery(period, { p: r.k })}` }))} />
        </Panel>
        <Panel
          title="Kampányok"
          note={
            <>
              A linkekhez adott utm_source, utm_medium és utm_campaign paraméterek szerint (például{" "}
              <code className="text-[11px]">{site}/?utm_source=instagram&utm_campaign=december</code>). A Facebook és a Google hirdetési
              kattintásai paraméter nélkül is felismerhetők.
            </>
          }
        >
          {now.campaigns.length ? (
            <table className="w-full text-sm">
              <thead className="text-left text-xs text-ink-soft">
                <tr>
                  <th className="py-1 font-normal">Forrás</th>
                  <th className="py-1 font-normal">Csatorna</th>
                  <th className="py-1 font-normal">Kampány</th>
                  <th className="py-1 text-right font-normal">Látogatás</th>
                </tr>
              </thead>
              <tbody>
                {now.campaigns.map((x) => (
                  <tr key={`${x.source}|${x.medium}|${x.campaign}`} className="border-t border-line">
                    <td className="py-1.5">{x.source || "–"}</td>
                    <td className="py-1.5">{x.medium || "–"}</td>
                    <td className="py-1.5">{x.campaign || "–"}</td>
                    <td className="py-1.5 text-right tabular-nums">{fmtNum(x.n)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-sm text-ink-soft">Ebben az időszakban nem érkezett látogató kampánylinkről.</p>
          )}
        </Panel>
        <Panel title="Eszközök és országok" note="A látogatások szerint.">
          <BarList rows={now.devices.map((r) => ({ key: r.k, label: DEVICE[r.k] ?? r.k, n: r.n }))} />
          <h4 className="mb-2 mt-6 text-xs uppercase tracking-[0.15em] text-ink-soft">Országok</h4>
          <BarList limit={6} rows={now.countries.map((r) => ({ key: r.k, label: countryName(r.k), n: r.n }))} />
        </Panel>
        <Panel title="Böngészők">
          <BarList limit={6} rows={now.browsers.map((r) => ({ key: r.k, label: r.k || "Ismeretlen", n: r.n }))} />
        </Panel>
        <Panel title="Operációs rendszerek">
          <BarList limit={6} rows={now.os.map((r) => ({ key: r.k, label: r.k || "Ismeretlen", n: r.n }))} />
        </Panel>
      </div>

      <Panel title="Mikor jönnek" className="mt-6" note="Oldalmegtekintések a hét napjai és az órák szerint, budapesti idő szerint.">
        <HeatMap cells={now.heat} />
      </Panel>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Kattintások és események" note="Gombok, űrlapok, letöltések és a kilépési ablak. A számok mellett az egyedi látogatók száma.">
          <BarList
            limit={12}
            rows={now.events
              .filter((e) => !["kimeno", "kereses", "404"].includes(e.name))
              .map((e) => ({ key: e.name, label: eventLabel(e.name), n: e.n, note: `${fmtNum(e.visitors)} látogató` }))}
            empty="Ebben az időszakban nem volt mért kattintás."
          />
        </Panel>
        <Panel title="Kimenő linkek" note="Melyik külső oldalra kattintottak tovább.">
          <BarList limit={12} rows={outbound.map((o) => ({ key: o.k, label: o.k, n: o.n }))} empty="Ebben az időszakban nem kattintottak külső linkre." />
        </Panel>
        <Panel title="Keresések a Tudástárban" note="Mit kerestek a fejléc keresőjében.">
          <BarList limit={15} rows={labelsOf(now, "kereses").map((o) => ({ key: o.k, label: o.k, n: o.n }))} empty="Ebben az időszakban nem kerestek." />
        </Panel>
        <Panel title="Nem létező oldalak (404)" note="Ezekre a címekre érkeztek, de nincs ilyen oldal. Érdemes átirányítást beállítani.">
          <BarList limit={15} rows={now.not_found.map((o) => ({ key: o.k, label: o.k, n: o.n }))} empty="Ebben az időszakban nem volt hibás cím." />
        </Panel>
      </div>

      <Panel
        title="A weboldal sebessége"
        className="mt-6"
        note="A valódi látogatók böngészőjében mérve (Core Web Vitals). Az érték a 75. percentilis: a látogatások háromnegyedénél ennyi vagy jobb."
      >
        {now.vitals.length ? (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(VITAL).map(([k, v]) => {
              const m = now.vitals.find((x) => x.k === k);
              if (!m) return null;
              const val = m.p75;
              const status = val <= v.good ? "jó" : val <= v.poor ? "javítandó" : "gyenge";
              return (
                <li key={k} className="rounded-lg border border-line p-4">
                  <p className="text-xs text-ink-soft">{v.name}</p>
                  <p className="mt-1 text-xl font-semibold text-forest">
                    {v.unit === "cls" ? (val / 1000).toFixed(3) : `${fmtNum(Math.round(val))} ms`}
                  </p>
                  <p className={`mt-1 text-xs ${status === "jó" ? "text-moss" : "text-alert"}`}>
                    <span aria-hidden>{status === "jó" ? "●" : "▲"}</span> {status} · {fmtNum(m.n)} mérés
                  </p>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-sm text-ink-soft">Még nincs mérés.</p>
        )}
      </Panel>

      <p className="mt-10 text-xs leading-relaxed text-ink-soft">
        A saját látogatásaid kihagyásához nyisd meg egyszer a weboldalt ezzel a címmel minden eszközödön:{" "}
        <a href={`${site}/?ne-merj=1`} className="text-forest underline decoration-gold/50 underline-offset-4">
          {site}/?ne-merj=1
        </a>{" "}
        (visszakapcsolás: <code>?ne-merj=0</code>). A blog és a levelek részletei a fenti{" "}
        <a href={`${base()}/blog${q}`} className="text-forest underline">Blog</a> és{" "}
        <a href={`${base()}/levelek${q}`} className="text-forest underline">Levelek</a> fülön.
      </p>
    </div>
  );
}
