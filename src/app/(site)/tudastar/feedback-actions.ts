"use server";

import { z } from "zod";
import { sendEmail } from "@/lib/email";
import { absoluteUrl } from "@/lib/seo";

/** Az enciklopédiákról érkező jelzések címzettje (Bálint kérése, 2026. december 7.). */
const FEEDBACK_TO = "akardosbalint.hu@gmail.com";

export type FeedbackState = { status: "idle" } | { status: "error"; message: string } | { status: "done" };

const schema = z.object({
  collection: z.string().trim().min(1).max(80),
  path: z.string().trim().regex(/^\/[a-z0-9\-/]*$/).max(200),
  message: z.string().trim().min(10).max(4000),
  name: z.string().trim().max(120).optional(),
  email: z.string().trim().toLowerCase().email().max(200).optional(),
  privacy: z.literal("on").optional(),
});

const MESSAGES: Record<string, string> = {
  message: "Kérlek, írd le pár mondatban, mit hiányolsz vagy mit javítanál (legalább 10 karakter).",
  email: "Kérlek, ellenőrizd az e-mail-címet, vagy hagyd üresen.",
};

export async function sendEncyclopediaFeedback(_prev: FeedbackState, fd: FormData): Promise<FeedbackState> {
  // Csapda a robotoknak: ezt a mezőt ember nem látja.
  const trap = fd.get("website");
  if (typeof trap === "string" && trap.length > 0) return { status: "done" };

  const str = (k: string) => {
    const v = fd.get(k);
    return typeof v === "string" && v.trim() !== "" ? v : undefined;
  };
  const parsed = schema.safeParse({
    collection: str("collection"),
    path: str("path"),
    message: str("message"),
    name: str("name"),
    email: str("email"),
    privacy: str("privacy"),
  });
  if (!parsed.success) {
    const k = String(parsed.error.issues[0]?.path?.[0] ?? "");
    return { status: "error", message: MESSAGES[k] ?? "Kérlek, ellenőrizd a megadott adatokat." };
  }
  const d = parsed.data;
  if (d.email && !d.privacy) {
    return { status: "error", message: "Ha megadod az e-mail-címed, kérlek, fogadd el az adatkezelési tájékoztatót (vagy hagyd üresen a címet)." };
  }

  const res = await sendEmail(
    FEEDBACK_TO,
    `Enciklopédia-jelzés: ${d.collection}`,
    [
      `Új jelzés érkezett: ${d.collection}`,
      `Oldal: ${absoluteUrl(d.path)}`,
      `Feladó: ${d.name ?? "névtelen"}${d.email ? ` (${d.email})` : ", e-mail-cím nélkül"}`,
      "Üzenet:",
      d.message,
    ],
    undefined,
    undefined,
    d.email ? { replyTo: d.email } : undefined,
  );
  if (!res.ok) return { status: "error", message: "Most nem sikerült elküldeni. Kérlek, próbáld újra pár perc múlva." };
  return { status: "done" };
}
