/**
 * Lapozott lekérdezés (rendszeraudit DB-1, 2026. december 19.): a PostgREST egy kérésre legfeljebb 1000 sort ad
 * (`max_rows`), a `.limit(5000)` ezt nem írja felül, így a nagyobb listák csendben csonkolódnának. Ez a segéd
 * 1000-es lapokban hozza le az összes sort. A lekérdezésnek egyértelmű sorrendje legyen (például `order` + `id`).
 */
type Page<T> = PromiseLike<{ data: T[] | null; error: { message: string } | null }>;

export async function allRows<T>(
  make: (from: number, to: number) => Page<T>,
  { pageSize = 1000, max = 100_000 }: { pageSize?: number; max?: number } = {},
): Promise<{ data: T[] | null; error: { message: string } | null }> {
  const out: T[] = [];
  for (let from = 0; from < max; from += pageSize) {
    const { data, error } = await make(from, Math.min(from + pageSize, max) - 1);
    if (error) return { data: null, error };
    out.push(...(data ?? []));
    if (!data || data.length < pageSize) break;
  }
  return { data: out, error: null };
}
