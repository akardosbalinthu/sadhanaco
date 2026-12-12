import { permanentRedirect } from "next/navigation";

/** Az egyéni program megszűnt (2026. november 29.); a régi /konzultacio linkek tartósan Az út oldalra vezetnek (2026. december 12., audit). */
export default function ConsultationRedirect() {
  permanentRedirect("/ut");
}
