/**
 * A Meditációs Est jelentkezésének közös adatai. A jelentkezés a weboldal saját űrlapján történik,
 * a hely a Stripe-fizetésig az adatbázisban van tartva (reserve_open_evening), a jelentkezők az admin
 * felületen (Meditációs Estek) látszanak. Külső rendszerbe (Google-űrlap) 2026. december 8. óta nem továbbítunk.
 */
export const OPEN_EVENING_HEADCOUNTS = ["1 fő", "2 fő"] as const;

/** A Meditációs Est részvételi díja (2027. januártól, Bálint döntése: 2026. december 7.); eseményenként az admin felülírhatja. */
export const OPEN_EVENING_PRICE_HUF = 3470;
