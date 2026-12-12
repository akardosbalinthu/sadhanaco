/** Az egynapos tréning oldalának útvonala (külön modulban, hogy kliensoldalon és levelekben is használható legyen). */
export const trainingPath = (id: string) => `/elo-esemenyek/trening/${id}`;

/** A nap ritmusa („Bevezetés a Jelenlétbe”, Bálint megadása szerint, 2026. december 10.). */
export const TRAINING_SCHEDULE = "9:00 és 17:00 között, ebédszünettel és rövid szünetekkel";

/** Az egynapos tréning alapértelmezett részvételi díja (Ft / fő). */
export const TRAINING_PRICE_HUF = 29960;

/**
 * Elégedettségi garancia (Bálint döntése, 2026. december 10.): a tréning végén kell jelezni, először szóban,
 * majd a nap végéig írásban (e-mailben); a teljes díj visszajár. A visszautalás határideje (legfeljebb 30 nap)
 * csak az ÁSZF-ben szerepel.
 */
export const TRAINING_GUARANTEE =
  "Elégedettségi garancia: ha a nap végén úgy érzed, nem érte meg, szólj nekem a tréning végén, és kérdés nélkül visszautalom a teljes részvételi díjat.";

/** Mit viszel haza ezen a napon (a tréning oldalán és a bevezető továbblépő levelében). */
export const TRAINING_INCLUDES = [
  "Érthető képet arról, hogyan kapcsolódik össze a stressz, a légzés és a figyelem.",
  "Azt, hogyan veszed észre a feszültség korai jeleit a testedben, mielőtt elhatalmasodnak.",
  "Egy kényelmes, fenntartható ülést, amelyben nyugodtan tudsz gyakorolni.",
  "Rövid, hétköznapi eszközöket reggelre, nehéz helyzetekre és estére.",
  "Személyes visszajelzést a légzésedről és a testtartásodról.",
  "Egy egyszerű tervet az első hetekre, hogy a gyakorlás otthon is megmaradjon.",
] as const;
