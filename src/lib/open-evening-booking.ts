import "server-only";
import { venueAddress, venueOf } from "@/lib/venues";
import { buildIcs, googleCalendarUrl, openEveningCalendar, trainingCalendar } from "@/lib/calendar";
import { TRAINING_SCHEDULE, trainingPath } from "@/lib/training-path";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/database.types";
import { sendEmail } from "@/lib/email";
import { SITE, formatEventDate, formatHuf, formatTime, resolvedSiteUrl, resolvedTarsasagUrl } from "@/lib/site";
import { techEntry, techHrefOf, type TechEntry } from "@/lib/blog-links";

type Admin = SupabaseClient<Database>;

/**
 * Sikeres fizetés után (Stripe webhook): a visszaigazoló levél, legfeljebb egyszer (confirmation_sent_at, atomi zárral).
 * A jelentkezés az adatbázisban van, az admin felület Meditációs Estek oldalán látszik; külső rendszerbe nem megy.
 */
export async function finalizeOpenEveningBooking(admin: Admin, registrationId: string): Promise<void> {
  const { data: reg, error } = await admin
    .from("event_registrations")
    .select(
      "id, status, guest_name, guest_first_name, guest_email, marketing_opt_in, seats, companion_name, phone, safety_note, price_huf, confirmation_sent_at, events(id, kind, title, description, starts_at, ends_at, location, is_online, capacity)",
    )
    .eq("id", registrationId)
    .maybeSingle();
  if (error || !reg) throw new Error(`Ismeretlen foglalás: ${registrationId}`);
  if (reg.status !== "confirmed" || !reg.guest_email || !reg.guest_name) return;
  const ev = reg.events as unknown as { id: string; kind: string; description: string | null; title: string; starts_at: string; ends_at: string | null; location: string | null; is_online: boolean; capacity: number | null };

  if (!reg.confirmation_sent_at) {
    // Atomi foglalás (biztonsági audit M-2, 2026. december 15.): két párhuzamos Stripe-esemény (például
    // checkout.session.completed és async_payment_succeeded) közül csak az egyik küldhet levelet.
    const { data: claimed, error: claimError } = await admin
      .from("event_registrations")
      .update({ confirmation_sent_at: new Date().toISOString() })
      .eq("id", reg.id)
      .is("confirmation_sent_at", null)
      .select("id");
    if (claimError) throw new Error(`A visszaigazolás zárolása nem sikerült: ${claimError.message}`);
    if (!claimed?.length) return;

    const site = resolvedSiteUrl().replace(/\/$/, "");
    const training = ev.kind === "kepzes";
    const page = `${site}${training ? trainingPath(ev.id) : `/nyilt-estek/${ev.id}`}`;
    // Naptárba mentés: .ics melléklet (Apple, Outlook, Google is beolvassa) és Google Naptár link (2026. december 10.).
    const cal = training ? trainingCalendar(ev, page) : openEveningCalendar(ev, page);
    const mail = await sendEmail(
      reg.guest_email,
      `Visszaigazolás: ${ev.title}`,
      training ? trainingConfirmationParagraphs({ ...reg, guest_name: reg.guest_name }, ev) : confirmationParagraphs({ ...reg, guest_name: reg.guest_name }, ev),
      [
        { href: page, label: training ? "A Tréning részletei" : "Az est részletei" },
        { href: googleCalendarUrl(cal), label: "Hozzáadom a Google Naptárhoz" },
        ...encyclopediaEntries(ev.description).map((t) => ({ href: `${site}${t.href}`, label: `${t.name}: ismertető (${ENCYCLOPEDIA[t.kind]})` })),
      ],
      [{ filename: training ? "kepzes.ics" : "nyilt-est.ics", content: buildIcs(cal), contentType: "text/calendar; charset=utf-8; method=PUBLISH" }],
    );
    if (!mail.ok) {
      // A zár feloldása, hogy egy későbbi próbálkozás újra küldhesse.
      await admin.from("event_registrations").update({ confirmation_sent_at: null }).eq("id", reg.id);
      console.error("A visszaigazoló levél nem ment ki", reg.id, mail.error);
    }
    // Értesítő Bálintnak; ugyanabban az ágban, hogy foglalásonként egyszer menjen (a webhook-újrapróbálkozásnál ne ismétlődjön).
    await notifyAdmin(admin, { ...reg, guest_name: reg.guest_name, guest_email: reg.guest_email }, ev, mail.ok).catch((e) =>
      console.error("Az admin-értesítő nem ment ki", reg.id, e),
    );
    // Egységes lista (2026. december 19.): aki a jelentkezéskor kérte, a központi listára kerül (a fizetés igazolja a címet).
    if (reg.marketing_opt_in) {
      const added = await admin.rpc("arm_add_customer", {
        p_email: reg.guest_email,
        p_first_name: reg.guest_first_name ?? reg.guest_name.split(" ").slice(-1)[0] ?? "",
        p_source: training ? "/elo-esemenyek/trening" : "/nyilt-estek",
        p_tag: training ? "hr:trening" : "hr:est",
      });
      if (added.error) console.error("Központi listára vétel", reg.id, added.error.message);
    }
    // Aki jelentkezett, annak az eseményről szóló bevezető és triád leáll (akkor is, ha a további leveleket nem kérte).
    const stopped = await admin.rpc("arm_customer_registered", { p_email: reg.guest_email, p_event: ev.id });
    if (stopped.error) console.error("Eseménysorozat leállítása", reg.id, stopped.error.message);
  }
}

async function notifyAdmin(
  admin: Admin,
  reg: { id: string; guest_name: string; guest_email: string; seats: number; companion_name: string | null; phone: string | null; safety_note: string | null; price_huf: number },
  ev: { id: string; kind: string; title: string; starts_at: string; capacity: number | null },
  guestMailOk: boolean,
): Promise<void> {
  const { data: regs } = await admin.from("event_registrations").select("seats").eq("event_id", ev.id).neq("status", "cancelled");
  const taken = (regs ?? []).reduce((n, r) => n + (r.seats ?? 1), 0);
  const left = ev.capacity == null ? null : Math.max(ev.capacity - taken, 0);
  const tarsasag = resolvedTarsasagUrl().replace(/\/$/, "");
  const training = ev.kind === "kepzes";
  const res = await sendEmail(
    SITE.adminEmail,
    training ? `Új jelentkezés a Tréningre: ${reg.guest_name} (${ev.title})` : `Új Meditációs Est jelentkezés: ${reg.guest_name} (${reg.seats} jegy)`,
    [
      `Új jelentkezés érkezett, a fizetés sikeres volt.`,
      `${training ? "A Tréning" : "Az est"}: ${ev.title}, ${formatEventDate(ev.starts_at)}, ${formatTime(ev.starts_at)}`,
      `Jelentkező: ${reg.guest_name} (${reg.guest_email})${reg.phone ? `, telefon: ${reg.phone}` : ""}`,
      ...(training ? [] : [`Jegyek: ${reg.seats}${reg.seats === 2 ? `, kísérő: ${reg.companion_name ?? "nincs megadva"}` : ""}`]),
      `Fizetett összeg: ${formatHuf(reg.price_huf)}`,
      reg.safety_note?.trim() && !/^nincs\.?$/i.test(reg.safety_note.trim())
        ? "Egészségi megjegyzést is írt, az admin felületen a jelentkezők között látod."
        : "Egészségi megjegyzést nem írt.",
      left == null ? `Eddig ${taken} hely foglalt.` : `Foglalt helyek: ${taken} / ${ev.capacity}, szabad: ${left}.`,
      ...(guestMailOk ? [] : ["Figyelem: a jelentkezőnek a visszaigazoló levél nem ment ki, kérlek, írj neki."]),
    ],
    { href: `${tarsasag}/admin/esemenyek?esemeny=${ev.id}`, label: "Jelentkezők az admin felületen" },
  );
  if (!res.ok) throw new Error(String(res.error));
}

/** A levél helyszínsora: ismert helyszínnél a cím is, például „Udgama ECO Központ (1094 Budapest, Bokréta utca 32-36.)”. */
export function placeLine(place: string): string {
  if (!place) return "Budapest";
  const v = venueOf(place);
  const address = venueAddress(place);
  return v && address ? `${v.name} (${address})` : place;
}

type ConfirmEvent = { title: string; description: string | null; starts_at: string; ends_at: string | null; location: string | null; is_online: boolean };
type ConfirmReg = { guest_name: string; guest_first_name?: string | null; seats: number; companion_name: string | null; price_huf: number };

/** A visszaigazoló levél bekezdései (külön függvényben, hogy minta is készülhessen belőle). */
export function confirmationParagraphs(reg: ConfirmReg, ev: ConfirmEvent): string[] {
  const time = `${formatEventDate(ev.starts_at)}, ${formatTime(ev.starts_at)}${ev.ends_at ? ` és ${formatTime(ev.ends_at)} között` : ""}`;
  // A helyszín zárójeles megjegyzése (például „a pontos helyszín egyeztetés alatt”) a levélben külön mondat lesz.
  const rawPlace = ev.is_online ? "online" : (ev.location ?? "");
  const place = rawPlace.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const pending = /egyeztet|hamarosan|később/i.test(rawPlace) || !place;
  const bring = sectionOf(ev.description, /^mit hozz magaddal\??$/i);
  // A „jelentkezés előtt írj nekem” mondat a fizetés után már nem illik; helyette a levél saját kérése szerepel.
  const notFor = sectionOf(ev.description, /^kinek nem ajánlott\??$/i)
    ?.replace(/\s*Ha bizonytalan vagy[^.]*\./i, "")
    .trim();
  const entries = encyclopediaEntries(ev.description);

  const two = reg.seats === 2;
  return [
    `Szia ${reg.guest_first_name?.trim() || reg.guest_name.trim().split(/\s+/).slice(-1)[0]}!`,
    two
      ? `Köszönöm a jelentkezésed, megkaptam a fizetést (${formatHuf(reg.price_huf)}). Mindkét helyet lefoglaltam (${reg.guest_name}${reg.companion_name ? ` és ${reg.companion_name}` : " és kísérőd"}).`
      : `Köszönöm a jelentkezésed, megkaptam a fizetést (${formatHuf(reg.price_huf)}). A helyedet lefoglaltam.`,
    `Az est: ${ev.title}`,
    `Időpont: ${time}`,
    `Helyszín: ${placeLine(place)}${pending ? ". A pontos helyszínt e-mailben megírom, amint véglegessé válik." : ""}`,
    ...(bring ? [`Mit hozz magaddal? ${bring}`] : []),
    "Óvintézkedések:",
    ...(notFor ? [`${notFor} Ha ezek közül bármelyik érint, kérlek, az est előtt válaszolj erre a levélre, és átbeszéljük, hogyan vehetsz részt biztonságosan.`] : []),
    "Az esten mindenki a saját tempójában és a saját határain belül gyakorol: bármikor lassíthatsz, megállhatsz, vagy átválthatsz nyugodt légzésre. Ha szédülsz, zsibbadást vagy rosszullétet érzel, állj meg, ülj le, és szólj nekem.",
    ...(entries.length
      ? [
          `Ha előre olvasnál a gyakorlatról, a lenti ${entries.length > 1 ? "linkeken" : "linken"} megtalálod az ismertetőjét a gyűjteményemben: eredete, menete, tudományos háttere és a kockázatai.`,
        ]
      : []),
    `${two ? "Ha valamelyikőtök mégsem tud eljönni, a jegyet" : "Ha mégsem tudsz eljönni, a jegyedet"} átadhatod valaki másnak: elég, ha válaszolsz erre a levélre, és megírod az új résztvevő nevét és e-mail-címét.`,
    "Szeretettel várlak!",
  ];
}

/** Az egynapos tréning visszaigazoló levelének bekezdései. */
export function trainingConfirmationParagraphs(reg: ConfirmReg, ev: ConfirmEvent): string[] {
  const rawPlace = ev.is_online ? "online" : (ev.location ?? "");
  const place = rawPlace.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const pending = /egyeztet|hamarosan|később/i.test(rawPlace) || !place;
  const bring = sectionOf(ev.description, /^mit hozz magaddal\??$/i);
  return [
    `Szia ${reg.guest_first_name?.trim() || reg.guest_name.trim().split(/\s+/).slice(-1)[0]}!`,
    `Köszönöm a jelentkezésed, megkaptam a fizetést (${formatHuf(reg.price_huf)}). A helyedet lefoglaltam, nagyon örülök, hogy jössz.`,
    `A Tréning: ${ev.title}`,
    `Időpont: ${formatEventDate(ev.starts_at)}, ${TRAINING_SCHEDULE}.`,
    `Helyszín: ${placeLine(place)}${pending ? ". A pontos helyszínt e-mailben megírom, amint véglegessé válik." : ""}`,
    ...(bring ? [`Mit hozz magaddal? ${bring}`] : []),
    "Egész nap a saját tempódban és a saját határaidon belül gyakorolsz: bármikor lassíthatsz, megállhatsz, vagy átválthatsz nyugodt légzésre. Ha szédülsz, zsibbadást vagy rosszullétet érzel, állj meg, ülj le, és szólj nekem.",
    "Ha van olyan egészségi állapotod, amelyről a jelentkezéskor nem írtál, de fontos lehet, kérlek, a Tréning előtt válaszolj erre a levélre, és átbeszéljük.",
    "Ha mégsem tudsz eljönni, a helyedet átadhatod valaki másnak: elég, ha válaszolsz erre a levélre, és megírod az új résztvevő nevét és e-mail-címét.",
    "Elégedettségi garancia: ha úgy érzed, nem érte meg, szólj nekem a Tréning végén, és kérdés nélkül visszaadom a teljes részvételi díjat.",
    "Szeretettel várlak!",
  ];
}

const ENCYCLOPEDIA: Record<TechEntry["kind"], string> = {
  a: "Ászanák Gyűjteménye",
  m: "Meditációk Gyűjteménye",
  b: "Légzéstechnikák Gyűjteménye",
  t: "Mantrák Gyűjteménye",
};

/** Az est leírásában linkelt Tudástár-adatlapok (ászana, meditáció, légzéstechnika, mantra), ismétlés nélkül. */
function encyclopediaEntries(description: string | null): TechEntry[] {
  if (!description) return [];
  const out = new Map<string, TechEntry>();
  for (const url of description.match(/(?:https?:\/\/(?:www\.)?akardosbalint\.hu)?\/(?:asanak|meditaciok|legzestechnikak|mantrak)\/[a-z0-9-]+/gi) ?? []) {
    const href = techHrefOf(url);
    const entry = href && techEntry(href);
    if (entry) out.set(entry.href, entry);
  }
  return [...out.values()];
}

/** Az est leírásából egy címsoros szakasz szövege (például a „Mit hozz magaddal?” rész). */
export function sectionOf(description: string | null, heading: RegExp): string | null {
  if (!description) return null;
  for (const block of description.replace(/\r\n/g, "\n").split(/\n\s*\n/)) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length > 1 && heading.test(lines[0])) return lines.slice(1).join(" ");
  }
  return null;
}
