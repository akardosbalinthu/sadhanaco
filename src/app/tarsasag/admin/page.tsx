import Link from "next/link";
import { fmtDateTime, huf, requireAdmin } from "@/lib/admin";
import { tp } from "@/lib/site";
import { GildedCard } from "@/components/ornaments";
import { markNotificationRead } from "./actions";
import { Empty, Flash, H2, smallButton, type SP } from "./ui";

type Revenue = {
  year: number;
  binding_limit_huf: number;
  binding_limit_kind: string;
  warning_ratio: number;
  invoiced_total_huf: number;
  invoiced_by_region: Record<string, number>;
  projected_renewals_huf: number;
  projected_total_huf: number;
  usage_ratio: number;
  warning: boolean;
  limit_reached: boolean;
  registration_open: boolean;
  oss: { eu_invoiced_huf: number; eu_projected_total_huf: number; warning_threshold_huf: number; warning: boolean };
};

const REGION = { HU: "Magyarország", EU: "Egyéb EU", NON_EU: "EU-n kívül" } as const;

const NOTE_LABEL: Record<string, string> = {
  chargeback: "Visszaterhelés (chargeback)",
  revenue_warning: "Bevételi figyelmeztetés",
  kind_message_followup: "Kedves Üzenet: utánkövetés kell (megszűnt)",
  overbooking: "Túlfoglalás egy Nyílt Esten",
  payment_failed: "Sikertelen terhelés",
  // A megszűnt programrészek régi értesítései: már csak kipipálni kell őket.
  progression_request: "Továbblépési kérés (megszűnt)",
  application: "Jelentkezés (megszűnt program)",
  consultation_booked: "Konzultáció lefoglalva (megszűnt program)",
  weekly_report: "Heti beszámoló (megszűnt program)",
  business_inquiry: "Céges ajánlatkérés (megszűnt)",
};

export default async function AdminHome({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const nowIso = new Date().toISOString();
  const [{ data: rev }, { data: notes }, { data: nextEvents }, { count: published }, { count: drafts }, { count: toInvoice }] = await Promise.all([
    supabase.rpc("kata_revenue_status"),
    supabase.from("admin_notifications").select("*").is("read_at", null).order("created_at", { ascending: false }).limit(20),
    supabase
      .from("events")
      .select("id, title, starts_at, capacity, is_published")
      .eq("kind", "nyilt_est")
      .is("cancelled_at", null)
      .gte("starts_at", nowIso)
      .order("starts_at")
      .limit(1),
    supabase.from("blog_posts").select("id", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("blog_posts").select("id", { count: "exact", head: true }).eq("status", "draft"),
    supabase.from("invoices").select("id", { count: "exact", head: true }).is("provider_invoice_number", null),
  ]);
  const next = nextEvents?.[0];
  const { data: nextRegs } = next
    ? await supabase.from("event_registrations").select("seats").eq("event_id", next.id).eq("status", "confirmed")
    : { data: [] as { seats: number | null }[] };
  const nextSeats = (nextRegs ?? []).reduce((n, r) => n + (r.seats ?? 1), 0);

  const r = rev as Revenue | null;
  const pct = r ? Math.round(r.usage_ratio * 1000) / 10 : 0;
  const cardLink = "mt-4 inline-block text-sm text-forest underline decoration-gold/60 underline-offset-4 hover:text-gold-ink";

  return (
    <div className="space-y-14">
      <Flash sp={sp} />

      <section className="grid gap-5 md:grid-cols-3">
        <GildedCard>
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Következő Nyílt Est</p>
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
                Új Nyílt Est
              </Link>
            </>
          )}
        </GildedCard>
        <GildedCard>
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Blog</p>
          <p className="mt-3 font-serif text-3xl text-forest">{published ?? 0}</p>
          <p className="mt-1 text-sm text-ink-soft">közzétett írás · {drafts ?? 0} piszkozat</p>
          <Link href={tp("/admin/blog")} className={cardLink}>
            Írások
          </Link>
        </GildedCard>
        <GildedCard>
          <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Számlázandó</p>
          <p className="mt-3 font-serif text-3xl text-forest">{toInvoice ?? 0}</p>
          <p className="mt-1 text-sm text-ink-soft">tétel vár sorszámra</p>
          <Link href={tp("/admin/szamlak")} className={cardLink}>
            Számlák
          </Link>
        </GildedCard>
      </section>

      {r && (
        <section>
          <H2>Bevételi határ – {r.year}</H2>
          <p className="mt-2 max-w-2xl text-sm text-ink-soft">
            A weboldalon (Stripe-on) fizetett tételek összege; a Skoolon befolyt tagdíjak itt nem szerepelnek, azokat
            a Skool kimutatásából add hozzá. A kötő határ a KATA- és az alanyi
            adómentességi határ közül a kisebb ({r.binding_limit_kind === "kata" ? "most a KATA-határ" : "most az áfamentességi határ"}).
          </p>
          <GildedCard className={`mt-6 ${r.limit_reached ? "border-alert/50" : r.warning ? "border-gold/60" : ""}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <p className="font-serif text-3xl text-forest">{pct}%</p>
              <p className="text-sm text-ink-soft">
                {huf(r.projected_total_huf)} / {huf(r.binding_limit_huf)}
              </p>
            </div>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-line" aria-hidden>
              <div
                className={`h-full rounded-full ${r.limit_reached ? "bg-alert" : "bg-gold"}`}
                style={{ width: `${Math.min(100, pct)}%` }}
              />
            </div>
            {(r.warning || r.limit_reached) && (
              <p className={`mt-4 text-sm ${r.limit_reached ? "text-alert" : "text-forest"}`}>
                {r.limit_reached
                  ? "Elérted a határt: további számlát KATA alatt nem állíthatsz ki. Egyeztess a könyvelőddel."
                  : `Átlépted a ${Math.round(r.warning_ratio * 100)}%-os figyelmeztetési szintet. Érdemes egyeztetni a könyvelőddel.`}
              </p>
            )}
            <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-ink-soft">Eddig számlázva</dt>
                <dd className="mt-1 text-forest">{huf(r.invoiced_total_huf)}</dd>
              </div>
              {r.projected_renewals_huf > 0 && (
                <div>
                  <dt className="text-ink-soft">Várható megújulások</dt>
                  <dd className="mt-1 text-forest">{huf(r.projected_renewals_huf)}</dd>
                </div>
              )}
              <div>
                <dt className="text-ink-soft">Régiók szerint (számlázva)</dt>
                <dd className="mt-1 space-y-0.5 text-forest">
                  {(Object.keys(REGION) as (keyof typeof REGION)[]).map((k) => (
                    <p key={k}>
                      {REGION[k]}: {huf(r.invoiced_by_region?.[k] ?? 0)}
                    </p>
                  ))}
                </dd>
              </div>
            </dl>
            <p className={`mt-6 border-t border-line pt-4 text-sm ${r.oss.warning ? "text-alert" : "text-ink-soft"}`}>
              Uniós OSS-határ: {huf(r.oss.eu_projected_total_huf)} várható / {huf(r.oss.warning_threshold_huf)} figyelmeztetési szint
              {r.oss.warning && " – a határ közelében vagy, egyeztess a könyvelőddel."}
            </p>
          </GildedCard>
        </section>
      )}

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
