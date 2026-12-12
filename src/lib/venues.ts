/**
 * Ismert helyszínek (2026. december 12.). Az adatbázis a helyszínt szövegként tárolja
 * („Udgama ECO Központ” vagy „Udgama ECO Központ, Budapest”), ezért a név alapján egészítjük ki.
 * Utcacím csak megerősített adatból kerülhet ide (az Udgama ECO Központ címét Bálint adta meg, 2026. december 12.).
 */
export type Venue = { match: RegExp; name: string; postalCode?: string; locality: string; streetAddress?: string };

export const VENUES: Venue[] = [
  { match: /udgama/i, name: "Udgama ECO Központ", postalCode: "1094", locality: "Budapest", streetAddress: "Bokréta utca 32-36." },
];

export function venueOf(location: string | null | undefined): Venue | null {
  const text = location?.trim();
  return text ? (VENUES.find((v) => v.match.test(text)) ?? null) : null;
}

/** A helyszín postai címe, például „1094 Budapest, Bokréta utca 32-36.”; ismeretlen helyszínnél null. */
export function venueAddress(location: string | null | undefined): string | null {
  const v = venueOf(location);
  return v?.streetAddress ? `${v.postalCode ? `${v.postalCode} ` : ""}${v.locality}, ${v.streetAddress}` : null;
}

/** Név és cím egy sorban (naptárhoz, térképhez): „Udgama ECO Központ, 1094 Budapest, Bokréta utca 32-36.”. */
export function venueFullText(location: string): string {
  const v = venueOf(location);
  const address = venueAddress(location);
  return v && address ? `${v.name}, ${address}` : location;
}
