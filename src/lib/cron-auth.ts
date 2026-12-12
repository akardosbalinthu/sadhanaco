import { timingSafeEqual } from "node:crypto";

/** A kérés Bearer-kulcsa (üres, ha nincs). */
export function bearerToken(req: Request): string {
  const auth = req.headers.get("authorization") ?? "";
  return auth.startsWith("Bearer ") ? auth.slice(7) : "";
}

/** Állandó idejű összevetés a CRON_SECRET-tel (2026. december 12., audit). */
export function matchesCronSecret(token: string): boolean {
  const secret = process.env.CRON_SECRET;
  if (!token || !secret) return false;
  const a = Buffer.from(token);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}
