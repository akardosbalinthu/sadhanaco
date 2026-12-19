"use server";

import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/arm/links";
import { applyHandRaise } from "@/lib/arm/hand-raise";

export type KeremState = { status: "idle" | "error" | "closed" };

/** A gombos jelentkezés rögzítése (csak gombnyomásra; az oldal megnyitása nem rögzít semmit). */
export async function confirmHandRaise(_prev: KeremState, fd: FormData): Promise<KeremState> {
  const raw = fd.get("t");
  const t = typeof raw === "string" ? verifyToken(raw) : null;
  if (!t) return { status: "error" };
  const r = await applyHandRaise(t);
  if (!r.ok) return { status: r.reason === "closed" ? "closed" : "error" };
  // Est vagy Tréning, amelyhez most nincs meghirdetett időpont: a visszaigazolás ezt mondja ki (?kesz=varolista).
  const waiting = (r.key === "est" || r.key === "trening") && !r.event;
  redirect(`/kerem/${raw}?kesz=${waiting ? "varolista" : "1"}`);
}
