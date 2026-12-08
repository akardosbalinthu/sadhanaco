"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { back, budapestLocalToIso, requireAdmin } from "@/lib/admin";
import { announceOpenEveningToWaitlist } from "@/lib/announce";
import { OPEN_EVENING_PRICE_HUF } from "@/lib/open-evening-form";
import { formatHuf, tp } from "@/lib/site";

const uuid = z.string().uuid();
const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const optStr = (fd: FormData, k: string) => str(fd, k) || null;
const bool = (fd: FormData, k: string) => fd.get(k) === "on";
const intOrNull = (fd: FormData, k: string) => {
  const v = str(fd, k);
  if (v === "") return null;
  const n = Number(v.replace(/\s/g, ""));
  return Number.isFinite(n) ? Math.round(n) : NaN;
};

const whenFmt = new Intl.DateTimeFormat("hu-HU", { timeZone: "Europe/Budapest", dateStyle: "full", timeStyle: "short" });

type Admin = Awaited<ReturnType<typeof requireAdmin>>["supabase"];

function done(path: string, error: { message: string } | null, ok: string): never {
  revalidatePath(tp("/admin"), "layout");
  back(path, error ? { hiba: error.message } : { ok });
}

/** A nyilvános Nyílt Est oldal frissítése esemény-módosítás után. */
function refreshPublic() {
  revalidatePath("/nyilt-estek");
  revalidatePath("/");
}

// ---------------------------------------------------------------------------
// Áttekintés
// ---------------------------------------------------------------------------

export async function markNotificationRead(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuid.parse(formData.get("id"));
  const { error } = await supabase.from("admin_notifications").update({ read_at: new Date().toISOString() }).eq("id", id);
  done("", error, "Értesítés kipipálva.");
}

// ---------------------------------------------------------------------------
// Fiókok
// ---------------------------------------------------------------------------

export async function setRole(formData: FormData) {
  const { supabase, isSuperadmin, user } = await requireAdmin();
  const id = uuid.parse(formData.get("id"));
  const role = z.enum(["member", "admin"]).parse(formData.get("role"));
  if (!isSuperadmin) back("/fiokok", { hiba: "Szerepkört csak superadmin oszthat." });
  if (id === user.id) back("/fiokok", { hiba: "A saját szerepköröd nem módosíthatod." });
  const { error } = await supabase.from("profiles").update({ role }).eq("id", id);
  done("/fiokok", error, role === "admin" ? "Admin jogot kapott." : "Az admin jog visszavonva.");
}

// ---------------------------------------------------------------------------
// Számlák
// ---------------------------------------------------------------------------

export async function setInvoiceNumber(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuid.parse(formData.get("id"));
  const number = z.string().trim().min(1).max(100).safeParse(formData.get("number"));
  if (!number.success) back("/szamlak", { hiba: "Add meg a számla sorszámát." });
  const { error } = await supabase.from("invoices").update({ provider_invoice_number: number.data }).eq("id", id);
  done("/szamlak", error, `A sorszám rögzítve: ${number.data}`);
}

// ---------------------------------------------------------------------------
// Nyílt Estek
// ---------------------------------------------------------------------------

export async function createEvent(formData: FormData) {
  const { supabase } = await requireAdmin();
  const startsAt = budapestLocalToIso(str(formData, "starts_at"));
  const title = str(formData, "title");
  if (!startsAt || !title) back("/esemenyek", { hiba: "A cím és a kezdés időpontja kötelező." });

  // Adomány alapú: a részvétel díjmentes, a helyszínen belátás szerint támogatható (online fizetés nincs).
  const donation = bool(formData, "donation_based");
  const priceInput = intOrNull(formData, "price_huf");
  const price = donation ? 0 : (priceInput ?? OPEN_EVENING_PRICE_HUF);
  const capacity = intOrNull(formData, "capacity");
  if (Number.isNaN(price) || Number.isNaN(capacity)) back("/esemenyek", { hiba: "A létszám és a díj csak szám lehet." });

  const row = {
    kind: "nyilt_est" as const,
    title,
    description: optStr(formData, "description"),
    location: optStr(formData, "location"),
    is_online: bool(formData, "is_online"),
    starts_at: startsAt,
    ends_at: budapestLocalToIso(str(formData, "ends_at")),
    capacity,
    members_only: false,
    allowed_tiers: ["tarsasagi", "belso_kor"] as ("tarsasagi" | "belso_kor")[],
    requires_retreat_unlock: false,
    registration_opens_at: budapestLocalToIso(str(formData, "registration_opens_at")) ?? new Date().toISOString(),
    registration_closes_at: budapestLocalToIso(str(formData, "registration_closes_at")),
    price_tarsasagi_huf: price,
    price_belso_kor_huf: price,
    price_external_huf: price,
    donation_based: donation,
    is_published: bool(formData, "is_published"),
  };
  const { data, error } = await supabase.from("events").insert(row).select("id").single();
  if (error) back("/esemenyek", { hiba: error.message });
  if (row.is_published) await announceEvent(supabase, data.id);
  refreshPublic();
  revalidatePath(tp("/admin"), "layout");
  back(`/esemenyek?esemeny=${data.id}`, {
    ok: row.is_published ? "A Nyílt Est létrejött és kikerült az oldalra; az értesítési listán szereplők levelet kapnak." : "A Nyílt Est létrejött piszkozatként.",
  });
}

export async function publishEvent(formData: FormData) {
  return setEventState(formData, "publish");
}
export async function unpublishEvent(formData: FormData) {
  return setEventState(formData, "unpublish");
}
export async function cancelEvent(formData: FormData) {
  return setEventState(formData, "cancel");
}

async function setEventState(formData: FormData, op: "publish" | "unpublish" | "cancel") {
  const { supabase } = await requireAdmin();
  const id = uuid.parse(formData.get("id"));
  if (op === "cancel" && formData.get("confirm") !== "on") back(`/esemenyek?esemeny=${id}`, { hiba: "A lemondáshoz pipáld be a megerősítést." });
  const patch =
    op === "publish" ? { is_published: true } : op === "unpublish" ? { is_published: false } : { cancelled_at: new Date().toISOString() };
  const { error } = await supabase.from("events").update(patch).eq("id", id);
  if (!error && op === "publish") await announceEvent(supabase, id);
  refreshPublic();
  done(
    `/esemenyek?esemeny=${id}`,
    error,
    op === "cancel"
      ? "A Nyílt Est lemondva. A résztvevőknek írj, és a befizetett díjat a Stripe-ban térítsd vissza."
      : op === "publish"
        ? "Közzétéve; az értesítési listán szereplők levelet kapnak (ha még nem kaptak róla)."
        : "Visszavonva piszkozatba.",
  );
}

/** Közzétett Nyílt Est → levél az értesítési listára (eseményenként egyszer). */
async function announceEvent(supabase: Admin, id: string) {
  const { data: e } = await supabase.from("events").select("kind, starts_at, is_online, location, price_external_huf, donation_based").eq("id", id).single();
  if (!e || e.kind !== "nyilt_est") return;
  const where = e.is_online ? "online, élőben" : e.location ?? "a helyszínt hamarosan megírom";
  announceOpenEveningToWaitlist(id, {
    subject: `Új Nyílt Meditációs Est: ${whenFmt.format(new Date(e.starts_at))}`,
    paragraphs: [
      "Kiírtam a következő Nyílt Meditációs Estet, és ahogy kérted, szólok.",
      `Időpont: ${whenFmt.format(new Date(e.starts_at))}. Helyszín: ${where}.`,
      ...(e.price_external_huf && !e.donation_based
        ? [`Részvételi díj: ${formatHuf(e.price_external_huf)} / fő, a jelentkezéskor bankkártyával fizetve.`]
        : []),
      "A helyek száma korlátozott, ezért ha szeretnél jönni, érdemes most lefoglalni.",
      "Bálint",
    ],
  });
}

/** Meglévő Nyílt Est adomány alapúvá tétele (az árak 0-ra állnak) vagy visszaállítása. */
export async function setDonationBased(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuid.parse(formData.get("id"));
  const on = formData.get("on") === "true";
  const patch = on ? { donation_based: true, price_tarsasagi_huf: 0, price_belso_kor_huf: 0, price_external_huf: 0 } : { donation_based: false };
  const { error } = await supabase.from("events").update(patch).eq("id", id);
  refreshPublic();
  done(
    `/esemenyek?esemeny=${id}`,
    error,
    on ? "Az est adomány alapú lett; a részvétel díjmentes." : "Az est már nem adomány alapú. Ha díjat kérnél, hozz létre új estet a díjjal.",
  );
}
