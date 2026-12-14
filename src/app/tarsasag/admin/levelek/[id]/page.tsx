import Link from "next/link";
import { EMAIL_ENGAGEMENT_TRACKED as TRACKED, NOT_TRACKED } from "@/lib/email-categories";
import { notFound } from "next/navigation";
import { z } from "zod";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { renderFollowup } from "@/lib/followup";
import { resolvedSiteUrl, SITE, tp } from "@/lib/site";
import { GildedCard } from "@/components/ornaments";
import { deleteLetter, saveLetter, sendLetter, sendTest } from "../actions";
import { Flash, H2, label, smallButton, smallInput, smallPrimary, type SP } from "../../ui";
import { SubmitButton } from "../../submit-button";

/** A kiküldés 100-as csomagokban fut; nagyobb listánál is beleférjen egy kérésbe. */
export const maxDuration = 60;

const pct = (n: number, of: number) => (of > 0 ? `${Math.round((n / of) * 100)}%` : "–");

export default async function AdminLetterPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: SP }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  if (!z.string().uuid().safeParse(id).success) notFound();
  const { supabase } = await requireAdmin();
  const { data: letter } = await supabase.from("followup_letters").select("*").eq("id", id).maybeSingle();
  if (!letter) notFound();

  const locked = Boolean(letter.sending_at);
  const preview = renderFollowup(letter, "Bálint", `${resolvedSiteUrl().replace(/\/$/, "")}/bevezeto/leiratkozas`).html;
  const { data: count } = await supabase.rpc("followup_recipient_count", { p_only_finished: letter.only_finished });

  // Eredmények a levélnaplóból (a Resend eseményei alapján).
  let stats: { sent: number; delivered: number; opened: number; clicked: number; bounced: number; complained: number; unsubscribed: number } | null =
    null;
  if (locked) {
    const { data: sends } = await supabase.from("followup_sends").select("subscriber_id, resend_id, sent_at").eq("letter_id", id).not("sent_at", "is", null);
    const rows = sends ?? [];
    const ids = rows.map((r) => r.resend_id).filter((x): x is string => Boolean(x));
    const subs = rows.map((r) => r.subscriber_id);
    const logs: { delivered_at: string | null; opened_at: string | null; clicked_at: string | null; bounced_at: string | null; complained_at: string | null }[] = [];
    for (let i = 0; i < ids.length; i += 300) {
      const { data } = await supabase.from("email_log").select("delivered_at, opened_at, clicked_at, bounced_at, complained_at").in("resend_id", ids.slice(i, i + 300));
      logs.push(...(data ?? []));
    }
    let unsubscribed = 0;
    for (let i = 0; i < subs.length; i += 300) {
      const { count: n } = await supabase
        .from("intro_subscribers")
        .select("id", { count: "exact", head: true })
        .in("id", subs.slice(i, i + 300))
        .gte("unsubscribed_at", letter.sending_at!);
      unsubscribed += n ?? 0;
    }
    stats = {
      sent: rows.length,
      delivered: logs.filter((l) => l.delivered_at).length,
      opened: logs.filter((l) => l.opened_at).length,
      clicked: logs.filter((l) => l.clicked_at).length,
      bounced: logs.filter((l) => l.bounced_at).length,
      complained: logs.filter((l) => l.complained_at).length,
      unsubscribed,
    };
  }

  return (
    <div>
      <p className="text-sm">
        <Link href={tp("/admin/levelek")} className="text-ink-soft hover:text-gold-ink">
          ← Vissza a levelekhez
        </Link>
      </p>
      <div className="mt-4">
        <Flash sp={sp} />
      </div>

      <H2>{letter.subject}</H2>
      <p className="mt-1 text-sm text-ink-soft">
        {letter.sent_at
          ? `Kiment: ${fmtDateTime(letter.sent_at)} · ${letter.sent_count} címzett`
          : letter.sending_at
            ? `A kiküldés elindult (${fmtDateTime(letter.sending_at)}), de nem fejeződött be.`
            : `Piszkozat · ${letter.only_finished ? "csak a bevezetőt befejezőknek" : "minden feliratkozónak, aki kéri a leveleket"}`}
      </p>

      {stats && (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {(
            [
              ["Elküldve", stats.sent, ""],
              ["Kézbesítve", stats.delivered, pct(stats.delivered, stats.sent)],
              ["Megnyitotta", TRACKED ? stats.opened : NOT_TRACKED, TRACKED ? pct(stats.opened, stats.delivered || stats.sent) : ""],
              ["Kattintott", TRACKED ? stats.clicked : NOT_TRACKED, TRACKED ? pct(stats.clicked, stats.delivered || stats.sent) : ""],
              ["Visszapattant", stats.bounced, ""],
              ["Spamnek jelölte", stats.complained, ""],
              ["Leiratkozott azóta", stats.unsubscribed, ""],
            ] as const
          ).map(([k, v, p]) => (
            <div key={k} className="rounded-md border border-line px-4 py-3">
              <p className={label}>{k}</p>
              <p className="mt-1 font-serif text-2xl text-forest">
                {v} {p && <span className="text-sm text-ink-soft">{p}</span>}
              </p>
            </div>
          ))}
          <p className="col-span-full text-xs text-ink-soft">
            {TRACKED ? "A megnyitást sok levelezőprogram nem jelzi, ezért a valós szám ennél magasabb lehet." : "A megnyitás- és kattintáskövetés ki van kapcsolva, ezért ezt nem mérjük."}
          </p>
        </div>
      )}

      {!locked && (
        <GildedCard className="mt-6">
          <form action={saveLetter} className="space-y-4">
            <input type="hidden" name="id" value={letter.id} />
            <label className="block">
              <span className={label}>Tárgy</span>
              <input name="subject" required maxLength={200} defaultValue={letter.subject} className={`${smallInput} mt-1 w-full`} />
            </label>
            <label className="block">
              <span className={label}>Szöveg</span>
              <textarea name="body" required rows={16} defaultValue={letter.body} className={`${smallInput} mt-1 w-full font-sans`} />
              <span className="mt-1 block text-xs text-ink-soft">
                Üres sor választja el a bekezdéseket. A {"{név}"} helyére a címzett keresztneve kerül. A gomb a szöveg alá, az aláírás („Kardos Bálint”) a gomb alá kerül magától.
              </span>
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className={label}>Gomb felirata (nem kötelező)</span>
                <input name="button_label" maxLength={80} defaultValue={letter.button_label ?? ""} className={`${smallInput} mt-1 w-full`} />
              </label>
              <label className="block">
                <span className={label}>Gomb linkje</span>
                <input name="button_href" type="url" maxLength={1000} defaultValue={letter.button_href ?? ""} className={`${smallInput} mt-1 w-full`} />
              </label>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="only_finished" defaultChecked={letter.only_finished} />
              Csak annak, aki a bevezetőt már befejezte
            </label>
            <SubmitButton className={smallPrimary}>Mentés</SubmitButton>
          </form>
        </GildedCard>
      )}

      <h3 className="mt-10 font-serif text-xl text-forest">Előnézet</h3>
      <p className="mt-1 text-xs text-ink-soft">A {"{név}"} helyén itt a „Bálint” áll. Mentés után frissül.</p>
      <iframe title="A levél előnézete" srcDoc={preview} sandbox="" className="mt-3 h-[34rem] w-full max-w-2xl rounded-md border border-line bg-paper" />

      {!letter.sent_at && (
        <div className="mt-8 flex flex-wrap items-start gap-6">
          <form action={sendTest}>
            <input type="hidden" name="id" value={letter.id} />
            <SubmitButton className={smallButton}>Próbalevél nekem ({SITE.adminEmail})</SubmitButton>
          </form>

          <form action={sendLetter} className="max-w-md rounded-md border border-gold/50 px-4 py-4">
            <input type="hidden" name="id" value={letter.id} />
            <p className="text-sm text-forest">
              {letter.sending_at ? "A maradék címzettnek küldi ki" : "Kiküldés"} most: {count ?? 0} címzett
              {letter.sending_at ? " (aki már megkapta, annak nem megy újra)." : "."}
            </p>
            <label className="mt-3 flex items-start gap-2 text-sm">
              <input type="checkbox" name="confirm" required className="mt-1" />
              Átnéztem a levelet és a próbalevelet. A kiküldést nem lehet visszavonni.
            </label>
            <SubmitButton className={`${smallPrimary} mt-3`}>Kiküldés</SubmitButton>
          </form>

          {!locked && (
            <form action={deleteLetter}>
              <input type="hidden" name="id" value={letter.id} />
              <SubmitButton className="text-xs text-alert hover:underline">Piszkozat törlése</SubmitButton>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
