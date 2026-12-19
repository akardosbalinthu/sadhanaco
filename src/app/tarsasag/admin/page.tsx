import { allRows } from "@/lib/all-rows";
import Link from "next/link";
import { BookOpen, CalendarDays, Mail, Ticket } from "lucide-react";
import { fetchIntroDaily, fetchWaitlist, fmtDateTime, huf, introDailyFromLive, requireAdmin } from "@/lib/admin";
import {
  GRAIN_LABEL,
  RANGES,
  bucketize,
  dayKey,
  grainFor,
  num,
  parseRange,
  pctDelta,
  pctText,
  ratio,
  topSources,
  windows,
  within,
} from "@/lib/admin-metrics";
import { INTRO_LETTERS } from "@/lib/intro-letters";
import { tp } from "@/lib/site";
import { markNotificationRead } from "./actions";
import { BarChart, HBars, Kpi, Meter, Panel } from "./charts";
import { siteStats } from "./statisztika/data";
import { Empty, Flash, H2, one, smallButton, type SP } from "./ui";

export const dynamic = "force-dynamic";

const NOTE_LABEL: Record<string, string> = {
  chargeback: "Visszaterhelés (chargeback)",
  kind_message_followup: "Kedves Üzenet: utánkövetés kell (megszűnt)",
  overbooking: "Túlfoglalás egy élő eseményen",
  payment_failed: "Sikertelen terhelés",
  // A megszűnt programrészek régi értesítései: már csak kipipálni kell őket.
  progression_request: "Továbblépési kérés (megszűnt)",
  application: "Jelentkezés (megszűnt program)",
  consultation_booked: "Konzultáció lefoglalva (megszűnt program)",
  weekly_report: "Heti beszámoló (megszűnt program)",
  business_inquiry: "Céges ajánlatkérés a Tréningre",
};

const KIND_LABEL: Record<string, string> = { nyilt_est: "Meditációs Est", kepzes: "Tréning" };
const LIVE_KINDS = ["nyilt_est", "kepzes"] as const;

type Reg = {
  id: string;
  event_id: string;
  seats: number;
  price_huf: number;
  created_at: string;
  guest_name: string | null;
  guest_email: string | null;
  events: { kind: string; title: string; starts_at: string } | null;
};

export default async function AdminHome({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const range = parseRange(one(sp.idoszak));
  const { supabase } = await requireAdmin();
  const now = Date.now();
  const nowIso = new Date(now).toISOString();
  const w = windows(range, now);
  const iso = (t: number) => new Date(t).toISOString();
  const statsFrom = Number.isFinite(w.from) ? iso(w.from) : "2026-01-01T00:00:00Z";

  // Minden adat egyetlen párhuzamos körben (nincs vízesés).
  const [notesRes, upcomingRes, regsRes, subsRes, sendsRes, blogRes, waitlist, daily, visitsCur, visitsPrev, tools] = await Promise.all([
    supabase.from("admin_notifications").select("*").is("read_at", null).order("created_at", { ascending: false }).limit(20),
    supabase
      .from("events")
      .select("id, kind, title, starts_at, capacity, is_published, is_online, location")
      .in("kind", [...LIVE_KINDS])
      .is("cancelled_at", null)
      .gte("starts_at", nowIso)
      .order("starts_at")
      .limit(6),
    supabase
      .from("event_registrations")
      .select("id, event_id, seats, price_huf, created_at, guest_name, guest_email, events!inner(kind, title, starts_at)")
      .eq("status", "confirmed")
      .in("events.kind", [...LIVE_KINDS])
      .order("created_at", { ascending: false })
      .limit(1000),
    allRows((a, b) =>
      supabase
        .from("intro_subscribers")
        .select("id, first_name, source, created_at, confirmed_at, unsubscribed_at")
        .order("created_at", { ascending: false })
        .order("id")
        .range(a, b),
    ),
    allRows((a, b) => supabase.from("intro_sends").select("step, sent_at").order("sent_at", { ascending: false }).order("id").range(a, b)),
    supabase.from("blog_posts").select("id, status, published_at").limit(1000),
    fetchWaitlist(supabase),
    fetchIntroDaily(supabase),
    siteStats(supabase, statsFrom, iso(now + 60_000)),
    w.prevFrom == null ? Promise.resolve(null) : siteStats(supabase, iso(w.prevFrom), iso(w.prevTo!)),
    freeToolsFunnel(supabase),
  ]);
  for (const r of [notesRes, upcomingRes, regsRes, subsRes, sendsRes, blogRes]) {
    if (r.error) throw new Error(`Az áttekintő adatai nem tölthetők be: ${r.error.message}`);
  }

  const notes = notesRes.data ?? [];
  const upcoming = upcomingRes.data ?? [];
  const regs = (regsRes.data ?? []) as unknown as Reg[];
  const subs = subsRes.data ?? [];
  const sends = sendsRes.data ?? [];
  const posts = blogRes.data ?? [];
  // A feliratkozói számok a név nélküli napi összesítőből jönnek (a 30 napos törlés után is pontosak).
  const introDaily = daily ?? introDailyFromLive(subs);

  const cur = <T,>(rows: T[], at: (r: T) => string | null) => rows.filter((r) => within(at(r), w.from, w.to));
  const prev = <T,>(rows: T[], at: (r: T) => string | null) =>
    w.prevFrom == null ? null : rows.filter((r) => within(at(r), w.prevFrom!, w.prevTo!));
  const sum = <T,>(rows: T[] | null, f: (r: T) => number) => (rows == null ? null : rows.reduce((n, r) => n + f(r), 0));

  // A napi összesítő napjai: a jelenlegi időszak a mai nappal bezárólag visszafelé, ugyanannyi naptári nap, mint a diagramon.
  const dayFrom = Number.isFinite(w.from) ? dayKey(w.from) : "";
  const today = dayKey(now);
  const daysCur = introDaily.filter((d) => d.day > dayFrom && d.day <= today);
  const daysPrev = w.prevFrom == null ? null : introDaily.filter((d) => d.day > dayKey(w.prevFrom!) && d.day <= dayFrom);

  // --- 1. szint: kulcsmutatók --------------------------------------------------
  const regsCur = cur(regs, (r) => r.created_at);
  const regsPrev = prev(regs, (r) => r.created_at);
  const seatsCur = sum(regsCur, (r) => r.seats ?? 1)!;
  const seatsPrev = sum(regsPrev, (r) => r.seats ?? 1);
  const revCur = sum(regsCur, (r) => r.price_huf)!;
  const revPrev = sum(regsPrev, (r) => r.price_huf);

  const signupsCur = sum(daysCur, (d) => d.signups)!;
  const signupsPrev = sum(daysPrev, (d) => d.signups);
  const confCur = sum(daysCur, (d) => d.confirmations)!;
  const confPrev = sum(daysPrev, (d) => d.confirmations);
  const unsubCur = sum(daysCur, (d) => d.unsubscribes)!;

  const visitors = visitsCur.stats.totals.visitors;
  const visitorsPrev = visitsPrev ? visitsPrev.stats.totals.visitors : null;

  const waitActive = waitlist.filter((x) => x.confirmed_at && !x.unsubscribed_at);
  const waitNewCur = cur(waitlist, (x) => x.confirmed_at).length;
  const waitNewPrev = prev(waitlist, (x) => x.confirmed_at)?.length ?? null;

  const cmp = range.compareLabel;

  // --- 2. szint: trendek és tölcsér ---------------------------------------------
  const grain = grainFor(range);
  const seatBuckets = bucketize(regs.map((r) => ({ at: r.created_at, value: r.seats ?? 1 })), range, now);
  const subBuckets = bucketize(introDaily.map((d) => ({ at: `${d.day}T12:00:00Z`, value: d.signups })), range, now);

  const seatsByEvent = new Map<string, number>();
  for (const r of regs) seatsByEvent.set(r.event_id, (seatsByEvent.get(r.event_id) ?? 0) + (r.seats ?? 1));

  const lastStep = INTRO_LETTERS.length;
  const finishedCur = cur(sends, (s) => s.sent_at).filter((s) => s.step === lastStep).length;
  const funnel = [
    { label: "Feliratkozott", value: signupsCur },
    { label: "Megerősítette a címét", value: confCur },
    { label: `Megkapta az utolsó (${lastStep}.) levelet`, value: finishedCur },
  ];
  const sources = topSources(daysCur.flatMap((d) => Array<string | null>(d.signups).fill(d.source || null))).map((s) => ({
    ...s,
    href: tp(`/admin/bevezeto?forras=${encodeURIComponent(s.label)}#feliratkozok`),
  }));

  // --- 3. szint: legutóbbi tevékenység (drill-down linkekkel) -----------------------
  type Activity = { at: string; icon: "ticket" | "mail"; text: string; detail: string; href: string };
  const activity: Activity[] = [
    ...regs.slice(0, 12).map(
      (r): Activity => ({
        at: r.created_at,
        icon: "ticket",
        text: r.guest_name ?? r.guest_email ?? "Névtelen jelentkező",
        detail: `${r.seats === 2 ? "2 jegy" : "1 jegy"} · ${r.events ? `${KIND_LABEL[r.events.kind] ?? r.events.title}, ${fmtDateTime(r.events.starts_at)}` : "élő esemény"}`,
        href: tp(`/admin/esemenyek?esemeny=${r.event_id}&jelentkezo=${r.id}`),
      }),
    ),
    ...subs.slice(0, 12).map(
      (s): Activity => ({
        at: s.created_at,
        icon: "mail",
        text: s.first_name,
        detail: s.confirmed_at ? "feliratkozott a bevezetőre" : "feliratkozott, megerősítésre vár",
        href: tp(`/admin/bevezeto?feliratkozo=${s.id}`),
      }),
    ),
  ]
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 10);

  // Az eszközökből érkezett megerősített feliratkozók (minden idők), szintén az összesítőből.
  const confirmedFrom = (prefix: string) => introDaily.filter((d) => d.source.startsWith(prefix)).reduce((n, d) => n + d.confirmations, 0);
  const toolRows = tools.rows.map((r) => ({ ...r, confirmed: confirmedFrom(r.prefix) }));

  const published = posts.filter((p) => p.status === "published");
  const drafts = posts.filter((p) => p.status === "draft");
  const publishedCur = cur(published, (p) => p.published_at).length;

  return (
    <div className="space-y-8">
      <Flash sp={sp} />

      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-forest">Áttekintés</h1>
          <p className="mt-1 text-xs text-ink-soft">Frissítve: {fmtDateTime(nowIso)} · Budapest-idő szerint</p>
        </div>
        <nav aria-label="Időszak" className="inline-flex rounded-lg border border-line bg-paper-deep/60 p-0.5 text-sm">
          {RANGES.map((r) => {
            const active = r.key === range.key;
            return (
              <Link
                key={r.key}
                href={tp(`/admin?idoszak=${r.key}`)}
                aria-current={active ? "page" : undefined}
                scroll={false}
                className={`rounded-md px-3 py-1.5 transition-colors duration-300 ${active ? "bg-paper text-forest shadow-sm" : "text-ink-soft hover:text-gold-ink"}`}
              >
                {r.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {notes.length > 0 && (
        <section aria-labelledby="teendok" className="rounded-lg border border-gold/50 bg-gold-soft/20 p-5">
          <h2 id="teendok" className="font-serif text-xl text-forest">
            Teendők <span className="text-sm text-ink-soft">({num(notes.length)})</span>
          </h2>
          <ul className="mt-4 divide-y divide-line/70">
            {notes.map((n) => (
              <li key={n.id} className="flex flex-wrap items-start justify-between gap-4 py-3">
                <details className="min-w-0 flex-1">
                  <summary className="cursor-pointer text-sm text-forest">
                    {NOTE_LABEL[n.kind] ?? n.kind}
                    <span className="ml-2 text-xs text-ink-soft">{fmtDateTime(n.created_at)}</span>
                  </summary>
                  <pre className="mt-2 whitespace-pre-wrap break-all font-sans text-xs text-ink-soft">
                    {JSON.stringify(n.payload, null, 1).replace(/[{}"]/g, "").trim()}
                  </pre>
                </details>
                <form action={markNotificationRead}>
                  <input type="hidden" name="id" value={n.id} />
                  <button className={smallButton}>Rendben</button>
                </form>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 1. szint: kulcsmutatók */}
      <section aria-label="Kulcsmutatók" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Kpi
          label="Látogatók"
          value={visitsCur.failed ? "–" : num(visitors)}
          delta={visitsCur.failed ? null : pctDelta(visitors, visitorsPrev)}
          compareLabel={cmp}
          hint={visitsCur.failed ? "a látogatottsági adat most nem érhető el" : `${num(visitsCur.stats.totals.views)} oldalmegtekintés`}
          href={tp(`/admin/statisztika?n=${range.days ?? 365}`)}
        />
        <Kpi
          label="Eladott jegyek"
          value={num(seatsCur)}
          delta={pctDelta(seatsCur, seatsPrev)}
          compareLabel={cmp}
          hint={`${num(regsCur.length)} fizetett jelentkezés · Meditációs Estek és Tréningek`}
          href={tp("/admin/esemenyek")}
        />
        <Kpi
          label="Jegybevétel"
          value={huf(revCur)}
          delta={pctDelta(revCur, revPrev)}
          compareLabel={cmp}
          hint={seatsCur ? `átlagosan ${huf(revCur / seatsCur)} / jegy` : "Stripe-on fizetett jegyekből"}
        />
        <Kpi
          label="Új bevezető-feliratkozók"
          value={num(signupsCur)}
          delta={pctDelta(signupsCur, signupsPrev)}
          compareLabel={cmp}
          hint={visitors && !visitsCur.failed ? `${pctText(ratio(signupsCur, visitors))} a látogatókból` : undefined}
          href={tp("/admin/bevezeto")}
        />
        <Kpi
          label="Megerősített feliratkozás"
          value={num(confCur)}
          delta={pctDelta(confCur, confPrev)}
          compareLabel={cmp}
          hint={`${num(unsubCur)} leiratkozás az időszakban`}
          href={tp("/admin/bevezeto")}
        />
        <Kpi
          label="Értesítési lista"
          value={num(waitActive.length)}
          delta={pctDelta(waitNewCur, waitNewPrev)}
          compareLabel={cmp ? `új feliratkozó ${cmp}` : ""}
          hint={`${num(waitNewCur)} új megerősített cím az időszakban · Meditációs Estek`}
          href={tp("/admin/esemenyek#ertesitesi-lista")}
        />
      </section>
      {!daily && (
        <p className="text-xs text-alert">
          A bevezető napi összesítője még nincs az adatbázisban: a feliratkozói számok most az élő táblából jönnek, ezért a 30 napnál
          régebbi, már törölt feliratkozók hiányoznak belőlük.
        </p>
      )}

      {/* 2. szint: trendek */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Eladott jegyek" sub={`Meditációs Estek és Tréningek, fizetéskor rögzítve · ${GRAIN_LABEL[grain]}`}>
          <BarChart buckets={seatBuckets} label="Eladott jegyek" unit="jegy" empty="Ebben az időszakban nem volt jegyvásárlás." />
        </Panel>
        <Panel title="Új bevezető-feliratkozók" sub={`Ingyenes e-mailes bevezető · ${GRAIN_LABEL[grain]}`}>
          <BarChart buckets={subBuckets} label="Új feliratkozók" unit="fő" empty="Ebben az időszakban nem volt új feliratkozó." />
        </Panel>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title="Közelgő élő események"
          sub="Telítettség a fizetett jegyek alapján"
          action={
            <Link href={tp("/admin/esemenyek")} className="text-sm text-forest underline decoration-gold/60 underline-offset-4 hover:text-gold-ink">
              Összes esemény
            </Link>
          }
        >
          {upcoming.length === 0 ? (
            <Empty>
              Nincs kiírt esemény.{" "}
              <Link href={tp("/admin/esemenyek")} className="text-forest underline decoration-gold/60 underline-offset-4">
                Új esemény
              </Link>
            </Empty>
          ) : (
            <ul className="divide-y divide-line/70">
              {upcoming.map((e) => (
                <li key={e.id}>
                  <Link
                    href={tp(`/admin/esemenyek?esemeny=${e.id}`)}
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 transition-colors duration-300 hover:text-gold-ink"
                  >
                    <span className="flex items-center gap-2.5">
                      <CalendarDays aria-hidden className="h-4 w-4 shrink-0 text-gold-ink" />
                      <span>
                        <span className="block text-sm text-forest">
                          {KIND_LABEL[e.kind] ?? e.title} · {fmtDateTime(e.starts_at)}
                        </span>
                        <span className="block text-xs text-ink-soft">
                          {e.is_online ? "online" : (e.location ?? "helyszín nincs megadva")}
                          {!e.is_published && " · piszkozat"}
                        </span>
                      </span>
                    </span>
                    <Meter used={seatsByEvent.get(e.id) ?? 0} capacity={e.capacity} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Bevezető tölcsér" sub={`Az időszak eseményei (${range.label.toLowerCase()})`}>
          {signupsCur === 0 && confCur === 0 && finishedCur === 0 ? (
            <Empty>Ebben az időszakban nem volt feliratkozás.</Empty>
          ) : (
            <>
              <HBars items={funnel} funnel />
              <p className="mt-4 text-xs text-ink-soft">
                Napi összesítés, név nélkül: egy-egy lépés az időszakban történt, ezért a hónap végén feliratkozó a következő
                időszakban erősítheti meg a címét. A levelenkénti megnyitás és kattintás a Bevezető oldalon látható.
              </p>
            </>
          )}
        </Panel>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Honnan iratkoznak fel?" sub="Bevezető-feliratkozások oldalanként, az időszakban">
          {sources.length === 0 ? <Empty>Ebben az időszakban nem volt új feliratkozó.</Empty> : <HBars items={sources} />}
        </Panel>

        <Panel title="Legutóbbi tevékenység" sub="Jegyvásárlások és feliratkozások, a legfrissebb elöl">
          {activity.length === 0 ? (
            <Empty>Még nincs tevékenység.</Empty>
          ) : (
            <ul className="divide-y divide-line/70 text-sm">
              {activity.map((a) => {
                const Icon = a.icon === "ticket" ? Ticket : Mail;
                return (
                  <li key={`${a.icon}-${a.href}`}>
                    <Link href={a.href} scroll={false} className="flex items-center gap-3 py-2.5 transition-colors duration-300 hover:text-gold-ink">
                      <Icon aria-hidden className="h-4 w-4 shrink-0 text-gold-ink" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-forest">{a.text}</span>
                        <span className="block truncate text-xs text-ink-soft">{a.detail}</span>
                      </span>
                      <span className="shrink-0 text-xs text-ink-soft">{fmtDateTime(a.at)}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>
      </div>

      <section className="rounded-lg border border-line bg-paper p-5">
        <H2>Ingyenes eszközök</H2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft">
          Kik kérték e-mailben az eredményt vagy a tervet, és közülük hányan iratkoztak fel a bevezetőre. A kitöltések számát (akik
          nem kértek levelet) a látogatottságmérő eseményei mutatják: terkep-kitoltes, terkep-visszameres, tervezo-kitoltes.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-[0.1em] text-ink-soft">
                <th className="py-2 pr-4 font-normal">Eszköz</th>
                <th className="py-2 pr-4 text-right font-normal">Levelet kért (30 nap)</th>
                <th className="py-2 pr-4 text-right font-normal">Összesen</th>
                <th className="py-2 pr-4 text-right font-normal">Bevezetőt is kért</th>
                <th className="py-2 text-right font-normal">Megerősített feliratkozó</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {toolRows.map((r) => (
                <tr key={r.name} className="border-b border-line/60">
                  <td className="py-2 pr-4">
                    <Link href={tp(r.href)} className="text-forest hover:text-gold-ink">
                      {r.name}
                    </Link>
                  </td>
                  <td className="py-2 pr-4 text-right">{r.recent ?? "nincs adat"}</td>
                  <td className="py-2 pr-4 text-right">{r.total ?? "nincs adat"}</td>
                  <td className="py-2 pr-4 text-right">{r.intro ?? "nincs adat"}</td>
                  <td className="py-2 text-right">{r.confirmed ?? "nincs adat"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {tools.reminders && (
          <p className="mt-3 text-sm text-ink-soft">
            Életmód-térkép, négyhetes emlékeztető: {tools.reminders.waiting} vár kiküldésre, {tools.reminders.sent} már kiment.
          </p>
        )}
        {tools.missing && (
          <p className="mt-3 text-sm text-alert">Az adatbázisban még nincs meg minden tábla (ahol nincs adat, ott a tábla még hiányzik).</p>
        )}
      </section>

      <Link
        href={tp("/admin/blog")}
        className="flex flex-wrap items-center gap-x-6 gap-y-1 rounded-lg border border-line px-5 py-4 text-sm transition-colors duration-300 hover:border-gold"
      >
        <BookOpen aria-hidden className="h-4 w-4 text-gold-ink" />
        <span className="text-forest">Blog</span>
        <span className="text-ink-soft">
          <span className="text-forest tabular-nums">{num(published.length)}</span> közzétett írás
        </span>
        <span className="text-ink-soft">
          <span className="text-forest tabular-nums">{num(drafts.length)}</span> piszkozat
        </span>
        <span className="text-ink-soft">
          <span className="text-forest tabular-nums">{num(publishedCur)}</span> új az időszakban
        </span>
      </Link>
    </div>
  );
}

type Admin = Awaited<ReturnType<typeof requireAdmin>>["supabase"];

/** Az ingyenes eszközök kérései a meglévő táblákból (a feliratkozói oldal az összesítőből jön); ha egy tábla még nincs élesítve, „nincs adat” jelenik meg. */
async function freeToolsFunnel(supabase: Admin) {
  const since = new Date(Date.now() - 30 * 86_400_000).toISOString();
  const [compass, plans] = await Promise.all([
    allRows((a, b) => supabase.from("compass_requests").select("created_at, intro_requested, remind_code, reminder_sent_at").order("created_at").order("email").range(a, b)),
    allRows((a, b) => supabase.from("asana_plan_requests").select("created_at, intro_requested").order("created_at").order("email").range(a, b)),
  ]);
  const summarize = (rows: { created_at: string; intro_requested: boolean }[] | null) =>
    rows
      ? { total: rows.length, recent: rows.filter((r) => r.created_at >= since).length, intro: rows.filter((r) => r.intro_requested).length }
      : { total: null, recent: null, intro: null };
  return {
    rows: [
      { name: "Életmód-térkép", href: "/admin/terkep", ...summarize(compass.data), prefix: "/eletmod-terkep" },
      { name: "Ászana-gyakorlástervező", href: "/admin/tervezo", ...summarize(plans.data), prefix: "/asanak/tervezo" },
    ],
    reminders: compass.data
      ? { waiting: compass.data.filter((r) => r.remind_code).length, sent: compass.data.filter((r) => r.reminder_sent_at).length }
      : null,
    missing: Boolean(compass.error || plans.error),
  };
}
