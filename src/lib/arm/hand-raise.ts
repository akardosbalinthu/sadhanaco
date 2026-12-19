import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { eventHandRaiseTag } from "@/lib/arm/tags";
import { loadArmEvent, nextOpenEvent, type ArmEvent } from "@/lib/arm/events";
import type { ArmToken } from "@/lib/arm/links";

/**
 * Gombos jelentkezés (hand-raise, ARM 3.0 „PLS”): a levélben egy link a `/kerem/<token>` oldalra visz, ott a gomb
 * megnyomása rögzíti. Minden gomb egyben az egységes hozzájárulás is (a gomb mellett ez a szöveg áll), kivéve a
 * „marad” gombot, amely csak a már meglévő hozzájárulást erősíti meg.
 */
export const HAND_RAISES = {
  levelek: {
    title: "Kérem a további leveleket",
    lead: "Egy gombnyomással jelzed, hogy a két hét után is szívesen kapsz tőlem leveleket.",
    button: "Igen, írj nekem a jövőben is",
    done: "Köszönöm. Időnként írok, ha van valami, amit érdemes elmondanom. Bármelyik levél alján leiratkozhatsz.",
    consent: true,
  },
  est: {
    title: "Szólj a következő Meditációs Estről",
    lead: "Egy gombnyomással jelzed, hogy szeretnéd, ha szólnék, amikor meghirdetem a következő Meditációs Estet.",
    button: "Igen, szólj, amikor lesz",
    done: "Köszönöm. A következő Meditációs Est részleteit néhány rövid levélben küldöm.",
    doneNoEvent: "Köszönöm. Most éppen nincs meghirdetett Meditációs Est, de amint kiírom a következőt, néhány rövid levélben elküldöm a részleteit.",
    consent: true,
  },
  trening: {
    title: "Kérem a Bevezető Tréning részleteit",
    lead: "Egy gombnyomással jelzed, hogy szeretnéd megkapni a következő Bevezető Tréning részleteit.",
    button: "Igen, küldd el a részleteket",
    done: "Köszönöm. A következő Bevezető Tréning részleteit néhány rövid levélben küldöm.",
    doneNoEvent: "Köszönöm. Most éppen nincs meghirdetett Bevezető Tréning, de amint kiírom a következő időpontot, néhány rövid levélben elküldöm a részleteit.",
    consent: true,
  },
  esemeny: {
    title: "Kérem a részleteket",
    lead: "Egy gombnyomással jelzed, hogy szeretnéd megkapni az alkalom részleteit.",
    button: "Igen, küldd el a részleteket",
    done: "Köszönöm. A részleteket a következő napokban, néhány rövid levélben küldöm.",
    consent: true,
  },
  marad: {
    title: "Maradok",
    lead: "Egy gombnyomással jelzed, hogy továbbra is szívesen kapsz tőlem leveleket.",
    button: "Igen, kérem továbbra is a leveleket",
    done: "Köszönöm, hogy jelezted. Maradsz a listán.",
    consent: false,
  },
} as const;

export type HandRaiseKey = keyof typeof HAND_RAISES;
export const isHandRaiseKey = (k: string): k is HandRaiseKey => k in HAND_RAISES;

export type HandRaiseResult = { ok: true; key: HandRaiseKey; event?: ArmEvent | null } | { ok: false; reason: "invalid" | "gone" | "closed" };

/** A gomb megnyomása után: hozzájárulás, tag, és ha kell, sorozat indítása. Idempotens. */
export async function applyHandRaise(t: ArmToken): Promise<HandRaiseResult> {
  if (!isHandRaiseKey(t.k)) return { ok: false, reason: "invalid" };
  const key = t.k;
  const admin = createAdminClient();
  const { data: subs } = await admin.rpc("arm_subscriber", { p_subscriber: t.s });
  const sub = subs?.[0];
  if (!sub) return { ok: false, reason: "gone" };

  const via = `kerem:${t.l}`.slice(0, 80);
  const tag = (name: string) => admin.rpc("tag_subscriber", { p_subscriber: t.s, p_tag: name, p_via: via });

  if (key === "esemeny") {
    const event = t.x ? await loadArmEvent(t.x) : null;
    if (!event || !event.registrationOpen || event.full) return { ok: false, reason: "closed" };
  }

  if (HAND_RAISES[key].consent) await admin.rpc("arm_grant_consent", { p_subscriber: t.s, p_source: via });
  await tag("engaged:kerem");

  switch (key) {
    case "levelek":
      return { ok: true, key };
    case "marad":
      await tag("status:marad");
      await admin.rpc("arm_stop", { p_subscriber: t.s, p_sequence: "reengage" });
      return { ok: true, key };
    case "est":
    case "trening": {
      await tag(`hr:${key}`);
      const event = await nextOpenEvent(key === "est" ? "nyilt_est" : "kepzes");
      if (event) await enrollTriad(t.s, event, `hr:${key}`);
      return { ok: true, key, event };
    }
    case "esemeny": {
      const event = (await loadArmEvent(t.x!))!;
      await tag(eventHandRaiseTag(event.id));
      await tag(event.kind === "kepzes" ? "hr:trening" : "hr:est");
      await enrollTriad(t.s, event, eventHandRaiseTag(event.id));
      return { ok: true, key, event };
    }
  }
}

async function enrollTriad(subscriber: string, event: ArmEvent, trigger: string) {
  const admin = createAdminClient();
  const { error } = await admin.rpc("arm_enroll", {
    p_subscriber: subscriber,
    p_sequence: `triad:${event.id}`,
    p_trigger: trigger,
    p_context: { event: event.id, kind: event.kind },
  });
  if (error) console.error("Triád indítása", error.message);
}
