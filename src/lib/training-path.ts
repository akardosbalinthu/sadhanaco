/** Az egynapos képzés oldalának útvonala (külön modulban, hogy kliensoldalon és levelekben is használható legyen). */
export const trainingPath = (id: string) => `/elo-esemenyek/kepzes/${id}`;

/** A nap ritmusa (Bálint megadása szerint, 2026. december 10.). */
export const TRAINING_SCHEDULE = "9:00 és 18:00 között, egy hosszabb ebédszünettel és öt rövid szünettel";
export const TRAINING_PRICE_HUF = 39960;
