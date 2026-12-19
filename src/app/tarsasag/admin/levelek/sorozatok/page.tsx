import Link from "next/link";
import { requireAdmin, fmtDateTime } from "@/lib/admin";
import { tp } from "@/lib/site";
import { GildedCard } from "@/components/ornaments";
import { tagLabel } from "@/lib/arm/tags";
import { MAIN_SOS_V2 } from "@/lib/arm/sequences/main-sos";
import { SUB_SOS } from "@/lib/arm/sequences/sub-sos";
import { REENGAGE } from "@/lib/arm/sequences/reengage";
import { AFTER_EVENT, PROFILE_LETTER, UPAYA } from "@/lib/arm/sequences/journey";
import { ACTIVE_SOS_VERSION } from "@/lib/arm/engine";
import { Empty, Flash, H2, label, smallInput, smallPrimary, type SP } from "../../ui";
import { SubmitButton } from "../../submit-button";
import { startEventInvite, startProfiling } from "./actions";

type Overview = {
  list: { total: number; reachable: number; in_main: number; inactive: number; pending: number; v2: number };
  tags: { tag: string; n: number }[];
  sequences: { sequence: string; active: number; completed: number; stopped: number }[];
  sends: { sequence: string; step: number; sent: number; opened: number; clicked: number }[];
  clicks: { letter: string | null; link: string; n: number; suspect: number }[];
  conversions?: { sequence: string; enrolled: number; trening: number; est: number }[];
};

const SUBJECTS = new Map<string, string>([
  ...MAIN_SOS_V2.map((l, i) => [`sos2:${i + 1}`, l.subject] as [string, string]),
  ...Object.entries(SUB_SOS).flatMap(([k, ls]) => ls.map((l, i) => [`${k}:${i + 1}`, l.subject] as [string, string])),
  ...REENGAGE.map((l, i) => [`reengage:${i + 1}`, l.subject] as [string, string]),
  ...UPAYA.map((l, i) => [`upaya:${i + 1}`, l.subject] as [string, string]),
  ["profil:1", PROFILE_LETTER.subject],
]);
const subjectOf = (sequence: string, step: number) =>
  sequence.startsWith("utan:") ? `${AFTER_EVENT.nyilt_est.subject} / ${AFTER_EVENT.kepzes.subject}` : (SUBJECTS.get(`${sequence}:${step}`) ?? "");

const seqLabel = (s: string) =>
  s.startsWith("sub-")
    ? `Mellékszál: ${s.slice(4)}`
    : s.startsWith("triad:")
      ? "Esemény-triád"
      : s.startsWith("invite:")
        ? "Eseménybevezető"
        : s.startsWith("utan:")
          ? "Továbblépő levél esemény után"
          : s.startsWith("fo:")
            ? `Fő sorozat (${s.slice(3)}. változat)`
            : ({ reengage: "Újraaktiválás", upaya: "Upāya-sorozat", profil: "Érdeklődési kérdés" } as Record<string, string>)[s] ?? s;
const pct = (n: number, of: number) => (of ? `${Math.round((n / of) * 100)}%` : "–");

/** ARM 3.0 áttekintés: a központi lista, a tagek, a sorozatok és a kattintások (src/lib/arm). */
export default async function AdminSequencesPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const [ov, evRes, prof] = await Promise.all([
    supabase.rpc("arm_overview"),
    supabase
      .from("events")
      .select("id, title, kind, starts_at")
      .in("kind", ["nyilt_est", "kepzes"])
      .eq("is_published", true)
      .is("cancelled_at", null)
      .gt("starts_at", new Date(Date.now() + 4 * 86_400_000).toISOString())
      .order("starts_at"),
    supabase.rpc("arm_profiling_count"),
  ]);
  const o = (ov.data ?? null) as Overview | null;
  const events = evRes.data ?? [];

  return (
    <div>
      <Flash sp={sp} />
      <p className="text-sm">
        <Link href={tp("/admin/levelek")} className="text-forest underline">
          ← Levelek
        </Link>
      </p>
      <H2>Sorozatok és szegmentálás</H2>
      <p className="mt-2 max-w-2xl text-sm text-ink-soft">
        Egyetlen lista, a szegmentálás a viselkedésből jön: honnan iratkozott fel, mire kattintott a levelekben, mire jelentkezett
        gombbal. Címzettenként naponta legfeljebb egy levél megy, a fő sorozat alatt más sorozat nem küld. Új feliratkozók most a{" "}
        {ACTIVE_SOS_VERSION === 2 ? "2. (ARM 3.0 szerinti, 14 leveles)" : "1. (16 leveles A Jelenlét Alapjai)"} fő sorozatot kapják
        (`ARM_SOS_VERSION`).
      </p>
      {ov.error && <p className="mt-4 text-sm text-alert">Az áttekintés nem tölthető be: {ov.error.message}</p>}

      {o && (
        <>
          <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              ["A listán", o.list.total],
              ["Elérhető (hozzájárult, aktív)", o.list.reachable],
              ["Fő sorozatban", o.list.in_main],
              ["Inaktív", o.list.inactive],
              ["Megerősítésre vár", o.list.pending],
              ["2. változatú fő sorozat", o.list.v2],
            ].map(([k, v]) => (
              <div key={k as string} className="rounded-md border border-gold/40 p-3">
                <dt className={label}>{k}</dt>
                <dd className="mt-1 font-serif text-2xl text-forest">{v}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-10 font-serif text-xl text-forest">Tagek</h3>
          {o.tags.length === 0 ? (
            <Empty>Még nincs tag.</Empty>
          ) : (
            <ul className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
              {o.tags.map((t) => (
                <li key={t.tag} className="flex justify-between gap-4 border-b border-gold/20 py-1">
                  <span title={t.tag}>{tagLabel(t.tag)}</span>
                  <span className="tabular-nums">{t.n}</span>
                </li>
              ))}
            </ul>
          )}

          <h3 className="mt-10 font-serif text-xl text-forest">Sorozatok</h3>
          {o.sequences.length === 0 ? (
            <Empty>Még senki nincs sorozatban.</Empty>
          ) : (
            <table className="mt-3 w-full text-sm">
              <thead>
                <tr className="text-left text-ink-soft">
                  <th className="py-1">Sorozat</th>
                  <th>Fut</th>
                  <th>Befejezte</th>
                  <th>Leállt</th>
                </tr>
              </thead>
              <tbody>
                {o.sequences.map((s) => (
                  <tr key={s.sequence} className="border-t border-gold/20">
                    <td className="py-1" title={s.sequence}>
                      {seqLabel(s.sequence)}
                    </td>
                    <td>{s.active}</td>
                    <td>{s.completed}</td>
                    <td>{s.stopped}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <h3 className="mt-10 font-serif text-xl text-forest">Kiküldött sorozatlevelek</h3>
          {o.sends.length === 0 ? (
            <Empty>Még nem ment ki sorozatlevél.</Empty>
          ) : (
            <table className="mt-3 w-full text-sm">
              <thead>
                <tr className="text-left text-ink-soft">
                  <th className="py-1">Levél</th>
                  <th>Kiküldve</th>
                  <th>Megnyitás</th>
                  <th>Kattintás</th>
                </tr>
              </thead>
              <tbody>
                {o.sends.map((s) => (
                  <tr key={`${s.sequence}:${s.step}`} className="border-t border-gold/20">
                    <td className="py-1">
                      {seqLabel(s.sequence)} {s.step}. · <span className="text-ink-soft">{subjectOf(s.sequence, s.step)}</span>
                    </td>
                    <td>{s.sent}</td>
                    <td>{pct(s.opened, s.sent)}</td>
                    <td>{pct(s.clicked, s.sent)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <h3 className="mt-10 font-serif text-xl text-forest">Konverzió: fizetős jelentkezés a sorozat után</h3>
          <p className="mt-1 max-w-2xl text-xs text-ink-soft">
            Sorozatonként hány beiratkozott jelentkezett (és fizetett) Tréningre vagy Meditációs Estre a beiratkozás után 60 napon
            belül; a fő sorozatnál a megerősítéstől számítva. Ugyanaz a jelentkezés több sorozatnál is számíthat. Az Upāya Társaság
            csatlakozásait a Skool méri; arra a Skool-linkre kattintók száma utal.
          </p>
          {(o.conversions ?? []).length === 0 ? (
            <Empty>Még nincs adat.</Empty>
          ) : (
            <table className="mt-3 w-full text-sm">
              <thead>
                <tr className="text-left text-ink-soft">
                  <th className="py-1">Sorozat</th>
                  <th>Beiratkozott</th>
                  <th>Tréning</th>
                  <th>Meditációs Est</th>
                </tr>
              </thead>
              <tbody>
                {(o.conversions ?? []).map((c) => (
                  <tr key={c.sequence} className="border-t border-gold/20">
                    <td className="py-1" title={c.sequence}>
                      {seqLabel(c.sequence)}
                    </td>
                    <td>{c.enrolled}</td>
                    <td>
                      {c.trening} <span className="text-ink-soft">({pct(c.trening, c.enrolled)})</span>
                    </td>
                    <td>
                      {c.est} <span className="text-ink-soft">({pct(c.est, c.enrolled)})</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <h3 className="mt-10 font-serif text-xl text-forest">Kattintások a követett linkekre</h3>
          <p className="mt-1 text-xs text-ink-soft">A gyanús (valószínűleg a levelező biztonsági szkennerétől eredő) kattintás külön számolva, tag nem lesz belőle.</p>
          {o.clicks.length === 0 ? (
            <Empty>Még nincs kattintás.</Empty>
          ) : (
            <table className="mt-3 w-full text-sm">
              <thead>
                <tr className="text-left text-ink-soft">
                  <th className="py-1">Levél</th>
                  <th>Link</th>
                  <th>Kattintás</th>
                  <th>Gyanús</th>
                </tr>
              </thead>
              <tbody>
                {o.clicks.map((c) => (
                  <tr key={`${c.letter}:${c.link}`} className="border-t border-gold/20">
                    <td className="py-1">{c.letter ?? "–"}</td>
                    <td>{c.link}</td>
                    <td>{c.n}</td>
                    <td>{c.suspect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}

      <GildedCard className="mt-10">
        <h3 className="font-serif text-xl text-forest">Eseménybevezető indítása</h3>
        <p className="mt-2 text-sm text-ink-soft">
          Minden elérhető címzett kap egy rövid levelet az alkalomról, egy gombbal („küldd el a részleteket”). Aki megnyomja, a
          következő napokban három rövid levelet kap róla. Aki az elmúlt 12 hónapban már gombbal jelezte, hogy érdekli ez az
          alkalomtípus (például akkor, amikor éppen nem volt meghirdetett időpont), a kérdező levél helyett rögtön a három
          levelet kapja. Eseményenként egyszer indítható, legalább 4 nappal a kezdés előtt.
        </p>
        {events.length === 0 ? (
          <Empty>Nincs olyan meghirdetett alkalom, amely 4 napnál később kezdődik.</Empty>
        ) : (
          <form action={startEventInvite} className="mt-4 flex flex-wrap items-end gap-3">
            <label className="block">
              <span className={label}>Alkalom</span>
              <select name="event" required className={`${smallInput} mt-1`}>
                {events.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.kind === "kepzes" ? "Tréning" : "Meditációs Est"}: {e.title} · {fmtDateTime(e.starts_at)}
                  </option>
                ))}
              </select>
            </label>
            <SubmitButton className={smallPrimary}>Indítás</SubmitButton>
          </form>
        )}
      </GildedCard>

      <GildedCard className="mt-10">
        <h3 className="font-serif text-xl text-forest">Érdeklődési kérdés a régebbi feliratkozóknak</h3>
        <p className="mt-2 text-sm text-ink-soft">
          Egyetlen levél („{PROFILE_LETTER.subject}”) ugyanazzal az öt válasszal, mint a fő sorozat első levele. Azok kapják,
          akik a bevezetőt kérték, és még nincs érdeklődési tagjük (például az 1. változatú, 16 leveles bevezető feliratkozói). Aki
          választ, annak a következő napokban a témájához illő háromleveles mellékszál indul. Mindenki legfeljebb egyszer kapja.
        </p>
        <form action={startProfiling} className="mt-4 flex flex-wrap items-center gap-3">
          <span className="text-sm text-forest">Most {prof.data ?? 0} címzett kapná meg.</span>
          <SubmitButton className={smallPrimary}>Indítás</SubmitButton>
        </form>
      </GildedCard>
    </div>
  );
}
