import { redirect } from "next/navigation";
import { GildedCard } from "@/components/ornaments";
import { createClient } from "@/lib/supabase/server";
import { tp } from "@/lib/site";
import { MfaForm } from "./mfa-form";

export const metadata = { title: "Kétlépcsős belépés · Admin" };
export const dynamic = "force-dynamic";

/** A belépő link után: a hitelesítő alkalmazás kódja (rendszeraudit SEC-1, 2026. december 19.). */
export default async function MfaPage() {
  const supabase = await createClient();
  const { data: user } = await supabase.auth.getUser();
  if (!user.user) redirect(tp("/belepes"));
  const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (!aal || aal.nextLevel !== "aal2" || aal.currentLevel === "aal2") redirect(tp("/admin"));
  return (
    <main className="mx-auto flex max-w-sm flex-col justify-center px-6 py-24">
      <GildedCard className="p-8">
        <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Admin</p>
        <h1 className="mt-3 font-serif text-3xl text-forest">Kétlépcsős belépés</h1>
        <p className="mt-2 mb-8 text-sm text-ink-soft">
          Írd be a hitelesítő alkalmazásodban (például Google Authenticator) látható hatjegyű kódot.
        </p>
        <MfaForm />
      </GildedCard>
    </main>
  );
}
