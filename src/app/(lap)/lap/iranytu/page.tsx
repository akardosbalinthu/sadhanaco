import Link from "next/link";
import { PaperBox, SheetToolbar } from "@/components/sheet-toolbar";
import { decodeCompass, LEVEL_LABEL, PILLAR_BY_ID, scoreCompass } from "@/lib/lifestyle-compass";
import { verifyCode } from "@/lib/signed-code";

export const metadata = { title: "Életmód-iránytű: az első heted (nyomtatható lap) · Kardos Bálint" };

const DAYS = ["Hétfő", "Kedd", "Szerda", "Csütörtök", "Péntek", "Szombat", "Vasárnap"];

/** Egyoldalas lap: a hétnapos terv kipipálható négyzetekkel és a hat pillér első lépése (aláírt link, mint a részletes eredmény). */
export default async function CompassSheet({ searchParams }: { searchParams: Promise<{ k?: string; s?: string }> }) {
  const { k = "", s = "" } = await searchParams;
  const answers = verifyCode("lifestyle-compass", k, s) ? decodeCompass(k) : null;
  if (!answers) {
    return (
      <p className="leading-relaxed text-ink-soft">
        Ez a link nem érvényes. <Link href="/eletmod-iranytu" className="text-forest underline">Kitöltöm az iránytűt</Link>
      </p>
    );
  }
  const result = scoreCompass(answers);
  const weak = PILLAR_BY_ID[result.weakest];
  return (
    <main className="text-ink">
      <SheetToolbar back={`/eletmod-iranytu/eredmeny?k=${k}&s=${encodeURIComponent(s)}`} backLabel="Vissza a részletes eredményhez" />
      <header className="flex items-baseline justify-between gap-4 border-b-2 border-forest pb-2">
        <h1 className="font-serif text-2xl text-forest">Az első heted: {weak.name.toLowerCase()}</h1>
        <p className="text-xs text-ink-soft">Életmód-iránytű · akardosbalint.hu</p>
      </header>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        Naponta egy apró lépés. Ha megvan, pipáld ki. Ha egy nap kimarad, másnap folytasd onnan, ahol tartasz: a cél nem a tökéletes
        hét, hanem hogy megtaláld, mi működik nálad.
      </p>
      <ol className="mt-4 divide-y divide-line border-y border-line">
        {weak.week.map((d, i) => (
          <li key={d} className="flex items-start gap-3 py-2.5 text-[14px] leading-snug">
            <PaperBox />
            <span className="w-20 shrink-0 font-semibold text-forest">{DAYS[i]}</span>
            <span>{d}</span>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-xs text-ink-soft">Megjegyzés a hét végén: mi ment könnyen, mi nem?</p>
      <div className="mt-1 h-14 rounded border border-line" />

      <h2 className="mt-6 font-serif text-lg text-forest">A hat pillér, első lépéssel</h2>
      <div className="mt-2 grid grid-cols-2 gap-x-5 gap-y-3 text-[13px] leading-snug">
        {result.pillars.map((r) => {
          const p = PILLAR_BY_ID[r.id];
          return (
            <div key={r.id} className="border-l-2 border-gold/60 pl-3">
              <p className="font-semibold text-forest">
                {p.name} · {r.value.toLocaleString("hu-HU")} ({LEVEL_LABEL[r.level].toLowerCase()})
              </p>
              <p className="mt-0.5 text-ink-soft">{p.levels[r.level].start}</p>
            </div>
          );
        })}
      </div>
      <p className="mt-6 text-[11px] leading-relaxed text-ink-soft">
        Az Életmód-iránytű önfelmérés, nem orvosi vizsgálat, és nem helyettesíti az orvosi tanácsot. Négy hét múlva töltsd ki újra,
        és vesd össze az eredményt.
      </p>
    </main>
  );
}
