import Link from "next/link";
import { fmtDateTime, huf, isoToBudapestLocal, requireAdmin } from "@/lib/admin";
import { resolvedSiteUrl, tp } from "@/lib/site";
import { OPEN_EVENING_PRICE_HUF } from "@/lib/open-evening-form";
import { TRAINING_PRICE_HUF, trainingPath } from "@/lib/training-path";
import { GildedCard } from "@/components/ornaments";
import { cancelEvent, createEvent, publishEvent, setDonationBased, setInquiryStatus, unpublishEvent, updateEvent } from "../actions";
import { Empty, Flash, H2, label, one, smallButton, smallInput, smallPrimary, type SP } from "../ui";
import { SubmitButton } from "../submit-button";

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
const KIND_LABEL: Record<string, string> = { nyilt_est: "Meditációs Est", kepzes: "Egynapos tréning" };

export default async function AdminEvents({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const eventId = one(sp.esemeny);
  const since = new Date(Date.now() - 45 * 86400000).toISOString();

  const { data: inquiries } = await supabase
    .from("business_inquiries")
    .select("*")
    .contains("formats", ["treningnap"])
    .gte("created_at", "2026-12-10")
    .order("created_at", { ascending: false })
    .limit(50);
  const [{ data: events }, selected, regs] = await Promise.all([
    supabase.from("events").select("*").in("kind", ["nyilt_est", "kepzes"]).gte("starts_at", since).order("starts_at"),
    eventId ? supabase.from("events").select("*").eq("id", eventId).maybeSingle() : Promise.resolve({ data: null }),
    eventId
      ? supabase.from("event_registrations").select("*").eq("event_id", eventId).order("created_at")
      : Promise.resolve({ data: [] as never[] }),
  ]);
  const e = selected.data;
  const registrations = regs.data ?? [];
  const confirmedSeats = registrations.filter((r) => r.status === "confirmed").reduce((n, r) => n + (r.seats ?? 1), 0);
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
                    {r.details_purged_at && <span className="basis-full text-xs text-ink-soft">A telefonszám és a megjegyzés az esemény után törlődött.</span>}
                  </li>
                ))}
              </ul>
            )}

            {!e.cancelled_at && (
              <form action={cancelEvent} className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6 text-sm text-ink-soft">
                <input type="hidden" name="id" value={e.id} />
                <label className="flex items-center gap-2">
                  <input type="checkbox" name="confirm" className="accent-[var(--color-gold)]" /> Biztosan lemondom {isTraining ? "ezt a tréninget" : "ezt az estet"}
                </label>
                <button className={smallButton}>{isTraining ? "Tréning lemondása" : "Est lemondása"}</button>
              </form>
            )}
          </GildedCard>
        </section>
      )}

      <section>
        <H2>Élő események</H2>
        <p className="mt-2 text-sm text-ink-soft">A közelgő és az elmúlt 45 nap Meditációs Estjei és egynapos tréningjei.</p>
        {(events ?? []).length === 0 ? (
          <Empty>Nincs kiírt esemény.</Empty>
        ) : (
          <ul className="mt-6 space-y-2 text-sm">
            {events!.map((ev) => (
              <li key={ev.id} className="flex flex-wrap gap-x-3 border-b border-line/60 pb-2">
                <span className="w-44 text-ink-soft">{fmtDateTime(ev.starts_at)}</span>
                <span className="w-32 text-xs uppercase tracking-[0.12em] text-gold-ink">{ev.kind === "kepzes" ? "tréning" : "Meditációs Est"}</span>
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

      <section id="ajanlatkeresek" className="scroll-mt-24">
        <H2>Céges ajánlatkérések</H2>
        <p className="mt-2 text-sm text-ink-soft">A „Bevezetés a Jelenlétbe” tréning oldaláról érkezett kérések. Egy év után automatikusan törlődnek.</p>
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

      <section>
        <H2>Új egynapos tréning</H2>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft">
          Az üresen hagyott díj {huf(TRAINING_PRICE_HUF)} / fő, a jelentkezéskor Stripe-on fizetve; jelentkezésenként egy hely. Az
          időpontok Budapest-idő szerint értendők. A tréning oldala a nap ritmusát (9:00 és 17:00 között, ebédszünettel és rövid
          szünetekkel) és a „Bevezetés a Jelenlétbe” leírását mutatja. Elégedettségi garancia: a tréning végén szóban, majd aznap e-mailben lehet visszakérni a díjat (legfeljebb 30 napon belül kell visszautalni); a visszatérítést a Stripe-ban indítsd, és a számlatételt kezeld ennek megfelelően.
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
