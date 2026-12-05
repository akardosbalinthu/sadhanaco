"use server";

import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";

export type ConfirmState = { status: "idle" } | { status: "ok"; recipient: string } | { status: "error"; message: string };

/** A megerősítés gombnyomásra történik (a levelezők linkellenőrzői nem erősíthetik meg helyetted). */
export async function confirmGuestMessage(_prev: ConfirmState, fd: FormData): Promise<ConfirmState> {
  const token = z.string().regex(/^[0-9a-f]{48}$/).safeParse(fd.get("t"));
  if (!token.success) return { status: "error", message: "Ez a link nem érvényes." };
  const { data, error } = await createAdminClient().rpc("confirm_kind_message", { p_token: token.data });
  if (error) {
    return {
      status: "error",
      message: error.hint === "TOKEN_EXPIRED" ? "Ez a link lejárt. Kérlek, küldd el újra az üzenetet." : "Ez a link nem érvényes, vagy már felhasználták.",
    };
  }
  return { status: "ok", recipient: data.recipient_name };
}
