import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email";
import { SITE } from "@/lib/site";
import { publicEnv } from "@/lib/env";

/**
 * Gyors riasztás Bálintnak (2026. december 19., rendszeraudit, üzemeltetés). Óránként egyszer fut (a negyedórás
 * levélküldő futás első negyedórájában), és csak akkor küld levelet, ha az előző óta új szerveroldali hiba,
 * sikertelen ütemezett hívás (például a weboldal nem válaszolt), sikertelen adatbázis-feladat vagy kimaradt futás
 * történt, illetve ha a napi levélkeret 80%-a elfogyott. Minden tétel egyszer kerül levélbe (`claim_ops_alerts`).
 */
type Alerts = {
  errors: { route: string; message: string; hits: number; kind: string }[];
  http: { at: string; status: number | null; error: string | null }[];
  cron: { job: string; at: string; message: string | null }[];
  stale: { name: string; last_at: string }[];
  email_quota: { sent: number; limit: number } | null;
};

/** A napi levélkeret (Resend ingyenes csomag: 100); fizetős csomagnál a Vercelben átállítható. */
export const EMAIL_DAILY_LIMIT = Number(process.env.OPS_EMAIL_DAILY_LIMIT) || 100;

const fmt = (iso: string) =>
  new Intl.DateTimeFormat("hu-HU", { timeZone: "Europe/Budapest", dateStyle: "short", timeStyle: "short" }).format(new Date(iso));

const HEARTBEAT_LABEL: Record<string, string> = {
  bevezeto: "a napi ütemezett futás (rendszerjelentés, lemaradt levelek pótlása)",
  "reggeli-levelek": "a negyedórás levélküldés",
};

export function opsAlertParagraphs(a: Alerts): string[] {
  const out: string[] = [];
  if (a.email_quota) {
    out.push(`Levélkeret: ma (UTC szerint) már ${a.email_quota.sent} levél ment ki a napi ${a.email_quota.limit}-ból. Ha elfogy, a további levelek (a visszaigazolók is) csak holnap mennek ki. Megoldás: a Resend fizetős csomagja, vagy kevesebb levél egy napra.`);
  }
  for (const s of a.stale) out.push(`Kimaradt futás: ${HEARTBEAT_LABEL[s.name] ?? s.name} utoljára ${fmt(s.last_at)}-kor futott le.`);
  if (a.http.length) {
    const samples = a.http.slice(0, 5).map((h) => `${fmt(h.at)}: ${h.status ?? "nem válaszolt"}${h.error ? ` (${h.error.slice(0, 100)})` : ""}`);
    out.push(`A weboldal ütemezett hívásai közül ${a.http.length} nem sikerült. ${samples.join("; ")}.`);
  }
  if (a.cron.length) out.push(`Adatbázis-feladat hibával állt le: ${a.cron.slice(0, 5).map((c) => `${c.job} (${fmt(c.at)})`).join(", ")}.`);
  for (const e of a.errors.slice(0, 8)) out.push(`Új hiba itt: ${e.route} (${e.kind}, ${e.hits}×): ${e.message}`);
  if (a.errors.length > 8) out.push(`És még ${a.errors.length - 8} új hiba (admin › Áttekintés).`);
  return out;
}

export async function sendOpsAlerts(): Promise<{ opsAlerts: "sent" | "nothing" | "failed" }> {
  const admin = createAdminClient();
  const { data, error } = await admin.rpc("claim_ops_alerts", { p_email_daily_limit: EMAIL_DAILY_LIMIT });
  if (error || !data) {
    console.error("Riasztás: az adatok lekérése nem sikerült", error?.message);
    return { opsAlerts: "failed" };
  }
  const paragraphs = opsAlertParagraphs(data as unknown as Alerts);
  if (!paragraphs.length) return { opsAlerts: "nothing" };
  await sendEmail(
    SITE.adminEmail,
    `Figyelmeztetés a weboldalról: ${paragraphs.length} tétel`,
    ["Szia Bálint! Az óránkénti ellenőrzés ezt találta:", ...paragraphs],
    { href: `${publicEnv.NEXT_PUBLIC_TARSASAG_URL.replace(/\/$/, "")}/admin`, label: "Megnyitom az admint" },
    undefined,
    { category: "admin" },
  );
  return { opsAlerts: "sent" };
}

/** Életjel: a futás végén jelzi, hogy lefutott; ha `maxGapHours` óránál tovább nem jön, riasztás megy. */
export async function heartbeat(name: string, maxGapHours: number) {
  const { error } = await createAdminClient().rpc("ops_heartbeat", { p_name: name, p_max_gap: `${maxGapHours} hours` });
  if (error) console.error("Életjel", name, error.message);
}
