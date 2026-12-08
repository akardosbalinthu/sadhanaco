"use client";

import { useFormStatus } from "react-dom";

/** Beküldés közben letiltott gomb – egy dupla kattintás ne hozzon létre két bejegyzést. */
export function SubmitButton({
  children,
  className,
  ...rest
}: { children: React.ReactNode; className?: string } & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type" | "className" | "children">) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" {...rest} disabled={pending} aria-busy={pending} className={`${className ?? ""} disabled:cursor-wait disabled:opacity-60`}>
      {pending ? "Mentés…" : children}
    </button>
  );
}
