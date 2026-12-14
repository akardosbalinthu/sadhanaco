import { permanentRedirect } from "next/navigation";

/**
 * Az egyéni program fizetési linkje (2026. november 26.) a program megszűnésével (november 29.) érvényét vesztette,
 * élő fizetési ajánlat nincs. A régi linkek tartósan Az út oldalra vezetnek (audit, 2026. december 14.).
 */
export default function PaymentRedirect() {
  permanentRedirect("/ut");
}
