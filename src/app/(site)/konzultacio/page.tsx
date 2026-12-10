import { redirect } from "next/navigation";
import { COMMUNITY } from "@/lib/community";

/** Az egyéni program megszűnt (2026. november 29.); a régi /konzultacio linkek a Társaság tagsági részére vezetnek. */
export default function ConsultationRedirect() {
  redirect(COMMUNITY.skoolUrl ?? "/upaya-tarsasag#tagsag");
}
