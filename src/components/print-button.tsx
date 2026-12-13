"use client";

import { Printer } from "lucide-react";
import { buttonSecondary } from "@/components/ornaments";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className={`${buttonSecondary} gap-2`}>
      <Printer className="h-4 w-4" aria-hidden /> Nyomtatás vagy mentés PDF-be
    </button>
  );
}
