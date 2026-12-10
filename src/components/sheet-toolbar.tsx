import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PrintButton } from "@/components/print-button";

/** A nyomtatható lapok képernyős sávja (papíron nem jelenik meg). */
export function SheetToolbar({ back, backLabel }: { back: string; backLabel: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 print:hidden">
      <Link href={back} className="inline-flex min-h-10 items-center gap-1.5 text-sm text-forest hover:text-gold-ink">
        <ArrowLeft className="h-4 w-4" aria-hidden /> {backLabel}
      </Link>
      <PrintButton />
    </div>
  );
}

/** Üres jelölőnégyzet a papíron való kipipáláshoz. */
export function PaperBox() {
  return <span className="inline-block h-4 w-4 shrink-0 rounded-sm border border-ink/60" aria-hidden />;
}
