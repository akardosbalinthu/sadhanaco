/**
 * Mérőeszközök (2026. december 2.). Az azonosítók nyilvánosak (a böngészőben amúgy is látszanak).
 *  - A sütimentes mérés saját (`site-tracker.tsx`); az Umami 2026. december 12-én kikerült.
 *  - Google Tag Manager (benne pl. GA4), Microsoft Clarity és Meta Pixel: sütit használnak, ezért csak a
 *    látogató hozzájárulása után töltődnek be (ConsentBanner).
 */
export const ANALYTICS = {
  gtmId: "GTM-TDNKSW67",
  clarityId: "zmkta4q66o",
  metaPixelId: "1420770485970717",
  consentKey: "upaya-consent-analytics",
} as const;
