import { permanentRedirect } from "next/navigation";

/** Ez az oldal 2026. november 29-én megszűnt (Sādhana Társaság); a régi linkek a kezdőlapra vezetnek. */
export default function Removed() {
  permanentRedirect("/");
}
