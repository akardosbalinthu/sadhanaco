"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { back, budapestLocalToIso, requireAdmin } from "@/lib/admin";
import { announceOpenEveningToWaitlist } from "@/lib/announce";
import { OPEN_EVENING_PRICE_HUF } from "@/lib/open-evening-form";
import { TRAINING_PRICE_HUF } from "@/lib/training-path";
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

/** A nyilvános oldalak (Élő események, Meditációs Est és tréning oldalai, főoldal) frissítése esemény-módosítás után. */
function refreshPublic() {
  revalidatePath("/elo-esemenyek", "layout");
  revalidatePath("/nyilt-estek", "layout");
  revalidatePath("/");
}

const eventKind = z.enum(["nyilt_est", "kepzes"]);
const kindName = (k: string) => (k === "kepzes" ? "A tréning" : "A Meditációs Est");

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
// Élő események: Meditációs Estek és egynapos tréningek (2026. december 10.)
// ---------------------------------------------------------------------------

export async function createEvent(formData: FormData) {
  const { supabase } = await requireAdmin();
  const startsAt = budapestLocalToIso(str(formData, "starts_at"));
  const title = str(formData, "title");
  if (!startsAt || !title) back("/esemenyek", { hiba: "A cím és a kezdés időpontja kötelező." });

  const kind = eventKind.catch("nyilt_est").parse(formData.get("kind"));
  // Adomány alapú: a részvétel díjmentes, a helyszínen belátás szerint támogatható (online fizetés nincs; tréningnél nincs ilyen).
  const donation = kind === "nyilt_est" && bool(formData, "donation_based");
  const priceInput = intOrNull(formData, "price_huf");
  const price = donation ? 0 : (priceInput ?? (kind === "kepzes" ? TRAINING_PRICE_HUF : OPEN_EVENING_PRICE_HUF));
  const capacity = intOrNull(formData, "capacity");
  if (Number.isNaN(price) || Number.isNaN(capacity)) back("/esemenyek", { hiba: "A létszám és a díj csak szám lehet." });

  const row = {
    kind,
    title,
    description: optStr(formData, "description"),
    location: optStr(formData, "location"),
    is_online: kind === "nyilt_est" && bool(formData, "is_online"),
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
    ok:
      kind === "kepzes"
        ? row.is_published
          ? "A tréning létrejött, és kikerült az Élő események oldalra."
          : "A tréning létrejött piszkozatként."
        : row.is_published
          ? "A Meditációs Est létrejött és kikerült az oldalra; az értesítési listán szereplők levelet kapnak."
          : "A Meditációs Est létrejött piszkozatként.",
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
  const { data: ev, error } = await supabase.from("events").update(patch).eq("id", id).select("kind").single();
  if (!error && op === "publish") await announceEvent(supabase, id);
  refreshPublic();
  done(
    `/esemenyek?esemeny=${id}`,
    error,
    op === "cancel"
      ? `${kindName(ev?.kind ?? "")} lemondva. A résztvevőknek írj, és a befizetett díjat a Stripe-ban térítsd vissza.`
      : op === "publish"
        ? "Közzétéve; az értesítési listán szereplők levelet kapnak (ha még nem kaptak róla)."
        : "Visszavonva piszkozatba.",
  );
}

/** Közzétett Meditációs Est → levél az értesítési listára (eseményenként egyszer). */
async function announceEvent(supabase: Admin, id: string) {
  const { data: e } = await supabase.from("events").select("kind, starts_at, is_online, location, price_external_huf, donation_based").eq("id", id).single();
  if (!e || e.kind !== "nyilt_est") return;
  const where = e.is_online ? "online, élőben" : e.location ?? "a helyszínt hamarosan megírom";
  announceOpenEveningToWaitlist(id, {
    subject: `Új Meditációs Est: ${whenFmt.format(new Date(e.starts_at))}`,
    paragraphs: [
      "Kiírtam a következő Meditációs Estet, és ahogy kérted, szólok.",
      `Időpont: ${whenFmt.format(new Date(e.starts_at))}. Helyszín: ${where}.`,
      ...(e.price_external_huf && !e.donation_based
        ? [`Részvételi díj: ${formatHuf(e.price_external_huf)} / fő, a jelentkezéskor bankkártyával fizetve.`]
        : []),
      "A helyek száma korlátozott, ezért ha szeretnél jönni, érdemes most lefoglalni.",
      "Bálint",
    ],
  });
}

/** Meglévő Meditációs Est adomány alapúvá tétele (az árak 0-ra állnak) vagy visszaállítása. */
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

/**
 * Meglévő esemény adatainak módosítása (cím, leírás, helyszín, időpontok, létszám, díj, jelentkezési határidő).
 * A díj csak az új jelentkezésekre vonatkozik; a már fizetett jelentkezések összege nem változik.
 */
export async function updateEvent(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuid.parse(formData.get("id"));
  const path = `/esemenyek?esemeny=${id}`;
  const startsAt = budapestLocalToIso(str(formData, "starts_at"));
  const title = str(formData, "title");
  if (!startsAt || !title) back(path, { hiba: "A cím és a kezdés időpontja kötelező." });
  const capacity = intOrNull(formData, "capacity");
  const price = intOrNull(formData, "price_huf");
  if (Number.isNaN(price) || Number.isNaN(capacity) || (price !== null && price < 0) || (capacity !== null && capacity < 1)) {
    back(path, { hiba: "A létszám és a díj csak pozitív szám lehet." });
  }
  const { data: current } = await supabase.from("events").select("donation_based").eq("id", id).single();
  const patch = {
    title,
    description: optStr(formData, "description"),
    location: optStr(formData, "location"),
    starts_at: startsAt,
    ends_at: budapestLocalToIso(str(formData, "ends_at")),
    capacity,
    registration_closes_at: budapestLocalToIso(str(formData, "registration_closes_at")),
    ...(current?.donation_based || price === null ? {} : { price_external_huf: price, price_tarsasagi_huf: price, price_belso_kor_huf: price }),
  };
  const { error } = await supabase.from("events").update(patch).eq("id", id);
  refreshPublic();
  done(path, error, "Az adatok elmentve.");
}

/** Céges ajánlatkérés állapotának és jegyzetének módosítása (a „Bevezetés a Jelenlétbe” tréningre). */
export async function setInquiryStatus(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuid.parse(formData.get("id"));
  const status = z.enum(["uj", "folyamatban", "ajanlat_kiment", "megnyert", "nem_lett"]).parse(formData.get("status"));
  const note = optStr(formData, "admin_note");
  const { error } = await supabase.from("business_inquiries").update({ status, admin_note: note }).eq("id", id);
  done("/esemenyek#ajanlatkeresek", error, "Az ajánlatkérés elmentve.");
}
