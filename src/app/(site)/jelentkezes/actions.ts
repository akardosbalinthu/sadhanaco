"use server";

import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";

/** A konzultációs időpont lefoglalása a jelentkezés tokenjével. */
export async function bookSlot(fd: FormData) {
  const token = String(fd.get("t") ?? "");
  const slotId = String(fd.get("slot") ?? "");
  const admin = createAdminClient();
  const { error } = await admin.rpc("book_consultation_slot", { p_token: token, p_slot_id: slotId });
  if (error) {
    const msg =
      error.hint === "SLOT_TAKEN"
        ? "Ezt az időpontot közben valaki más lefoglalta. Kérlek, válassz egy másikat."
        : error.hint === "ALREADY_BOOKED"
        ? "Már van lefoglalt időpontod."
        : "Ez az időpont most nem foglalható. Kérlek, válassz egy másikat.";
    redirect(`/jelentkezes/idopont?t=${encodeURIComponent(token)}&hiba=${encodeURIComponent(msg)}`);
  }
  const { notifyBooking } = await import("@/lib/consultation");
  await notifyBooking(token);
  redirect(`/jelentkezes/idopont?t=${encodeURIComponent(token)}&ok=1`);
}

