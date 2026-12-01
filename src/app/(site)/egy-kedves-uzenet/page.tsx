import { permanentRedirect } from "next/navigation";

/** Ez az oldal 2026. november 29-én megszűnt (a fő termék azóta a Skool-közösség); a régi linkek a kezdőlapra vezetnek. */
export default function Removed() {
  permanentRedirect("/");
}
