"use server";

import { z } from "zod";
import { sendEmail } from "@/lib/email";
import { personName } from "@/lib/form-validation";
import { clientIp, formLimits, TOO_MANY, withinLimits } from "@/lib/rate-limit";
import { BOT_CHECK_FAILED, verifyTurnstile } from "@/lib/turnstile";
import { resolvedSiteUrl } from "@/lib/site";
import { signPlanCode } from "@/lib/plan-link";
import { requestIntroSubscription } from "@/lib/intro-subscribe";
import { createAdminClient } from "@/lib/supabase/admin";
import { decodeAnswers, GOAL_OPTIONS, TIME_OPTIONS } from "@/lib/asana-planner";

export type PlanSendState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "done"; email: string; intro: "none" | "pending" | "already" | "failed" | "letters" };

const schema = z.object({
  code: z.string().regex(/^\d{7}-[0-9a-z]{1,3}$/),
  firstName: personName(60),
  email: z.string().trim().toLowerCase().email().max(200),
  privacy: z.literal("on"),
  intro: z.literal("on").optional(),
  marketing: z.literal("on").optional(),
});

const MESSAGES: Record<string, string> = {
  firstName: "Kérlek, add meg a keresztneved (csak betűkkel).",
  email: "Kérlek, adj meg egy érvényes e-mail-címet.",
  privacy: "Kérlek, fogadd el az adatkezelési tájékoztatót.",
  code: "A terv kódja hibás. Kérlek, töltsd ki újra a kérdéseket.",
};

// Kéréskorlát: adatbázisban, minden példányra közösen (biztonsági audit H-2, H-4, 2026. december 15.), `src/lib/rate-limit.ts`.

/** A teljes terv elküldése e-mailben; ha kérte, feliratkozás a bevezetőre is (külön megerősítő levéllel). */
export async function sendPlan(_prev: PlanSendState, fd: FormData): Promise<PlanSendState> {
  const trap = fd.get("website");
  if (typeof trap === "string" && trap.length > 0) return { status: "done", email: "", intro: "none" };

  const str = (k: string) => {
    const v = fd.get(k);
    return typeof v === "string" && v.trim() !== "" ? v : undefined;
  };
  const parsed = schema.safeParse({ code: str("code"), firstName: str("firstName"), email: str("email"), privacy: str("privacy"), intro: str("intro"), marketing: str("marketing") });
  if (!parsed.success) {
    const k = String(parsed.error.issues[0]?.path?.[0] ?? "");
    return { status: "error", message: MESSAGES[k] ?? "Kérlek, ellenőrizd a megadott adatokat." };
  }
  const d = parsed.data;
  const answers = decodeAnswers(d.code);
  if (!answers || answers.flags.includes("varandossag")) return { status: "error", message: MESSAGES.code };

  const ip = await clientIp();
  if (!(await verifyTurnstile(fd, ip, "aszanaterv"))) return { status: "error", message: BOT_CHECK_FAILED };
  if (!(await withinLimits(formLimits("aszanaterv", ip, { email: d.email, perIpHour: 5, perEmailDay: 3, globalHour: 60 })))) {
    return { status: "error", message: TOO_MANY };
  }

  const link = `${resolvedSiteUrl().replace(/\/$/, "")}/asanak/tervezo/terv?k=${d.code}&s=${signPlanCode(d.code)}`;
  const sent = await sendEmail(
    d.email,
    "Az egyéni ászana-gyakorlásterved",
    [
      `Kedves ${d.firstName}!`,
      `Elkészült az egyéni gyakorlásterved: ${TIME_OPTIONS[answers.time]} perces gyakorlások, a fő cél: ${GOAL_OPTIONS[answers.goal].label.toLowerCase()}.`,
      "A linken megtalálod a teljes tervet: a két váltakozó gyakorlást (A és B) a kitartási időkkel, a heti beosztást, a négyhetes menetrendet, és minden helyzethez a rajzát és a legfontosabb tudnivalókat.",
      "Mentsd el ezt a levelet, hogy bármikor visszatalálj a tervhez. Ha egy helyzet fáj vagy szédít, hagyd ki; a terv nem helyettesíti a tanárt, és sérülés vagy betegség esetén előbb kérdezd meg az orvosod.",
      "Jó gyakorlást!",
      "Bálint",
    ],
    { href: link, label: "Megnyitom a teljes tervet" },
  );
  if (!sent.ok) {
    return { status: "error", message: "Most nem sikerült elküldeni a levelet. Kérlek, próbáld újra pár perc múlva." };
  }

  // A tervkérők listája (Bálint kérése, 2026. december 10.): a panaszok jelzője (egészségi adat) nélkül.
  // Ha a rögzítés nem sikerül, a terv attól még elment; csak naplózzuk.
  const { error: recErr } = await createAdminClient().rpc("record_asana_plan_request", {
    p_email: d.email,
    p_first_name: d.firstName,
    p_plan_code: d.code.slice(0, 7),
    p_intro: Boolean(d.intro),
    p_consent: true,
  });
  if (recErr) console.error("record_asana_plan_request", recErr.message);

  let intro: "none" | "pending" | "already" | "failed" | "letters" = "none";
  if (d.intro || d.marketing) {
    const r = await requestIntroSubscription({
      email: d.email,
      firstName: d.firstName,
      source: "/asanak/tervezo",
      intro: Boolean(d.intro),
      marketing: Boolean(d.marketing),
    });
    intro = !r.ok ? "failed" : !d.intro ? (r.already ? "none" : "letters") : r.already ? "already" : "pending";
  }
  return { status: "done", email: d.email, intro };
}
