import Link from "next/link";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { tp } from "@/lib/site";
import { GildedCard } from "@/components/ornaments";
import { markNotificationRead } from "./actions";
import { Empty, Flash, H2, smallButton, type SP } from "./ui";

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
  business_inquiry: "Céges ajánlatkérés a tréningre",
};

export default async function AdminHome({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const nowIso = new Date().toISOString();
  const [{ data: notes }, { data: nextEvents }, { count: published }, { count: drafts }, { data: recent }] = await Promise.all([
    supabase.from("admin_notifications").select("*").is("read_at", null).order("created_at", { ascending: false }).limit(20),
    supabase
      .from("events")
      .select("id, kind, title, starts_at, capacity, is_published")
      .in("kind", ["nyilt_est", "kepzes"])
      .is("cancelled_at", null)
      .gte("starts_at", nowIso)
      .order("starts_at")
      .limit(20),
    supabase.from("blog_posts").select("id", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("blog_posts").select("id", { count: "exact", head: true }).eq("status", "draft"),
    supabase
      .from("event_registrations")
      .select("id, event_id, guest_name, guest_email, seats, created_at, events(title, starts_at)")
      .eq("status", "confirmed")
      .order("created_at", { ascending: false })
      .limit(8),
  ]);
  const next = nextEvents?.find((e) => e.kind === "nyilt_est");
  const nextTraining = nextEvents?.find((e) => e.kind === "kepzes");
  const nextIds = [next?.id, nextTraining?.id].filter((x): x is string => !!x);
  const { data: nextRegs } = nextIds.length
    ? await supabase.from("event_registrations").select("event_id, seats").in("event_id", nextIds).eq("status", "confirmed")
    : { data: [] as { event_id: string; seats: number | null }[] };
  const seatsOf = (id?: string) => (nextRegs ?? []).filter((r) => r.event_id === id).reduce((n, r) => n + (r.seats ?? 1), 0);
  const nextSeats = seatsOf(next?.id);

  const tools = await freeToolsFunnel(supabase);
  const weekFrom = new Date(Date.now() - 7 * 86_400_000).toISOString();
  const [weekStats, mailsWeek] = await Promise.all([
    supabase.rpc("admin_site_stats", { p_from: weekFrom, p_to: new Date(Date.now() + 60_000).toISOString() }),
    supabase.from("email_log").select("id", { count: "exact", head: true }).gte("sent_at", weekFrom),
  ]);
  const week = weekStats.error ? null : ((weekStats.data as unknown as { totals: { visitors: number; views: number } } | null)?.totals ?? null);
  const mails7 = mailsWeek.error ? null : mailsWeek.count;
  const cardLink = "mt-4 inline-block text-sm text-forest underline decoration-gold/60 underline-offset-4 hover:text-gold-ink";

  return (
    <div className="space-y-14">
      <Flash sp={sp} />

      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <GildedCard>
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Következő tréning</p>
          {nextTraining ? (
            <>
              <p className="mt-3 font-serif text-2xl text-forest">{nextTraining.title}</p>
              <p className="mt-1 text-sm text-ink-soft">
                {fmtDateTime(nextTraining.starts_at)} · {seatsOf(nextTraining.id)}/{nextTraining.capacity ?? "korlátlan"} hely foglalt
                {nextTraining.is_published ? "" : " · még piszkozat"}
              </p>
              <Link href={tp(`/admin/esemenyek?esemeny=${nextTraining.id}`)} className={cardLink}>
                Jelentkezők
              </Link>
            </>
          ) : (
            <>
              <p className="mt-3 text-sm text-ink-soft">Nincs kiírt tréning.</p>
              <Link href={tp("/admin/esemenyek")} className={cardLink}>
                Új tréning
              </Link>
            </>
          )}
        </GildedCard>
        <GildedCard>
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Következő Meditációs Est</p>
          {next ? (
            <>
              <p className="mt-3 font-serif text-2xl text-forest">{fmtDateTime(next.starts_at)}</p>
              <p className="mt-1 text-sm text-ink-soft">
                {nextSeats}/{next.capacity ?? "korlátlan"} hely foglalt{next.is_published ? "" : " · még piszkozat"}
              </p>
              <Link href={tp(`/admin/esemenyek?esemeny=${next.id}`)} className={cardLink}>
                Jelentkezők
              </Link>
            </>
          ) : (
            <>
              <p className="mt-3 text-sm text-ink-soft">Nincs kiírt est.</p>
              <Link href={tp("/admin/esemenyek")} className={cardLink}>
                Új Meditációs Est
              </Link>
            </>
          )}
        </GildedCard>
        <GildedCard>
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Az elmúlt 7 nap</p>
          <p className="mt-3 font-serif text-3xl text-forest">{week ? week.visitors.toLocaleString("hu-HU") : "–"}</p>
          <p className="mt-1 text-sm text-ink-soft">
            látogató · {week ? week.views.toLocaleString("hu-HU") : "–"} oldalmegtekintés · {mails7 ?? "–"} kiküldött levél
          </p>
          <Link href={tp("/admin/statisztika?n=7")} className={cardLink}>
            Statisztika
          </Link>
        </GildedCard>
        <GildedCard>
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Blog</p>
          <p className="mt-3 font-serif text-3xl text-forest">{published ?? 0}</p>
          <p className="mt-1 text-sm text-ink-soft">közzétett írás · {drafts ?? 0} piszkozat</p>
          <Link href={tp("/admin/blog")} className={cardLink}>
            Írások
          </Link>
        </GildedCard>
      </section>

      <section>
        <H2>Ingyenes eszközök</H2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft">
          Kik kérték e-mailben az eredményt vagy a tervet, és közülük hányan iratkoztak fel a bevezetőre. A kitöltések számát (akik
          nem kértek levelet) a látogatottságmérő eseményei mutatják: terkep-kitoltes, terkep-visszameres, tervezo-kitoltes.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-ink-soft">
                <th className="py-2 pr-4 font-normal">Eszköz</th>
                <th className="py-2 pr-4 font-normal">Levelet kért (30 nap)</th>
                <th className="py-2 pr-4 font-normal">Összesen</th>
                <th className="py-2 pr-4 font-normal">Bevezetőt is kért</th>
                <th className="py-2 font-normal">Megerősített feliratkozó</th>
              </tr>
            </thead>
            <tbody>
              {tools.rows.map((r) => (
                <tr key={r.name} className="border-b border-line/60">
                  <td className="py-2 pr-4">
                    <Link href={tp(r.href)} className="text-forest hover:text-gold-ink">
                      {r.name}
                    </Link>
                  </td>
                  <td className="py-2 pr-4">{r.recent ?? "nincs adat"}</td>
                  <td className="py-2 pr-4">{r.total ?? "nincs adat"}</td>
                  <td className="py-2 pr-4">{r.intro ?? "nincs adat"}</td>
                  <td className="py-2">{r.confirmed ?? "nincs adat"}</td>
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
        {tools.sources.length > 0 && (
          <p className="mt-3 text-sm text-ink-soft">
            A bevezető megerősített feliratkozói forrás szerint:{" "}
            {tools.sources.map(([src, n]) => `${src} ${n}`).join(" · ")}
          </p>
        )}
        {tools.missing && (
          <p className="mt-3 text-sm text-alert">Az adatbázisban még nincs meg minden tábla (ahol nincs adat, ott a tábla még hiányzik).</p>
        )}
      </section>

      <section>
        <H2>Legutóbbi jelentkezések</H2>
        {(recent ?? []).length === 0 ? (
          <Empty>Még nincs fizetett jelentkezés.</Empty>
        ) : (
          <ul className="mt-6 space-y-2 text-sm">
            {recent!.map((r) => {
              const ev = r.events as unknown as { title: string; starts_at: string } | null;
              return (
                <li key={r.id} className="flex flex-wrap gap-x-3 border-b border-line/60 pb-2">
                  <span className="w-40 text-ink-soft">{fmtDateTime(r.created_at)}</span>
                  <span className="text-forest">{r.guest_name ?? r.guest_email}</span>
                  {r.seats === 2 && <span className="text-ink-soft">2 jegy</span>}
                  <Link href={tp(`/admin/esemenyek?esemeny=${r.event_id}`)} className="ml-auto text-ink-soft hover:text-gold-ink">
                    {ev ? `${ev.title} · ${fmtDateTime(ev.starts_at)}` : "Esemény"}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section>
        <H2>Értesítések</H2>
        {(notes ?? []).length === 0 ? (
          <Empty>Nincs olvasatlan értesítés.</Empty>
        ) : (
          <ul className="mt-6 space-y-3">
            {notes!.map((n) => (
              <li key={n.id}>
                <GildedCard className="flex flex-wrap items-start justify-between gap-4 p-5">
                  <div>
                    <p className="text-sm text-forest">{NOTE_LABEL[n.kind] ?? n.kind}</p>
                    <p className="mt-1 text-xs text-ink-soft">{fmtDateTime(n.created_at)}</p>
                    <pre className="mt-2 whitespace-pre-wrap break-all font-sans text-xs text-ink-soft">
                      {JSON.stringify(n.payload, null, 1).replace(/[{}"]/g, "").trim()}
                    </pre>
                  </div>
                  <form action={markNotificationRead}>
                    <input type="hidden" name="id" value={n.id} />
                    <button className={smallButton}>Rendben</button>
                  </form>
                </GildedCard>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

type Admin = Awaited<ReturnType<typeof requireAdmin>>["supabase"];

/** Az ingyenes eszközök tölcsére a meglévő táblákból; ha egy tábla még nincs élesítve, „nincs adat” jelenik meg. */
async function freeToolsFunnel(supabase: Admin) {
  const since = new Date(Date.now() - 30 * 86_400_000).toISOString();
  const [compass, plans, subs] = await Promise.all([
    supabase.from("compass_requests").select("created_at, intro_requested, remind_code, reminder_sent_at").limit(10000),
    supabase.from("asana_plan_requests").select("created_at, intro_requested").limit(10000),
    supabase.from("intro_subscribers").select("source, confirmed_at").not("confirmed_at", "is", null).limit(20000),
  ]);
  const confirmedBy = new Map<string, number>();
  for (const r of subs.data ?? []) {
    const k = r.source ?? "ismeretlen";
    confirmedBy.set(k, (confirmedBy.get(k) ?? 0) + 1);
  }
  const summarize = (rows: { created_at: string; intro_requested: boolean }[] | null) =>
    rows
      ? { total: rows.length, recent: rows.filter((r) => r.created_at >= since).length, intro: rows.filter((r) => r.intro_requested).length }
      : { total: null, recent: null, intro: null };
  const sourceCount = (prefix: string) => (subs.data ? [...confirmedBy].filter(([k]) => k.startsWith(prefix)).reduce((n, [, v]) => n + v, 0) : null);
  return {
    rows: [
      { name: "Életmód-térkép", href: "/admin/terkep", ...summarize(compass.data), confirmed: sourceCount("/eletmod-terkep") },
      { name: "Ászana-gyakorlástervező", href: "/admin/tervezo", ...summarize(plans.data), confirmed: sourceCount("/asanak/tervezo") },
    ],
    reminders: compass.data
      ? { waiting: compass.data.filter((r) => r.remind_code).length, sent: compass.data.filter((r) => r.reminder_sent_at).length }
      : null,
    sources: [...confirmedBy].sort((a, b) => b[1] - a[1]),
    missing: Boolean(compass.error || plans.error || subs.error),
  };
}
