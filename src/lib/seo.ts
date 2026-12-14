import type { Metadata } from "next";
import { resolvedSiteUrl } from "@/lib/site";
import { venueOf } from "@/lib/venues";

/**
 * Oldalankénti keresőoptimalizálási adatok (2026. december 7.): cím, leírás, canonical és megosztási adatok.
 * Az oldalszintű openGraph a gyökérét teljesen felülírja, ezért a közös mezőket (siteName, locale, type) itt adjuk meg.
 * A megosztási képet kifejezetten megadjuk: az oldalszintű openGraph mellől a gyökér fájlalapú képe (opengraph-image.png) kiesne.
 */
const SHARE_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Ősi jógikus gyakorlatok modern tudományos alapon. Légzés és meditáció a túlterhelt hétköznapokra: élő Tréning és Meditációs Est Budapesten, online közösség.",
};

/**
 * Az élő alkalmak saját megosztási képe (2026. december 12., audit), hogy a tréning és az est linkje ne a közösséget hirdesse.
 * A képeket a scripts/og-images.mjs állítja elő.
 */
export const TRAINING_SHARE_IMAGE = {
  url: "/og/trening.png",
  alt: "Egynapos élő Tréning Budapesten: egy nap a légzéssel és a meditációval, kis csoportban, előzetes tapasztalat nélkül is.",
};
export const EVENING_SHARE_IMAGE = {
  url: "/og/meditacios-est.png",
  alt: "Meditációs Est Budapesten: egy nyugodt este közös meditációval, minden hónapban más témával.",
};

export function pageMeta({
  title,
  description,
  path,
  shareTitle,
  shareDescription,
  noindex = false,
  image,
  article,
}: {
  title: string;
  description: string;
  /** Az oldal útvonala, például "/rolam". */
  path: string;
  /** Megosztáskor (Facebook, Messenger) megjelenő cím, ha eltér a böngészőcímtől. */
  shareTitle?: string;
  shareDescription?: string;
  noindex?: boolean;
  /** Saját megosztási kép (például a blogbejegyzés borítóképe); alapból a közös kép. */
  image?: { url: string; alt: string };
  /** Blogbejegyzésnél: a megosztási adatok cikként jelennek meg. */
  article?: { publishedTime: string; modifiedTime?: string };
}): Metadata {
  const url = absoluteUrl(path);
  const shareImage = image ? { url: image.url, width: 1200, height: 630, alt: image.alt } : SHARE_IMAGE;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...(article ? { type: "article" as const, publishedTime: article.publishedTime, modifiedTime: article.modifiedTime, authors: ["Kardos Bálint"] } : { type: "website" as const }),
      locale: "hu_HU",
      siteName: "Kardos Bálint · Upāya Társaság",
      url,
      title: shareTitle ?? title,
      description: shareDescription ?? description,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title: shareTitle ?? title, description: shareDescription ?? description, images: [shareImage.url] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/**
 * Keresőleírás egy adatmezőből (audit, 5. kör): 155 karakter fölött szóhatáron vágva, 110 karakter alatt egy rövid,
 * az oldal tartalmát jelző kiegészítéssel, ha az belefér a 160 karakterbe. Így a kivonat a találati listában is teljes.
 */
export function metaDescription(text: string, extra: string | string[]): string {
  const t = text.trim();
  if (t.length > 155) return `${t.slice(0, 152).replace(/\s+\S*$/, "")}…`;
  if (t.length < 110) {
    // A kiegészítések a hosszabbtól a rövidebb felé: az első, amely belefér a 160 karakterbe.
    for (const e of Array.isArray(extra) ? extra : [extra]) {
      const joined = `${t} ${e}`;
      if (joined.length <= 160) return joined;
    }
  }
  return t;
}

/** Teljes cím az élő webhelyen (canonical, strukturált adat). */
export function absoluteUrl(path: string): string {
  const base = resolvedSiteUrl().replace(/\/$/, "");
  return path === "/" ? `${base}/` : `${base}${path}`;
}

/** JSON-LD biztonságos beágyazása (a „<” jel kódolva, hogy ne zárhassa le a script elemet). */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

type OpenEvening = {
  id: string;
  title: string;
  description: string | null;
  starts_at: string;
  ends_at: string | null;
  is_online: boolean;
  location: string | null;
  donation_based: boolean;
  price_external_huf: number | null;
  registration_open: boolean;
  seats_left: number | null;
};

/** A helyszín strukturált adatként; ismert helyszínnél a megerősített utcacímmel (`src/lib/venues.ts`). */
function placeLd(location: string | null) {
  const text = location?.trim() || "Budapest";
  const venue = venueOf(text);
  const name = venue?.name ?? text.replace(/,\s*Budapest$/i, "");
  return {
    "@type": "Place",
    name,
    address: {
      "@type": "PostalAddress",
      ...(venue?.streetAddress ? { streetAddress: venue.streetAddress } : {}),
      ...(venue?.postalCode ? { postalCode: venue.postalCode } : {}),
      addressLocality: venue?.locality ?? "Budapest",
      addressCountry: "HU",
    },
  };
}

/**
 * Egy Meditációs Est vagy egynapos tréning strukturált adatként (Event), hogy a Google eseménytalálatai között is megjelenhessen.
 * Ha nincs megadva befejezés, az est 2, a tréning 8 órás (9:00 és 17:00 között).
 */
export function openEveningLd(e: OpenEvening, path = `/nyilt-estek/${e.id}`) {
  const url = absoluteUrl(path);
  const free = e.donation_based || e.price_external_huf === 0;
  const training = path.includes("/trening/");
  const endDate = e.ends_at ?? new Date(new Date(e.starts_at).getTime() + (training ? 8 : 2) * 3600_000).toISOString();
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    // Tréningnél mindig a gondozott leírás áll: az adatbázis leírása ott gyakorlati tudnivaló („Mit hozz magaddal?”), nem bemutatás (audit, 3. kör).
    description: training
      ? "Egynapos élő Tréning Budapesten: egy kíméletes légzés, egy kezdőbarát meditáció és egy vezetett mély pihenés, kis csoportban, előzetes tapasztalat nélkül."
      : e.description?.slice(0, 500) ||
        "Vezetett légzés- és figyelemgyakorlás kis csoportban, előzetes tapasztalat nélkül. Meditáció kezdőknek is.",
    startDate: e.starts_at,
    endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: e.is_online ? "https://schema.org/OnlineEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
    location: e.is_online ? { "@type": "VirtualLocation", url } : placeLd(e.location),
    image: [absoluteUrl(training ? TRAINING_SHARE_IMAGE.url : EVENING_SHARE_IMAGE.url)],
    url,
    inLanguage: "hu-HU",
    isAccessibleForFree: free,
    organizer: { "@type": "Person", name: "Kardos Bálint", url: absoluteUrl("/rolam") },
    performer: { "@type": "Person", name: "Kardos Bálint" },
    offers: {
      "@type": "Offer",
      url,
      price: free ? 0 : (e.price_external_huf ?? 0),
      priceCurrency: "HUF",
      availability:
        e.registration_open && (e.seats_left === null || e.seats_left > 0) ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
    },
  };
}

/** Gyakori kérdések strukturált adatként (FAQPage). */
export function faqLd(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

/**
 * Keresőbarát böngészőcím: az első jelölt, amely belefér a keresőtalálatok
 * megjelenítési hosszába (kb. 60 karakter, kb. 580 px); ha egyik sem fér bele, a legrövidebb (audit, 2026. december 12.; 60 karakter: 2026. december 14.).
 */
export function fitTitle(candidates: string[], max = 60): string {
  const list = candidates.filter(Boolean);
  return list.find((c) => c.length <= max) ?? list.reduce((a, b) => (b.length < a.length ? b : a));
}

/**
 * Egy adatlapnév két része: „Hegy (Tádászana)” → { base: "Hegy", paren: "Tádászana" }.
 * A címekben így nem kerül két zárójel egymás után (audit, 2026. december 12.).
 */
export function nameParts(name: string): { base: string; paren: string | null } {
  const m = name.match(/^(.*?)\s*\(([^()]+)\)$/);
  return m ? { base: m[1], paren: m[2] } : { base: name, paren: null };
}

/**
 * A nemzetközi név azon részei („ · ”-tal elválasztva), amelyek az eredeti megnevezésben még nem szerepelnek, ugyanígy elválasztva.
 * Az adatlapok cím alatti sorában így egy név sem jelenik meg kétszer (audit, 2026. december 14.); üres, ha minden rész ismétlés.
 */
export function extraNames(original: string, international: string): string {
  // Az ékezet számít: az IAST-alak (kapālabhāti) mellett az ékezet nélküli nemzetközi írásmód (Kapalabhati) megmarad.
  const norm = (t: string) => t.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const o = ` ${norm(original)} `;
  return international
    .split("·")
    .map((p) => p.trim())
    .filter((p) => p && !o.includes(` ${norm(p)} `))
    .join(" · ");
}
