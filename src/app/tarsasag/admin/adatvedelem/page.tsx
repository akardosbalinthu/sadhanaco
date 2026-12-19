import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { GildedCard } from "@/components/ornaments";
import { Empty, H2 } from "../ui";
import { GdprForms } from "./gdpr-form";

export const dynamic = "force-dynamic";

/** Érintetti kérelmek: adatkikérés és törlés, naplóval (rendszeraudit G-1, 2026. december 19.). */
export default async function AdminPrivacy() {
  const { supabase } = await requireAdmin();
  const { data: log } = await supabase.from("gdpr_requests").select("id, kind, summary, created_at").order("created_at", { ascending: false }).limit(50);
  return (
    <div className="space-y-10">
      <section>
        <H2>Adatvédelmi kérelmek</H2>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft">
          Ha valaki kéri az adatait vagy a törlésüket, itt teljesítheted. A határidő a kérelemtől számított 30 nap.
          Előtte győződj meg róla, hogy a kérelem valóban az érintettől jön (például a saját e-mail-címéről írt).
        </p>
        <GildedCard className="mt-6 p-6">
          <GdprForms />
        </GildedCard>
      </section>
      <section>
        <H2>Napló</H2>
        {(log ?? []).length === 0 ? (
          <Empty>Még nem volt kérelem.</Empty>
        ) : (
          <ul className="mt-4 divide-y divide-line text-sm">
            {log!.map((r) => (
              <li key={r.id} className="flex flex-wrap gap-x-4 py-2">
                <span className="text-forest">{r.kind === "torles" ? "Törlés" : "Adatkikérés"}</span>
                <span className="text-ink-soft">{fmtDateTime(r.created_at)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
