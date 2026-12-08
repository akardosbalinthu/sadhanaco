import { LoginForm } from "./login-form";
import { GildedCard } from "@/components/ornaments";

export const metadata = { title: "Belépés · Admin" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ tovabb?: string; hiba?: string }>;
}) {
  const { tovabb, hiba } = await searchParams;
  return (
    <main className="mx-auto flex max-w-sm flex-col justify-center px-6 py-24">
      <GildedCard className="p-8">
        <p className="text-xs uppercase tracking-[0.18em] text-gold-ink">Admin</p>
        <h1 className="mt-3 font-serif text-3xl text-forest">Belépés</h1>
        <p className="mt-2 mb-8 text-sm text-ink-soft">
          Az akardosbalint.hu admin felülete. Jelszó nincs: admin jogú e-mail-címre egy egyszer használható belépő linket küldök.
        </p>
        {hiba && (
          <p className="mb-6 rounded-md border border-gold/40 bg-gold-soft/20 p-3 text-sm text-ink-soft">
            A link lejárt vagy már felhasználták. Kérj egy újat.
          </p>
        )}
        <LoginForm tovabb={tovabb} />
      </GildedCard>
    </main>
  );
}
