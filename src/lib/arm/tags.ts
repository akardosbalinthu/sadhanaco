/**
 * Viselkedésalapú tagek (ARM 3.0: egyetlen lista, a szegmentálás a viselkedésből jön, nem külön listákból).
 * Az adatbázis a formát ellenőrzi (`^(src|int|hr|engaged|status):[a-z0-9_-]{1,60}$`), a jelentésük itt van.
 *
 * - src:     honnan érkezett (az űrlap útvonalából, például src:meditaciok, src:tervezo);
 * - int:     érdeklődés, egy levélbeli linkre kattintásból (int:alvas, int:stressz, int:kezdo, int:abbamarad, int:halado, int:est, …);
 * - hr:      jelentkezés (hand-raise) egy gombnyomással a weboldalon (hr:est, hr:trening, hr:e-<esemény>);
 * - engaged: erős aktivitási jel (engaged:reply: válaszolt egy levélre, engaged:kerem: megnyomott egy gombot);
 * - status:  lista-higiénia (status:marad: az újraaktiváló levélben jelezte, hogy marad; status:inaktiv).
 */
export const INTEREST_TAGS = {
  "int:alvas": "Alvás, esti megnyugvás",
  "int:stressz": "Stressz, nehéz kikapcsolás",
  "int:kezdo": "Most kezd, alapokat építene",
  "int:abbamarad": "Belekezd, de abbamarad a gyakorlása",
  "int:halado": "Régóta gyakorol, felfrissítené az alapjait",
  "int:est": "Meditációs Est",
  "int:trening": "Bevezető Tréning",
  "int:upaya": "Upāya Társaság",
  "int:mozgas": "Mozgás, ászanák",
  "int:eletmod": "Életmód, energia (Életmód-térkép)",
} as const;

export const STATUS_TAGS = {
  "hr:est": "Jelentkezett: Meditációs Est",
  "hr:trening": "Jelentkezett: Bevezető Tréning",
  "engaged:reply": "Válaszolt egy levélre",
  "engaged:kerem": "Gombbal jelzett",
  "status:marad": "Az újraaktiváló levélben maradt",
  "status:inaktiv": "Inaktív (90 nap után)",
} as const;

export type InterestTag = keyof typeof INTEREST_TAGS;
export type ArmTag = InterestTag | keyof typeof STATUS_TAGS | `src:${string}` | `hr:e-${string}`;

const TAG_RE = /^(src|int|hr|engaged|status):[a-z0-9_-]{1,60}$/;
export const isValidTag = (t: string): t is ArmTag => TAG_RE.test(t);

/** Esemény-jelentkezés tagje (az esemény azonosítójával). */
export const eventHandRaiseTag = (eventId: string) => `hr:e-${eventId.toLowerCase()}` as const;

/** Az admin felület címkéje. */
export function tagLabel(tag: string): string {
  const known = (INTEREST_TAGS as Record<string, string>)[tag] ?? (STATUS_TAGS as Record<string, string>)[tag];
  if (known) return known;
  if (tag.startsWith("src:")) return `Forrás: ${tag.slice(4)}`;
  if (tag.startsWith("hr:e-")) return "Jelentkezett egy eseményre";
  return tag;
}
