import { redirect } from "next/navigation";
import { tp } from "@/lib/site";

/** Az aldomain gyökere az admin felületre visz (belépés nélkül a belépési oldalra). */
export default function AdminRoot() {
  redirect(tp("/admin"));
}
