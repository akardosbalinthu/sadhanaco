import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/database.types";
import { sendEmail } from "@/lib/email";
import { formatEventDate, formatHuf, formatTime, resolvedSiteUrl } from "@/lib/site";

type Admin = SupabaseClient<Database>;

/**
 * Sikeres fizetés után (Stripe webhook): a visszaigazoló levél, legfeljebb egyszer (confirmation_sent_at).
 * A jelentkezés az adatbázisban van, az admin felület Nyílt Estek oldalán látszik; külső rendszerbe nem megy.
 */
export async function finalizeOpenEveningBooking(admin: Admin, registrationId: string): Promise<void> {
  const { data: reg, error } = await admin
    .from("event_registrations")
    .select(
      "id, status, guest_name, guest_first_name, guest_email, seats, companion_name, phone, safety_note, price_huf, confirmation_sent_at, events(id, title, description, starts_at, ends_at, location, is_online)",
    )
    .eq("id", registrationId)
    .maybeSingle();
  if (error || !reg) throw new Error(`Ismeretlen Nyílt Est foglalás: ${registrationId}`);
  if (reg.status !== "confirmed" || !reg.guest_email || !reg.guest_name) return;
  const ev = reg.events as unknown as { id: string; description: string | null; title: string; starts_at: string; ends_at: string | null; location: string | null; is_online: boolean };

  if (!reg.confirmation_sent_at) {
    const mail = await sendEmail(reg.guest_email, `Visszaigazolás: ${ev.title}`, confirmationParagraphs({ ...reg, guest_name: reg.guest_name }, ev), {
      href: `${resolvedSiteUrl().replace(/\/$/, "")}/nyilt-estek/${ev.id}`,
      label: "Az est részletei",
    });
    if (mail.ok) {
      await admin.from("event_registrations").update({ confirmation_sent_at: new Date().toISOString() }).eq("id", reg.id);
    } else {
      console.error("Nyílt Est visszaigazolás nem ment ki", reg.id, mail.error);
    }
  }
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

  const two = reg.seats === 2;
  return [
    `Szia ${reg.guest_first_name?.trim() || reg.guest_name.trim().split(/\s+/).slice(-1)[0]}!`,
    two
      ? `Köszönöm a jelentkezésed, megkaptam a fizetést (${formatHuf(reg.price_huf)}). Mindkét helyet lefoglaltam (${reg.guest_name}${reg.companion_name ? ` és ${reg.companion_name}` : " és kísérőd"}).`
      : `Köszönöm a jelentkezésed, megkaptam a fizetést (${formatHuf(reg.price_huf)}). A helyedet lefoglaltam.`,
    `Az est: ${ev.title}`,
    `Időpont: ${time}`,
    `Helyszín: ${place || "Budapest"}${pending ? ". A pontos helyszínt e-mailben megírom, amint véglegessé válik." : ""}`,
    ...(bring ? [`Mit hozz magaddal? ${bring}`] : []),
    `${two ? "Ha valamelyikőtök mégsem tud eljönni, a jegyet" : "Ha mégsem tudsz eljönni, a jegyedet"} átadhatod valaki másnak: elég, ha válaszolsz erre a levélre, és megírod az új résztvevő nevét és e-mail-címét.`,
    "Szeretettel várlak!",
  ];
}

/** Az est leírásából egy címsoros szakasz szövege (például a „Mit hozz magaddal?” rész). */
function sectionOf(description: string | null, heading: RegExp): string | null {
  if (!description) return null;
  for (const block of description.replace(/\r\n/g, "\n").split(/\n\s*\n/)) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length > 1 && heading.test(lines[0])) return lines.slice(1).join(" ");
  }
  return null;
}
