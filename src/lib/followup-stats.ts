import type { requireAdmin } from "@/lib/admin";
import { isEngagementTracked } from "@/lib/email-categories";

/**
 * A bevezető utáni levelek eredményei a levélnaplóból (Resend webhook → email_log, email_log_events), 2026. december 16.
 * A megnyitási és kattintási arány nevezője csak a mért (a követés bekapcsolása után kiküldött) és kézbesített levél.
 */
type Db = Awaited<ReturnType<typeof requireAdmin>>["supabase"];

export type LetterRecipient = {
  subscriberId: string;
  name: string;
  email: string;
  sentAt: string | null;
  failed: boolean;
  deliveredAt: string | null;
  openedAt: string | null;
  openCount: number;
  clickedAt: string | null;
  clickCount: number;
  bouncedAt: string | null;
  complainedAt: string | null;
  suppressedAt: string | null;
  unsubscribedAt: string | null;
  tracked: boolean;
  links: string[];
};

export type LetterStats = {
  sent: number;
  delivered: number;
  tracked: number;
  opened: number;
  clicked: number;
  bounced: number;
  complained: number;
  unsubscribed: number;
  failed: number;
};

const chunks = <T,>(xs: T[], n = 300) => Array.from({ length: Math.ceil(xs.length / n) }, (_, i) => xs.slice(i * n, (i + 1) * n));

/** A kattintott link rövid alakja (protokoll, „www.” és a követőparaméterek nélkül). */
export function shortLink(link: string) {
  return link.replace(/^https?:\/\/(www\.)?/, "").replace(/[?#].*$/, "").replace(/\/$/, "");
}

export function isUnsubscribeLink(link: string) {
  return /leiratkozas/.test(link);
}

export function summarizeRecipients(rows: LetterRecipient[], since: string | null): LetterStats {
  const sent = rows.filter((r) => r.sentAt && !r.failed);
  const tracked = sent.filter((r) => r.tracked && (r.deliveredAt || r.openedAt || r.clickedAt));
  const sinceMs = since ? Date.parse(since) : Infinity;
  return {
    sent: sent.length,
    delivered: sent.filter((r) => r.deliveredAt).length,
    tracked: tracked.length,
    opened: tracked.filter((r) => r.openedAt).length,
    clicked: tracked.filter((r) => r.clickedAt).length,
    bounced: sent.filter((r) => r.bouncedAt || r.suppressedAt).length,
    complained: sent.filter((r) => r.complainedAt).length,
    unsubscribed: sent.filter((r) => r.unsubscribedAt && Date.parse(r.unsubscribedAt) >= sinceMs).length,
    failed: rows.filter((r) => r.failed).length,
  };
}

/** Levelenként a címzettek, a levélnapló adataival és a kattintott linkekkel. */
export async function loadLetterRecipients(supabase: Db, letterIds: string[]): Promise<Map<string, LetterRecipient[]>> {
  const out = new Map<string, LetterRecipient[]>();
  if (!letterIds.length) return out;

  const sends: { letter_id: string; subscriber_id: string; sent_at: string | null; resend_id: string | null; failed: boolean }[] = [];
  for (const ids of chunks(letterIds, 100)) {
    const { data } = await supabase.from("followup_sends").select("letter_id, subscriber_id, sent_at, resend_id, failed").in("letter_id", ids);
    sends.push(...(data ?? []));
  }

  const resendIds = [...new Set(sends.map((s) => s.resend_id).filter((x): x is string => Boolean(x)))];
  type Log = {
    id: number;
    resend_id: string | null;
    delivered_at: string | null;
    opened_at: string | null;
    open_count: number;
    clicked_at: string | null;
    click_count: number;
    bounced_at: string | null;
    complained_at: string | null;
    suppressed_at: string | null;
    failed: boolean;
  };
  const logs = new Map<string, Log>();
  for (const ids of chunks(resendIds)) {
    const { data } = await supabase
      .from("email_log")
      .select("id, resend_id, delivered_at, opened_at, open_count, clicked_at, click_count, bounced_at, complained_at, suppressed_at, failed")
      .in("resend_id", ids);
    for (const l of (data ?? []) as Log[]) if (l.resend_id) logs.set(l.resend_id, l);
  }

  const clickedLogIds = [...logs.values()].filter((l) => l.clicked_at).map((l) => l.id);
  const linksByLog = new Map<number, string[]>();
  for (const ids of chunks(clickedLogIds)) {
    const { data } = await supabase.from("email_log_events").select("log_id, link").eq("type", "email.clicked").in("log_id", ids).order("at");
    for (const e of data ?? []) {
      if (!e.link) continue;
      const list = linksByLog.get(e.log_id) ?? [];
      if (!list.includes(e.link)) list.push(e.link);
      linksByLog.set(e.log_id, list);
    }
  }

  const subIds = [...new Set(sends.map((s) => s.subscriber_id))];
  const subs = new Map<string, { first_name: string; email: string; unsubscribed_at: string | null }>();
  for (const ids of chunks(subIds)) {
    const { data } = await supabase.from("intro_subscribers").select("id, first_name, email, unsubscribed_at").in("id", ids);
    for (const s of data ?? []) subs.set(s.id, s);
  }

  for (const s of sends) {
    const log = s.resend_id ? logs.get(s.resend_id) : undefined;
    const sub = subs.get(s.subscriber_id);
    const row: LetterRecipient = {
      subscriberId: s.subscriber_id,
      name: sub?.first_name ?? "",
      email: sub?.email ?? "(törölt feliratkozó)",
      sentAt: s.sent_at,
      failed: s.failed || Boolean(log?.failed),
      deliveredAt: log?.delivered_at ?? null,
      openedAt: log?.opened_at ?? null,
      openCount: log?.open_count ?? 0,
      clickedAt: log?.clicked_at ?? null,
      clickCount: log?.click_count ?? 0,
      bouncedAt: log?.bounced_at ?? null,
      complainedAt: log?.complained_at ?? null,
      suppressedAt: log?.suppressed_at ?? null,
      unsubscribedAt: sub?.unsubscribed_at ?? null,
      tracked: isEngagementTracked({ sent_at: s.sent_at, opened_at: log?.opened_at, clicked_at: log?.clicked_at }),
      links: log ? (linksByLog.get(log.id) ?? []) : [],
    };
    out.set(s.letter_id, [...(out.get(s.letter_id) ?? []), row]);
  }
  return out;
}
