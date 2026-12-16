import Link from "next/link";
import { fetchWaitlist, fmtDate, fmtDateTime, huf, isoToBudapestLocal, requireAdmin } from "@/lib/admin";
import { num, sourceLabel } from "@/lib/admin-metrics";
import { resolvedSiteUrl, tp } from "@/lib/site";
import { OPEN_EVENING_PRICE_HUF } from "@/lib/open-evening-form";
import { TRAINING_PRICE_HUF, trainingPath } from "@/lib/training-path";
import { GildedCard } from "@/components/ornaments";
import { cancelEvent, createEvent, publishEvent, setDonationBased, setInquiryStatus, unpublishEvent, updateEvent } from "../actions";
import { Empty, Flash, H2, label, one, smallButton, smallInput, smallPrimary, type SP } from "../ui";
import { SubmitButton } from "../submit-button";
import { Meter } from "../charts";
import { Drawer } from "../drawer";
import { Timeline, type TimelineItem } from "../timeline";

const REG_STATUS = { pending_payment: "fizetésre vár", confirmed: "fizetve", cancelled: "lemondva" } as const;
const INQUIRY_STATUS = { uj: "új", folyamatban: "folyamatban", ajanlat_kiment: "ajánlat kiment", megnyert: "megnyert", nem_lett: "nem lett" } as const;
const LOCATION_LABEL: Record<string, string> = { nalunk: "náluk", kulso: "külső helyszín", online: "online" };
const TIMING_LABEL: Record<string, string> = {
  "1_honapon_belul": "1 hónapon belül",
  "1_3_honap": "1-3 hónap",
  "3_6_honap": "3-6 hónap",
  kesobb: "később",
  nem_tudom: "még nem tudja",
};
const KIND_LABEL: Record<string, string> = { nyilt_est: "Meditációs Est", kepzes: "Egynapos Tréning" };

export default async function AdminEvents({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const eventId = one(sp.esemeny);
  const regId = one(sp.jelentkezo);
  const since = new Date(Date.now() - 45 * 86400000).toISOString();

  const { data: inquiries } = await supabase
    .from("business_inquiries")
    .select("*")
    .contains("formats", ["treningnap"])
    .gte("created_at", "2026-12-10")
    .order("created_at", { ascending: false })
    .limit(50);
  const [{ data: events }, selected, regs, waitlist] = await Promise.all([
    supabase.from("events").select("*").in("kind", ["nyilt_est", "kepzes"]).gte("starts_at", since).order("starts_at"),
    eventId ? supabase.from("events").select("*").eq("id", eventId).maybeSingle() : Promise.resolve({ data: null }),
    eventId
      ? supabase.from("event_registrations").select("*").eq("event_id", eventId).order("created_at")
      : Promise.resolve({ data: [] as never[] }),
    fetchWaitlist(supabase),
  ]);
  const e = selected.data;
  const registrations = regs.data ?? [];
  const confirmedRegs = registrations.filter((r) => r.status === "confirmed");
  const confirmedSeats = confirmedRegs.reduce((n, r) => n + (r.seats ?? 1), 0);
  const eventRevenue = confirmedRegs.reduce((n, r) => n + r.price_huf, 0);
  const pendingHolds = registrations.filter((r) => r.status === "pending_payment").length;
  const waitActive = waitlist.filter((x) => x.confirmed_at && !x.unsubscribed_at);
  const waitPending = waitlist.filter((x) => !x.confirmed_at && !x.unsubscribed_at);

  // Drill-down: egy jelentkező adatlapja és az összes jelentkezése (e-mail-cím szerint).
  const reg = regId ? registrations.find((r) => r.id === regId) : undefined;
  const { data: history } = reg?.guest_email
    ? await supabase
        .from("event_registrations")
        .select("id, event_id, status, seats, price_huf, created_at, events(kind, title, starts_at)")
        .eq("guest_email", reg.guest_email)
        .order("created_at", { ascending: false })
        .limit(50)
    : { data: [] as never[] };
  const closeHref = tp(`/admin/esemenyek?esemeny=${eventId}`);
  const site = resolvedSiteUrl().replace(/\/$/, "");
  const isTraining = e?.kind === "kepzes";
  const publicPath = e ? (isTraining ? trainingPath(e.id) : `/nyilt-estek/${e.id}`) : "";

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
                <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">{KIND_LABEL[e.kind] ?? e.kind}</p>
                <h2 className="mt-2 font-serif text-2xl text-forest">{e.title}</h2>
                <p className="mt-2 text-sm text-ink-soft">
                  {fmtDateTime(e.starts_at)} · {e.is_online ? "online" : e.location ?? "helyszín nincs megadva"} · foglalt hely:{" "}
                  {confirmedSeats}/{e.capacity ?? "korlátlan"}
                </p>
                <p className="mt-1 text-sm text-ink-soft">
                  {num(confirmedRegs.length)} fizetett jelentkezés · bevétel: {huf(eventRevenue)}
                  {pendingHolds > 0 && ` · ${num(pendingHolds)} fizetésre vár`}
                </p>
                <div className="mt-3 max-w-xs">
                  <Meter used={confirmedSeats} capacity={e.capacity} />
                </div>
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
                      <a href={`${site}${publicPath}`} target="_blank" rel="noopener noreferrer" className="text-forest underline decoration-gold/60 underline-offset-4 hover:text-gold-ink">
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
                {!isTraining && (
                  <form action={setDonationBased}>
                    <input type="hidden" name="id" value={e.id} />
                    <input type="hidden" name="on" value={e.donation_based ? "false" : "true"} />
                    <button className={smallButton}>{e.donation_based ? "Már nem adomány alapú" : "Adomány alapúvá teszem"}</button>
                  </form>
                )}
              </div>
            )}

            {!e.cancelled_at && (
              <details className="mt-6 border-t border-line pt-6">
                <summary className="cursor-pointer font-serif text-lg text-forest">Adatok módosítása</summary>
                <form action={updateEvent} className="mt-4 grid gap-3 sm:grid-cols-6">
                  <input type="hidden" name="id" value={e.id} />
                  <label className="sm:col-span-6">
                    <span className={label}>Cím</span>
                    <input name="title" required maxLength={200} defaultValue={e.title} className={`${smallInput} mt-1 w-full`} />
                  </label>
                  <label className="sm:col-span-6">
                    <span className={label}>Leírás (a „Mit hozz magaddal?” szakasz a visszaigazoló levélbe is bekerül)</span>
                    <textarea name="description" rows={4} defaultValue={e.description ?? ""} className={`${smallInput} mt-1 w-full`} />
                  </label>
                  <label className="sm:col-span-2">
                    <span className={label}>Kezdés</span>
                    <input type="datetime-local" name="starts_at" required defaultValue={isoToBudapestLocal(e.starts_at)} className={`${smallInput} mt-1 w-full`} />
                  </label>
                  <label className="sm:col-span-2">
                    <span className={label}>Vége</span>
                    <input type="datetime-local" name="ends_at" defaultValue={isoToBudapestLocal(e.ends_at)} className={`${smallInput} mt-1 w-full`} />
                  </label>
                  <label className="sm:col-span-2">
                    <span className={label}>Létszám (üres = korlátlan)</span>
                    <input type="number" name="capacity" min={1} defaultValue={e.capacity ?? ""} className={`${smallInput} mt-1 w-full`} />
                  </label>
                  <label className="sm:col-span-4">
                    <span className={label}>Helyszín</span>
                    <input name="location" defaultValue={e.location ?? ""} className={`${smallInput} mt-1 w-full`} />
                  </label>
                  <label className="sm:col-span-2">
                    <span className={label}>Díj (Ft / fő, új jelentkezésekre)</span>
                    <input type="number" name="price_huf" min={0} disabled={e.donation_based} defaultValue={e.donation_based ? "" : (e.price_external_huf ?? "")} className={`${smallInput} mt-1 w-full`} />
                  </label>
                  <label className="sm:col-span-3">
                    <span className={label}>Jelentkezés zárul (üres = a kezdésig)</span>
                    <input type="datetime-local" name="registration_closes_at" defaultValue={isoToBudapestLocal(e.registration_closes_at)} className={`${smallInput} mt-1 w-full`} />
                  </label>
                  <div className="flex items-end justify-end sm:col-span-3">
                    <SubmitButton className={smallPrimary}>Mentés</SubmitButton>
                  </div>
                </form>
              </details>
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
                    <Link
                      href={tp(`/admin/esemenyek?esemeny=${e.id}&jelentkezo=${r.id}`)}
                      scroll={false}
                      className="text-forest underline decoration-gold/40 underline-offset-4 hover:text-gold-ink"
                    >
                      {r.guest_name ?? r.guest_email ?? "névtelen"}
                    </Link>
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
                    {r.details_purged_at && <span className="basis-full text-xs text-ink-soft">A telefonszám és a megjegyzés az esemény után törlődött.</span>}
                  </li>
                ))}
              </ul>
            )}

            {!e.cancelled_at && (
              <form action={cancelEvent} className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6 text-sm text-ink-soft">
                <input type="hidden" name="id" value={e.id} />
                <label className="flex items-center gap-2">
                  <input type="checkbox" name="confirm" className="accent-[var(--color-gold)]" /> Biztosan lemondom {isTraining ? "ezt a Tréninget" : "ezt az estet"}
                </label>
                <button className={smallButton}>{isTraining ? "Tréning lemondása" : "Est lemondása"}</button>
              </form>
            )}
          </GildedCard>
        </section>
      )}

      <section>
        <H2>Élő események</H2>
        <p className="mt-2 text-sm text-ink-soft">A közelgő és az elmúlt 45 nap Meditációs Estjei és egynapos Tréningjei.</p>
        {(events ?? []).length === 0 ? (
          <Empty>Nincs kiírt esemény.</Empty>
        ) : (
          <ul className="mt-6 space-y-2 text-sm">
            {events!.map((ev) => (
              <li key={ev.id} className="flex flex-wrap gap-x-3 border-b border-line/60 pb-2">
                <span className="w-44 text-ink-soft">{fmtDateTime(ev.starts_at)}</span>
                <span className="w-32 text-xs uppercase tracking-[0.12em] text-gold-ink">{ev.kind === "kepzes" ? "Tréning" : "Meditációs Est"}</span>
                <Link href={tp(`/admin/esemenyek?esemeny=${ev.id}`)} className="text-forest hover:text-gold-ink">
                  {ev.title}
                </Link>
                <span className="ml-auto">
                  <Meter used={seatsBy.get(ev.id) ?? 0} capacity={ev.capacity} />
                </span>
                <span className={`w-20 text-right ${ev.is_published && !ev.cancelled_at ? "text-gold-ink" : "text-ink-soft"}`}>
                  {ev.cancelled_at ? "lemondva" : ev.is_published ? "közzétéve" : "piszkozat"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section id="ajanlatkeresek" className="scroll-mt-24">
        <H2>Céges ajánlatkérések</H2>
        <p className="mt-2 text-sm text-ink-soft">A „Bevezetés a Jelenlétbe” Tréning oldaláról érkezett kérések. Egy év után automatikusan törlődnek.</p>
        {(inquiries ?? []).length === 0 ? (
          <Empty>Még nincs ajánlatkérés.</Empty>
        ) : (
          <ul className="mt-6 space-y-4 text-sm">
            {inquiries!.map((q) => (
              <li key={q.id} className="border-b border-line/60 pb-4">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-serif text-lg text-forest">{q.company_name}</span>
                  <span className="text-ink-soft">
                    {q.hq_city} · kb. {q.company_size} fő{q.participants ? ` · résztvevők: kb. ${q.participants}` : ""}
                  </span>
                  <span className="ml-auto text-xs text-ink-soft">{fmtDateTime(q.created_at)}</span>
                </div>
                <p className="mt-1 text-ink-soft">
                  {q.contact_name}
                  {q.contact_role ? ` (${q.contact_role})` : ""} ·{" "}
                  <a href={`mailto:${q.email}`} className="text-forest hover:text-gold-ink">
                    {q.email}
                  </a>
                  {q.phone ? ` · ${q.phone}` : ""}
                </p>
                <p className="mt-1 text-ink-soft">
                  Helyszín: {q.locations.map((l) => LOCATION_LABEL[l] ?? l).join(", ")} · időzítés: {TIMING_LABEL[q.timing] ?? q.timing}
                </p>
                <p className="mt-2 whitespace-pre-line text-ink">{q.goal}</p>
                <form action={setInquiryStatus} className="mt-3 flex flex-wrap items-center gap-2">
                  <input type="hidden" name="id" value={q.id} />
                  <select name="status" defaultValue={q.status} className={smallInput}>
                    {Object.entries(INQUIRY_STATUS).map(([v, t]) => (
                      <option key={v} value={v}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <input name="admin_note" defaultValue={q.admin_note ?? ""} placeholder="Jegyzet" maxLength={4000} className={`${smallInput} min-w-0 flex-1`} />
                  <button className={smallButton}>Mentés</button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section id="ertesitesi-lista" className="scroll-mt-24">
        <H2>Értesítési lista</H2>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft">
          Akik levelet kérnek az új Meditációs Estekről: {num(waitActive.length)} megerősített feliratkozó
          {waitPending.length > 0 && `, ${num(waitPending.length)} megerősítésre vár`}
          {waitlist.length > waitActive.length + waitPending.length && `, ${num(waitlist.length - waitActive.length - waitPending.length)} leiratkozott`}.
          Közzétételkor a megerősített feliratkozók kapnak értesítést.
        </p>
        {waitlist.length === 0 ? (
          <Empty>Még senki nem iratkozott fel.</Empty>
        ) : (
          <details className="mt-4">
            <summary className="cursor-pointer text-sm text-forest hover:text-gold-ink">Lista megnyitása</summary>
            <div className="mt-3 max-h-96 overflow-auto">
              <table className="w-full min-w-[40rem] text-left text-sm">
                <thead className="text-xs uppercase tracking-[0.1em] text-ink-soft">
                  <tr className="border-b border-line">
                    <th className="py-2 pr-3 font-normal">Név és e-mail</th>
                    <th className="py-2 pr-3 font-normal">Honnan</th>
                    <th className="py-2 pr-3 font-normal">Feliratkozott</th>
                    <th className="py-2 pr-3 font-normal">Állapot</th>
                    <th className="py-2 font-normal">Utolsó értesítés</th>
                  </tr>
                </thead>
                <tbody>
                  {waitlist.map((x) => (
                    <tr key={x.id} className={`border-b border-line/60 ${x.unsubscribed_at ? "text-ink-soft line-through" : ""}`}>
                      <td className="py-2 pr-3">
                        <span className="block text-forest">{x.first_name}</span>
                        <span className="text-xs text-ink-soft">{x.email}</span>
                      </td>
                      <td className="py-2 pr-3 text-ink-soft">{sourceLabel(x.source)}</td>
                      <td className="py-2 pr-3 text-ink-soft">{fmtDate(x.created_at)}</td>
                      <td className="py-2 pr-3 text-ink-soft">
                        {x.unsubscribed_at ? "leiratkozott" : x.confirmed_at ? "megerősítette" : "megerősítésre vár"}
                      </td>
                      <td className="py-2 text-ink-soft">{fmtDate(x.last_notified_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        )}
      </section>

      <section>
        <H2>Új egynapos Tréning</H2>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft">
          Az üresen hagyott díj {huf(TRAINING_PRICE_HUF)} / fő, a jelentkezéskor Stripe-on fizetve; jelentkezésenként egy hely. Az
          időpontok Budapest-idő szerint értendők. A Tréning oldala a nap ritmusát (9:00 és 17:00 között, ebédszünettel és rövid
          szünetekkel) és a „Bevezetés a Jelenlétbe” leírását mutatja. Elégedettségi garancia: a Tréning végén szóban, majd aznap e-mailben lehet visszakérni a díjat (legfeljebb 30 napon belül kell visszautalni); a visszatérítést a Stripe-ban indítsd, és a számlatételt kezeld ennek megfelelően.
        </p>
        <NewEventForm kind="kepzes" />
      </section>

      <section>
        <H2>Új Meditációs Est</H2>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft">
          Az üresen hagyott díj {huf(OPEN_EVENING_PRICE_HUF)} / fő, a jelentkezéskor Stripe-on fizetve. Az időpontok Budapest-idő szerint
          értendők. Közzétételkor az értesítési listán szereplők levelet kapnak.
        </p>
        <NewEventForm kind="nyilt_est" />
      </section>

      {e && regId && (
        <Drawer
          title={reg ? (reg.guest_name ?? reg.guest_email ?? "Névtelen jelentkező") : "Nem található"}
          subtitle={reg?.guest_name ? (reg.guest_email ?? undefined) : undefined}
          closeHref={closeHref}
        >
          {reg ? (
            <RegistrationDetail
              reg={reg}
              eventTitle={`${KIND_LABEL[e.kind] ?? e.title} · ${fmtDateTime(e.starts_at)}`}
              history={(history ?? []) as unknown as HistoryRow[]}
            />
          ) : (
            <Empty>Ez a jelentkezés nem ehhez az eseményhez tartozik.</Empty>
          )}
        </Drawer>
      )}
    </div>
  );
}

/** Új esemény űrlapja; a két típus csak az alapértékekben és a Meditációs Est saját beállításaiban (online, adomány) tér el. */
function NewEventForm({ kind }: { kind: "nyilt_est" | "kepzes" }) {
  const training = kind === "kepzes";
  return (
    <GildedCard className="mt-6">
      <form action={createEvent} className="grid gap-3 sm:grid-cols-6">
        <input type="hidden" name="kind" value={kind} />
        <label className="sm:col-span-6">
          <span className={label}>Cím</span>
          <input name="title" required maxLength={200} defaultValue={training ? "Bevezetés a Jelenlétbe" : "Meditációs Est"} className={`${smallInput} mt-1 w-full`} />
        </label>
        <label className="sm:col-span-6">
          <span className={label}>Leírás</span>
          <textarea
            name="description"
            rows={3}
            defaultValue={training ? "Mit hozz magaddal?\nKényelmes ruhát, amelyben nyugodtan tudsz ülni és szabadon lélegezni, jegyzetfüzetet, tollat és vizet." : undefined}
            className={`${smallInput} mt-1 w-full`}
          />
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
          <input name="location" placeholder="pl. Udgama ECO Központ, Budapest" className={`${smallInput} mt-1 w-full`} />
        </label>
        <label className="sm:col-span-2">
          <span className={label}>Díj (Ft / fő)</span>
          <input type="number" name="price_huf" min={0} placeholder={String(training ? TRAINING_PRICE_HUF : OPEN_EVENING_PRICE_HUF)} className={`${smallInput} mt-1 w-full`} />
        </label>
        <label className="sm:col-span-3">
          <span className={label}>Jelentkezés nyílik (üres = most)</span>
          <input type="datetime-local" name="registration_opens_at" className={`${smallInput} mt-1 w-full`} />
        </label>
        <label className="sm:col-span-3">
          <span className={label}>Jelentkezés zárul</span>
          <input type="datetime-local" name="registration_closes_at" className={`${smallInput} mt-1 w-full`} />
        </label>
        {!training && (
          <>
            <label className="flex items-center gap-2 text-sm sm:col-span-6">
              <input type="checkbox" name="is_online" className="accent-[var(--color-gold)]" /> Online est
            </label>
            <label className="flex items-start gap-2 text-sm sm:col-span-6">
              <input type="checkbox" name="donation_based" className="mt-1 accent-[var(--color-gold)]" />
              <span>Adomány alapú: a részvétel díjmentes, a résztvevők a helyszínen, belátásuk szerint támogathatják</span>
            </label>
          </>
        )}
        <div className="flex items-center justify-between gap-3 sm:col-span-6">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="is_published" className="accent-[var(--color-gold)]" /> Azonnal közzéteszem
          </label>
          <SubmitButton className={smallPrimary}>{training ? "Tréning létrehozása" : "Meditációs Est létrehozása"}</SubmitButton>
        </div>
      </form>
    </GildedCard>
  );
}

type HistoryRow = {
  id: string;
  event_id: string;
  status: keyof typeof REG_STATUS;
  seats: number;
  price_huf: number;
  created_at: string;
  events: { kind: string; title: string; starts_at: string } | null;
};

type RegRow = {
  id: string;
  status: keyof typeof REG_STATUS;
  seats: number;
  price_huf: number;
  created_at: string;
  confirmation_sent_at: string | null;
  cancelled_at: string | null;
  attended_at: string | null;
  health_consent_at: string | null;
  details_purged_at: string | null;
  hold_expires_at: string | null;
  companion_name: string | null;
  phone: string | null;
  safety_note: string | null;
};

/** Egy jelentkező teljes adatlapja: tények, idővonal és az összes jelentkezése. */
function RegistrationDetail({ reg, eventTitle, history }: { reg: RegRow; eventTitle: string; history: HistoryRow[] }) {
  const items: TimelineItem[] = [{ at: reg.created_at, title: "Jelentkezett, a hely fizetésig tartva" }];
  if (reg.health_consent_at) items.push({ at: reg.health_consent_at, title: "Elfogadta az egészségügyi nyilatkozatot" });
  if (reg.confirmation_sent_at) items.push({ at: reg.confirmation_sent_at, title: "Fizetett, visszaigazoló levél kiküldve", tone: "gold" });
  if (reg.attended_at) items.push({ at: reg.attended_at, title: "Részt vett" });
  if (reg.cancelled_at) items.push({ at: reg.cancelled_at, title: "Lemondva vagy lejárt a foglalás", tone: "alert" });
  if (reg.details_purged_at) items.push({ at: reg.details_purged_at, title: "A telefonszám és a megjegyzés törölve" });
  if (reg.status === "pending_payment" && reg.hold_expires_at) {
    items.push({ at: reg.hold_expires_at, title: "A helyfoglalás lejár, ha nem fizet", tone: "future" });
  }
  items.sort((a, b) => a.at.localeCompare(b.at));

  const safety = reg.safety_note && !/^nincs\.?$/i.test(reg.safety_note.trim()) ? reg.safety_note : null;
  const facts: [string, React.ReactNode][] = [
    ["Állapot", REG_STATUS[reg.status]],
    ["Jegyek", reg.seats === 2 ? `2 jegy${reg.companion_name ? ` (kísérő: ${reg.companion_name})` : ""}` : "1 jegy"],
    ["Fizetett", reg.price_huf > 0 ? huf(reg.price_huf) : "díjmentes"],
    [
      "Telefonszám",
      reg.phone ? (
        <a href={`tel:${reg.phone.replace(/[^+0-9]/g, "")}`} className="hover:text-gold-ink">
          {reg.phone}
        </a>
      ) : (
        "–"
      ),
    ],
  ];
  const others = history.filter((h) => h.id !== reg.id);
  const paid = history.filter((h) => h.status === "confirmed");
  const paidTotal = paid.reduce((n, h) => n + h.price_huf, 0);

  return (
    <div className="space-y-8">
      <p className="text-sm text-ink-soft">{eventTitle}</p>
      <dl className="grid grid-cols-2 gap-3">
        {facts.map(([k, v]) => (
          <div key={k} className="rounded-lg bg-paper-deep/70 px-3 py-2.5">
            <dt className="text-xs uppercase tracking-[0.12em] text-ink-soft">{k}</dt>
            <dd className="mt-1 text-sm text-forest">{v}</dd>
          </div>
        ))}
      </dl>
      {safety && (
        <p className="rounded-lg border border-alert/40 px-3 py-2.5 text-sm text-alert">
          <span className="block text-xs uppercase tracking-[0.12em]">Biztonsági megjegyzés</span>
          {safety}
        </p>
      )}
      <div>
        <h3 className="text-xs uppercase tracking-[0.14em] text-ink-soft">Idővonal</h3>
        <Timeline items={items} />
      </div>
      <div>
        <h3 className="text-xs uppercase tracking-[0.14em] text-ink-soft">Összes jelentkezése</h3>
        {others.length === 0 ? (
          <Empty>Ez az első jelentkezése.</Empty>
        ) : (
          <>
            <p className="mt-2 text-xs text-ink-soft">
              {num(paid.length)} fizetett jelentkezés, összesen {huf(paidTotal)}
            </p>
            <ul className="mt-3 divide-y divide-line/70 text-sm">
              {others.map((h) => (
                <li key={h.id}>
                  <Link
                    href={tp(`/admin/esemenyek?esemeny=${h.event_id}&jelentkezo=${h.id}`)}
                    scroll={false}
                    className="flex justify-between gap-3 py-2 hover:text-gold-ink"
                  >
                    <span className="text-forest">
                      {h.events ? `${KIND_LABEL[h.events.kind] ?? h.events.title} · ${fmtDateTime(h.events.starts_at)}` : "Esemény"}
                    </span>
                    <span className="text-xs text-ink-soft">
                      {REG_STATUS[h.status]} · {h.seats} jegy
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
