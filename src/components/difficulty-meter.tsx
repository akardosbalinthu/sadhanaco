import type { Difficulty } from "@/types/meditation";
import { DIFFICULTY } from "@/data/meditations/taxonomy";

/** Az öt oszlop magassága: balról jobbra egyenletesen emelkedik, mint egy hangerőskála. */
const HEIGHTS = ["40%", "55%", "70%", "85%", "100%"];

/**
 * Nehézségi szint mérő 1–5 skálán (1 = kezdő, 5 = leghaladóbb): öt emelkedő, lekerekített oszlop,
 * a szintig kitöltve, felette csak körvonallal. Mozgás és szín nélküli jelzés nincs: a szám és a felirat szövegként is megjelenik.
 */
export function DifficultyMeter({ value, size = "sm" }: { value: Difficulty; size?: "sm" | "lg" }) {
  const lg = size === "lg";
  return (
    <span className={`inline-flex items-end ${lg ? "gap-3" : "gap-2"}`} title={`Nehézség: ${value}/5 · ${DIFFICULTY[value].label}`}>
      <span className={`flex items-end ${lg ? "h-9 gap-1.5" : "h-4 gap-[3px]"}`} aria-hidden>
        {HEIGHTS.map((h, i) => (
          <span
            key={h}
            style={{ height: h }}
            className={`${lg ? "w-3 rounded-[3px]" : "w-[5px] rounded-[2px]"} border ${
              i < value ? "border-moss bg-moss" : "border-moss/35 bg-transparent"
            }`}
          />
        ))}
      </span>
      <span className={lg ? "text-sm text-ink-soft" : "text-xs text-ink-soft"}>
        <span className="sr-only">Nehézségi szint: </span>
        {value}/5{lg ? ` · ${DIFFICULTY[value].label}` : ""}
      </span>
    </span>
  );
}
