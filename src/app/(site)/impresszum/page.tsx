import { LEGAL, SITE } from "@/lib/site";
import { CompassDivider, GildedCard, PageHeader } from "@/components/ornaments";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Impresszum · Kardos Bálint",
  description: "A weboldal üzemeltetőjének adatai: Kardos Bálint egyéni vállalkozó, elérhetőség, nyilvántartási szám, adószám és tárhelyszolgáltató.",
  path: "/impresszum",
});

/** A jogi adatok forrása: LEGAL (src/lib/site.ts). */
export default function ImprintPage() {
  const rows: [string, string][] = [
    ["Szolgáltató", `${LEGAL.fullName} (${LEGAL.name})`],
    ["Adózás", "KATA, alanyi adómentes (AAM)"],
    ["Székhely", LEGAL.address],
    ["Nyilvántartási szám", LEGAL.registrationNumber],
    ["Adószám", LEGAL.taxNumber],
    ["E-mail", SITE.email],
    ["Tárhelyszolgáltató", LEGAL.host],
  ];
  return (
    <main className="py-16">
      <PageHeader eyebrow="Jogi adatok" title="Impresszum" />
      <CompassDivider className="my-12" />
      <GildedCard className="max-w-xl">
        <dl className="grid gap-x-8 text-sm sm:grid-cols-[auto_1fr] sm:gap-y-3">
          {rows.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-xs uppercase tracking-[0.12em] text-ink-soft sm:text-sm sm:normal-case sm:tracking-normal">{k}</dt>
              <dd className="mb-4 mt-0.5 break-words text-ink sm:m-0">{v}</dd>
            </div>
          ))}
        </dl>
      </GildedCard>
    </main>
  );
}
