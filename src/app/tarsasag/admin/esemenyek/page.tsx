import Link from "next/link";
import { fmtDateTime, huf, requireAdmin } from "@/lib/admin";
import { resolvedSiteUrl, tp } from "@/lib/site";
import { OPEN_EVENING_PRICE_HUF } from "@/lib/open-evening-form";
import { GildedCard } from "@/components/ornaments";
import { cancelEvent, createEvent, publishEvent, setDonationBased, unpublishEvent } from "../actions";
import { Empty, Flash, H2, label, one, smallButton, smallInput, smallPrimary, type SP } from "../ui";
import { SubmitButton } from "../submit-button";

const REG_STATUS = { pending_payment: "fizetésre vár", confirmed: "fizetve", cancelled: "lemondva" } as const;

export default async function AdminEvents({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const eventId = one(sp.esemeny);
  const since = new Date(Date.now() - 45 * 86400000).toISOString();

  const [{ data: events }, selected, regs] = await Promise.all([
    supabase.from("events").select("*").eq("kind", "nyilt_est").gte("starts_at", since).order("starts_at"),
    eventId ? supabase.from("events").select("*").eq("id", eventId).maybeSingle() : Promise.resolve({ data: null }),
    eventId
      ? supabase.from("event_registrations").select("*").eq("event_id", eventId).order("created_at")
      : Promise.resolve({ data: [] as never[] }),
  ]);
  const e = selected.data;
  const registrations = regs.data ?? [];
  const confirmedSeats = registrations.filter((r) => r.status === "confirmed").reduce((n, r) => n + (r.seats ?? 1), 0);
  const site = resolvedSiteUrl().replace(/\/$/, "");

  // A lista a helyfoglalásokat is összesíti, hogy egy pillantással látszódjon, hol tart a jelentkezés.
  const ids = (events ?? []).map((ev) => ev.id);
  const { data: allRegs } = ids.length
    ? await supabase.from("event_registrations").select("event_id, seats, status").in("event_id", ids).eq("status", "confirmed")
    : { data: [] as { event_id: string; seats: number | null; status: string }[] };
  const seatsBy = new Map<string, number>();
  for (const r of allRegs ?? []) seatsBy.set(r.event_id, (seatsBy.get(r.event_id) ?? 0) + (r.seats ?? 1));

  return (
    <div className="space-y-14">
      <Flash sp={sp} />

      {e && (
        <section>
          <GildedCard className="p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Nyílt Meditációs Est</p>
                <h2 className="mt-2 font-serif text-2xl text-forest">{e.title}</h2>
                <p className="mt-2 text-sm text-ink-soft">
                  {fmtDateTime(e.starts_at)} · {e.is_online ? "online" : e.location ?? "helyszín nincs megadva"} · foglalt hely:{" "}
                  {confirmedSeats}/{e.capacity ?? "korlátlan"}
                </p>
                <p className="mt-1 text-sm text-ink-soft">
                  {e.donation_based
                    ? "Adomány alapú: a részvétel díjmentes, a helyszínen belátás szerint támogatható"
                    : e.price_external_huf
                      ? `Részvételi díj: ${huf(e.price_external_huf)} / fő (Stripe)`
                      : "Díjmentes"}
                </p>
                <p className="mt-1 text-sm text-ink-soft">
                  {e.cancelled_at ? "Lemondva" : e.is_published ? "Közzétéve az oldalon" : "Piszkozat (még senki nem látja)"}
                  {e.is_published && !e.cancelled_at && (
                    <>
                      {" · "}
                      <a href={`${site}/nyilt-estek/${e.id}`} target="_blank" rel="noopener noreferrer" className="text-forest underline decoration-gold/60 underline-offset-4 hover:text-gold-ink">
                        Megnézem az oldalon
                      </a>
                    </>
                  )}
                </p>
              </div>
              <Link href={tp("/admin/esemenyek")} className="text-sm text-ink-soft hover:text-gold-ink">
                Bezárás
              </Link>
            </div>

            {!e.cancelled_at && (
              <div className="mt-6 flex flex-wrap items-start gap-2">
                <form action={e.is_published ? unpublishEvent : publishEvent}>
                  <input type="hidden" name="id" value={e.id} />
                  <button className={e.is_published ? smallButton : smallPrimary}>{e.is_published ? "Visszavonás piszkozatba" : "Közzététel"}</button>
                </form>
                <form action={setDonationBased}>
                  <input type="hidden" name="id" value={e.id} />
                  <input type="hidden" name="on" value={e.donation_based ? "false" : "true"} />
                  <button className={smallButton}>{e.donation_based ? "Már nem adomány alapú" : "Adomány alapúvá teszem"}</button>
                </form>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-6">
              <h3 className="font-serif text-lg text-forest">Jelentkezők</h3>
              {registrations.length > 0 && (
                <a href={tp(`/admin/esemenyek/${e.id}/resztvevok.csv`)} className="text-sm text-forest underline decoration-gold/60 underline-offset-4 hover:text-gold-ink">
                  Letöltés (CSV, Excelhez)
                </a>
              )}
            </div>
            {registrations.length === 0 ? (
              <Empty>Még nincs jelentkező.</Empty>
            ) : (
              <ul className="mt-4 space-y-2 text-sm">
                {registrations.map((r) => (
                  <li key={r.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-line/60 pb-2">
                    <span className="text-forest">{r.guest_name ?? r.guest_email ?? "névtelen"}</span>
                    {r.guest_email && r.guest_name && (
                      <a href={`mailto:${r.guest_email}`} className="text-xs text-ink-soft hover:text-gold-ink">
                        {r.guest_email}
                      </a>
                    )}
                    <span className="text-xs text-ink-soft">
                      {REG_STATUS[r.status]}
                      {r.price_huf > 0 && ` · ${huf(r.price_huf)}`}
                      {r.seats === 2 && ` · 2 jegy${r.companion_name ? ` (kísérő: ${r.companion_name})` : ""}`}
                      {r.status === "confirmed" && (r.confirmation_sent_at ? " · visszaigazolva" : " · a visszaigazoló levél nem ment ki")}
                      {` · ${fmtDateTime(r.created_at)}`}
                    </span>
                    {(r.phone || r.safety_note) && (
                      <span className="basis-full text-xs text-ink-soft">
                        {r.phone && (
                          <a href={`tel:${r.phone.replace(/[^+0-9]/g, "")}`} className="text-forest hover:text-gold-ink">
                            {r.phone}
                          </a>
                        )}
                        {r.safety_note && (
                          <span className={/^nincs\.?$/i.test(r.safety_note.trim()) ? "" : "text-alert"}> · Biztonság: {r.safety_note}</span>
                        )}
                      </span>
                    )}
                    {r.details_purged_at && <span className="basis-full text-xs text-ink-soft">A telefonszám és a megjegyzés az est után törlődött.</span>}
                  </li>
                ))}
              </ul>
            )}

            {!e.cancelled_at && (
              <form action={cancelEvent} className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6 text-sm text-ink-soft">
                <input type="hidden" name="id" value={e.id} />
                <label className="flex items-center gap-2">
                  <input type="checkbox" name="confirm" className="accent-[var(--color-gold)]" /> Biztosan lemondom ezt az estet
                </label>
                <button className={smallButton}>Est lemondása</button>
              </form>
            )}
          </GildedCard>
        </section>
      )}

      <section>
        <H2>Nyílt Estek</H2>
        <p className="mt-2 text-sm text-ink-soft">A közelgő és az elmúlt 45 nap estjei.</p>
        {(events ?? []).length === 0 ? (
          <Empty>Nincs kiírt Nyílt Est.</Empty>
        ) : (
          <ul className="mt-6 space-y-2 text-sm">
            {events!.map((ev) => (
              <li key={ev.id} className="flex flex-wrap gap-x-3 border-b border-line/60 pb-2">
                <span className="w-44 text-ink-soft">{fmtDateTime(ev.starts_at)}</span>
                <Link href={tp(`/admin/esemenyek?esemeny=${ev.id}`)} className="text-forest hover:text-gold-ink">
                  {ev.title}
                </Link>
                <span className="text-ink-soft">
                  {seatsBy.get(ev.id) ?? 0}/{ev.capacity ?? "∞"} hely
                </span>
                <span className={`ml-auto ${ev.is_published && !ev.cancelled_at ? "text-gold-ink" : "text-ink-soft"}`}>
                  {ev.cancelled_at ? "lemondva" : ev.is_published ? "közzétéve" : "piszkozat"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <H2>Új Nyílt Est</H2>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft">
          Az üresen hagyott díj {huf(OPEN_EVENING_PRICE_HUF)} / fő, a jelentkezéskor Stripe-on fizetve. Az időpontok Budapest-idő szerint
          értendők. Közzétételkor az értesítési listán szereplők levelet kapnak.
        </p>
        <GildedCard className="mt-6">
          <form action={createEvent} className="grid gap-3 sm:grid-cols-6">
            <label className="sm:col-span-6">
              <span className={label}>Cím</span>
              <input name="title" required maxLength={200} defaultValue="Nyílt Meditációs Est" className={`${smallInput} mt-1 w-full`} />
            </label>
            <label className="sm:col-span-6">
              <span className={label}>Leírás</span>
              <textarea name="description" rows={3} className={`${smallInput} mt-1 w-full`} />
            </label>
            <label className="sm:col-span-2">
              <span className={label}>Kezdés</span>
              <input type="datetime-local" name="starts_at" required className={`${smallInput} mt-1 w-full`} />
            </label>
            <label className="sm:col-span-2">
              <span className={label}>Vége</span>
              <input type="datetime-local" name="ends_at" className={`${smallInput} mt-1 w-full`} />
            </label>
            <label className="sm:col-span-2">
              <span className={label}>Létszám (üres = korlátlan)</span>
              <input type="number" name="capacity" min={1} defaultValue={15} className={`${smallInput} mt-1 w-full`} />
            </label>
            <label className="sm:col-span-4">
              <span className={label}>Helyszín</span>
              <input name="location" placeholder="pl. Udgama ECO Központ" className={`${smallInput} mt-1 w-full`} />
            </label>
            <label className="sm:col-span-2">
              <span className={label}>Díj (Ft / fő)</span>
              <input type="number" name="price_huf" min={0} placeholder={String(OPEN_EVENING_PRICE_HUF)} className={`${smallInput} mt-1 w-full`} />
            </label>
            <label className="sm:col-span-3">
              <span className={label}>Jelentkezés nyílik (üres = most)</span>
              <input type="datetime-local" name="registration_opens_at" className={`${smallInput} mt-1 w-full`} />
            </label>
            <label className="sm:col-span-3">
              <span className={label}>Jelentkezés zárul</span>
              <input type="datetime-local" name="registration_closes_at" className={`${smallInput} mt-1 w-full`} />
            </label>
            <label className="flex items-center gap-2 text-sm sm:col-span-6">
              <input type="checkbox" name="is_online" className="accent-[var(--color-gold)]" /> Online est
            </label>
            <label className="flex items-start gap-2 text-sm sm:col-span-6">
              <input type="checkbox" name="donation_based" className="mt-1 accent-[var(--color-gold)]" />
              <span>Adomány alapú: a részvétel díjmentes, a résztvevők a helyszínen, belátásuk szerint támogathatják</span>
            </label>
            <div className="flex items-center justify-between gap-3 sm:col-span-6">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="is_published" className="accent-[var(--color-gold)]" /> Azonnal közzéteszem
              </label>
              <SubmitButton className={smallPrimary}>Nyílt Est létrehozása</SubmitButton>
            </div>
          </form>
        </GildedCard>
      </section>
    </div>
  );
}
