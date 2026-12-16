import Link from "next/link";
import { notFound } from "next/navigation";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { NOT_TRACKED, TRACKING_SINCE_LABEL, categoryLabel, isEngagementTracked } from "@/lib/email-categories";
import { H2 } from "../../../ui";
import { base } from "../../parts";

export const dynamic = "force-dynamic";

const EVENT: Record<string, string> = {
  "email.sent": "Elküldve a levélküldőnek",
  "email.delivered": "Kézbesítve",
  "email.delivery_delayed": "Kézbesítés késik",
  "email.opened": "Megnyitva",
  "email.clicked": "Kattintás",
  "email.bounced": "Visszapattant",
  "email.complained": "Spamnek jelölte",
  "email.suppressed": "Letiltott cím, nem ment ki",
  "email.failed": "Hiba, nem ment ki",
};

/** Eltelt idő magyarul (például „12 perccel”, „3 órával”, „2 nappal”). */
function sinceSend(fromIso: string, toIso: string) {
  const min = Math.max(0, Math.round((Date.parse(toIso) - Date.parse(fromIso)) / 60000));
  if (min < 1) return "kevesebb mint egy perccel";
  if (min < 60) return `${min} perccel`;
  const h = Math.round(min / 60);
  if (h < 48) return `${h} órával`;
  return `${Math.round(h / 24)} nappal`;
}

/** Egy levél adatai és eseményei időrendben. */
export default async function EmailDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = Number(id);
  if (!Number.isInteger(n)) notFound();
  const { supabase } = await requireAdmin();
  const [{ data: mail }, { data: events }] = await Promise.all([
    supabase.from("email_log").select("*").eq("id", n).maybeSingle(),
    supabase.from("email_log_events").select("type, at, link, detail").eq("log_id", n).order("at"),
  ]);
  if (!mail) notFound();

  const { data: others } = mail.to_email
    ? await supabase.from("email_log").select("id, subject, sent_at, opened_at").eq("to_email", mail.to_email).neq("id", n).order("sent_at", { ascending: false }).limit(20)
    : { data: [] };

  const tracked = isEngagementTracked(mail);
  const notTracked = `${NOT_TRACKED} (a levél a követés bekapcsolása, ${TRACKING_SINCE_LABEL} előtt ment ki)`;
  const after = (iso: string | null) => (iso ? ` · ${sinceSend(mail.sent_at, iso)} a kiküldés után` : "");
  const rows: [string, string][] = [
    ["Címzett", mail.to_email || "–"],
    ["Tárgy", mail.subject || "–"],
    ["Kategória", categoryLabel(mail.category)],
    ["Kiküldve", fmtDateTime(mail.sent_at)],
    ["Kézbesítve", fmtDateTime(mail.delivered_at)],
    ["Első megnyitás", !tracked ? notTracked : mail.opened_at ? `${fmtDateTime(mail.opened_at)}${after(mail.opened_at)} (összesen ${mail.open_count}×)` : "még nem nyitotta meg"],
    ["Első kattintás", !tracked ? notTracked : mail.clicked_at ? `${fmtDateTime(mail.clicked_at)}${after(mail.clicked_at)} (összesen ${mail.click_count}×)` : "még nem kattintott"],
    ["Visszapattant", fmtDateTime(mail.bounced_at)],
    ["Spamnek jelölte", fmtDateTime(mail.complained_at)],
    ["Hiba", mail.failed ? mail.error || "igen" : "–"],
    ["Levélküldő azonosító", mail.resend_id ?? "–"],
  ];

  return (
    <div>
      <p className="text-sm">
        <Link href={`${base()}/levelek`} className="text-ink-soft hover:text-gold-ink">
          ← Levelek
        </Link>
      </p>
      <H2>{mail.subject || "(tárgy nélkül)"}</H2>
      <dl className="mt-6 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[12rem_1fr]">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-ink-soft">{k}</dt>
            <dd className="[overflow-wrap:anywhere]">{v}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-10 font-serif text-lg text-forest">Események</h3>
      {events?.length ? (
        <ol className="mt-3 space-y-2 border-l border-gold/40 pl-4 text-sm">
          {events.map((e, i) => (
            <li key={i}>
              <span className="tabular-nums text-ink-soft">{fmtDateTime(e.at)}</span> · {EVENT[e.type] ?? e.type}
              {e.link && (
                <span className="block text-xs text-ink-soft [overflow-wrap:anywhere]">
                  {/leiratkozas/.test(e.link) ? "Leiratkozó link: " : ""}
                  {e.link}
                </span>
              )}
              {e.detail && <span className="block text-xs text-alert [overflow-wrap:anywhere]">{e.detail}</span>}
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-3 text-sm text-ink-soft">Még nem érkezett visszajelzés a levélküldőtől.</p>
      )}

      {others && others.length > 0 && (
        <>
          <h3 className="mt-10 font-serif text-lg text-forest">További levelek ennek a címzettnek</h3>
          <ul className="mt-3 space-y-1 text-sm">
            {others.map((o) => (
              <li key={o.id}>
                <span className="tabular-nums text-ink-soft">{fmtDateTime(o.sent_at)}</span> ·{" "}
                <Link href={`${base()}/levelek/${o.id}`} className="text-forest hover:underline">
                  {o.subject || "(tárgy nélkül)"}
                </Link>
                {o.opened_at && <span className="ml-2 text-xs text-moss">megnyitva</span>}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
