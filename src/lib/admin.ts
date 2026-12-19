import "server-only";
import { notFound, redirect } from "next/navigation";
import { requireMember } from "@/lib/member";
import { tp } from "@/lib/site";
import { allRows } from "@/lib/all-rows";

/**
 * Admin-kapu: csak admin vagy superadmin léphet tovább, mindenki más 404-et kap
 * (az admin felület létezését sem fedjük fel). Az RLS ettől függetlenül is véd.
 */
export async function requireAdmin() {
  const ctx = await requireMember();
  if (ctx.profile.role !== "admin" && ctx.profile.role !== "superadmin") notFound();
  // Kétlépcsős belépés (rendszeraudit SEC-1, 2026. december 19.): ha van beállított hitelesítő alkalmazás, a belépő
  // link után a hatjegyű kódot is meg kell adni. Az adatbázis (is_admin) ugyanezt megköveteli.
  const { data: aal } = await ctx.supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal && aal.nextLevel === "aal2" && aal.currentLevel !== "aal2") redirect(tp("/belepes/ketlepcsos"));
  return { ...ctx, isSuperadmin: ctx.profile.role === "superadmin" };
}

/** Visszairányítás az admin oldalra üzenettel (siker vagy hiba). */
export function back(path: string, msg: { ok?: string; hiba?: string } = {}): never {
  const q = new URLSearchParams(Object.entries(msg).filter(([, v]) => v) as [string, string][]).toString();
  redirect(`${tp(`/admin${path}`)}${q ? (path.includes("?") ? "&" : "?") + q : ""}`);
}

const TZ = "Europe/Budapest";

export function fmtDateTime(iso: string | null | undefined) {
  if (!iso) return "–";
  return new Intl.DateTimeFormat("hu-HU", { timeZone: TZ, dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));
}

export function fmtDate(iso: string | null | undefined) {
  if (!iso) return "–";
  return new Intl.DateTimeFormat("hu-HU", { timeZone: TZ, dateStyle: "medium" }).format(new Date(iso));
}

export const huf = (n: number | null | undefined) =>
  n == null ? "–" : `${new Intl.NumberFormat("hu-HU", { useGrouping: "always" }).format(Math.round(n))} Ft`;

/** A Budapest és az UTC közti eltérés percben az adott pillanatban. */
function budapestOffsetMinutes(at: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: TZ,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    })
      .formatToParts(at)
      .map((p) => [p.type, p.value]),
  );
  const asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
  return Math.round((asUtc - at.getTime()) / 60000);
}

/** <input type="datetime-local"> értéke (Budapest-idő) → ISO időbélyeg. Üres → null. */
export function budapestLocalToIso(local: string | null | undefined): string | null {
  if (!local) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(local);
  if (!m) return null;
  const naive = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
  // Kétlépéses közelítés, hogy az óraátállítás körül is pontos legyen.
  let ts = naive - budapestOffsetMinutes(new Date(naive)) * 60000;
  ts = naive - budapestOffsetMinutes(new Date(ts)) * 60000;
  return new Date(ts).toISOString();
}

/** ISO időbélyeg → datetime-local mező értéke Budapest-idő szerint. */
export function isoToBudapestLocal(iso: string | null | undefined) {
  if (!iso) return "";
  const d = new Date(iso);
  return new Date(d.getTime() + budapestOffsetMinutes(d) * 60000).toISOString().slice(0, 16);
}

/** Egy halmaz tag neve és e-mail-címe azonosító szerint (admin RLS mellett). */
export async function profilesById(
  supabase: Awaited<ReturnType<typeof requireMember>>["supabase"],
  ids: (string | null | undefined)[],
) {
  const unique = [...new Set(ids.filter(Boolean))] as string[];
  if (unique.length === 0) return new Map<string, { display_name: string; email: string }>();
  const { data } = await supabase.from("profiles").select("id, display_name, email").in("id", unique);
  return new Map((data ?? []).map((p) => [p.id, { display_name: p.display_name, email: p.email }]));
}

export const TIER_LABEL = { none: "–", tarsasagi: "A Társaság Tagja", belso_kor: "A Belső Kör Tagja" } as const;
export const STATUS_LABEL: Record<string, string> = {
  none: "nincs",
  trialing: "próbaidő",
  active: "aktív",
  past_due: "elmaradt fizetés",
  canceled: "lemondva",
  unpaid: "fizetetlen",
  incomplete: "befejezetlen",
  incomplete_expired: "lejárt",
  paused: "szüneteltetve",
};
export const EVENT_KIND_LABEL = {
  nyilt_est: "Meditációs Est",
  gyakorlonap: "Élő Gyakorlónap",
  elvonulas: "Szabadság Elvonulás",
  online_meditacio: "Online közös meditáció",
  qa_elo: "Élő kérdezz-felelek",
  tura: "Közös túra",
} as const;

type AdminClient = Awaited<ReturnType<typeof requireMember>>["supabase"];

/** A Nyílt Est értesítési lista sora. Aktív: megerősítette a címét, és nem iratkozott le. */
export type WaitlistRow = {
  id: string;
  created_at: string;
  first_name: string;
  email: string;
  source: string | null;
  confirmed_at: string | null;
  unsubscribed_at: string | null;
  last_notified_at: string | null;
};

/**
 * A Meditációs Est értesítőjét kifejezetten kérők (admin RLS: csak olvasás). 2026. december 19. óta egyetlen központi
 * lista van (`intro_subscribers`); az értesítőt kérőket az `int:est` tag jelöli. Hibánál üres lista.
 */
export async function fetchWaitlist(supabase: AdminClient): Promise<WaitlistRow[]> {
  const tags = await allRows((a, b) => supabase.from("subscriber_tags").select("subscriber_id").eq("tag", "int:est").order("subscriber_id").range(a, b));
  if (tags.error) {
    console.error("Az értesítési lista nem tölthető be:", tags.error.message);
    return [];
  }
  const ids = new Set((tags.data ?? []).map((t) => t.subscriber_id));
  if (!ids.size) return [];
  // Csak a címkézett feliratkozók (nem az 1000 legújabb, utólag szűrve): 200-as csoportokban az azonosítók szerint.
  const idList = [...ids];
  const data: { id: string; created_at: string; first_name: string; email: string; source: string | null; confirmed_at: string | null; unsubscribed_at: string | null; last_sent_at: string | null }[] = [];
  let error: { message: string } | null = null;
  for (let i = 0; i < idList.length && !error; i += 200) {
    const res = await supabase
      .from("intro_subscribers")
      .select("id, created_at, first_name, email, source, confirmed_at, unsubscribed_at, last_sent_at")
      .in("id", idList.slice(i, i + 200));
    if (res.error) error = res.error;
    else data.push(...(res.data ?? []));
  }
  data.sort((x, y) => (x.created_at < y.created_at ? 1 : -1));
  if (error) {
    console.error("Az értesítési lista nem tölthető be:", error.message);
    return [];
  }
  return data
    .map((r) => ({ ...r, unsubscribed_at: r.unsubscribed_at ?? null, last_notified_at: r.last_sent_at }));
}

/** A bevezető név nélküli napi összesítőjének egy sora (a 30 napos törlés után is megmarad). */
export type IntroDailyRow = { day: string; source: string; signups: number; confirmations: number; unsubscribes: number };

/** A bevezető napi összesítője; ha a tábla még nincs élesítve, null (ilyenkor az élő táblából számolunk). */
export async function fetchIntroDaily(supabase: AdminClient): Promise<IntroDailyRow[] | null> {
  const { data, error } = await allRows((a, b) =>
    supabase.from("intro_daily_stats").select("day, source, signups, confirmations, unsubscribes").order("day").order("source").range(a, b),
  );
  if (error) {
    console.error("A bevezető napi összesítője nem tölthető be:", error.message);
    return null;
  }
  return data ?? [];
}

/** Budapest-idő szerinti nap („ÉÉÉÉ-HH-NN”) egy időpontból, az összesítő napjaihoz. */
export function budapestDay(iso: string | number | Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));
}

/**
 * Tartalék: ha az összesítő tábla még nincs élesítve, az élő feliratkozókból áll elő ugyanez
 * (ebben az esetben a 30 napnál régebbi, már törölt feliratkozók hiányoznak).
 */
export function introDailyFromLive(
  subs: { created_at: string; confirmed_at: string | null; unsubscribed_at: string | null; source: string | null }[],
): IntroDailyRow[] {
  const map = new Map<string, IntroDailyRow>();
  const bump = (at: string, source: string | null, k: "signups" | "confirmations" | "unsubscribes") => {
    const day = budapestDay(at);
    const src = source ?? "";
    const key = `${day}|${src}`;
    const row = map.get(key) ?? { day, source: src, signups: 0, confirmations: 0, unsubscribes: 0 };
    row[k] += 1;
    map.set(key, row);
  };
  for (const s of subs) {
    bump(s.created_at, s.source, "signups");
    if (s.confirmed_at) bump(s.confirmed_at, s.source, "confirmations");
    if (s.unsubscribed_at) bump(s.unsubscribed_at, s.source, "unsubscribes");
  }
  return [...map.values()];
}
