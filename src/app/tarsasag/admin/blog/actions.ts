"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { back, requireAdmin } from "@/lib/admin";
import { slugify } from "@/lib/blog";
import { BLOG_TAG } from "@/lib/blog-index";
import { tp } from "@/lib/site";

type Admin = Awaited<ReturnType<typeof requireAdmin>>["supabase"];

const uuid = z.string().uuid();
const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

/** A nyilvános oldalak frissítése mentés után (bloglista, bejegyzés, főoldal, a Tudástár „Erről a blogon” blokkjai). */
function refresh(...slugs: (string | null | undefined)[]) {
  revalidateTag(BLOG_TAG);
  revalidatePath("/blog");
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  for (const s of new Set(slugs.filter(Boolean))) revalidatePath(`/blog/${s}`);
  revalidatePath(tp("/admin/blog"), "layout");
}

/** Szabad azonosító: ha a cím alapján képzett már foglalt, sorszámot kap (-2, -3…). */
async function freeSlug(supabase: Admin, base: string, exceptId?: string) {
  const root = base || "bejegyzes";
  for (let i = 1; i < 50; i++) {
    const candidate = i === 1 ? root : `${root.slice(0, 115)}-${i}`;
    let q = supabase.from("blog_posts").select("id").eq("slug", candidate);
    if (exceptId) q = q.neq("id", exceptId);
    const { data } = await q.maybeSingle();
    if (!data) return candidate;
  }
  return `${root.slice(0, 100)}-${Date.now()}`;
}

/** Kép feltöltése a nyilvános „blog” tárhelyre; a nyilvános címét adja vissza. */
async function uploadImage(supabase: Admin, file: File): Promise<{ url?: string; error?: string }> {
  if (!IMAGE_TYPES.includes(file.type)) return { error: "Csak JPG, PNG, WebP vagy GIF kép tölthető fel." };
  if (file.size > MAX_IMAGE_BYTES) return { error: "A kép legfeljebb 5 MB lehet. Kérlek, kicsinyítsd le." };
  const ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" }[file.type];
  const base = slugify(file.name.replace(/\.[^.]+$/, "")).slice(0, 60) || "kep";
  const path = `${new Date().getFullYear()}/${crypto.randomUUID().slice(0, 8)}-${base}.${ext}`;
  const { error } = await supabase.storage.from("blog").upload(path, file, { contentType: file.type, upsert: false });
  if (error) return { error: `A feltöltés nem sikerült: ${error.message}` };
  return { url: supabase.storage.from("blog").getPublicUrl(path).data.publicUrl };
}

const fileOf = (fd: FormData, k: string) => {
  const f = fd.get(k);
  return f instanceof File && f.size > 0 ? f : null;
};

export async function createPost(formData: FormData) {
  const { supabase, user } = await requireAdmin();
  const title = str(formData, "title");
  if (!title || title.length > 200) back("/blog", { hiba: "Adj címet a bejegyzésnek (legfeljebb 200 karakter)." });
  const slug = await freeSlug(supabase, slugify(title));
  const { data, error } = await supabase.from("blog_posts").insert({ title, slug, created_by: user.id }).select("id").single();
  if (error) back("/blog", { hiba: error.message });
  revalidatePath(tp("/admin/blog"), "layout");
  back(`/blog/${data.id}`, { ok: "A piszkozat elkészült. Írd meg a szöveget, majd tedd közzé, amikor készen áll." });
}

export async function savePost(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuid.safeParse(str(formData, "id"));
  if (!id.success) back("/blog", { hiba: "Ismeretlen bejegyzés." });
  const path = `/blog/${id.data}`;
  const intent = str(formData, "intent"); // mentes | kozzetesz | visszavon

  const { data: current } = await supabase.from("blog_posts").select("slug, status, published_at, cover_image_url").eq("id", id.data).single();
  if (!current) back("/blog", { hiba: "A bejegyzés nem található." });

  const parsed = z
    .object({
      title: z.string().min(1).max(200),
      slug: z.string().max(120),
      excerpt: z.string().max(500),
      body: z.string().max(100000),
      cover_alt: z.string().max(300),
    })
    .safeParse({
      title: str(formData, "title"),
      slug: slugify(str(formData, "slug") || str(formData, "title")),
      excerpt: str(formData, "excerpt"),
      body: String(formData.get("body") ?? "").replace(/\r\n/g, "\n").trim(),
      cover_alt: str(formData, "cover_alt"),
    });
  if (!parsed.success) back(path, { hiba: "Ellenőrizd a mezőket: a cím kötelező, a bevezető legfeljebb 500 karakter." });
  const d = parsed.data;

  const slug = await freeSlug(supabase, d.slug, id.data);

  let cover = current.cover_image_url;
  if (formData.get("remove_cover") === "on") cover = null;
  const coverFile = fileOf(formData, "cover");
  if (coverFile) {
    const up = await uploadImage(supabase, coverFile);
    if (up.error) back(path, { hiba: up.error });
    cover = up.url ?? cover;
  }

  const publish = intent === "kozzetesz";
  if (publish && !d.body) back(path, { hiba: "Üres szöveggel nem tehető közzé a bejegyzés." });
  // A piszkozatokban a saját élményre váró helyek jelölése: ilyen szöveg nem kerülhet ki.
  if (publish && /\[SAJÁT TAPASZTALAT/i.test(d.body)) back(path, { hiba: "A szövegben még van [SAJÁT TAPASZTALAT] jelölés. Írd meg vagy töröld, és utána tedd közzé." });
  const status = publish ? "published" : intent === "visszavon" ? "draft" : current.status;

  const { error } = await supabase
    .from("blog_posts")
    .update({
      title: d.title,
      slug,
      excerpt: d.excerpt || null,
      body: d.body,
      cover_alt: d.cover_alt || null,
      cover_image_url: cover,
      status,
      // Az első közzététel dátuma marad meg (visszavonás és újbóli közzététel után is).
      published_at: status === "published" ? (current.published_at ?? new Date().toISOString()) : current.published_at,
    })
    .eq("id", id.data);
  if (error) back(path, { hiba: error.message });

  refresh(current.slug, slug);
  const renamed = slug !== d.slug ? ` A webcím foglalt volt, ezért ez lett: /blog/${slug}` : "";
  back(path, {
    ok:
      (publish ? "A bejegyzés kint van a blogon." : intent === "visszavon" ? "A bejegyzést levettem a blogról, újra piszkozat." : "Mentve.") + renamed,
  });
}

export async function deletePost(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuid.safeParse(str(formData, "id"));
  if (!id.success) back("/blog", { hiba: "Ismeretlen bejegyzés." });
  if (formData.get("confirm") !== "on") back(`/blog/${id.data}`, { hiba: "A törléshez pipáld be a megerősítést." });
  const { data: post } = await supabase.from("blog_posts").select("slug").eq("id", id.data).single();
  const { error } = await supabase.from("blog_posts").delete().eq("id", id.data);
  if (error) back(`/blog/${id.data}`, { hiba: error.message });
  refresh(post?.slug);
  back("/blog", { ok: "A bejegyzést töröltem." });
}

/** Kép feltöltése a szövegbe illesztéshez: a visszajelzésben megkapod a beillesztendő sort. */
export async function uploadInlineImage(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = uuid.safeParse(str(formData, "id"));
  if (!id.success) back("/blog", { hiba: "Ismeretlen bejegyzés." });
  const path = `/blog/${id.data}`;
  const file = fileOf(formData, "image");
  if (!file) back(path, { hiba: "Válassz ki egy képet." });
  const up = await uploadImage(supabase, file);
  if (up.error || !up.url) back(path, { hiba: up.error ?? "A feltöltés nem sikerült." });
  back(`${path}?kep=${encodeURIComponent(up.url)}`, { ok: "A kép feltöltve. Másold be az alábbi sort a szövegbe oda, ahol a képet látni szeretnéd." });
}
