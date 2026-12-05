/**
 * Ha egy élesítés után a böngészőben még a régi oldal fut, a továbbkattintáskor a régi programrészek
 * már nem tölthetők be (ChunkLoadError). Ilyenkor egyszer automatikusan újratöltjük az oldalt, hogy a
 * látogató ne egy hibaoldalt lásson. A sessionStorage-jelző miatt nem lesz belőle végtelen újratöltés.
 */
export function reloadOnChunkError(error: unknown): boolean {
  const e = error as { name?: string; message?: string } | null;
  const text = `${e?.name ?? ""} ${e?.message ?? ""}`;
  if (!/ChunkLoadError|Loading chunk|Loading CSS chunk|dynamically imported module|Failed to fetch dynamically/i.test(text)) {
    return false;
  }
  try {
    const key = "chunk-reload-at";
    const last = Number(sessionStorage.getItem(key) ?? 0);
    if (Date.now() - last < 30_000) return false;
    sessionStorage.setItem(key, String(Date.now()));
  } catch {
    // ha a tároló nem érhető el, akkor is megpróbáljuk egyszer
  }
  window.location.reload();
  return true;
}
