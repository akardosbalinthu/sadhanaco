import Link from "next/link";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { tp } from "@/lib/site";
import { loadLetterRecipients, summarizeRecipients } from "@/lib/followup-stats";
import { GildedCard } from "@/components/ornaments";
import { createLetter } from "./actions";
import { Empty, Flash, H2, label, smallInput, smallPrimary, type SP } from "../ui";
import { SubmitButton } from "../submit-button";
import { TagSelect, tagsOf } from "./tag-select";
import { tagLabel } from "@/lib/arm/tags";

const DEFAULT_BODY = "Kedves {név}!\n\n";

export default async function AdminLettersPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const [{ data: letters, error }, finished, all, ov] = await Promise.all([
    supabase.from("followup_letters").select("id, subject, tag, sent_at, sending_at, sent_count, updated_at").order("created_at", { ascending: false }),
    supabase.rpc("followup_recipient_count", { p_only_finished: true }),
    supabase.rpc("followup_recipient_count", { p_only_finished: false }),
    supabase.rpc("arm_overview"),
  ]);
  const tags = tagsOf(ov.data);

  // A kiküldött levelek rövid eredménye (kézbesítés, megnyitás, kattintás) a levélnaplóból.
  const sentLetters = (letters ?? []).filter((l) => l.sending_at);
  const recipients = await loadLetterRecipients(supabase, sentLetters.map((l) => l.id));
  const results = new Map(sentLetters.map((l) => [l.id, summarizeRecipients(recipients.get(l.id) ?? [], l.sending_at)]));
  const pct = (n: number, of: number) => `${Math.round((n / of) * 100)}%`;
  const resultLine = (id: string) => {
    const r = results.get(id);
    if (!r || !r.sent) return null;
    const parts = [`kézbesítve ${pct(r.delivered, r.sent)}`];
    if (r.tracked) parts.push(`megnyitotta ${r.opened} (${pct(r.opened, r.tracked)})`, `kattintott ${r.clicked} (${pct(r.clicked, r.tracked)})`);
    if (r.bounced) parts.push(`visszapattant ${r.bounced}`);
    if (r.complained) parts.push(`spam ${r.complained}`);
    if (r.unsubscribed) parts.push(`leiratkozott ${r.unsubscribed}`);
    return parts.join(" · ");
  };

  return (
    <div>
      <Flash sp={sp} />
      <H2>Levelek a bevezető után</H2>
      <p className="mt-2 max-w-2xl text-sm text-ink-soft">
        Itt írod a leveleket az új Meditációs Estekről, Tréningekről, cikkekről és az Upāya Társaságról. Csak az kapja meg, aki
        megerősítette a feliratkozását, nem iratkozott le, és a feliratkozáskor kérte a további leveleket (vagy a jelölőnégyzet
        bevezetése előtt iratkozott fel). Egy levél mindenkinek csak egyszer megy ki.
      </p>
      <p className="mt-2 text-sm">
        <Link href={tp("/admin/levelek/sorozatok")} className="text-forest underline">
          Sorozatok és szegmentálás (tagek, mellékszálak, eseménybevezető) →
        </Link>
      </p>
      <p className="mt-3 text-sm text-forest">
        Most {finished.data ?? 0} címzett kapná meg (aki a bevezetőt már befejezte); ha a bevezető közben járókat is beleveszed:{" "}
        {all.data ?? 0}.
      </p>

      <GildedCard className="mt-6">
        <form action={createLetter} className="space-y-4">
          <label className="block">
            <span className={label}>Tárgy</span>
            <input name="subject" required maxLength={200} className={`${smallInput} mt-1 w-full`} placeholder="Például: Januári Meditációs Est" />
          </label>
          <label className="block">
            <span className={label}>Szöveg</span>
            <textarea name="body" required rows={10} defaultValue={DEFAULT_BODY} className={`${smallInput} mt-1 w-full font-sans`} />
            <span className="mt-1 block text-xs text-ink-soft">
              Üres sor választja el a bekezdéseket. A {"{név}"} helyére a címzett keresztneve kerül. A gomb a szöveg alá, az aláírás („Kardos Bálint”) a gomb alá kerül magától.
            </span>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className={label}>Gomb felirata (nem kötelező)</span>
              <input name="button_label" maxLength={80} className={`${smallInput} mt-1 w-full`} placeholder="Jelentkezem" />
            </label>
            <label className="block">
              <span className={label}>Gomb linkje</span>
              <input name="button_href" type="url" maxLength={1000} className={`${smallInput} mt-1 w-full`} placeholder="https://akardosbalint.hu/..." />
            </label>
          </div>
          <TagSelect tags={tags} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="only_finished" defaultChecked />
            Csak annak, aki a bevezetőt már befejezte
          </label>
          <SubmitButton className={smallPrimary}>Új piszkozat</SubmitButton>
        </form>
      </GildedCard>

      <div className="mt-10">
        {error && <Empty>A levelek nem tölthetők be: {error.message}</Empty>}
        {!error && (letters ?? []).length === 0 && <Empty>Még nincs levél.</Empty>}
        <ul className="divide-y divide-line">
          {(letters ?? []).map((l) => (
            <li key={l.id} className="flex flex-wrap items-baseline justify-between gap-3 py-4">
              <div>
                <Link href={tp(`/admin/levelek/${l.id}`)} className="font-serif text-xl text-forest hover:text-gold-ink">
                  {l.subject}
                </Link>
                <p className="mt-1 text-xs text-ink-soft">
                  {l.sent_at
                    ? `Kiment: ${fmtDateTime(l.sent_at)} · ${l.sent_count} címzett`
                    : l.sending_at
                      ? `A kiküldés nem fejeződött be (${l.sent_count} címzettnek kiment)`
                      : `Piszkozat · utoljára módosítva: ${fmtDateTime(l.updated_at)}`}
                  {l.tag ? ` · csak: ${tagLabel(l.tag)}` : ""}
                </p>
                {resultLine(l.id) && <p className="mt-1 text-xs text-forest">{resultLine(l.id)}</p>}
              </div>
              <Link href={tp(`/admin/levelek/${l.id}`)} className="text-sm text-forest hover:text-gold-ink">
                {l.sent_at ? "Eredmények" : "Szerkesztés"}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
