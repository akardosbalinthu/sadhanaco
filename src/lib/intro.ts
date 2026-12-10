/**
 * Ingyenes, 14 napos e-mailes bevezető (2026. december 5.).
 * Azoknak, akik érdeklődnek, de a Skoolhoz még nem csatlakoznának. 15 levél 14 nap alatt, naponta (2026. december 10-től: mozgás, légzés, meditáció),
 * kétlépcsős feliratkozással (a levelek a megerősítés után indulnak).
 */
export const INTRO = {
  name: "A nyugalom alapjai",
  anchor: "bevezeto",
  letters: 15,
  days: 14,
} as const;

/** Ezeken az oldalakon nem jelenik meg a lábléc feliratkozó része és a kilépési ablak (a folyamat saját oldalai, az /ingyenes és a gyakorlástervező, ahol az űrlap már ott van). */
export const INTRO_HIDDEN_PATHS = ["/bevezeto", "/leiratkozas", "/ingyenes", "/nyilt-estek/leiratkozas", "/asanak/tervezo", "/eletmod-iranytu"];
