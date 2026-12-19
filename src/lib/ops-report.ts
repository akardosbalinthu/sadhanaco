import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email";
import { SITE } from "@/lib/site";
import { publicEnv } from "@/lib/env";

/**
 * Napi rendszerjelentés Bálintnak (2026. december 19., rendszeraudit E-1, D-4, L-3, P-1).
 *
 * A napi Vercel-futás (/api/cron/bevezeto) küldi el, de csak akkor, ha van mit jelenteni: kiállítatlan számlatétel,
 * sikertelen ütemezett hívás vagy cron-futás, hibás Stripe-esemény, sikertelen levél, elakadt sorozat, új értesítés
 * (például visszatérítés, túlfoglalás). Hiba nélküli napon nem megy levél.
 */
type Report = {
  unissued_invoices: number;
  oldest_unissued: string | null;
  http_failures_24h: number;
  http_failure_samples: { created_at: string; status_code: number | null; error: string | null }[];
  cron_failures_24h: number;
  cron_failure_samples: { jobname: string; start_time: string; message: string | null }[];
  stripe_errors: number;
  email_failed_24h: number;
  intro_stalled: number;
  sequence_stalled: number;
  notifications: { id: string; kind: string; payload: Record<string, unknown>; created_at: string }[];
};

const fmt = (iso: string) =>
  new Intl.DateTimeFormat("hu-HU", { timeZone: "Europe/Budapest", dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));
const huf = (n: unknown) => `${new Intl.NumberFormat("hu-HU", { useGrouping: "always" }).format(Number(n) || 0)} Ft`;

const NOTE_LABEL: Record<string, (p: Record<string, unknown>) => string> = {
  refund: (p) => `Visszatérítés: ${huf(p.refunded_huf)}${p.full ? " (teljes, a jelentkezés lemondva)" : " (részleges)"}${p.invoice_issued ? ". A számla már ki van állítva: a könyvelővel egyeztesd a helyesbítést." : "."}`,
  overbooking: (p) => `Túlfoglalás: ${p.taken ?? "?"} foglalt hely a ${p.capacity ?? "?"} helyből.`,
  chargeback: (p) => `Vitatott terhelés: ${huf(p.amount_huf)}, ok: ${p.reason ?? "?"}${p.due_by ? `, határidő: ${p.due_by}` : ""}.`,
  revenue_warning: () => "Bevételi figyelmeztetés: az éves bevétel a KATA- vagy az alanyi adómentességi határ közelében jár.",
};

export function opsReportParagraphs(r: Report): string[] {
  const out: string[] = [];
  if (r.unissued_invoices > 0) {
    const old = r.oldest_unissued ? ` A legrégebbi: ${fmt(r.oldest_unissued)}.` : "";
    out.push(`Kiállítatlan számla: ${r.unissued_invoices} fizetéshez még nincs rögzítve számlaszám.${old} A számlát a fizetés után haladéktalanul ki kell állítani, a sorszámot pedig az adminban rögzítsd.`);
  }
  for (const n of r.notifications) {
    const label = NOTE_LABEL[n.kind];
    if (label) out.push(`${label(n.payload ?? {})} (${fmt(n.created_at)})`);
  }
  if (r.stripe_errors > 0) out.push(`Stripe: ${r.stripe_errors} esemény feldolgozása hibával állt meg az elmúlt héten (a Stripe újrapróbálja; ha marad, nézd meg a Vercel naplójában).`);
  if (r.http_failures_24h > 0) {
    const s = r.http_failure_samples.map((x) => `${fmt(x.created_at)}: ${x.status_code ?? "kapcsolódási hiba"}${x.error ? ` (${x.error.slice(0, 120)})` : ""}`).join("; ");
    out.push(`Ütemezett hívások: ${r.http_failures_24h} sikertelen az elmúlt 24 órában (például a reggeli levelek küldője). ${s}`);
  }
  if (r.cron_failures_24h > 0) {
    const s = r.cron_failure_samples.map((x) => `${x.jobname} (${fmt(x.start_time)})`).join(", ");
    out.push(`Adatbázis-feladatok: ${r.cron_failures_24h} sikertelen futás az elmúlt 24 órában: ${s}.`);
  }
  if (r.email_failed_24h > 0) out.push(`Levelek: ${r.email_failed_24h} levél kiküldése nem sikerült az elmúlt 24 órában (Statisztika › Levelek).`);
  if (r.intro_stalled > 0) out.push(`A Jelenlét Alapjai: ${r.intro_stalled} feliratkozónál a legutóbbi levél kiküldése nem sikerült (5 hiba után a sorozat megáll).`);
  if (r.sequence_stalled > 0) out.push(`Sorozatok: ${r.sequence_stalled} aktív sorozatnál volt sikertelen kiküldés.`);
  return out;
}

type Usage = {
  db_bytes: number;
  emails_today: number;
  emails_30d: number;
  errors_24h: number;
  error_samples: { route: string; message: string; hits: number }[];
  stale: { name: string; last_at: string }[];
};

/** Az ingyenes csomagok korlátai; fizetős csomagnál a Vercelben átállíthatók. */
const DB_LIMIT_MB = Number(process.env.OPS_DB_LIMIT_MB) || 500;
const EMAIL_MONTHLY_LIMIT = Number(process.env.OPS_EMAIL_MONTHLY_LIMIT) || 3000;

/** Keretek (80% fölött szól), napi hibák és kimaradt futások. */
export function usageParagraphs(u: Usage): string[] {
  const out: string[] = [];
  const mb = Math.round(u.db_bytes / 1024 / 1024);
  if (mb >= DB_LIMIT_MB * 0.8) out.push(`Adatbázis: ${mb} MB a ${DB_LIMIT_MB} MB-os keretből. A keret elérésekor a Supabase csak olvasható módba vált.`);
  if (u.emails_30d >= EMAIL_MONTHLY_LIMIT * 0.8) out.push(`Levelek: az elmúlt 30 napban ${u.emails_30d} levél ment ki a havi ${EMAIL_MONTHLY_LIMIT}-es keretből.`);
  if (u.errors_24h > 0) {
    const s = u.error_samples.map((e) => `${e.route} (${e.hits}×): ${e.message.slice(0, 120)}`).join("; ");
    out.push(`Szerveroldali hibák az elmúlt 24 órában: ${u.errors_24h}. ${s}`);
  }
  for (const x of u.stale) out.push(`Kimaradt futás: „${x.name}” utoljára ${fmt(x.last_at)}-kor futott.`);
  return out;
}

export async function sendOpsReport(): Promise<{ opsReport: "sent" | "nothing" | "failed" }> {
  const admin = createAdminClient();
  const { data, error } = await admin.rpc("ops_daily_report");
  if (error || !data) {
    console.error("Rendszerjelentés: az adatok lekérése nem sikerült", error?.message);
    return { opsReport: "failed" };
  }
  const report = data as unknown as Report;
  const paragraphs = opsReportParagraphs(report);
  const { data: usage } = await admin.rpc("ops_usage");
  if (usage) paragraphs.push(...usageParagraphs(usage as unknown as Usage));
  if (!paragraphs.length) return { opsReport: "nothing" };
  await sendEmail(
    SITE.adminEmail,
    `Rendszerjelentés: ${paragraphs.length} tétel`,
    ["Szia Bálint! A weboldal napi ellenőrzése a következőket találta:", ...paragraphs],
    { href: `${publicEnv.NEXT_PUBLIC_TARSASAG_URL.replace(/\/$/, "")}/admin`, label: "Megnyitom az admint" },
    undefined,
    { category: "admin" },
  );
  const ids = report.notifications.map((n) => n.id);
  if (ids.length) await admin.rpc("mark_notifications_emailed", { p_ids: ids });
  return { opsReport: "sent" };
}
