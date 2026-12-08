import type { Database } from "@/lib/supabase/database.types";

/** A blog (2026. december 8.): a bejegyzéseket Bálint az admin felületen írja, közzétételkor nem megy ki levél. */
export type BlogPost = Database["public"]["Tables"]["blog_posts"]["Row"];

/** A listákhoz elég mezők (a teljes szöveg csak az olvasási időhöz kell). */
export const BLOG_LIST_COLUMNS = "id, slug, title, excerpt, body, cover_image_url, cover_alt, published_at" as const;
export type BlogListItem = Pick<BlogPost, "id" | "slug" | "title" | "excerpt" | "body" | "cover_image_url" | "cover_alt" | "published_at">;

/** Címből URL-barát azonosító: ékezet nélkül, kisbetűvel, kötőjellel elválasztva. */
export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120)
    .replace(/-+$/g, "");
}

/** Becsült olvasási idő percben (kb. 200 szó percenként, legalább 1 perc). */
export function readingMinutes(body: string): number {
  const words = body
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Rövid kivonat a szövegből, ha nincs külön megadva (a jelölések nélkül). */
export function excerptOf(post: Pick<BlogPost, "excerpt" | "body">, max = 220): string {
  if (post.excerpt?.trim()) return post.excerpt.trim();
  const plain = post.body
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,3}\s+.*$/gm, " ")
    .replace(/[*_>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= max) return plain;
  const cut = plain.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 0 ? cut.lastIndexOf(" ") : max).replace(/[,;:.]$/, "")}…`;
}

const dateFmt = new Intl.DateTimeFormat("hu-HU", { timeZone: "Europe/Budapest", year: "numeric", month: "long", day: "numeric" });

export function formatPostDate(iso: string | null): string {
  return iso ? dateFmt.format(new Date(iso)) : "";
}
