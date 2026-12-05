/**
 * Ingyenes, 14 napos e-mailes bevezető (2026. december 5.).
 * Azoknak, akik érdeklődnek, de a Skoolhoz még nem csatlakoznának. 8 levél 14 nap alatt,
 * kétlépcsős feliratkozással (a levelek a megerősítés után indulnak).
 */
export const INTRO = {
  name: "A nyugalom alapjai",
  anchor: "bevezeto",
  letters: 8,
  days: 14,
} as const;

/** Ezeken az oldalakon nem jelenik meg a feliratkozási szakasz (a folyamat saját oldalai). */
export const INTRO_HIDDEN_PATHS = ["/bevezeto", "/leiratkozas"];
