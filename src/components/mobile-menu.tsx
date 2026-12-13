"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";

/**
 * Telefonos hamburgermenü: a gomb a fejléc jobb felső sarkában, a lenyíló panel a fejléc alatt teljes szélességben.
 * Oldalváltáskor, Esc billentyűre és linkre kattintva bezárul. Animáció nincs, csak színátmenet.
 */
export function MobileMenu({ items, extra, search }: { items: { href: string; label: string }[]; extra?: ReactNode; search?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-forest transition-colors duration-300 hover:border-gold"
      >
        {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
      </button>
      <nav
        id={panelId}
        aria-label="Menü"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-gold/30 bg-paper shadow-sm"
      >
        <ul className="mx-auto max-w-5xl px-5 py-2 min-[380px]:px-6">
          {search && (
            <li className="border-b border-line min-[380px]:hidden" onClick={() => setOpen(false)}>
              {search}
            </li>
          )}
          {items.map((item, i) => {
            const current = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <li key={item.href} className={`border-b border-line last:border-b-0 ${extra && i === items.length - 1 ? "min-[380px]:border-b-0" : ""}`}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={current ? "page" : undefined}
                  className={`flex min-h-12 items-center text-base transition-colors duration-300 hover:text-gold-ink ${current ? "text-forest" : "text-ink-soft"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          {extra && (
            <li className="flex min-h-12 items-center justify-between text-base text-ink-soft min-[380px]:hidden">
              Megjelenés
              {extra}
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
}
