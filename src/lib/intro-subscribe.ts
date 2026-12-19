import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email";
import { INTRO } from "@/lib/intro";
import { resolvedSiteUrl } from "@/lib/site";

export type IntroRequestResult = { ok: true; already: boolean } | { ok: false; message: string };

/** Feliratkozás a bevezetőre: rögzítés, majd megerősítő levél (double opt-in). A bevezető űrlapja és a gyakorlástervező is ezt használja. */
export async function requestIntroSubscription(d: {
  email: string;
  firstName: string;
  source: string;
  /** Hozzájárulás a bevezető utáni levelekhez (külön, alapból be nem jelölt jelölőnégyzet). */
  marketing?: boolean;
  /** Kéri-e a bevezetőt (alapból igen). Nélküle csak az egységes hozzájárulással kért levelek járnak. */
  intro?: boolean;
}): Promise<IntroRequestResult> {
  const wantsIntro = d.intro ?? true;
  const { data, error } = await createAdminClient().rpc("subscribe_intro", {
    p_email: d.email,
    p_first_name: d.firstName,
    p_source: d.source,
    p_consent: true,
    p_marketing: d.marketing ?? false,
    p_intro: wantsIntro,
  });
  if (error || !data) {
    return { ok: false, message: "Most nem sikerült a feliratkozás. Kérlek, próbáld újra pár perc múlva." };
  }
  const r = data as { status: "pending" | "already" | "throttled"; confirm_token?: string; first_name?: string };
  if (r.status === "already") return { ok: true, already: true };
  if (r.status === "throttled") return { ok: true, already: false };

  const link = `${resolvedSiteUrl().replace(/\/$/, "")}/bevezeto/megerosites?t=${r.confirm_token}`;
  const sent = await sendEmail(
    d.email,
    "Erősítsd meg a feliratkozásod",
    [
      `Kedves ${r.first_name ?? d.firstName}!`,
      ...(wantsIntro
        ? [
            `Köszönöm, hogy feliratkoztál az ingyenes, ${INTRO.days} napos bevezetőre (${INTRO.name}).`,
            "Már csak a megerősítés hiányzik. Az alábbi gomb a weboldalamra visz, ott egy kattintással megerősítheted, hogy ez a te e-mail-címed, és rögtön indul az első levél.",
          ]
        : [
            "Köszönöm, hogy kérted a leveleimet.",
            "Már csak a megerősítés hiányzik. Az alábbi gomb a weboldalamra visz, ott egy kattintással megerősítheted, hogy ez a te e-mail-címed.",
          ]),
      "Ha nem te iratkoztál fel, nyugodtan hagyd figyelmen kívül ezt a levelet, és nem kapsz tőlem többet.",
      "Bálint",
    ],
    { href: link, label: "Megerősítem a feliratkozást" },
    undefined,
    { category: "bevezeto_megerosites", preview: wantsIntro ? "Erősítsd meg a címed, és indul az első levél." : "Erősítsd meg a címed egy kattintással." },
  );
  if (!sent.ok) {
    return { ok: false, message: "Most nem sikerült elküldeni a megerősítő levelet. Kérlek, próbáld újra pár perc múlva." };
  }
  return { ok: true, already: false };
}
