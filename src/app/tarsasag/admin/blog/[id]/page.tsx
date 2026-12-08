import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { fmtDateTime, requireAdmin } from "@/lib/admin";
import { resolvedSiteUrl, tp } from "@/lib/site";
import { readingMinutes } from "@/lib/blog";
import { techniquesIn } from "@/lib/blog-links";
import { GildedCard } from "@/components/ornaments";
import { deletePost, savePost, uploadInlineImage } from "../actions";
import { Flash, label, one, smallButton, smallInput, smallPrimary, type SP } from "../../ui";
import { SubmitButton } from "../../submit-button";

const HELP: [string, string][] = [
  ["Bekezdés", "üres sor a bekezdések között"],
  ["## Alcím", "nagyobb alcím"],
  ["### Alcím", "kisebb alcím"],
  ["**félkövér**", "kiemelés"],
  ["*dőlt*", "dőlt betű"],
  ["- elem", "felsorolás (soronként egy)"],
  ["1. elem", "számozott lista"],
  ["> idézet", "kiemelt idézet"],
  ["[szöveg](https://...)", "link"],
  ["![képleírás](https://...)", "kép (külön sorban)"],
  ["---", "elválasztó vonal"],
  ["| A | B |  (új sor)  | --- | --- |", "táblázat"],
  ["Tudástár", "a technikák első említése magától az adatlapra mutat (pl. „dobozlégzés”, „testpásztázás”); a cikk alján és az adatlapokon is megjelenik a kapcsolat"],
];

export default async function AdminBlogEditPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: SP }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  if (!z.string().uuid().safeParse(id).success) notFound();
  const { supabase } = await requireAdmin();
  const { data: post } = await supabase.from("blog_posts").select("*").eq("id", id).maybeSingle();
  if (!post) notFound();

  const published = post.status === "published";
  const publicUrl = `${resolvedSiteUrl().replace(/\/$/, "")}/blog/${post.slug}`;
  const uploaded = one(sp.kep);

  return (
    <div>
      <p className="text-sm">
        <Link href={tp("/admin/blog")} className="text-ink-soft hover:text-gold-ink">
          ← Vissza a bejegyzésekhez
        </Link>
      </p>
      <div className="mt-4">
        <Flash sp={sp} />
      </div>
      {uploaded && (
        <div className="-mt-4 mb-8 rounded-md border border-gold/50 px-4 py-3">
          <code className="block break-all text-sm text-forest select-all">{`![Képleírás](${uploaded})`}</code>
          <p className="mt-2 text-xs text-ink-soft">A „Képleírás” helyére írd, mi látható a képen (ez jelenik meg képaláírásként is).</p>
        </div>
      )}

      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-serif text-3xl text-forest">{post.title}</h2>
        <p className="text-sm text-ink-soft">
          {published ? (
            <>
              Kint van a blogon ({fmtDateTime(post.published_at)}) ·{" "}
              <a href={publicUrl} target="_blank" rel="noopener" className="text-forest underline decoration-gold/50 underline-offset-4">
                megnézem
              </a>
            </>
          ) : (
            "Piszkozat, a blogon még nem látszik"
          )}
          {" · "}
          <Link href={tp(`/admin/blog/${post.id}/elonezet`)} target="_blank" className="text-forest underline decoration-gold/50 underline-offset-4">
            előnézet
          </Link>
        </p>
      </div>
      <p className="mt-1 text-xs text-ink-soft">
        Utoljára mentve: {fmtDateTime(post.updated_at)} · kb. {readingMinutes(post.body)} perc olvasás
      </p>

      <form action={savePost} className="mt-8 grid gap-5">
        <input type="hidden" name="id" value={post.id} />
        <label>
          <span className={label}>Cím</span>
          <input name="title" required maxLength={200} defaultValue={post.title} className={`${smallInput} mt-1 w-full font-serif text-xl`} />
        </label>
        <label>
          <span className={label}>Webcím (a /blog/ utáni rész)</span>
          <input name="slug" maxLength={120} defaultValue={post.slug} className={`${smallInput} mt-1 w-full`} />
          <span className="mt-1 block text-xs text-ink-soft">
            Ékezet nélkül, kötőjellel. Közzététel után lehetőleg ne változtasd, mert a régi link nem fog működni.
          </span>
        </label>
        <label>
          <span className={label}>Rövid bevezető (a listában és a megosztásnál jelenik meg)</span>
          <textarea name="excerpt" rows={2} maxLength={500} defaultValue={post.excerpt ?? ""} className={`${smallInput} mt-1 w-full`} />
          <span className="mt-1 block text-xs text-ink-soft">Ha üresen hagyod, a szöveg elejéből készül.</span>
        </label>

        <div className="grid gap-4 sm:grid-cols-[1fr_1fr]">
          <div>
            <span className={label}>Borítókép</span>
            {post.cover_image_url ? (
              <div className="mt-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.cover_image_url} alt={post.cover_alt ?? ""} className="aspect-[16/9] w-full max-w-sm rounded-md object-cover" />
                <label className="mt-2 flex items-center gap-2 text-sm text-ink-soft">
                  <input type="checkbox" name="remove_cover" /> Borítókép eltávolítása
                </label>
              </div>
            ) : (
              <p className="mt-2 text-sm text-ink-soft">Nincs borítókép.</p>
            )}
            <input type="file" name="cover" accept="image/jpeg,image/png,image/webp,image/gif" className="mt-2 block text-sm" />
            <span className="mt-1 block text-xs text-ink-soft">Fekvő kép, legfeljebb 5 MB (ideális: 1600 × 900 képpont).</span>
          </div>
          <label>
            <span className={label}>A borítókép leírása</span>
            <input name="cover_alt" maxLength={300} defaultValue={post.cover_alt ?? ""} className={`${smallInput} mt-1 w-full`} />
            <span className="mt-1 block text-xs text-ink-soft">Mi látható a képen? A látássérült olvasók és a Google is ezt olvassa.</span>
          </label>
        </div>

        <label>
          <span className={label}>Szöveg</span>
          <textarea
            name="body"
            rows={28}
            maxLength={100000}
            defaultValue={post.body}
            className={`${smallInput} mt-1 w-full font-serif text-lg leading-relaxed`}
          />
        </label>

        {(() => {
          const techs = techniquesIn(post.body);
          return (
            <p className="text-sm text-ink-soft">
              <span className="text-forest">Tudástár-linkek (a mentett szöveg alapján):</span>{" "}
              {techs.length === 0
                ? "a szöveg még nem említ technikát a Tudástárból."
                : techs.map((t, i) => (
                    <span key={t.href}>
                      {i > 0 && ", "}
                      <a href={resolvedSiteUrl().replace(/\/$/, "") + t.href} target="_blank" rel="noopener noreferrer" className="underline decoration-gold/50 underline-offset-4">
                        {t.name}
                      </a>
                    </span>
                  ))}
            </p>
          );
        })()}

        <details className="text-sm text-ink-soft">
          <summary className="cursor-pointer text-forest">Formázási segítség</summary>
          <dl className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-[auto_1fr]">
            {HELP.map(([k, v]) => (
              <div key={k} className="contents">
                <dt>
                  <code className="text-forest">{k}</code>
                </dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </details>

        <div className="flex flex-wrap gap-3 border-t border-line pt-5">
          <SubmitButton name="intent" value="mentes" className={smallButton}>
            Mentés
          </SubmitButton>
          {published ? (
            <SubmitButton name="intent" value="visszavon" className={smallButton}>
              Levétel a blogról
            </SubmitButton>
          ) : (
            <SubmitButton name="intent" value="kozzetesz" className={smallPrimary}>
              Mentés és közzététel
            </SubmitButton>
          )}
        </div>
      </form>

      <GildedCard className="mt-12">
        <h3 className="font-serif text-xl text-forest">Kép a szövegbe</h3>
        <p className="mt-1 text-sm text-ink-soft">
          Töltsd fel a képet, és megkapod a sort, amelyet a szövegbe másolhatsz. Előtte mentsd el a szöveget, mert a feltöltés újratölti az oldalt.
        </p>
        <form action={uploadInlineImage} className="mt-4 flex flex-wrap items-center gap-3">
          <input type="hidden" name="id" value={post.id} />
          <input type="file" name="image" required accept="image/jpeg,image/png,image/webp,image/gif" className="text-sm" />
          <SubmitButton className={smallButton}>Feltöltés</SubmitButton>
        </form>
      </GildedCard>

      <form action={deletePost} className="mt-12 flex flex-wrap items-center gap-3 text-sm">
        <input type="hidden" name="id" value={post.id} />
        <label className="flex items-center gap-2 text-ink-soft">
          <input type="checkbox" name="confirm" /> Biztosan törlöm ezt a bejegyzést
        </label>
        <SubmitButton className="rounded-md border border-alert/50 px-3 py-1.5 text-xs text-alert">Törlés</SubmitButton>
      </form>
    </div>
  );
}
