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
  client ??= new Stripe(key, { apiVersion: STRIPE_API_VERSION, ...testApiHost() });
  return client;
}


/**
 * Csak a böngészős tesztekhez (e2e/): a Stripe-hívások egy helyi utánzatra mennek (például http://127.0.0.1:4011).
 * A Vercelen (VERCEL=1) soha nem érvényesül, így élesben a valódi Stripe API-t éri el.
 */
function testApiHost(): Partial<Stripe.StripeConfig> {
  const raw = process.env.STRIPE_TEST_API_BASE;
  if (!raw || process.env.VERCEL) return {};
  const u = new URL(raw);
  return { host: u.hostname, port: Number(u.port || 80), protocol: u.protocol === "https:" ? "https" : "http" };
}
