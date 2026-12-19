import "server-only";
import { createHash } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendBulk, type BulkMessage } from "@/lib/email";
import type { EmailCategory } from "@/lib/email-categories";
import { resolvedSiteUrl } from "@/lib/site";
import { SAFETY_NOTE } from "@/lib/intro-letters";
import { INTRO } from "@/lib/intro";
import { renderArmLetter, type ArmLetter } from "@/lib/arm/render";
import { eventStillOpen, loadArmEvents, type ArmEvent } from "@/lib/arm/events";
import { MAIN_SOS_V2 } from "@/lib/arm/sequences/main-sos";
import { isSubSos, SUB_SOS } from "@/lib/arm/sequences/sub-sos";
import { inviteLetter, triadLetters, TRIAD_GAP_DAYS } from "@/lib/arm/sequences/events";
import { REENGAGE, REENGAGE_GAP_DAYS } from "@/lib/arm/sequences/reengage";
import { AFTER_EVENT, PROFILE_LETTER, UPAYA, UPAYA_GAP_DAYS } from "@/lib/arm/sequences/journey";

/**
 * Sorozatmotor (ARM 3.0). A fő sorozat (Main SOS) a bevezető bevált ütemezőjén megy (intro-send.ts, claim_intro_due);
 * ez a modul a többit küldi: mellékszálak (sub-*), eseménybevezető (invite:<id>, triad:<id>), újraaktiválás (reengage),
 * érdeklődési kérdés (profil), továbblépő levél esemény után (utan:<id>) és az Upāya-sorozat (upaya).
 *
 * Szabályok (az adatbázis kényszeríti, claim_sequence_due): címzettenként naponta legfeljebb egy levél; amíg a fő
 * sorozat fut, más sorozat nem küld; csak elérhető (hozzájárult, aktív, nem leiratkozott) címzettnek.
 * Kiküldés reggel 6:00-kor a címzett helyi ideje szerint (az időpontot az adatbázis számolja).
 */

const site = () => resolvedSiteUrl().replace(/\/$/, "");

/** Az aktív Main SOS változat új feliratkozóknak. Bálint jóváhagyása és a lektorálás után 2-re állítandó. */
export const ACTIVE_SOS_VERSION: 1 | 2 = process.env.ARM_SOS_VERSION === "2" ? 2 : 1;

export const FOOTER_LETTERS = "Ezt a levelet azért kapod, mert feliratkoztál a leveleimre.";

type Resolved = { letters: ArmLetter[]; gapDays: number; category: EmailCategory; event?: ArmEvent | null; safety?: string };

/**
 * Egy sorozat levelei és ütemezése. Null: ismeretlen sorozat, vagy az esemény már nem jelentkezhető.
 * A `context` a beiratkozáskor rögzített adat (például az esemény fajtája a továbblépő levélhez).
 */
export function resolveSequence(key: string, events: ArmEvent[], context: unknown = {}): Resolved | null {
  if (isSubSos(key)) return { letters: SUB_SOS[key], gapDays: 2, category: "mellekszal", safety: SAFETY_NOTE };
  if (key === "reengage") return { letters: REENGAGE, gapDays: REENGAGE_GAP_DAYS, category: "ujraaktivalas" };
  if (key === "profil") return { letters: [PROFILE_LETTER], gapDays: 0, category: "profilozas" };
  if (key === "upaya") return { letters: UPAYA, gapDays: UPAYA_GAP_DAYS, category: "tovabblepes" };
  if (/^utan:[0-9a-f-]{36}$/.test(key)) {
    const kind = (context as { kind?: unknown } | null)?.kind;
    return kind === "kepzes" || kind === "nyilt_est" ? { letters: [AFTER_EVENT[kind]], gapDays: 0, category: "tovabblepes" } : null;
  }
  const m = /^(invite|triad):([0-9a-f-]{36})$/.exec(key);
  if (m) {
    const event = events.find((e) => e.id === m[2]) ?? null;
    if (!eventStillOpen(event)) return null;
    return m[1] === "invite"
      ? { letters: [inviteLetter(event!)], gapDays: 0, category: "esemenybevezeto", event }
      : { letters: triadLetters(event!), gapDays: TRIAD_GAP_DAYS, category: "esemenybevezeto", event };
  }
  return null;
}

/** A Main SOS 2. változatának egy levele (a bevezető kiküldője hívja). */
export function renderMainSosV2(step: number, d: { id: string; first_name: string }, unsubscribeUrl: string) {
  const letter = MAIN_SOS_V2[step - 1];
  if (!letter) throw new Error(`Nincs ${step}. levél a Main SOS 2. változatában.`);
  const day = `${step}. nap a ${INTRO.days}-ből`;
  return renderArmLetter(letter, {
    subscriberId: d.id,
    firstName: d.first_name,
    unsubscribeUrl,
    footerText: `Ezt a levelet azért kapod, mert feliratkoztál az ingyenes, ${INTRO.days} napos bevezetőre (${day}).`,
    safety: SAFETY_NOTE,
    subjectSuffix: `(${day})`,
  });
}

type Due = {
  enrollment_id: string;
  subscriber_id: string;
  sequence: string;
  step: number;
  context: unknown;
  email: string;
  first_name: string;
  unsubscribe_token: string;
};

/** Az esedékes sorozatlevelek kiküldése. A negyedóránkénti reggeli futás hívja. */
export async function runSequences(limit = 300) {
  const admin = createAdminClient();
  const { data, error } = await admin.rpc("claim_sequence_due", { p_limit: limit });
  if (error) throw new Error(`claim_sequence_due: ${error.message}`);
  const due = (data ?? []) as Due[];
  if (!due.length) return { sequenceDue: 0, sequenceSent: 0, sequenceFailed: 0, sequenceStopped: 0 };

  const needsEvents = due.some((d) => /^(invite|triad):/.test(d.sequence));
  const events = needsEvents ? await loadArmEvents().catch(() => [] as ArmEvent[]) : [];

  let stopped = 0;
  const ready: { d: Due; msg: BulkMessage; last: boolean; gapDays: number }[] = [];
  for (const d of due) {
    const seq = resolveSequence(d.sequence, events, d.context);
    const letter = seq?.letters[d.step - 1];
    if (!seq || !letter) {
      await admin.rpc("arm_stop", { p_subscriber: d.subscriber_id, p_sequence: d.sequence });
      stopped++;
      continue;
    }
    const page = `${site()}/bevezeto/leiratkozas?t=${d.unsubscribe_token}`;
    const oneClick = `${site()}/api/bevezeto/leiratkozas?t=${d.unsubscribe_token}`;
    const { subject, html, text } = renderArmLetter(letter, {
      subscriberId: d.subscriber_id,
      firstName: d.first_name,
      unsubscribeUrl: page,
      footerText: FOOTER_LETTERS,
      safety: seq.safety,
      event: seq.event,
    });
    ready.push({
      d,
      last: d.step >= seq.letters.length,
      gapDays: seq.gapDays,
      msg: {
        to: d.email,
        subject,
        html,
        text,
        category: seq.category,
        headers: { "List-Unsubscribe": `<${oneClick}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      },
    });
  }

  let sent = 0;
  let failed = 0;
  for (let i = 0; i < ready.length; i += 100) {
    const chunk = ready.slice(i, i + 100);
    const key = `arm-${createHash("sha256")
      .update(chunk.map((r) => `${r.d.enrollment_id}:${r.d.step}`).join(","))
      .digest("hex")
      .slice(0, 40)}`;
    const res = await sendBulk(
      chunk.map((r) => r.msg),
      { idempotencyKey: key, permissive: true },
    );
    const bad = new Set(res.failedIdx);
    await Promise.all(
      chunk.map((r, n) => {
        const ok = !bad.has(n);
        if (ok) sent++;
        else failed++;
        return admin.rpc("arm_advance", {
          p_enrollment: r.d.enrollment_id,
          p_sent: ok,
          p_resend_id: res.ids[n] ?? undefined,
          p_next_delay: ok && !r.last ? `${r.gapDays} days` : undefined,
        });
      }),
    );
  }
  return { sequenceDue: due.length, sequenceSent: sent, sequenceFailed: failed, sequenceStopped: stopped };
}

/** Napi karbantartás: mellékszálak és az Upāya-sorozat indítása, újraaktiválás, inaktív állapot. A napi futás hívja. */
export async function runDailyMaintenance() {
  const admin = createAdminClient();
  // Előbb a mellékszálak, utána az Upāya-sorozat: aki mindkettőre jogosult, annak a mellékszál fut előbb,
  // az Upāya-sorozat csak akkor indul, ha nincs futó sorozata.
  const sub = await admin.rpc("arm_enroll_sub_sos", { p_limit: 500 });
  const upaya = await admin.rpc("arm_enroll_upaya", { p_limit: 500 });
  const [re, inactive] = await Promise.all([
    admin.rpc("arm_enroll_reengagement", { p_limit: 500 }),
    admin.rpc("arm_mark_inactive"),
  ]);
  for (const r of [sub, upaya, re, inactive]) if (r.error) console.error("ARM napi karbantartás", r.error.message);
  return {
    subSosEnrolled: sub.data ?? 0,
    upayaEnrolled: upaya.data ?? 0,
    reengageEnrolled: re.data ?? 0,
    markedInactive: inactive.data ?? 0,
  };
}
