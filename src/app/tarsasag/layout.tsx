import Link from "next/link";
import { publicEnv } from "@/lib/env";
import { tp } from "@/lib/site";
import { ThemeToggle } from "@/components/theme";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Admin · Kardos Bálint",
  description: "Az akardosbalint.hu admin felülete.",
  robots: { index: false, follow: false },
};

const navLink = "transition-colors duration-300 hover:text-gold-ink";

/** A tarsasag aldomain csak az admin felületet szolgálja ki (Meditációs Estek, blog, számlák). */
export default async function AdminShell({ children }: { children: React.ReactNode }) {
  let loggedIn = false;
  try {
    const supabase = await createClient();
    loggedIn = Boolean((await supabase.auth.getUser()).data.user);
  } catch {
    loggedIn = false;
  }
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-gold/30 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
          <Link href={tp("/admin")} className="font-serif text-lg text-forest">
            Kardos Bálint <span className="text-ink-soft">· Admin</span>
          </Link>
          <nav className="flex items-center gap-5 text-sm text-ink-soft">
            <a href={publicEnv.NEXT_PUBLIC_SITE_URL} className={`${navLink} hidden sm:inline`}>
              akardosbalint.hu
            </a>
            {loggedIn && (
              <form action={tp("/auth/kijelentkezes")} method="post">
                <button className={navLink}>Kijelentkezés</button>
              </form>
            )}
            <ThemeToggle />
          </nav>
        </div>
      </header>
      {children}
    </>
  );
}
