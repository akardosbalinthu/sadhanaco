/**
 * Egységes ülésbiztonsági útmutató (szakmai lektorálás, 2026. december 13.).
 * Az enciklopédiák alapozó részében teljes terjedelemben, azokon az adatlapokon pedig, amelyek testtartásánál
 * keresztezett lábú, lótusz-, térdelő vagy sarkon ülő póz szerepel, a „Gyakorlási keretek” alatt jelenik meg.
 */
export const SEATING_TITLE = "Hogyan ülj biztonságosan?";

export const SEATING_TEXT: string[] = [
  "A stabil ülés alapja, hogy a csípőd magasabban legyen a térdednél: ülj párnára, összehajtott takaróra vagy meditációs zsámolyra, így az ágyéki szakasz megtartja természetes ívét. A szék mindig teljes értékű választás.",
  "Keresztezett lábú ülésben a mozgás a csípőből jöjjön. A térdet soha ne feszítsd, ne csavard, és ne told le kézzel. Ha a térd belső vagy külső oldalán éles, szúró fájdalmat érzel, azonnal engedj ki a pózból: ez nem nyújtási érzés, hanem ízületi jelzés.",
  "Fél- és teljes lótusz csak akkor, ha a csípőd szabadon kifelé fordul; térd- vagy meniszkuszsérülés, térd- vagy csípőprotézis után ne gyakorold. Sarkon ülésnél tegyél párnát a sarkad és a feneked közé, a lábfejed alá pedig takarót. Ha a lábad elzsibbad, lassan, tudatosan változtass helyzetet, és csak akkor állj fel, ha már érzed a talpad.",
];

/** Igaz, ha a testtartás leírása olyan ülőpózt említ, amelynél az ízületvédelmi útmutató szükséges. */
export function needsSeatingNote(posture: string): boolean {
  return /lótusz|padmászan|szidhászan|szvasztikászan|vadzsrászan|szeiza|sarkakon|sarkon|térdel|keresztbe tett lábbal|keresztbe tett lábú|keresztezett lábú|törökülés/i.test(posture);
}
