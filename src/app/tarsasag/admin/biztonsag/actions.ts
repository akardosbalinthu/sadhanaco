"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { back, requireAdmin } from "@/lib/admin";
import { tp } from "@/lib/site";

export type EnrollState =
  | { status: "idle" }
  | { status: "qr"; factorId: string; qr: string; secret: string }
  | { status: "error"; message: string };

/** Új hitelesítő alkalmazás hozzáadása: QR-kód és kulcs (rendszeraudit SEC-1). */
export async function startEnroll(): Promise<EnrollState> {
  const { supabase } = await requireAdmin();
  // A félbehagyott (nem ellenőrzött) korábbi kísérletek törlése, hogy ne fogyjon el a tényezőkeret.
  const { data: list } = await supabase.auth.mfa.listFactors();
  for (const f of list?.all ?? []) {
    if (f.status !== "verified") await supabase.auth.mfa.unenroll({ factorId: f.id });
  }
  const { data, error } = await supabase.auth.mfa.enroll({ factorType: "totp", friendlyName: `Admin ${new Date().toISOString().slice(0, 10)}` });
  if (error || !data) {
    return { status: "error", message: `A beállítás nem indult el: ${error?.message ?? "ismeretlen hiba"}. Ellenőrizd, hogy a Supabase-ben be van-e kapcsolva a TOTP.` };
  }
  return { status: "qr", factorId: data.id, qr: data.totp.qr_code, secret: data.totp.secret };
}

export async function confirmEnroll(formData: FormData) {
  const { supabase } = await requireAdmin();
  const factorId = z.string().min(1).parse(formData.get("factorId"));
  const code = String(formData.get("code") ?? "").trim();
  if (!/^\d{6}$/.test(code)) back("/biztonsag", { hiba: "A kód hat számjegyből áll." });
  const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId, code });
  revalidatePath(tp("/admin/biztonsag"));
  back("/biztonsag", error ? { hiba: "A kód nem egyezik. Indítsd újra a beállítást." } : { ok: "A kétlépcsős belépés be van kapcsolva." });
}

export async function removeFactor(formData: FormData) {
  const { supabase } = await requireAdmin();
  const factorId = z.string().min(1).parse(formData.get("factorId"));
  const { error } = await supabase.auth.mfa.unenroll({ factorId });
  revalidatePath(tp("/admin/biztonsag"));
  back("/biztonsag", error ? { hiba: error.message } : { ok: "A hitelesítő alkalmazás eltávolítva." });
}
