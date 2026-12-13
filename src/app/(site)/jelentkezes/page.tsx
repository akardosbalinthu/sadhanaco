import { permanentRedirect } from "next/navigation";

/**
 * Az egyéni program és a jelentkezési kérdőív 2026. november 29-én megszűnt (a fő termék az Upāya Társaság, korábban Sādhana Társaság).
 * Az eredmény- és időpontoldalak (/jelentkezes/eredmeny, /jelentkezes/idopont) a korábbi jelentkezőknek tovább működnek.
 * A régi link tartósan Az út oldalra visz (2026. december 12., audit).
 */
export default function ApplyRedirect() {
  permanentRedirect("/ut");
}
