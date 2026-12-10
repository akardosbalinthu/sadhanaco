/**
 * Ingyenes, 7 napos e-mailes bevezető (2026. december 5.).
 * Azoknak, akik érdeklődnek, de a Skoolhoz még nem csatlakoznának. 8 levél 7 nap alatt (2026. december 10-től; addig 14 nap),
 * kétlépcsős feliratkozással (a levelek a megerősítés után indulnak).
 */
export const INTRO = {
  name: "A nyugalom alapjai",
  anchor: "bevezeto",
  letters: 8,
  days: 7,
} as const;

/** Ezeken az oldalakon nem jelenik meg a lábléc feliratkozó része és a kilépési ablak (a folyamat saját oldalai, és az /ingyenes, ahol az űrlap már ott van). */
export const INTRO_HIDDEN_PATHS = ["/bevezeto", "/leiratkozas", "/ingyenes", "/nyilt-estek/leiratkozas"];
