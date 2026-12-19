"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { back, requireAdmin } from "@/lib/admin";
import { tp } from "@/lib/site";

/** Eseménybevezető indítása (ARM: kétlépcsős jelentkezés): minden elérhető címzett egy rövid levelet kap a következő reggel. */
export async function startEventInvite(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().safeParse(fd.get("event"));
  if (!id.success) back("/levelek/sorozatok", { hiba: "Válassz eseményt." });
  const { data, error } = await supabase.rpc("arm_start_event_invite", { p_event: id.data });
  if (error) back("/levelek/sorozatok", { hiba: error.message });
  revalidatePath(tp("/admin/levelek/sorozatok"));
  back("/levelek/sorozatok", { ok: `Az eseménybevezető elindult: ${data ?? 0} címzett kapja meg a következő reggelen (aki még a fő sorozatban jár, a sorozata után).` });
}

/** Egyszeri érdeklődési kérdés: azoknak, akiknek még nincs érdeklődési tagjük (a válasz után a hozzá illő mellékszál indul). */
export async function startProfiling() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.rpc("arm_start_profiling");
  if (error) back("/levelek/sorozatok", { hiba: error.message });
  revalidatePath(tp("/admin/levelek/sorozatok"));
  back("/levelek/sorozatok", { ok: `Az érdeklődési kérdés elindult: ${data ?? 0} címzett kapja meg a következő reggelen (aki még a fő sorozatban jár, a sorozata után).` });
}
