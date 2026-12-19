import { tagLabel } from "@/lib/arm/tags";
import { label, smallInput } from "../ui";

export type TagCount = { tag: string; n: number };

/** Szegmentált kiküldés: a kézi levél csak az adott taggel rendelkező címzetteknek megy (üresen: mindenkinek). */
export function TagSelect({ tags, value }: { tags: TagCount[]; value?: string | null }) {
  const known = new Set(tags.map((t) => t.tag));
  return (
    <label className="block">
      <span className={label}>Csak ennek a csoportnak (nem kötelező)</span>
      <select name="tag" defaultValue={value ?? ""} className={`${smallInput} mt-1 w-full`}>
        <option value="">Mindenkinek, aki kéri a leveleket</option>
        {value && !known.has(value) && <option value={value}>{tagLabel(value)}</option>}
        {tags
          .filter((t) => !t.tag.startsWith("hr:e-"))
          .map((t) => (
            <option key={t.tag} value={t.tag}>
              {tagLabel(t.tag)} ({t.n} fő a listán)
            </option>
          ))}
      </select>
      <span className="mt-1 block text-xs text-ink-soft">
        A tag a viselkedésből jön: mire kattintott a levelekben, honnan iratkozott fel, mire jelentkezett. A címzettek száma a
        mentés után frissül.
      </span>
    </label>
  );
}

/** A tagek listája az ARM-összesítőből (admin). */
export function tagsOf(overview: unknown): TagCount[] {
  const tags = (overview as { tags?: TagCount[] } | null)?.tags;
  return Array.isArray(tags) ? tags : [];
}
