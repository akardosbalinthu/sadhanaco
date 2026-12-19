"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { OPEN_EVENING_HEADCOUNTS } from "@/lib/open-evening-form";
import { createAdminClient } from "@/lib/supabase/admin";
import { getStripe } from "@/lib/stripe";
import { resolvedSiteUrl, SITE } from "@/lib/site";
import { trainingPath } from "@/lib/training-path";
import { personName } from "@/lib/form-validation";
import { clientIp, formLimits, TOO_MANY, withinLimits } from "@/lib/rate-limit";
import { BOT_CHECK_FAILED, verifyTurnstile } from "@/lib/turnstile";

export type OpenEveningState = { status: "idle" } | { status: "error"; message: string } | { status: "done"; message: string };

const schema = z
  .object({
    eventId: z.string().uuid(),
    lastName: personName(60),
    firstName: personName(60),
    email: z.string().trim().toLowerCase().email().max(200),
    phone: z.string().trim().max(30).regex(/^\+?[0-9 ()/-]{6,30}$/).optional(),
    headcount: z.enum(OPEN_EVENING_HEADCOUNTS).default("1 fő"),
    companion: personName(120).optional(),
    healthStatus: z.enum(["nincs", "van"]),
    health: z.string().trim().max(1000).optional(),
    healthConsent: z.literal("on").optional(),
    privacy: z.literal("on"),
    terms: z.literal("on"),
    marketing: z.literal("on").optional(),
  })
  .refine((d) => d.headcount === "1 fő" || (d.companion ?? "").length >= 2, { path: ["companion"] })
  // „Nincs ilyen” választásnál a rögzített válasz „Nincs” (az admin felület és a levelek így változatlanok).
  .refine((d) => d.healthStatus === "nincs" || (d.health ?? "").length >= 2, { path: ["health"] })
  // A leírt egészségi állapot kezeléséhez külön, kifejezett hozzájárulás kell (GDPR 9. cikk (2) a)).
  .refine((d) => d.healthStatus === "nincs" || d.healthConsent === "on", { path: ["healthConsent"] })
  .transform((d) => ({ ...d, health: d.healthStatus === "nincs" ? "Nincs" : (d.health as string) }));

const MESSAGES: Record<string, string> = {
  lastName: "Kérlek, add meg a vezetékneved (csak betűk, szóköz és kötőjel).",
  firstName: "Kérlek, add meg a keresztneved (csak betűk, szóköz és kötőjel).",
  email: "Kérlek, adj meg egy érvényes e-mail-címet.",
  phone: "Kérlek, adj meg egy érvényes telefonszámot, vagy hagyd üresen a mezőt.",
  headcount: "Kérlek, válaszd ki, hány főre jelentkezel.",
  companion: "Ha 2 főre jelentkezel, kérlek, add meg a kísérőd nevét.",
  healthStatus: "Kérlek, válaszolj az egészségi állapotra vonatkozó kérdésre.",
  health: "Kérlek, írd le röviden, mit fontos tudnom az egészségi állapotodról.",
  healthConsent: "Kérlek, járulj hozzá, hogy az egészségi állapotodra vonatkozó válaszodat kezeljem, különben nem tudom biztonságosan vezetni a gyakorlást.",
  privacy: "Kérlek, jelöld be, hogy elolvastad az adatkezelési tájékoztatót.",
  terms: "Kérlek, fogadd el az ÁSZF-et és a részvételi feltételeket.",
};

const HINTS: Record<string, string> = {
  EVENT_FULL: "Erre az alkalomra minden hely betelt.",
  ONE_SEAT_LEFT: "Erre az alkalomra két hely már nem foglalható. Ha egyedül jönnél, válaszd az 1 főt.",
  ALREADY_REGISTERED: "Ezzel az e-mail-címmel már van fizetett jelentkezés erre az alkalomra.",
  REGISTRATION_NOT_OPEN: "A jelentkezés még nem nyílt meg.",
  REGISTRATION_CLOSED: "A jelentkezés erre az alkalomra lezárult.",
  NOT_PUBLIC_EVENT: "Erre az alkalomra online nem lehet jelentkezni.",
  EVENT_NOT_FOUND: "Ez az alkalom nem érhető el.",
  INVALID_GUEST: "Kérlek, add meg a neved és egy érvényes e-mail-címet.",
  INVALID_PHONE: MESSAGES.phone,
  COMPANION_REQUIRED: MESSAGES.companion,
  NOTE_REQUIRED: MESSAGES.health,
  INVALID_SEATS: "A Tréningre jelentkezésenként egy helyet foglalhatsz. Ha valakivel együtt jönnél, ő is töltse ki az űrlapot.",
  CONSENT_REQUIRED: MESSAGES.healthConsent,
  TOO_MANY_PENDING: "Most sokan fizetnek egyszerre erre az alkalomra. Kérlek, próbáld újra fél óra múlva, vagy írj nekem.",
};

/**
 * Meditációs Est és egynapos tréning jelentkezése (fizetős): hely tartása az adatbázisban
 * (reserve_open_evening; Meditációs Estre 1 vagy 2 hely, tréningre 1) → a feltételek elfogadásának rögzítése → Stripe Checkout.
 * A sikeres fizetést a Stripe webhook véglegesíti (visszaigazoló levél); a jelentkezők az admin felületen látszanak.
 */
export async function submitOpenEvening(_prev: OpenEveningState, fd: FormData): Promise<OpenEveningState> {
  if (typeof fd.get("website") === "string" && (fd.get("website") as string).length > 0) {
    return { status: "done", message: "Köszönöm!" };
  }
  const str = (k: string) => {
    const v = fd.get(k);
    return typeof v === "string" && v.trim() !== "" ? v : undefined;
  };
  const parsed = schema.safeParse({
    eventId: str("eventId"),
    lastName: str("lastName"),
    firstName: str("firstName"),
    email: str("email"),
    phone: str("phone"),
    headcount: str("headcount"),
    companion: str("companion"),
    healthStatus: str("healthStatus"),
    health: str("health"),
    healthConsent: str("healthConsent"),
    privacy: str("privacy"),
    terms: str("terms"),
    marketing: str("marketing"),
  });
  if (!parsed.success) {
    const k = String(parsed.error.issues[0]?.path?.[0] ?? "");
    return { status: "error", message: MESSAGES[k] ?? "Kérlek, ellenőrizd a megadott adatokat." };
  }
  const d = parsed.data;

  // Visszaélés ellen (audit H-1): botvédelem és adatbázisban tárolt kéréskorlát. Minden jelentkezés 35 percre helyet tart,
  // ezért robotokkal egy alkalom „betelt” állapotba hozható lenne; a függő helyek felső határát az adatbázis is őrzi.
  const ip = await clientIp();
  if (!(await verifyTurnstile(fd, ip, "jelentkezes"))) return { status: "error", message: BOT_CHECK_FAILED };
  const limits = formLimits("jelentkezes", ip, { email: d.email, perIpHour: 6, perEmailDay: 6, globalHour: 120 });
  limits.push({ bucket: "jelentkezes:esemeny-ip", key: `${d.eventId}:${limits[0].key}`, limit: 3, windowSeconds: 3600 });
  if (!(await withinLimits(limits))) return { status: "error", message: `${TOO_MANY} Ha gond van, írj nekem: ${SITE.email}` };

  const seats = d.headcount === "2 fő" ? 2 : 1;
  const fullName = `${d.lastName} ${d.firstName}`;
  const admin = createAdminClient();
  const failed = `Most nem sikerült elindítani a fizetést. Kérlek, próbáld újra, vagy írj nekem: ${SITE.email}`;

  const { data: reg, error } = await admin.rpc("reserve_open_evening", {
    p_event_id: d.eventId,
    p_name: fullName,
    p_email: d.email,
    p_seats: seats,
    p_companion: seats === 2 ? (d.companion ?? "") : "",
    p_phone: d.phone ?? "",
    p_health: d.health,
    p_consent: true,
  });
  if (error || !reg) {
    return { status: "error", message: HINTS[error?.hint ?? ""] ?? failed };
  }

  // A keresztnév a visszaigazoló levél megszólításához („Szia Anna!”).
  // Az egységes hozzájárulás a sikeres fizetés után érvényesül (finalizeOpenEveningBooking → arm_add_customer).
  await admin.from("event_registrations").update({ guest_first_name: d.firstName, marketing_opt_in: d.marketing === "on" }).eq("id", reg.id);

  const { data: ev } = await admin.from("events").select("title, kind, price_external_huf").eq("id", d.eventId).single();
  const unit = ev?.price_external_huf ?? 0;
  // A tréning külön terméken, külön útvonalon és külön webhook-ágon fut (számlatétel: kepzes).
  const training = ev?.kind === "kepzes";
  const productCode = training ? "kepzes" : "nyilt_est_kulsos";
  const metaKind = training ? "training_guest" : "open_evening_guest";
  const pagePath = training ? trainingPath(d.eventId) : `/nyilt-estek/${d.eventId}`;

  let url: string | null = null;
  try {
    const h = await headers();
    const { data: settings } = await admin.from("app_settings").select("terms_version").single();
    const { data: product } = await admin.from("price_catalog").select("stripe_product_id, label").eq("code", productCode).maybeSingle();
    // Ha a terméknek még nincs Stripe-megfelelője (a tréningnél az első fizetéskor), létrehozzuk és elmentjük.
    // Az idempotenciakulcs miatt párhuzamos jelentkezésekből sem lesz két termék.
    if (product && !product.stripe_product_id) {
      try {
        const created = await getStripe().products.create(
          { name: training ? "Egynapos Tréning" : product.label, metadata: { code: productCode } },
          { idempotencyKey: `price-catalog-product-${productCode}` },
        );
        await admin.from("price_catalog").update({ stripe_product_id: created.id, updated_at: new Date().toISOString() }).eq("code", productCode);
        product.stripe_product_id = created.id;
      } catch (e) {
        console.error("A Stripe-termék létrehozása nem sikerült, termék nélkül folytatom", e);
      }
    }
    const base = resolvedSiteUrl().replace(/\/$/, "");
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      locale: "hu",
      line_items: [
        {
          quantity: seats,
          price_data: {
            currency: "huf",
            unit_amount: unit * 100,
            ...(product?.stripe_product_id
              ? { product: product.stripe_product_id }
              : { product_data: { name: training ? `${ev?.title ?? "Egynapos Tréning"} (egynapos Tréning)` : `Meditációs Est: ${ev?.title ?? ""}` } }),
          },
        },
      ],
      customer_email: d.email,
      billing_address_collection: "required",
      tax_id_collection: { enabled: false },
      // A Stripe minimum 30 perc; a helyet az adatbázis ennél tovább tartja (payment_hold_minutes).
      expires_at: Math.floor(Date.now() / 1000) + 31 * 60,
      metadata: { kind: metaKind, registration_id: reg.id, event_id: d.eventId, seats: String(seats) },
      payment_intent_data: { metadata: { kind: metaKind, registration_id: reg.id } },
      success_url: `${base}${pagePath}?fizetes=sikeres`,
      cancel_url: `${base}${pagePath}?fizetes=megszakitva`,
    });
    await admin.from("purchase_consents").insert({
      email: d.email,
      // A Tréningnél elégedettségi garancia van, nem „nem kérhető vissza” (rendszeraudit G-4, 2026. december 19.).
      consent_kind: training ? "training_satisfaction_guarantee" : "date_bound_event_no_withdrawal",
      product_code: productCode,
      terms_version: settings?.terms_version ?? "ismeretlen",
      stripe_checkout_session_id: session.id,
      ip_address: ip === "ismeretlen" ? null : ip,
      user_agent: h.get("user-agent"),
    });
    url = session.url;
  } catch (e) {
    console.error("A jelentkezés fizetésének indítása nem sikerült", e);
  }
  if (!url) {
    // A tartott hely felszabadítása, hogy ne foglalja feleslegesen a létszámot.
    await admin
      .from("event_registrations")
      .update({ status: "cancelled", cancelled_at: new Date().toISOString(), hold_expires_at: null })
      .eq("id", reg.id)
      .eq("status", "pending_payment");
    return { status: "error", message: failed };
  }
  redirect(url);
}
