"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "", label: "Áttekintés" },
  { href: "/statisztika", label: "Statisztika" },
  { href: "/esemenyek", label: "Élő események" },
  { href: "/visszajelzesek", label: "Visszajelzések" },
  { href: "/blog", label: "Blog" },
  { href: "/bevezeto", label: "Bevezető" },
  { href: "/levelek", label: "Levelek" },
  { href: "/tervezo", label: "Tervkérők" },
  { href: "/terkep", label: "Életmód-térkép" },
  { href: "/fiokok", label: "Fiókok" },
  { href: "/adatvedelem", label: "Adatvédelem" },
  { href: "/biztonsag", label: "Biztonság" },
  { href: "/rendszer", label: "Rendszer" },
];

/** Az admin alrészek menüje; a számok csak tájékoztatnak (nincs villogó jelvény). */
export function AdminNav({ counts }: { counts: Record<string, number> }) {
  const pathname = usePathname();
  // Élesben a Társaság az aldomain gyökerén fut, helyben a /tarsasag alatt.
  const base = pathname.slice(0, pathname.indexOf("/admin") + "/admin".length);
  const current = pathname.slice(base.length);
  return (
    <nav className="mb-10 mt-3 flex flex-wrap gap-x-5 gap-y-2 border-b border-gold/25 pb-3 text-sm">
      {ITEMS.map((i) => {
        const active = i.href === "" ? current === "" : current.startsWith(i.href);
        const n = counts[i.href] ?? 0;
        return (
          <Link
            key={i.href}
            href={`${base}${i.href}`}
            className={active ? "text-forest underline decoration-gold underline-offset-8" : "text-ink-soft hover:text-gold-ink"}
          >
            {i.label}
            {n > 0 && <span className="ml-1.5 text-xs text-gold-ink">({n})</span>}
          </Link>
        );
      })}
    </nav>
  );
}
