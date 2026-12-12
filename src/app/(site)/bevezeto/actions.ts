"use server";

import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { requestIntroSubscription } from "@/lib/intro-subscribe";

export type IntroState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "done"; email: string; already: boolean };

const schema = z.object({
  firstName: z.string().trim().min(1).max(60),
  email: z.string().trim().toLowerCase().email().max(200),
  privacy: z.literal("on"),
  source: z.string().max(120).optional(),
  marketing: z.literal("on").optional(),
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
  const parsed = schema.safeParse({ firstName: str("firstName"), email: str("email"), privacy: str("privacy"), source: str("source"), marketing: str("marketing") });
  if (!parsed.success) {
    const k = String(parsed.error.issues[0]?.path?.[0] ?? "");
    return { status: "error", message: MESSAGES[k] ?? "Kérlek, ellenőrizd a megadott adatokat." };
  }
  const d = parsed.data;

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
