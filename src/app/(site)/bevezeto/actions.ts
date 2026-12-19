"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { personName } from "@/lib/form-validation";
import { clientIp, formLimits, TOO_MANY, withinLimits } from "@/lib/rate-limit";
import { BOT_CHECK_FAILED, verifyTurnstile } from "@/lib/turnstile";
import { requestIntroSubscription } from "@/lib/intro-subscribe";
import { sendIntroLetters } from "@/lib/intro-send";
import { ACTIVE_SOS_VERSION } from "@/lib/arm/engine";

export type IntroState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "done"; email: string; already: boolean };

const schema = z.object({
  firstName: personName(60),
  email: z.string().trim().toLowerCase().email().max(200),
  privacy: z.literal("on"),
  source: z.string().max(120).optional(),
  marketing: z.literal("on").optional(),
});

const MESSAGES: Record<string, string> = {
  firstName: "Kérlek, add meg a keresztneved (csak betűkkel).",
  email: "Kérlek, adj meg egy érvényes e-mail-címet.",
  privacy: "Kérlek, fogadd el az adatkezelési tájékoztatót.",
};

/** Feliratkozás a bevezetőre: rögzítés, majd megerősítő levél (double opt-in). */
export async function subscribeIntro(_prev: IntroState, fd: FormData): Promise<IntroState> {
  // Robotcsapda: ember nem tölti ki ezt a rejtett mezőt.
  const trap = fd.get("website");
  if (typeof trap === "string" && trap.length > 0) return { status: "done", email: "", already: false };

  const str = (k: string) => {
    const v = fd.get(k);
    return typeof v === "string" && v.trim() !== "" ? v : undefined;
  };
  const parsed = schema.safeParse({ firstName: str("firstName"), email: str("email"), privacy: str("privacy"), source: str("source"), marketing: str("marketing") });
  if (!parsed.success) {
    const k = String(parsed.error.issues[0]?.path?.[0] ?? "");
    return { status: "error", message: MESSAGES[k] ?? "Kérlek, ellenőrizd a megadott adatokat." };
  }
  const d = parsed.data;

  // Robotszűrés és kéréskorlát (biztonsági audit H-2, 2026. december 15.): a megerősítő levél idegen címre is mehetne.
  const ip = await clientIp();
  if (!(await verifyTurnstile(fd, ip, "bevezeto"))) return { status: "error", message: BOT_CHECK_FAILED };
  if (!(await withinLimits(formLimits("bevezeto", ip, { email: d.email, perIpHour: 5, perEmailDay: 3, globalHour: 80 })))) {
    return { status: "error", message: TOO_MANY };
  }

  const r = await requestIntroSubscription({ email: d.email, firstName: d.firstName, source: d.source ?? "", marketing: d.marketing === "on" });
  if (!r.ok) return { status: "error", message: r.message };
  if (r.already) return { status: "done", email: d.email, already: true };
  return { status: "done", email: d.email, already: false };
}

export type IntroUnsubState = { status: "idle" | "ok" | "error" };

/** Leiratkozás a bevezető leveleiről (a levelek alján lévő linkről). */
export async function unsubscribeIntro(_prev: IntroUnsubState, fd: FormData): Promise<IntroUnsubState> {
  const token = z.string().uuid().safeParse(fd.get("t"));
  if (!token.success) return { status: "error" };
  const { data, error } = await createAdminClient().rpc("unsubscribe_intro", { p_token: token.data });
  return { status: !error && data === true ? "ok" : "error" };
}

export type IntroConfirmState = { status: "idle" | "error" };

/** A látogató időzónája az IP-címe alapján (Vercel); ha nem ismert vagy érvénytelen, null (ilyenkor Budapest szerint megy). */
async function visitorTimeZone(): Promise<string | null> {
  const tz = (await headers()).get("x-vercel-ip-timezone");
  if (!tz || tz.length > 64) return null;
  try {
    new Intl.DateTimeFormat("en", { timeZone: tz });
    return tz;
  } catch {
    return null;
  }
}

/**
 * A feliratkozás megerősítése gombnyomásra (2026. december 14., Resend-audit 5.1). A megerősítő levél linkje csak az oldalt
 * nyitja meg; a levelezők biztonsági szkennerei, amelyek a linkeket előre megnyitják, így nem tudnak megerősíteni. Az első
 * megerősítéskor az 1. levél azonnal kimegy (hiba esetén a kiküldő pótolja), a többi minden reggel 6:00-kor, helyi idő szerint.
 */
export async function confirmIntro(_prev: IntroConfirmState, fd: FormData): Promise<IntroConfirmState> {
  const token = z.string().uuid().safeParse(fd.get("t"));
  if (!token.success) return { status: "error" };
  const { data, error } = await createAdminClient().rpc("confirm_intro", {
    p_token: token.data,
    p_time_zone: (await visitorTimeZone()) ?? undefined,
    p_sos_version: ACTIVE_SOS_VERSION,
  });
  if (error || !data) return { status: "error" };
  const r = data as {
    status: "confirmed" | "already" | "invalid";
    id?: string;
    email?: string;
    first_name?: string;
    unsubscribe_token?: string;
    intro?: boolean;
    sos_version?: number;
  };
  if (r.status === "invalid") return { status: "error" };
  // Bevezető nélküli névjegynél (például csak a Meditációs Est értesítőjére jelentkezett) nincs első levél.
  if (r.status === "confirmed" && r.intro !== false && r.id && r.email && r.first_name && r.unsubscribe_token) {
    await sendIntroLetters([
      { id: r.id, email: r.email, first_name: r.first_name, step: 1, unsubscribe_token: r.unsubscribe_token, sos_version: r.sos_version ?? 1 },
    ]);
  }
  redirect(`/bevezeto/megerosites?t=${token.data}&kesz=${r.status === "confirmed" ? "1" : "0"}`);
}
