import { permanentRedirect } from "next/navigation";

/**
 * Az Egy Kedves Üzenet 2026. november 29-én megszűnt, megerősítésre váró üzenet nincs.
 * A régi megerősítő linkek a kezdőlapra vezetnek (audit, 2026. december 14.).
 */
export default function Removed() {
  permanentRedirect("/");
}
