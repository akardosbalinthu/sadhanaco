import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/database.types";
import { OPEN_EVENING_FORM, openEveningFormResponseUrl } from "@/lib/open-evening-form";
import { sendEmail } from "@/lib/email";
import { formatEventDate, formatHuf, formatTime, SITE } from "@/lib/site";

type Admin = SupabaseClient<Database>;

/**
 * Sikeres fizetés után (Stripe webhook): a jelentkezés továbbítása Bálint Google-űrlapjába,
 * majd a visszaigazoló levél. Mindkét lépés legfeljebb egyszer fut le (form_forwarded_at,
 * confirmation_sent_at). Ha az űrlapba küldés nem sikerül, hibát dob: a Stripe később újrapróbálja,
 * az adatok addig az adatbázisban vannak.
 */
export async function finalizeOpenEveningBooking(admin: Admin, registrationId: string): Promise<void> {
  const { data: reg, error } = await admin
    .from("event_registrations")
    .select(
      "id, status, guest_name, guest_email, seats, companion_name, phone, safety_note, price_huf, form_forwarded_at, confirmation_sent_at, events(title, starts_at, ends_at, location, is_online)",
    )
    .eq("id", registrationId)
    .maybeSingle();
  if (error || !reg) throw new Error(`Ismeretlen Nyílt Est foglalás: ${registrationId}`);
  if (reg.status !== "confirmed" || !reg.guest_email || !reg.guest_name) return;
  const ev = reg.events as unknown as { title: string; starts_at: string; ends_at: string | null; location: string | null; is_online: boolean };

  if (!reg.form_forwarded_at) {
    const E = OPEN_EVENING_FORM.entries;
    const body = new URLSearchParams();
    body.set(E.fullName, reg.guest_name);
    body.set(E.email, reg.guest_email);
    if (reg.phone) body.set(E.phone, reg.phone);
    body.set(E.headcount, reg.seats === 2 ? "2 fő" : "1 fő");
    if (reg.seats === 2 && reg.companion_name) body.set(E.companion, reg.companion_name);
    body.set(E.health, reg.safety_note ?? "Nincs");
    body.set(E.confirm, OPEN_EVENING_FORM.confirmText);
    const res = await fetch(openEveningFormResponseUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
      redirect: "follow",
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`A Google-űrlapba küldés nem sikerült (${res.status}).`);
    await admin.from("event_registrations").update({ form_forwarded_at: new Date().toISOString() }).eq("id", reg.id);
  }

  if (!reg.confirmation_sent_at) {
    const first = reg.guest_name.trim().split(/\s+/).slice(-1)[0];
    const when = `${formatEventDate(ev.starts_at)}, ${formatTime(ev.starts_at)}${ev.ends_at ? ` és ${formatTime(ev.ends_at)} között` : ""}`;
    const where = ev.is_online ? " (online)" : ev.location ? `, ${ev.location}` : "";
    const mail = await sendEmail(reg.guest_email, `Visszaigazolás: ${ev.title}`, [
      `Kedves ${first}!`,
      `Köszönöm, megkaptam a fizetést (${formatHuf(reg.price_huf)}), a ${reg.seats === 2 ? `két helyetek (${reg.guest_name} és ${reg.companion_name ?? "kísérő"})` : "helyed"} le van foglalva. Szeretettel várlak: ${ev.title}, ${when}${where}.`,
      "Ha mégsem tudsz eljönni, a jegyed átadhatod valaki másnak: elég, ha válaszolsz erre a levélre, és megírod az új résztvevő nevét és e-mail-címét. A részvételi díjat nem tudom visszatéríteni; ha viszont én mondom le az estet, a teljes összeget visszakapod.",
      "A számlát külön küldöm.",
    ]);
    if (mail.ok) {
      await admin.from("event_registrations").update({ confirmation_sent_at: new Date().toISOString() }).eq("id", reg.id);
    } else {
      console.error("Nyílt Est visszaigazolás nem ment ki", reg.id, mail.error, SITE.email);
    }
  }
}
