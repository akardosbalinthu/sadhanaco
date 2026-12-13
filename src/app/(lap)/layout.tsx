/**
 * Egyoldalas, nyomtatásra szánt lapok (2026. december 10.): fejléc, lábléc és felugró elemek nélkül, A4-es méretre.
 * Képernyőn egy keskeny sáv ad nyomtatás- és visszagombot (lásd SheetToolbar), papíron csak a lap tartalma látszik.
 */
export const metadata = { robots: { index: false, follow: false } };

export default function SheetLayout({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-[210mm] px-6 py-8 print:max-w-none print:p-0">{children}</div>;
}
