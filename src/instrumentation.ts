/**
 * Saját hibagyűjtés (2026. december 19., rendszeraudit, üzemeltetés): minden szerveroldali hiba (oldal, szerverművelet,
 * API-végpont) az adatbázisba kerül (`record_app_error`), összevonva és személyes adat nélkül. Az új hibákról
 * negyedórán belül levél megy (`src/lib/ops-alerts.ts`), a napi rendszerjelentés pedig összesíti őket.
 * Külső szolgáltatás (például Sentry) nem kell hozzá.
 */
import type { Instrumentation } from "next";

export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  try {
    const { recordAppError } = await import("@/lib/app-errors");
    const e = err as { message?: string; digest?: string; name?: string };
    const path = (request.path ?? "-").split("?")[0];
    await recordAppError(path, `${e.name ?? "Error"}: ${e.message ?? "ismeretlen hiba"}`, context.routeType ?? "request");
  } catch {
    /* a hibagyűjtés soha nem okozhat újabb hibát */
  }
};
