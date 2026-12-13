"use server";

import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email";
import { resolvedSiteUrl } from "@/lib/site";

export type WaitlistState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "done"; already: boolean };

const schema = z.object({
  firstName: z.string().trim().min(1).max(60),
  email: z.string().trim().toLowerCase().email().max(200),
  privacy: z.literal("on"),
  source: z.string().max(120).optional(),
});

const MESSAGES: Record<string, string> = {
  firstName: "Kérlek, add meg a keresztneved.",
  email: "Kérlek, adj meg egy érvényes e-mail-címet.",
  privacy: "Kérlek, fogadd el az adatkezelési tájékoztatót.",
};

/** Feliratkozás a Meditációs Est értesítési listára: rögzítés, majd egy rövid visszaigazoló levél leiratkozó linkkel. */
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

  const { data, error } = await createAdminClient().rpc("subscribe_open_evening_waitlist", {
    p_email: d.email,
    p_first_name: d.firstName,
    p_source: d.source ?? "",
    p_consent: true,
  });
  if (error || !data) {
    return { status: "error", message: "Most nem sikerült a feliratkozás. Kérlek, próbáld újra pár perc múlva." };
  }
  const r = data as { status: "new" | "already"; unsubscribe_token?: string; first_name?: string };
  if (r.status === "already") return { status: "done", already: true };

  const site = resolvedSiteUrl().replace(/\/$/, "");
  // A visszaigazoló levél hibája nem akasztja meg a feliratkozást: a cím már a listán van.
  await sendEmail(d.email, "Szólok, amikor lesz új Meditációs Est", [
    `Kedves ${r.first_name ?? d.firstName}!`,
    "Köszönöm, hogy feliratkoztál. Amikor kiírok egy új Meditációs Estet, küldök róla egy rövid levelet, hogy időben lefoglalhasd a helyed.",
    "Más levelet erre a címre nem küldök.",
    `Ha mégsem szeretnél értesítést kapni, itt leiratkozhatsz: ${site}/nyilt-estek/leiratkozas?t=${r.unsubscribe_token}`,
    "Bálint",
  ]);
  return { status: "done", already: false };
}

export type WaitlistUnsubState = { status: "idle" | "ok" | "error" };

/** Leiratkozás a Meditációs Est értesítőkről (a levelekben lévő linkről). */
export async function leaveOpenEveningWaitlist(_prev: WaitlistUnsubState, fd: FormData): Promise<WaitlistUnsubState> {
  const token = z.string().uuid().safeParse(fd.get("t"));
  if (!token.success) return { status: "error" };
  const { data, error } = await createAdminClient().rpc("unsubscribe_open_evening_waitlist", { p_token: token.data });
  return { status: !error && data === true ? "ok" : "error" };
}
