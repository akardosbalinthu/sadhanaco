import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { EncyclopediaFeedback } from "@/components/encyclopedia-feedback";
import { absoluteUrl, jsonLd, pageMeta } from "@/lib/seo";
import { dailyPools } from "@/lib/daily-pools";
import { DailyMix } from "./daily-mix";

/** Állapot szerinti napi összeállítás (Tudástár, 2026. december 13.). */
export const metadata = pageMeta({
  title: "Napi összeállítás: mozgás, légzés és meditáció mára",
  description:
    "Válaszd ki, hogy vagy, és kapsz egy reggeli vagy esti javaslatot: ászanasorozatot, légzéstechnikát és meditációt, kezdőknek való adatlapokból.",
  path: "/tudastar/napi-osszeallitas",
});

export default function DailyMixPage() {
  return (
    <main className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Napi összeállítás",
            url: absoluteUrl("/tudastar/napi-osszeallitas"),
            applicationCategory: "HealthApplication",
            operatingSystem: "Web",
            inLanguage: "hu-HU",
            isAccessibleForFree: true,
          }),
        }}
      />
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Napi összeállítás">
        <p>
          Válaszd ki, hogy vagy most, és a Tudástárból kapsz egy egyszerű összeállítást mára: egy ászanasorozatot, egy
          légzéstechnikát és egy meditációt, ha szeretnéd, egy mantrát is.
        </p>
        <p>
          Csak kezdőknek is való, általános óvatossági szintű adatlapok közül választok. Nem kell regisztrálni, és semmit nem
          tárolok: a javaslat a mai dátumból számolódik, ezért ma egész nap ugyanaz.
        </p>
      </PageHeader>

      <DailyMix pools={dailyPools()} />

      <p className="mt-14 max-w-3xl text-sm leading-relaxed text-ink-soft">
        Az összeállítás ismeretterjesztő jellegű, nem orvosi tanács. Ha egészségi panaszod van, a gyakorlás előtt beszélj
        orvosoddal. Ha nem tudod, hol kezdj, a{" "}
        <Link prefetch={false} href="/tudastar" className={linkClass}>
          Tudástár
        </Link>{" "}
        „Hol kezdjem?” kérdései is segítenek.
      </p>
      <EncyclopediaFeedback collection="Napi összeállítás" />
    </main>
  );
}
