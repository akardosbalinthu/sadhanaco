/**
 * Mérőeszközök (2026. december 2.). Az azonosítók nyilvánosak (a böngészőben amúgy is látszanak).
 *  - Umami Cloud: sütimentes, nem azonosító látogatottságmérés; hozzájárulás nélkül, mindenkinél fut.
 *  - Google Tag Manager (benne pl. GA4), Microsoft Clarity és Meta Pixel: sütit használnak, ezért csak a
 *    látogató hozzájárulása után töltődnek be (ConsentBanner).
 */
export const ANALYTICS = {
  umamiWebsiteId: "26a8d0bc-80e7-4114-8e2e-36cff0daaf9e",
  gtmId: "GTM-TDNKSW67",
  clarityId: "zmkta4q66o",
  metaPixelId: "1420770485970717",
  consentKey: "upaya-consent-analytics",
} as const;
