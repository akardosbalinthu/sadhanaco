"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { tp } from "@/lib/site";

export type MfaState = { status: "idle" } | { status: "error"; message: string };

const code = z.string().trim().regex(/^\d{6}$/);

/** A belépő link utáni második lépés: a hitelesítő alkalmazás hatjegyű kódja (rendszeraudit SEC-1). */
export async function verifyMfa(_prev: MfaState, formData: FormData): Promise<MfaState> {
  const parsed = code.safeParse(formData.get("code"));
  if (!parsed.success) return { status: "error", message: "A kód hat számjegyből áll." };
  const supabase = await createClient();
  const { data: user } = await supabase.auth.getUser();
  if (!user.user) redirect(tp("/belepes"));
  const { data: factors } = await supabase.auth.mfa.listFactors();
  const factor = factors?.totp?.find((f) => f.status === "verified");
  if (!factor) redirect(tp("/admin"));
  const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId: factor.id, code: parsed.data });
  if (error) return { status: "error", message: "A kód nem egyezik, vagy már lejárt. Próbáld a következővel." };
  redirect(tp("/admin"));
}
