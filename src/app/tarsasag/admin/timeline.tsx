import { fmtDateTime } from "@/lib/admin";

/** Egy elem idővonala az oldalsó fiókban (feliratkozó, jelentkező). */
export type TimelineItem = { at: string; title: string; detail?: string; tone?: "alert" | "gold" | "future" };

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="mt-4 border-l border-line pl-5">
      {items.map((it, i) => (
        <li key={i} className="relative pb-5 last:pb-0">
          <span
            aria-hidden
            className={`absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-paper ${
              it.tone === "alert" ? "bg-alert" : it.tone === "gold" ? "bg-gold" : it.tone === "future" ? "bg-line" : "bg-moss"
            }`}
          />
          <p className={`text-sm ${it.tone === "future" ? "text-ink-soft" : it.tone === "alert" ? "text-alert" : "text-forest"}`}>{it.title}</p>
          <p className="text-xs text-ink-soft">
            {fmtDateTime(it.at)}
            {it.detail && ` · ${it.detail}`}
          </p>
        </li>
      ))}
    </ol>
  );
}
