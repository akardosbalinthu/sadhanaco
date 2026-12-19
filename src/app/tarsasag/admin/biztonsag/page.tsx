import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { GildedCard } from "@/components/ornaments";
import { Flash, H2, smallButton, type SP } from "../ui";
import { removeFactor } from "./actions";
import { Enroll } from "./enroll";

export const dynamic = "force-dynamic";

/**
 * Kétlépcsős belépés (rendszeraudit SEC-1, 2026. december 19.). Ha be van kapcsolva, a belépő link után a hitelesítő
 * alkalmazás kódját is kéri a felület, és az adatbázis is csak kétlépcsős munkamenetben ad admin jogot.
 */
export default async function AdminSecurity({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.auth.mfa.listFactors();
  const verified = (data?.totp ?? []).filter((f) => f.status === "verified");

  return (
    <div className="space-y-10">
      <Flash sp={sp} />
      <section>
        <H2>Kétlépcsős belépés</H2>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft">
          A belépő link mellé egy hitelesítő alkalmazás hatjegyű kódja is kell. Így ha valaki hozzáfér az e-mail-fiókodhoz,
          az admin felületet és az ügyféladatokat akkor sem éri el. Ha a telefonod elveszik, a Supabase felületén
          (Authentication › Users) a tényező törölhető.
        </p>
        <GildedCard className="mt-6 p-6">
          {verified.length > 0 ? (
            <ul className="divide-y divide-line text-sm">
              {verified.map((f) => (
                <li key={f.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
                  <span className="text-forest">Bekapcsolva</span>
                  <span className="text-ink-soft">{f.friendly_name || "Hitelesítő alkalmazás"}</span>
                  <span className="text-xs text-ink-soft">beállítva: {fmtDateTime(f.created_at)}</span>
                  <form action={removeFactor} className="ml-auto">
                    <input type="hidden" name="factorId" value={f.id} />
                    <button className={smallButton}>Eltávolítás</button>
                  </form>
                </li>
              ))}
            </ul>
          ) : (
            <>
              <p className="text-sm text-ink">Még nincs bekapcsolva.</p>
              <Enroll />
            </>
          )}
        </GildedCard>
      </section>
    </div>
  );
}
