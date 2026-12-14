"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { sendEmail } from "@/lib/email";
import { SITE } from "@/lib/site";
import { CONTACT_TOPICS } from "./topics";

export type ContactState = { status: "idle" } | { status: "error"; message: string } | { status: "done"; email: string };

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().toLowerCase().email().max(200),
  topic: z.enum(CONTACT_TOPICS),
  message: z.string().trim().min(10).max(5000),
  privacy: z.literal("on"),
});

const MESSAGES: Record<string, string> = {
  name: "Kérlek, add meg a neved.",
  email: "Kérlek, adj meg egy érvényes e-mail-címet, hogy válaszolni tudjak.",
  topic: "Kérlek, válassz témát.",
  message: "Kérlek, írj legalább pár szót (legalább 10 karakter).",
  privacy: "Kérlek, fogadd el az adatkezelési tájékoztatót.",
};

// Kéréskorlát (audit, 5. kör): egy címről óránként legfeljebb 5 üzenet, példányonként összesen óránként legfeljebb 40.
// Így egy robot nem merítheti ki a levélküldő keretét, amelyen a bevezető kurzus levelei is mennek.
const HOUR = 3_600_000;
const PER_IP = 5;
const PER_INSTANCE = 40;
const recent = new Map<string, number[]>();
let all: number[] = [];
function allow(ip: string): boolean {
  const now = Date.now();
  all = all.filter((t) => now - t < HOUR);
  const list = (recent.get(ip) ?? []).filter((t) => now - t < HOUR);
  if (list.length >= PER_IP || all.length >= PER_INSTANCE) return false;
  list.push(now);
  all.push(now);
  recent.set(ip, list);
  if (recent.size > 5000) recent.clear();
  return true;
}

/** Az ennél gyorsabban (a betöltéstől számítva) beküldött űrlapot robotnak tekintjük. */
const MIN_FILL_MS = 3000;

/**
 * Kapcsolatfelvétel (2026. december 14., Bálint kérése): az üzenet levélként érkezik Bálinthoz, a válaszcím a feladó címe.
 * Adatbázisban nem tároljuk, és a feladónak nem küldünk automatikus levelet (így az űrlap nem használható idegen
 * címekre küldött levelekhez). Robotszűrés: a rejtett `website` mező, a kitöltési idő (`started`) és a kéréskorlát.
 */
export async function sendContactMessage(_prev: ContactState, fd: FormData): Promise<ContactState> {
  const trap = fd.get("website");
  if (typeof trap === "string" && trap.length > 0) return { status: "done", email: "" };
  const started = Number(fd.get("started"));
  if (Number.isFinite(started) && started > 0 && Date.now() - started < MIN_FILL_MS) return { status: "done", email: "" };

  const str = (k: string) => {
    const v = fd.get(k);
    return typeof v === "string" && v.trim() !== "" ? v : undefined;
  };
  const parsed = schema.safeParse({ name: str("name"), email: str("email"), topic: str("topic"), message: str("message"), privacy: str("privacy") });
  if (!parsed.success) {
    const k = String(parsed.error.issues[0]?.path?.[0] ?? "");
    return { status: "error", message: MESSAGES[k] ?? "Kérlek, ellenőrizd a megadott adatokat." };
  }
  const d = parsed.data;

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "ismeretlen";
  if (!allow(ip)) {
    return { status: "error", message: `Most túl sok üzenet érkezett. Kérlek, próbáld újra egy óra múlva, vagy írj közvetlenül ide: ${SITE.email}` };
  }

  const res = await sendEmail(
    SITE.adminEmail,
    `Kapcsolatfelvétel: ${d.topic} · ${d.name}`.slice(0, 200),
    [`Új üzenet érkezett a weboldal kapcsolatfelvételi űrlapjáról.`, `Feladó: ${d.name} (${d.email})`, `Téma: ${d.topic}`, "Üzenet:", d.message, "A válaszod közvetlenül a feladóhoz megy."],
    undefined,
    undefined,
    { replyTo: d.email, category: "kapcsolat" },
  );
  if (!res.ok) {
    return { status: "error", message: `Most nem sikerült elküldeni. Kérlek, próbáld újra pár perc múlva, vagy írj közvetlenül ide: ${SITE.email}` };
  }
  return { status: "done", email: d.email };
}
