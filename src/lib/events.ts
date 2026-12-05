/** Események: árkatalógus-kódok és hibaüzenetek (közös a felülethez és a webhookhoz). */

type Kind = "nyilt_est" | "gyakorlonap" | "elvonulas" | "online_meditacio" | "qa_elo" | "tura";
type Tier = "none" | "tarsasagi" | "belso_kor";

/** A számlázandó tétel kódja az esemény típusa és a foglaláskori tagsági szint szerint. */
export function eventPriceCode(kind: Kind, tier: Tier | null): string | null {
  const t = tier === "belso_kor" ? "belso_kor" : "tarsasagi";
  if (kind === "nyilt_est") return `nyilt_est_${t}`;
  if (kind === "gyakorlonap") return `gyakorlonap_${t}`;
  if (kind === "elvonulas") return "elvonulas";
  return null;
}

