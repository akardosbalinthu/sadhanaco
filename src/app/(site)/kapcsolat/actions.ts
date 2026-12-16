"use server";

import { z } from "zod";
import { sendEmail } from "@/lib/email";
import { SITE } from "@/lib/site";
import { personName } from "@/lib/form-validation";
import { clientIp, formLimits, withinLimits } from "@/lib/rate-limit";
import { BOT_CHECK_FAILED, verifyTurnstile } from "@/lib/turnstile";
import { CONTACT_TOPICS } from "./topics";

export type ContactState = { status: "idle" } | { status: "error"; message: string } | { status: "done"; email: string };

const schema = z.object({
  name: personName(120),
  email: z.string().trim().toLowerCase().email().max(200),
  topic: z.enum(CONTACT_TOPICS),
  message: z.string().trim().min(10).max(5000),
  privacy: z.literal("on"),
});

const MESSAGES: Record<string, string> = {
  name: "Kérlek, add meg a neved (csak betűkkel).",
  email: "Kérlek, adj meg egy érvényes e-mail-címet, hogy válaszolni tudjak.",
  topic: "Kérlek, válassz témát.",
  message: "Kérlek, írj legalább pár szót (legalább 10 karakter).",
  privacy: "Kérlek, fogadd el az adatkezelési tájékoztatót.",
};

// Kéréskorlát (audit 5. kör, adatbázisba költöztetve: biztonsági audit H-4, 2026. december 15.): egy címről óránként
// legfeljebb 5, egy feladói címről naponta 10, az egész webhelyre óránként 40 üzenet, minden példányra közösen.
// Így egy robot nem merítheti ki a levélküldő keretét, amelyen a bevezető kurzus levelei is mennek.

/** Az ennél gyorsabban (a betöltéstől számítva) beküldött űrlapot robotnak tekintjük. */
const MIN_FILL_MS = 3000;

/**
 * Kapcsolatfelvétel (2026. december 14., Bálint kérése): az üzenet levélként érkezik Bálinthoz, a válaszcím a feladó címe.
 * Adatbázisban nem tároljuk, és a feladónak nem küldünk automatikus levelet (így az űrlap nem használható idegen
 * címekre küldött levelekhez). Robotszűrés: a rejtett `website` mező, a kitöltési idő (`started`), a Turnstile (ha be van kapcsolva) és a kéréskorlát.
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

  const ip = await clientIp();
  if (!(await verifyTurnstile(fd, ip, "kapcsolat"))) return { status: "error", message: BOT_CHECK_FAILED };
  if (!(await withinLimits(formLimits("kapcsolat", ip, { email: d.email, perIpHour: 5, perEmailDay: 10, globalHour: 40 })))) {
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
