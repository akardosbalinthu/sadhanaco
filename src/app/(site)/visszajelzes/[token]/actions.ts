"use server";

import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { verifyFeedbackToken } from "@/lib/event-feedback";

export type FeedbackState = { status: "idle" | "ok" | "invalid" | "expired" | "error"; message?: string };

const score = z.coerce.number().int().min(1).max(10);
const schema = z.object({
  overall: score,
  practice: score,
  recommend: score,
  liked: z.string().max(2000, "A válasz legfeljebb 2000 karakter lehet."),
  improve: z.string().max(2000, "A válasz legfeljebb 2000 karakter lehet."),
  testimonial: z.enum(["nem", "nevtelen", "keresztnev"]),
});

/** A visszajelzés rögzítése (a link aláírt, jelentkezésenként egy kitöltés, amely később módosítható). */
export async function submitFeedback(_prev: FeedbackState, fd: FormData): Promise<FeedbackState> {
  const id = verifyFeedbackToken(String(fd.get("t") ?? ""));
  if (!id) return { status: "invalid" };
  const p = schema.safeParse({
    overall: fd.get("overall"),
    practice: fd.get("practice"),
    recommend: fd.get("recommend"),
    liked: String(fd.get("liked") ?? "").trim(),
    improve: String(fd.get("improve") ?? "").trim(),
    testimonial: fd.get("testimonial") ?? "nem",
  });
  if (!p.success) {
    const issue = p.error.issues[0];
    const scoreField = issue && ["overall", "practice", "recommend"].includes(String(issue.path[0]));
    return { status: "error", message: scoreField ? "Kérlek, mindhárom kérdésnél válassz egy számot 1 és 10 között." : (issue?.message ?? "Hibás adatok.") };
  }
  const { data, error } = await createAdminClient().rpc("submit_event_feedback", {
    p_registration: id,
    p_overall: p.data.overall,
    p_practice: p.data.practice,
    p_recommend: p.data.recommend,
    p_liked: p.data.liked,
    p_improve: p.data.improve,
    p_testimonial: p.data.testimonial,
  });
  if (error) {
    console.error("Visszajelzés", error.message);
    return { status: "error", message: "Most nem sikerült elmenteni. Kérlek, próbáld újra néhány perc múlva." };
  }
  return data ? { status: "ok" } : { status: "expired" };
}
