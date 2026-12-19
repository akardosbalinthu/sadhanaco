"use server";

import { z } from "zod";
import { requireAdmin } from "@/lib/admin";

export type GdprState =
  | { status: "idle" }
  | { status: "export"; email: string; json: string }
  | { status: "forgotten"; email: string; summary: Record<string, number> }
  | { status: "error"; message: string };

const email = z.string().trim().toLowerCase().email();

/**
 * Érintetti jogok (rendszeraudit G-1, 2026. december 19.): adatkikérés (GDPR 15. cikk) és törlés (17. cikk).
 * A művelet az adatbázisban fut (`admin_export_person`, `admin_forget_person`), a kérelem a `gdpr_requests` naplóba
 * kerül (csak az e-mail-cím kivonatával).
 */
export async function gdprAction(_prev: GdprState, formData: FormData): Promise<GdprState> {
  const { supabase } = await requireAdmin();
  const parsed = email.safeParse(formData.get("email"));
  if (!parsed.success) return { status: "error", message: "Adj meg egy érvényes e-mail-címet." };
  const mode = formData.get("mode");

  if (mode === "export") {
    const { data, error } = await supabase.rpc("admin_export_person", { p_email: parsed.data });
    if (error) return { status: "error", message: error.message };
    return { status: "export", email: parsed.data, json: JSON.stringify(data, null, 2) };
  }

  if (mode === "forget") {
    const confirm = String(formData.get("confirm") ?? "").trim().toLowerCase();
    if (confirm !== parsed.data) return { status: "error", message: "A megerősítéshez írd be még egyszer pontosan ugyanazt az e-mail-címet." };
    const { data, error } = await supabase.rpc("admin_forget_person", { p_email: parsed.data });
    if (error) return { status: "error", message: error.message };
    return { status: "forgotten", email: parsed.data, summary: (data ?? {}) as Record<string, number> };
  }
  return { status: "error", message: "Ismeretlen művelet." };
}
