import { redirect } from "next/navigation";
import { COMMUNITY } from "@/lib/community";

/**
 * Az egyéni program és a jelentkezési kérdőív 2026. november 29-én megszűnt (a fő termék az Upāya Társaság, korábban Sādhana Társaság).
 * Az eredmény- és időpontoldalak (/jelentkezes/eredmeny, /jelentkezes/idopont) a korábbi jelentkezőknek tovább működnek.
 */
export default function ApplyRedirect() {
  redirect(COMMUNITY.skoolUrl ?? "/upaya-tarsasag#tagsag");
}
