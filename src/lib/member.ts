import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { tp } from "@/lib/site";

/**
 * A bejelentkezett felhasználó és profilja; ha nincs munkamenet, a belépésre irányít. 2026. december 8. óta az aldomain
 * csak az admin felület, ezért a jogosultságot a requireAdmin (és az RLS) ellenőrzi.
 */
export async function requireMember() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(tp("/belepes"));
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  if (!profile) redirect(tp("/belepes"));
  return { supabase, user, profile };
}
