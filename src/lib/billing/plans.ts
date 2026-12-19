/** A Stripe HUF-összegei két tizedesjegyesek (3 470 Ft = 347000). */
export function hufFromStripe(amount: number): number {
  return Math.round(amount / 100);
}
