/** Az egynapos tréning oldalának útvonala (külön modulban, hogy kliensoldalon és levelekben is használható legyen). */
export const trainingPath = (id: string) => `/elo-esemenyek/trening/${id}`;

/** A nap ritmusa („Bevezetés a Jelenlétbe”, Bálint megadása szerint, 2026. december 10.). */
export const TRAINING_SCHEDULE = "9:00 és 17:00 között, ebédszünettel és rövid szünetekkel";

/** Az egynapos tréning alapértelmezett részvételi díja (Ft / fő). */
export const TRAINING_PRICE_HUF = 29960;

/** Elégedettségi garancia (Bálint döntése, 2026. december 10.): a tréning után 7 napig kérhető, a teljes díj visszajár. */
export const TRAINING_GUARANTEE_DAYS = 7;
export const TRAINING_GUARANTEE =
  "Elégedettségi garancia: ha a nap után úgy érzed, nem érte meg, a tréninget követő 7 napon belül írj nekem, és kérdés nélkül visszautalom a teljes részvételi díjat.";
