import { CROSSLINKS, type CrossKind, type CrossRef } from "@/data/crosslinks";
import { getBreathwork } from "@/data/breathwork";
import { getMeditation } from "@/data/meditations";
import { getMantra } from "@/data/mantras";
import { getAsana } from "@/data/asanas";
import { CATEGORIES as ASANA_CATEGORIES } from "@/data/asanas/taxonomy";
import { SCHOOLS } from "@/data/breathwork/taxonomy";
import { TRADITIONS as MED_TRADITIONS } from "@/data/meditations/taxonomy";
import { TRADITIONS as MANTRA_TRADITIONS } from "@/data/mantras/taxonomy";

export type CrossItem = { kind: CrossKind; slug: string; name: string; tradition: string; href: string; reason: string };

/** Egy blokkban legfeljebb ennyi kapcsolódó tétel jelenik meg. */
export const CROSS_LIMIT = 3;

export function resolveRef(ref: CrossRef): Omit<CrossItem, "reason"> | undefined {
  const [kind, slug] = ref.split(":") as [CrossKind, string];
  if (kind === "a") {
    const a = getAsana(slug);
    return a && { kind, slug, name: a.name, tradition: ASANA_CATEGORIES[a.category].label, href: `/asanak/${slug}` };
  }
  if (kind === "b") {
    const b = getBreathwork(slug);
    return b && { kind, slug, name: b.name, tradition: SCHOOLS[b.school].short, href: `/legzestechnikak/${slug}` };
  }
  if (kind === "m") {
    const m = getMeditation(slug);
    return m && { kind, slug, name: m.name, tradition: MED_TRADITIONS[m.tradition].short, href: `/meditaciok/${slug}` };
  }
  const t = getMantra(slug);
  return t && { kind, slug, name: t.name, tradition: MANTRA_TRADITIONS[t.tradition].short, href: `/mantrak/${slug}` };
}

/** Felügyeletet igénylő légzéstechnika: meditáció- és mantraoldalon nem ajánljuk. */
export function isSupervisedBreath(slug: string): boolean {
  return getBreathwork(slug)?.contraindications.level === "magas";
}

/** Az adott tételhez kapcsolódó, `target` típusú tételek, a térkép sorrendjében, legfeljebb CROSS_LIMIT darab. */
export function crosslinksFor(from: CrossRef, target: CrossKind): CrossItem[] {
  const fromKind = from.split(":")[0] as CrossKind;
  const out: CrossItem[] = [];
  for (const [a, b, reason] of CROSSLINKS) {
    const other = a === from ? b : b === from ? a : undefined;
    if (!other || !other.startsWith(`${target}:`)) continue;
    const slug = other.slice(2);
    if (target === "b" && fromKind !== "b" && isSupervisedBreath(slug)) continue;
    const item = resolveRef(other);
    if (item && !out.some((o) => o.slug === item.slug)) out.push({ ...item, reason });
    if (out.length >= CROSS_LIMIT) break;
  }
  return out;
}
