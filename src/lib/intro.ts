/**
 * Ingyenes, 14 napos e-mailes bevezető (2026. december 5.).
 * Azoknak, akik érdeklődnek, de a Skoolhoz még nem csatlakoznának. 14 nap, 14 lecke (2026. december 12.): az üdvözlő levél a
 * megerősítéskor azonnal (0. nap), a 14 lecke és a 15. napi továbblépő levél minden reggel 6:00-kor a feliratkozó helyi ideje szerint, ha nem ismert, Budapest szerint (2026. december 10-től: mozgás, légzés, meditáció),
 * kétlépcsős feliratkozással (a levelek a megerősítés után indulnak).
 */
export const INTRO = {
  name: "A Jelenlét Alapjai",
  anchor: "bevezeto",
  /** Az összes levél: az üdvözlő (0. nap), a 14 lecke és a továbblépő levél. */
  letters: 16,
  /** Napok és egyben leckék száma. */
  days: 14,
} as const;

/** Ezeken az oldalakon nem jelenik meg a lábléc feliratkozó része és a kilépési ablak (a folyamat saját oldalai, az /ingyenes és a gyakorlástervező, ahol az űrlap már ott van). */
export const INTRO_HIDDEN_PATHS = ["/bevezeto", "/leiratkozas", "/ingyenes", "/nyilt-estek/leiratkozas", "/asanak/tervezo", "/eletmod-terkep", "/kapcsolat", "/sajto", "/kerem", "/visszajelzes"];
