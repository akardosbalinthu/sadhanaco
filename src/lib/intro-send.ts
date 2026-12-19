import "server-only";
import { createHash } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendBulk, type BulkMessage } from "@/lib/email";
import { renderIntroLetter } from "@/lib/intro-letters";
import { resolvedSiteUrl } from "@/lib/site";
import { INTRO } from "@/lib/intro";
import { loadTrainings, type TrainingItem } from "@/lib/trainings";
import { renderMainSosV2 } from "@/lib/arm/engine";

export type IntroDue = {
  id: string;
  email: string;
  first_name: string;
  step: number;
  unsubscribe_token: string;
  /** A fő sorozat változata: 1 = a 16 leveles A Jelenlét Alapjai, 2 = az ARM 3.0 szerinti 14 leveles sorozat. */
  sos_version?: number | null;
};

const site = () => resolvedSiteUrl().replace(/\/$/, "");

/**
 * A bevezető leveleinek kiküldése (2026. december 14., Resend-audit 5.4):
 * - csomagonkénti idempotenciakulcs: ha a Resend elfogadta a csomagot, de a válasz elveszett, az azonnali újrapróbálás
 *   nem küldi ki kétszer;
 * - engedékeny ellenőrzés: egy hibás cím nem buktatja el a többi levelet;
 * - csak a ki nem ment levelek kerülnek vissza (`intro_retry`: 15, 30, 60, 120 perc várakozás, az 5. hiba után leáll);
 * - sikeres küldéskor a hibaszámláló nullázódik.
 */
export async function sendIntroLetters(items: IntroDue[]) {
  const admin = createAdminClient();
  let sent = 0;
  let failed = 0;
  // A továbblépő (utolsó) levélbe a legközelebbi egynapos tréning adatai kerülnek.
  let training: TrainingItem | null = null;
  if (items.some((it) => it.step === INTRO.letters && it.sos_version !== 2)) {
    training = (await loadTrainings().catch(() => []))[0] ?? null;
  }
  for (let i = 0; i < items.length; i += 100) {
    const chunk = items.slice(i, i + 100);
    const messages: BulkMessage[] = chunk.map((it) => {
      const page = `${site()}/bevezeto/leiratkozas?t=${it.unsubscribe_token}`;
      const oneClick = `${site()}/api/bevezeto/leiratkozas?t=${it.unsubscribe_token}`;
      const { subject, html, text } =
        it.sos_version === 2
          ? renderMainSosV2(it.step, { id: it.id, first_name: it.first_name }, page)
          : renderIntroLetter(it.step, it.first_name, page, { training });
      return {
        to: it.email,
        subject,
        html,
        text,
        category: "bevezeto",
        headers: { "List-Unsubscribe": `<${oneClick}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      };
    });
    const idempotencyKey = `intro-${createHash("sha256")
      .update(chunk.map((it) => `${it.id}:${it.step}`).join(","))
      .digest("hex")
      .slice(0, 40)}`;
    const r = await sendBulk(messages, { idempotencyKey, permissive: true });
    const failedSet = new Set(r.failedIdx);
    const ok = chunk.filter((_, n) => !failedSet.has(n));
    const bad = chunk.filter((_, n) => failedSet.has(n));
    sent += ok.length;
    failed += bad.length;
    if (bad.length) {
      await Promise.all(bad.map((it) => admin.rpc("intro_retry", { p_id: it.id, p_step: it.step })));
    }
    if (ok.length) {
      // Kiküldési napló a statisztikához és a leállításhoz (spamjelentés, visszapattanás a Resend webhookjából).
      const { error } = await admin
        .from("intro_sends")
        .insert(ok.map((it) => ({ subscriber_id: it.id, step: it.step, resend_id: r.ids[chunk.indexOf(it)] ?? null })));
      if (error) console.error("Bevezető kiküldési napló hiba", error.message);
      const reset = await admin.from("intro_subscribers").update({ send_failures: 0 }).in("id", ok.map((it) => it.id)).gt("send_failures", 0);
      if (reset.error) console.error("Bevezető hibaszámláló nullázása", reset.error.message);
    }
  }
  return { sent, failed };
}
