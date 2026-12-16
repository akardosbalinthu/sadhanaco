"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

/**
 * Oldalsó fiók a részletekhez (drill-down). Az állapota az URL-ben van, így a
 * nézet megosztható, és a vissza gomb is bezárja. Esc-re is bezárul.
 */
export function Drawer({
  title,
  subtitle,
  closeHref,
  children,
}: {
  title: string;
  subtitle?: string;
  closeHref: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") router.push(closeHref, { scroll: false });
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [closeHref, router]);

  return (
    <div className="fixed inset-0 z-40" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <Link href={closeHref} scroll={false} aria-label="Bezárás" className="absolute inset-0 bg-ink/25 backdrop-blur-[1px]" />
      <div
        ref={panel}
        tabIndex={-1}
        className="absolute inset-y-0 right-0 flex w-full max-w-lg flex-col border-l border-gold/30 bg-paper shadow-xl outline-none"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div className="min-w-0">
            <h2 id="drawer-title" className="truncate font-serif text-2xl text-forest">
              {title}
            </h2>
            {subtitle && <p className="mt-1 break-all text-sm text-ink-soft">{subtitle}</p>}
          </div>
          <Link
            href={closeHref}
            scroll={false}
            className="rounded-md p-1.5 text-ink-soft transition-colors duration-300 hover:bg-paper-deep hover:text-forest"
            aria-label="Bezárás (Esc)"
          >
            <X className="h-5 w-5" aria-hidden />
          </Link>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
      </div>
    </div>
  );
}
