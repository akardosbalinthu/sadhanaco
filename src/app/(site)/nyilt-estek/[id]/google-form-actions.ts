"use server";

import { z } from "zod";
import { OPEN_EVENING_FORM, openEveningFormResponseUrl } from "@/lib/open-evening-form";
import { createPublicClient } from "@/lib/supabase/public";
import { sendEmail } from "@/lib/email";
import { formatEventDate, formatTime, SITE } from "@/lib/site";

export type OpenEveningState = { status: "idle" } | { status: "error"; message: string } | { status: "done"; message: string };

const schema = z
  .object({
    eventId: z.string().uuid(),
    fullName: z.string().trim().min(2).max(120),
    email: z.string().trim().toLowerCase().email(),
    phone: z.string().trim().max(40).optional(),
    headcount: z.enum(OPEN_EVENING_FORM.headcountOptions),
    companion: z.string().trim().max(120).optional(),
    health: z.string().trim().min(2).max(2000),
    confirm: z.literal("on"),
    privacy: z.literal("on"),
  })
  .refine((d) => d.headcount === "1 fő" || (d.companion ?? "").length >= 2, { path: ["companion"] });

const MESSAGES: Record<string, string> = {
  fullName: "Kérlek, add meg a teljes neved.",
  email: "Kérlek, adj meg egy érvényes e-mail-címet.",
  headcount: "Kérlek, válaszd ki, hány főre regisztrálsz.",
  companion: "Ha 2 főre regisztrálsz, kérlek, add meg a kísérőd nevét.",
  health: "Kérlek, válaszolj az egészségi állapotra vonatkozó kérdésre (ha nincs mit jelezned, írd be: Nincs).",
  confirm: "Kérlek, erősítsd meg a részvételi szándékodat.",
  privacy: "Kérlek, fogadd el az adatkezelési tájékoztatót, és járulj hozzá az egészségi adatod kezeléséhez.",
};

/** A jelentkezés a Google-űrlapba megy (formResponse); a weboldal adatbázisa nem tárolja. */
export async function submitOpenEvening(_prev: OpenEveningState, fd: FormData): Promise<OpenEveningState> {
  if (typeof fd.get("website") === "string" && (fd.get("website") as string).length > 0) {
    return { status: "done", message: "Köszönöm!" };
  }
  const str = (k: string) => {
    const v = fd.get(k);
    return typeof v === "string" && v.trim() !== "" ? v : undefined;
  };
  const parsed = schema.safeParse({
    eventId: str("eventId"),
    fullName: str("fullName"),
    email: str("email"),
    phone: str("phone"),
    headcount: str("headcount"),
    companion: str("companion"),
    health: str("health"),
    confirm: str("confirm"),
    privacy: str("privacy"),
  });
  if (!parsed.success) {
    const k = String(parsed.error.issues[0]?.path?.[0] ?? "");
    return { status: "error", message: MESSAGES[k] ?? "Kérlek, ellenőrizd a megadott adatokat." };
  }
  const d = parsed.data;

  const { data: events } = await createPublicClient().rpc("public_open_evenings");
  const ev = (events ?? []).find((e) => e.id === d.eventId);
  if (!ev || !ev.registration_open) {
    return { status: "error", message: "Erre az alkalomra most nem lehet jelentkezni." };
  }

  const E = OPEN_EVENING_FORM.entries;
  const body = new URLSearchParams();
  body.set(E.fullName, d.fullName);
  body.set(E.email, d.email);
  if (d.phone) body.set(E.phone, d.phone);
  body.set(E.headcount, d.headcount);
  if (d.companion && d.headcount === "2 fő") body.set(E.companion, d.companion);
  body.set(E.health, d.health);
  body.set(E.confirm, OPEN_EVENING_FORM.confirmText);

  try {
    const res = await fetch(openEveningFormResponseUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
      redirect: "follow",
      cache: "no-store",
    });
    if (!res.ok) {
      return { status: "error", message: `Most nem sikerült elküldeni a jelentkezést. Kérlek, próbáld újra, vagy írj nekem: ${SITE.email}` };
    }
  } catch {
    return { status: "error", message: `Most nem sikerült elküldeni a jelentkezést. Kérlek, próbáld újra, vagy írj nekem: ${SITE.email}` };
  }

  const first = d.fullName.split(/\s+/).slice(-1)[0];
  const when = `${formatEventDate(ev.starts_at)}, ${formatTime(ev.starts_at)}${ev.ends_at ? ` és ${formatTime(ev.ends_at)} között` : ""}`;
  // A visszaigazolás nem feltétele a jelentkezésnek: ha nem megy ki, a jelentkezés attól még az űrlapban van.
  await sendEmail(d.email, `Visszaigazolás: ${ev.title}`, [
    `Kedves ${first}!`,
    `Köszönöm a jelentkezésed${d.headcount === "2 fő" ? " (2 fő)" : ""}. Szeretettel várlak: ${ev.title}, ${when}${ev.is_online ? " (online)" : ev.location ? `, ${ev.location}` : ""}.`,
    "Az est adomány alapú: a részvétel díjmentes, a helyszínen belátásod szerint támogathatod.",
    "Ha mégsem tudsz eljönni, kérlek, válaszolj erre a levélre minél hamarabb, hogy a helyedet másnak adhassam.",
  ]);

  return {
    status: "done",
    message: "Köszönöm, megkaptam a jelentkezésedet. A visszaigazolást e-mailben is elküldtem. Szeretettel várlak!",
  };
}
