/**
 * A Nyílt Meditációs Est jelentkezésének háttere: Bálint Google-űrlapja (2026. november 29.).
 * A weboldal saját űrlapja ugyanezeket a kérdéseket teszi fel. 2027. januártól a részvétel fizetős:
 * a hely a Stripe-fizetésig az adatbázisban van tartva, és a válaszok csak a sikeres fizetés után
 * kerülnek szerveroldalon az űrlap formResponse végpontjára (src/lib/open-evening-booking.ts).
 * A szabad helyek számát nem mutatjuk.
 *
 * Ha Bálint új űrlapot készít (például egy másik esthez), elég a FORM_ID-t és az entry-azonosítókat
 * itt kicserélni. Az azonosítók az űrlap oldalának FB_PUBLIC_LOAD_DATA_ adataiból valók.
 */
export const OPEN_EVENING_FORM = {
  formId: "1FAIpQLSd2E6v-yhjWqelAHUh2uzOrtNOVfPaCF-HLaPB6f5FO_-f3dA",
  entries: {
    fullName: "entry.876277487",
    email: "entry.979594217",
    phone: "entry.1024109300",
    headcount: "entry.846388394",
    companion: "entry.1272623443",
    health: "entry.405065013",
    confirm: "entry.33203796",
  },
  headcountOptions: ["1 fő", "2 fő"] as const,
  /** A megerősítő jelölőnégyzet szövege – szó szerint egyeznie kell az űrlap válaszlehetőségével. */
  confirmText:
    "Tudomásul veszem, hogy a létszám szigorúan 15 főre korlátozott. Vállalom, hogy ha mégsem tudok eljönni, azt minél hamarabb jelzem e-mailben, hogy ne vegyem el a helyet másoktól.",
} as const;

export function openEveningFormResponseUrl(): string {
  return `https://docs.google.com/forms/d/e/${OPEN_EVENING_FORM.formId}/formResponse`;
}

/** A Nyílt Est részvételi díja (2027. januártól, Bálint döntése: 2026. december 7.); eseményenként az admin felülírhatja. */
export const OPEN_EVENING_PRICE_HUF = 3470;
