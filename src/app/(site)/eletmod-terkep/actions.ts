"use server";

import { z } from "zod";
import { sendEmail } from "@/lib/email";
import { personName } from "@/lib/form-validation";
import { clientIp, formLimits, TOO_MANY, withinLimits } from "@/lib/rate-limit";
import { BOT_CHECK_FAILED, verifyTurnstile } from "@/lib/turnstile";
import { resolvedSiteUrl } from "@/lib/site";
import { signCode, verifyCode } from "@/lib/signed-code";
import { requestIntroSubscription } from "@/lib/intro-subscribe";
import { createAdminClient } from "@/lib/supabase/admin";
import { decodeCompass, PILLAR_BY_ID, scoreCompass } from "@/lib/lifestyle-compass";

export type CompassSendState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "done"; email: string; intro: "none" | "pending" | "already" | "failed" | "letters" };

const schema = z.object({
  code: z.string().regex(/^\d{14}$/),
  firstName: personName(60),
  email: z.string().trim().toLowerCase().email().max(200),
  privacy: z.literal("on"),
  intro: z.literal("on").optional(),
  marketing: z.literal("on").optional(),
  remind: z.literal("on").optional(),
  prev: z.string().regex(/^\d{14}$/).optional(),
  prevSig: z.string().max(40).optional(),
});

const MESSAGES: Record<string, string> = {
  firstName: "Kérlek, add meg a keresztneved (csak betűkkel).",
  email: "Kérlek, adj meg egy érvényes e-mail-címet.",
  privacy: "Kérlek, fogadd el az adatkezelési tájékoztatót.",
  code: "Az eredmény kódja hibás. Kérlek, töltsd ki újra a kérdéseket.",
};

// Kéréskorlát: adatbázisban, minden példányra közösen (biztonsági audit H-2, H-4, 2026. december 15.), `src/lib/rate-limit.ts`.

/** A részletes eredmény elküldése e-mailben; ha kérte, feliratkozás a bevezetőre is (külön megerősítő levéllel). */
export async function sendCompassResult(_prev: CompassSendState, fd: FormData): Promise<CompassSendState> {
  const trap = fd.get("website");
  if (typeof trap === "string" && trap.length > 0) return { status: "done", email: "", intro: "none" };

  const str = (k: string) => {
    const v = fd.get(k);
    return typeof v === "string" && v.trim() !== "" ? v : undefined;
  };
  const parsed = schema.safeParse({ code: str("code"), firstName: str("firstName"), email: str("email"), privacy: str("privacy"), intro: str("intro"), marketing: str("marketing"),
    remind: str("remind"), prev: str("prev"), prevSig: str("prevSig") });
  if (!parsed.success) {
    const k = String(parsed.error.issues[0]?.path?.[0] ?? "");
    return { status: "error", message: MESSAGES[k] ?? "Kérlek, ellenőrizd a megadott adatokat." };
  }
  const d = parsed.data;
  const answers = decodeCompass(d.code);
  if (!answers) return { status: "error", message: MESSAGES.code };

  const ip = await clientIp();
  if (!(await verifyTurnstile(fd, ip, "eletmod_terkep"))) return { status: "error", message: BOT_CHECK_FAILED };
  if (!(await withinLimits(formLimits("eletmod_terkep", ip, { email: d.email, perIpHour: 5, perEmailDay: 3, globalHour: 60 })))) {
    return { status: "error", message: TOO_MANY };
  }

  const result = scoreCompass(answers);
  const weakest = PILLAR_BY_ID[result.weakest];
  const strongest = PILLAR_BY_ID[result.strongest];
  // visszamérésnél az előző kitöltés is a linkbe kerül (csak ha az aláírása érvényes), így a részletes oldal összeveti a kettőt
  const prevPart = d.prev && d.prevSig && verifyCode("lifestyle-compass", d.prev, d.prevSig) ? `&e=${d.prev}&es=${d.prevSig}` : "";
  const link = `${resolvedSiteUrl().replace(/\/$/, "")}/eletmod-terkep/eredmeny?k=${d.code}&s=${signCode("lifestyle-compass", d.code)}${prevPart}`;
  const sent = await sendEmail(
    d.email,
    "Az Életmód-térképed részletes eredménye",
    [
      `Kedves ${d.firstName}!`,
      result.even
        ? `Elkészült az Életmód-térképed. A hat pillér most egyforma szinten áll; azt javaslom, itt kezdd: ${weakest.name.toLowerCase()}.`
        : `Elkészült az Életmód-térképed. A legerősebb pontod most: ${strongest.name.toLowerCase()}. A legtöbb lehetőség itt van: ${weakest.name.toLowerCase()}.`,
      "A linken megtalálod a részletes eredményt: a pókhálóábrát, pillérenként három konkrét lépést a saját szintedhez, a kutatási hátteret a forrásokkal, és egy hétnapos tervet ahhoz a pillérhez, ahol most a legtöbbet nyerhetsz.",
      prevPart
        ? "A részletes oldalon pillérenként azt is látod, mi változott az előző kitöltésed óta."
        : d.remind
          ? "Mentsd el ezt a levelet. Négy hét múlva, ahogy kérted, egy rövid levélben emlékeztetlek, hogy töltsd ki újra, és nézd meg, mi változott."
          : "Mentsd el ezt a levelet. Négy hét múlva töltsd ki újra a térképet, és nézd meg, mi változott.",
      "A térkép önfelmérés, nem orvosi vizsgálat. Ha egészségi panaszod van, előbb beszélj az orvosoddal.",
      "Bálint",
    ],
    { href: link, label: "Megnyitom a részletes eredményt" },
  );
  if (!sent.ok) {
    return { status: "error", message: "Most nem sikerült elküldeni a levelet. Kérlek, próbáld újra pár perc múlva." };
  }

  // Az eredményt kérők listája (Bálint kérése, 2026. december 10.): csak név és e-mail-cím, a válaszok és a pontszámok nélkül.
  // Ha a rögzítés nem sikerül, a levél attól még elment; csak naplózzuk.
  const { error: recErr } = await createAdminClient().rpc("record_compass_request", {
    p_email: d.email,
    p_first_name: d.firstName,
    p_intro: Boolean(d.intro),
    p_consent: true,
    p_remind_code: d.remind ? d.code : null,
  });
  if (recErr) console.error("record_compass_request", recErr.message);

  let intro: "none" | "pending" | "already" | "failed" | "letters" = "none";
  if (d.intro || d.marketing) {
    const r = await requestIntroSubscription({
      email: d.email,
      firstName: d.firstName,
      source: "/eletmod-terkep",
      intro: Boolean(d.intro),
      marketing: Boolean(d.marketing),
    });
    intro = !r.ok ? "failed" : !d.intro ? (r.already ? "none" : "letters") : r.already ? "already" : "pending";
  }
  return { status: "done", email: d.email, intro };
}
