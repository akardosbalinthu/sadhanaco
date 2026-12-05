"use server";

import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email";
import { INTRO } from "@/lib/intro";
import { resolvedSiteUrl } from "@/lib/site";

export type IntroState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "done"; email: string; already: boolean };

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

/** Feliratkozás a bevezetőre: rögzítés, majd megerősítő levél (double opt-in). */
export async function subscribeIntro(_prev: IntroState, fd: FormData): Promise<IntroState> {
  // Robotcsapda: ember nem tölti ki ezt a rejtett mezőt.
  const trap = fd.get("website");
  if (typeof trap === "string" && trap.length > 0) return { status: "done", email: "", already: false };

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

  const { data, error } = await createAdminClient().rpc("subscribe_intro", {
    p_email: d.email,
    p_first_name: d.firstName,
    p_source: d.source ?? "",
    p_consent: true,
  });
  if (error || !data) {
    return { status: "error", message: "Most nem sikerült a feliratkozás. Kérlek, próbáld újra pár perc múlva." };
  }
  const r = data as { status: "pending" | "already" | "throttled"; confirm_token?: string; first_name?: string };
  if (r.status === "already") return { status: "done", email: d.email, already: true };
  if (r.status === "throttled") return { status: "done", email: d.email, already: false };

  const link = `${resolvedSiteUrl().replace(/\/$/, "")}/bevezeto/megerosites?t=${r.confirm_token}`;
  const sent = await sendEmail(
    d.email,
    "Erősítsd meg a feliratkozásod",
    [
      `Kedves ${r.first_name ?? d.firstName}!`,
      `Köszönöm, hogy feliratkoztál az ingyenes, 14 napos bevezetőre (${INTRO.name}).`,
      "Egy kattintás még hiányzik: erősítsd meg, hogy ez a te e-mail-címed. Utána rögtön indul az első levél.",
      "Ha nem te iratkoztál fel, nyugodtan hagyd figyelmen kívül ezt a levelet, és nem kapsz tőlem többet.",
      "Bálint",
    ],
    { href: link, label: "Megerősítem a feliratkozást" },
  );
  if (!sent.ok) {
    return { status: "error", message: "Most nem sikerült elküldeni a megerősítő levelet. Kérlek, próbáld újra pár perc múlva." };
  }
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
