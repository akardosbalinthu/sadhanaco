import Link from "next/link";
import { NOT_TRACKED, TRACKING_SINCE_LABEL } from "@/lib/email-categories";
import { isUnsubscribeLink, loadLetterRecipients, shortLink, summarizeRecipients, type LetterRecipient } from "@/lib/followup-stats";
import { notFound } from "next/navigation";
import { z } from "zod";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { renderFollowup } from "@/lib/followup";
import { resolvedSiteUrl, SITE, tp } from "@/lib/site";
import { GildedCard } from "@/components/ornaments";
import { deleteLetter, saveLetter, sendLetter, sendTest } from "../actions";
import { Flash, H2, label, smallButton, smallInput, smallPrimary, type SP } from "../../ui";
import { SubmitButton } from "../../submit-button";
import { TagSelect, tagsOf } from "../tag-select";
import { tagLabel } from "@/lib/arm/tags";

/** A kiküldés 100-as csomagokban fut; nagyobb listánál is beleférjen egy kérésbe. */
export const maxDuration = 60;

const pct = (n: number, of: number) => (of > 0 ? `${Math.round((n / of) * 100)}%` : "–");

/** Sorrend a címzettlistában: előbb a gondot jelzők, aztán aki kattintott, aki megnyitotta, végül a többiek. */
const rank = (r: LetterRecipient) => (r.failed || r.bouncedAt || r.suppressedAt || r.complainedAt ? 4 : r.clickedAt ? 3 : r.openedAt ? 2 : r.deliveredAt ? 1 : 0);

function recipientState(r: LetterRecipient) {
  if (r.failed) return <span className="text-alert">nem ment ki</span>;
  if (r.complainedAt) return <span className="text-alert">spamnek jelölte</span>;
  if (r.bouncedAt) return <span className="text-alert">visszapattant</span>;
  if (r.suppressedAt) return <span className="text-alert">letiltott cím</span>;
  const parts = [r.deliveredAt ? "kézbesítve" : r.sentAt ? "elküldve" : "kiküldésre vár"];
  if (r.clickedAt) parts.push("kattintott");
  else if (r.openedAt) parts.push("megnyitotta");
  if (r.unsubscribedAt) parts.push("azóta leiratkozott");
  return <span className={r.clickedAt || r.openedAt ? "text-moss" : "text-ink-soft"}>{parts.join(", ")}</span>;
}

export default async function AdminLetterPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: SP }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  if (!z.string().uuid().safeParse(id).success) notFound();
  const { supabase } = await requireAdmin();
  const { data: letter } = await supabase.from("followup_letters").select("*").eq("id", id).maybeSingle();
  if (!letter) notFound();

  const locked = Boolean(letter.sending_at);
  const preview = renderFollowup(letter, "Bálint", `${resolvedSiteUrl().replace(/\/$/, "")}/bevezeto/leiratkozas`).html;
  const [{ data: count }, ov] = await Promise.all([
    supabase.rpc("followup_recipient_count", { p_only_finished: letter.only_finished, p_tag: letter.tag }),
    supabase.rpc("arm_overview"),
  ]);
  const tags = tagsOf(ov.data);

  // Eredmények a levélnaplóból (a Resend eseményei alapján), címzettenként is.
  const recipients: LetterRecipient[] = locked ? ((await loadLetterRecipients(supabase, [id])).get(id) ?? []) : [];
  const stats = locked ? summarizeRecipients(recipients, letter.sending_at) : null;
  const rate = (n: number) => (stats && stats.tracked ? pct(n, stats.tracked) : "");
  const linkCounts = new Map<string, { label: string; people: number; unsubscribe: boolean }>();
  for (const r of recipients)
    for (const l of new Set(r.links.map(shortLink))) {
      const v = linkCounts.get(l) ?? { label: l, people: 0, unsubscribe: isUnsubscribeLink(l) };
      v.people++;
      linkCounts.set(l, v);
    }
  const sortedRecipients = [...recipients].sort(
    (x, y) => rank(y) - rank(x) || (y.openedAt ?? "").localeCompare(x.openedAt ?? "") || x.email.localeCompare(y.email),
  );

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
            : `Piszkozat · ${letter.only_finished ? "csak a bevezetőt befejezőknek" : "minden feliratkozónak, aki kéri a leveleket"}${letter.tag ? `, csak: ${tagLabel(letter.tag)}` : ""}`}
      </p>

      {stats && (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {(
            [
              ["Elküldve", String(stats.sent), stats.failed ? `${stats.failed} hiba` : ""],
              ["Kézbesítve", String(stats.delivered), pct(stats.delivered, stats.sent)],
              ["Megnyitotta", stats.tracked ? String(stats.opened) : NOT_TRACKED, rate(stats.opened)],
              ["Kattintott", stats.tracked ? String(stats.clicked) : NOT_TRACKED, rate(stats.clicked)],
              ["Visszapattant vagy letiltva", String(stats.bounced), ""],
              ["Spamnek jelölte", String(stats.complained), ""],
              ["Leiratkozott azóta", String(stats.unsubscribed), ""],
              ["Kattintott a megnyitók közül", stats.opened ? pct(stats.clicked, stats.opened) : NOT_TRACKED, ""],
            ] as const
          ).map(([k, v, p]) => (
            <div key={k} className="rounded-md border border-line px-4 py-3">
              <p className={label}>{k}</p>
              <p className="mt-1 font-serif text-2xl text-forest">
                {v} {p && <span className="text-sm text-ink-soft">{p}</span>}
              </p>
            </div>
          ))}
          <p className="col-span-full text-xs leading-relaxed text-ink-soft">
            {stats.tracked
              ? "A megnyitás és a kattintás aránya a kézbesített levelekhez viszonyít. A megnyitást sok levelezőprogram nem jelzi (a képek letiltásával), mások (például az Apple Mail) magától letöltik, ezért a megnyitás tájékoztató jellegű; a kattintás megbízhatóbb jel."
              : `A megnyitást és a kattintást ${TRACKING_SINCE_LABEL} óta mérjük; ez a levél előtte ment ki.`}
          </p>
        </div>
      )}

      {stats && linkCounts.size > 0 && (
        <section className="mt-8">
          <h3 className="font-serif text-xl text-forest">Kattintott linkek</h3>
          <ul className="mt-3 space-y-1 text-sm">
            {[...linkCounts.values()]
              .sort((x, y) => y.people - x.people)
              .map((l) => (
                <li key={l.label} className="flex justify-between gap-4 border-b border-line py-1.5">
                  <span className="[overflow-wrap:anywhere]">
                    {l.unsubscribe ? "Leiratkozó link" : l.label}
                  </span>
                  <span className="shrink-0 tabular-nums text-ink-soft">{l.people} címzett</span>
                </li>
              ))}
          </ul>
        </section>
      )}

      {stats && recipients.length > 0 && (
        <details className="mt-8">
          <summary className="cursor-pointer font-serif text-xl text-forest">Címzettenként ({recipients.length})</summary>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="text-left text-xs text-ink-soft">
                <tr>
                  <th className="py-2 pr-3 font-normal">Címzett</th>
                  <th className="py-2 pr-3 font-normal">Állapot</th>
                  <th className="py-2 pr-3 font-normal">Első megnyitás</th>
                  <th className="py-2 font-normal">Kattintás</th>
                </tr>
              </thead>
              <tbody>
                {sortedRecipients.map((r) => (
                  <tr key={r.subscriberId} className="border-t border-line align-top">
                    <td className="py-2 pr-3 [overflow-wrap:anywhere]">
                      {r.name && <span className="block">{r.name}</span>}
                      <span className="text-xs text-ink-soft">{r.email}</span>
                    </td>
                    <td className="py-2 pr-3 text-xs">{recipientState(r)}</td>
                    <td className="whitespace-nowrap py-2 pr-3 text-xs tabular-nums text-ink-soft">
                      {!r.tracked ? NOT_TRACKED : r.openedAt ? `${fmtDateTime(r.openedAt)}${r.openCount > 1 ? ` (${r.openCount}×)` : ""}` : "–"}
                    </td>
                    <td className="py-2 text-xs text-ink-soft [overflow-wrap:anywhere]">
                      {!r.tracked
                        ? NOT_TRACKED
                        : r.links.length
                          ? r.links.map((l) => (isUnsubscribeLink(l) ? "Leiratkozó link" : shortLink(l))).join(", ")
                          : "–"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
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
            <TagSelect tags={tags} value={letter.tag} />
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
