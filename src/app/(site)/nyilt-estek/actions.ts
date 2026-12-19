"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email";
import { resolvedSiteUrl } from "@/lib/site";
import { personName } from "@/lib/form-validation";
import { clientIp, formLimits, TOO_MANY, withinLimits } from "@/lib/rate-limit";
import { BOT_CHECK_FAILED, verifyTurnstile } from "@/lib/turnstile";

export type WaitlistState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "done"; already: boolean };

const schema = z.object({
  firstName: personName(60),
  email: z.string().trim().toLowerCase().email().max(200),
  privacy: z.literal("on"),
  source: z.string().max(120).optional(),
});

const MESSAGES: Record<string, string> = {
  firstName: "Kérlek, add meg a keresztneved (csak betűk, szóköz és kötőjel).",
  email: "Kérlek, adj meg egy érvényes e-mail-címet.",
  privacy: "Kérlek, fogadd el az adatkezelési tájékoztatót.",
};

/**
 * Feliratkozás a Meditációs Est értesítési listára, dupla megerősítéssel (biztonsági audit H-2, 2026. december 15.):
 * a cím csak a levélben kapott linkről, gombnyomással megerősítve kerül a listára, így idegen cím nem iratkoztatható fel.
 * Robotszűrés: rejtett mező, Turnstile (ha be van állítva), adatbázisban tárolt kéréskorlát; ugyanarra a címre
 * 10 percen belül nem megy új megerősítő levél.
 */
export async function joinOpenEveningWaitlist(_prev: WaitlistState, fd: FormData): Promise<WaitlistState> {
  // Robotcsapda: ember nem tölti ki ezt a rejtett mezőt.
  const trap = fd.get("website");
  if (typeof trap === "string" && trap.length > 0) return { status: "done", already: false };

  const str = (k: string) => {
    const v = fd.get(k);
    return typeof v === "string" && v.trim() !== "" ? v : undefined;
  };
  const parsed = schema.safeParse({ firstName: str("firstName"), email: str("email"), privacy: str("privacy"), source: str("source") });
  if (!parsed.success) {
    const k = String(parsed.error.issues[0]?.path?.[0] ?? "");
    return { status: "error", message: MESSAGES[k] ?? "Kérlek, ellenőrizd a megadott adatokat." };
  }
  const d = parsed.data;

  const ip = await clientIp();
  if (!(await verifyTurnstile(fd, ip, "ertesitesi_lista"))) return { status: "error", message: BOT_CHECK_FAILED };
  if (!(await withinLimits(formLimits("ertesitesi_lista", ip, { email: d.email, perIpHour: 5, perEmailDay: 3, globalHour: 60 })))) {
    return { status: "error", message: TOO_MANY };
  }

  const { data, error } = await createAdminClient().rpc("subscribe_open_evening_waitlist", {
    p_email: d.email,
    p_first_name: d.firstName,
    p_source: d.source ?? "",
    p_consent: true,
  });
  if (error || !data) {
    return { status: "error", message: "Most nem sikerült a feliratkozás. Kérlek, próbáld újra pár perc múlva." };
  }
  const r = data as { status: "pending" | "already" | "throttled"; confirm_token?: string; first_name?: string };
  if (r.status === "already") return { status: "done", already: true };
  if (r.status === "throttled" || !r.confirm_token) return { status: "done", already: false };

  const link = `${resolvedSiteUrl().replace(/\/$/, "")}/nyilt-estek/megerosites?t=${r.confirm_token}`;
  const sent = await sendEmail(
    d.email,
    "Erősítsd meg: értesítés az új Meditációs Estekről",
    [
      `Kedves ${r.first_name ?? d.firstName}!`,
      "Valaki (remélhetőleg te) kérte, hogy erre a címre szóljak, amikor új Meditációs Estet írok ki.",
      "Az alábbi gomb a weboldalamra visz, ott egy kattintással megerősítheted. Megerősítés nélkül nem küldök értesítést, és a címet egy héten belül törlöm.",
      "Ha nem te kérted, nyugodtan hagyd figyelmen kívül ezt a levelet.",
      "Bálint",
    ],
    { href: link, label: "Megerősítem, kérem az értesítést" },
    undefined,
    { category: "nyilt_est_ertesito", preview: "Egy kattintás, és szólok az új Meditációs Estekről." },
  );
  if (!sent.ok) {
    return { status: "error", message: "Most nem sikerült elküldeni a megerősítő levelet. Kérlek, próbáld újra pár perc múlva." };
  }
  return { status: "done", already: false };
}

export type WaitlistConfirmState = { status: "idle" | "error" };

/** A feliratkozás megerősítése gombnyomásra (a levelezők linkszkennerei így nem erősítenek meg); utána üdvözlő levél leiratkozó linkkel. */
export async function confirmOpenEveningWaitlist(_prev: WaitlistConfirmState, fd: FormData): Promise<WaitlistConfirmState> {
  const token = z.string().uuid().safeParse(fd.get("t"));
  if (!token.success) return { status: "error" };
  const { data, error } = await createAdminClient().rpc("confirm_open_evening_waitlist", { p_token: token.data });
  if (error || !data) return { status: "error" };
  const r = data as { status: "confirmed" | "already" | "invalid"; email?: string; first_name?: string; unsubscribe_token?: string };
  if (r.status === "invalid") return { status: "error" };
  if (r.status === "confirmed" && r.email && r.unsubscribe_token) {
    const site = resolvedSiteUrl().replace(/\/$/, "");
    // A visszaigazoló levél hibája nem akasztja meg a megerősítést: a cím már a listán van.
    await sendEmail(r.email, "Szólok, amikor lesz új Meditációs Est", [
      `Kedves ${r.first_name ?? ""}!`.replace(" !", "!"),
      "Köszönöm, hogy megerősítetted. Amikor kiírok egy új Meditációs Estet, küldök róla egy rövid levelet, hogy időben lefoglalhasd a helyed.",
      "Időnként más ingyenes anyagaimról, cikkeimről és alkalmaimról is írok; bármelyik levél alján leiratkozhatsz.",
      `Ha mégsem szeretnél értesítést kapni, itt leiratkozhatsz: ${site}/nyilt-estek/leiratkozas?t=${r.unsubscribe_token}`,
      "Bálint",
    ], undefined, undefined, { category: "nyilt_est_ertesito" });
  }
  redirect(`/nyilt-estek/megerosites?t=${token.data}&kesz=${r.status === "confirmed" ? "1" : "0"}`);
}

export type WaitlistUnsubState = { status: "idle" | "ok" | "error" };

/** Leiratkozás a Meditációs Est értesítőkről (a levelekben lévő linkről). */
export async function leaveOpenEveningWaitlist(_prev: WaitlistUnsubState, fd: FormData): Promise<WaitlistUnsubState> {
  const token = z.string().uuid().safeParse(fd.get("t"));
  if (!token.success) return { status: "error" };
  const { data, error } = await createAdminClient().rpc("unsubscribe_open_evening_waitlist", { p_token: token.data });
  return { status: !error && data === true ? "ok" : "error" };
}
