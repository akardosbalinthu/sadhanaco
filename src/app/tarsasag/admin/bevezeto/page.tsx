import { fmtDate, fmtDateTime, requireAdmin } from "@/lib/admin";
import { NOT_TRACKED, TRACKING_SINCE_LABEL, isEngagementTracked } from "@/lib/email-categories";
import { INTRO } from "@/lib/intro";
import { INTRO_LETTERS } from "@/lib/intro-letters";
import { Empty, H2 } from "../ui";

/**
 * Az ingyenes e-mailes bevezető admin nézete (2026. december 10.): feliratkozók, hol tartanak,
 * és levelenként a kézbesítés, megnyitás, kattintás (Resend webhook → intro_sends).
 */
export const dynamic = "force-dynamic";

type Sub = {
  id: string;
  first_name: string;
  email: string;
  source: string | null;
  created_at: string;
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
  clicked_at: string | null;
  skool_clicked_at: string | null;
  bounced_at: string | null;
  complained_at: string | null;
};

const pct = (n: number, of: number) => (of ? `${Math.round((n / of) * 100)}%` : "–");

/** Hol tart a feliratkozó (a levelek száma a megerősítéssel indul). */
function status(s: Sub, sentSteps: number): { label: string; tone: "muted" | "active" | "done" | "off" } {
  if (s.unsubscribed_at) return { label: `Leiratkozott (${fmtDate(s.unsubscribed_at)})`, tone: "off" };
  if (!s.confirmed_at) return { label: "Megerősítésre vár", tone: "muted" };
  if (s.next_step == null) return { label: `Befejezte (${INTRO.letters}/${INTRO.letters})`, tone: "done" };
  const got = Math.max(s.next_step - 1, sentSteps);
  return { label: `${got}/${INTRO.letters}. levélnél tart`, tone: "active" };
}

/** Rövid forrásnév a feliratkozás helyéből (pl. „/meditaciok#exit” → „Meditációk · kilépési ablak”). */
function sourceLabel(src: string | null) {
  if (!src) return "–";
  const [path, anchor] = src.split("#");
  const page =
    path === "/" ? "Főoldal" : path.startsWith("/asanak") ? "Ászanák" : path.startsWith("/meditaciok") ? "Meditációk" : path.startsWith("/legzestechnikak") ? "Légzéstechnikák" : path.startsWith("/mantrak") ? "Mantrák" : path.startsWith("/tudastar") ? "Tudástár" : path.startsWith("/ingyenes") ? "/ingyenes" : path.startsWith("/blog") ? "Blog" : path;
  const where = anchor === "exit" ? "kilépési ablak" : anchor === "bevezeto" ? "lábléc" : anchor === "fent" || anchor === "lent" ? "űrlap" : anchor ?? "";
  return where ? `${page} · ${where}` : page;
}

export default async function AdminIntro() {
  const { supabase } = await requireAdmin();
  const [{ data: subsData }, { data: sendsData }] = await Promise.all([
    supabase
      .from("intro_subscribers")
      .select("id, first_name, email, source, created_at, confirmed_at, next_step, next_send_at, unsubscribed_at")
      .order("created_at", { ascending: false }),
    supabase
      .from("intro_sends")
      .select("subscriber_id, step, sent_at, delivered_at, opened_at, clicked_at, skool_clicked_at, bounced_at, complained_at")
      .order("sent_at", { ascending: false })
      .limit(20000),
  ]);
  const subs = (subsData ?? []) as Sub[];
  const sends = (sendsData ?? []) as Send[];

  const confirmed = subs.filter((s) => s.confirmed_at);
  const active = confirmed.filter((s) => !s.unsubscribed_at && s.next_step != null);
  const done = confirmed.filter((s) => !s.unsubscribed_at && s.next_step == null);
  const unsub = subs.filter((s) => s.unsubscribed_at);
  const pending = subs.filter((s) => !s.confirmed_at && !s.unsubscribed_at);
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

  // Feliratkozónkénti adatok
  const bySub = new Map<string, Send[]>();
  for (const x of sends) if (x.subscriber_id) bySub.set(x.subscriber_id, [...(bySub.get(x.subscriber_id) ?? []), x]);

  const cards: [string, number | string][] = [
    ["Feliratkozott", subs.length],
    ["Megerősítette", confirmed.length],
    ["Folyamatban", active.length],
    ["Befejezte", done.length],
    ["Leiratkozott", unsub.length],
    ["Megerősítésre vár", pending.length],
    ["Megnyitási arány", totalTracked ? pct(totalOpened, totalTracked) : NOT_TRACKED],
    ["Kattintott a Skoolra", totalTracked ? skoolClickers.size : NOT_TRACKED],
  ];

  return (
    <div className="space-y-14">
      <section>
        <H2>{INTRO.name}: ingyenes bevezető</H2>
        <p className="mt-2 max-w-3xl text-sm text-ink-soft">
          {INTRO.letters} levél: üdvözlő levél a megerősítéskor, {INTRO.days} napig naponta egy lecke, a {INTRO.days + 1}. napon a továbblépő levél. A megnyitás és a kattintás a levélküldő (Resend) jelzéseiből
          jön, {TRACKING_SINCE_LABEL} óta: az arányok csak az azóta kiküldött, kézbesített leveleket számolják (a „mért” levelek). A megnyitás
          tájékoztató jellegű: egyes levelezők (például az Apple Mail) minden levelet automatikusan „megnyitnak”, mások a képek letiltásával
          elrejtik a megnyitást. A visszapattanás és a levélszemétnek jelölés leállítja a további leveleket.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {cards.map(([k, v]) => (
            <div key={k} className="rounded-lg bg-paper-deep/70 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.12em] text-ink-soft">{k}</p>
              <p className="mt-1 font-serif text-2xl text-forest">{v}</p>
            </div>
          ))}
        </div>
      </section>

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
              <tbody>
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
                  <td className="py-2 pr-3 text-right">{totalSent}</td>
                  <td className="py-2 pr-3" />
                  <td className="py-2 pr-3 text-right">{totalTracked || "–"}</td>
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

      <section>
        <H2>Feliratkozók</H2>
        {subs.length === 0 ? (
          <Empty>Még nincs feliratkozó.</Empty>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[48rem] text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.1em] text-ink-soft">
                <tr className="border-b border-line">
                  <th className="py-2 pr-3 font-normal">Név és e-mail</th>
                  <th className="py-2 pr-3 font-normal">Honnan</th>
                  <th className="py-2 pr-3 font-normal">Feliratkozott</th>
                  <th className="py-2 pr-3 font-normal">Állapot</th>
                  <th className="py-2 pr-3 font-normal">Következő levél</th>
                  <th className="py-2 font-normal">Megnyitott</th>
                </tr>
              </thead>
              <tbody>
                {subs.map((s) => {
                  const mine = bySub.get(s.id) ?? [];
                  const maxStep = mine.reduce((m, x) => Math.max(m, x.step), 0);
                  const st = status(s, maxStep);
                  const mineTracked = mine.filter(measured);
                  const opened = mineTracked.filter((x) => x.opened_at).length;
                  const lastOpen = mine.map((x) => x.opened_at).filter(Boolean).sort().pop();
                  const tone = { muted: "text-ink-soft", active: "text-forest", done: "text-gold-ink", off: "text-ink-soft line-through" }[st.tone];
                  return (
                    <tr key={s.id} className="border-b border-line/60 align-top">
                      <td className="py-2 pr-3">
                        <span className="block text-forest">{s.first_name}</span>
                        <a href={`mailto:${s.email}`} className="text-xs text-ink-soft hover:text-gold-ink">
                          {s.email}
                        </a>
                      </td>
                      <td className="py-2 pr-3 text-ink-soft">{sourceLabel(s.source)}</td>
                      <td className="py-2 pr-3 text-ink-soft">{fmtDate(s.created_at)}</td>
                      <td className={`py-2 pr-3 ${tone}`}>
                        {st.label}
                        {mine.some((x) => x.skool_clicked_at) && <span className="block text-xs text-gold-ink">rákattintott a Skoolra</span>}
                        {mine.some((x) => x.bounced_at || x.complained_at) && <span className="block text-xs text-alert">kézbesítési hiba vagy spamjelzés</span>}
                      </td>
                      <td className="py-2 pr-3 text-ink-soft">
                        {s.confirmed_at && !s.unsubscribed_at && s.next_step != null ? (
                          <>
                            {s.next_step}. levél
                            <span className="block text-xs">{fmtDateTime(s.next_send_at)}</span>
                          </>
                        ) : (
                          "–"
                        )}
                      </td>
                      <td className="py-2 text-ink-soft">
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
    </div>
  );
}
