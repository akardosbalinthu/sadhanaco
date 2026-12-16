import "server-only";
import Stripe from "stripe";

let client: Stripe | null = null;

/**
 * Rögzített API-verzió (biztonsági audit M-9, 2026. december 15.): a telepített SDK alapértelmezése, kifejezetten kiírva,
 * hogy egy SDK-frissítés ne változtassa meg csendben a Stripe-válaszok szerkezetét. Frissítéskor tudatosan emelendő.
 */
const STRIPE_API_VERSION = "2026-11-18.endive";

/** Szerveroldali Stripe kliens. Az árakat lookup_key (= price_catalog.code) alapján keressük. */
export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY nincs beállítva.");
  client ??= new Stripe(key, { apiVersion: STRIPE_API_VERSION });
  return client;
}

/** Az egyéni program saját ügyfélportálja: csak kártyacsere (a részletek nem mondhatók le a portálon). */
export const PROGRAM_PORTAL_CONFIGURATION_ID = process.env.STRIPE_PROGRAM_PORTAL_CONFIGURATION_ID || "bpc_1UftgOKKK49wrBvL9wk856Fd";
