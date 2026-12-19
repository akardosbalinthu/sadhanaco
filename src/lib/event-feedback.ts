import "server-only";
import { resolvedSiteUrl } from "@/lib/site";
import { signCode, verifyCode } from "@/lib/signed-code";

/**
 * Résztvevői visszajelzés a Meditációs Est és a Tréning után (2026. december 19., Bálint kérése). A másnapi
 * köszönőlevélben egy egyedi link (/visszajelzes/<jelentkezés>.<aláírás>) a weboldal űrlapjára visz; a válaszok a saját
 * adatbázisba érkeznek (event_feedback). Az idézhetőség külön, nem kötelező hozzájárulás (névtelenül vagy keresztnévvel).
 * A kérdések a korábbi „Villám-visszajelzés” űrlapot követik (src/lib/testimonials.ts), így az eredmények összevethetők.
 */

const SCOPE = "event-feedback";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export type FeedbackKind = "nyilt_est" | "kepzes";

export function feedbackToken(registrationId: string): string {
  const id = registrationId.toLowerCase();
  return `${id}.${signCode(SCOPE, id)}`;
}

export function feedbackUrl(registrationId: string): string {
  return `${resolvedSiteUrl().replace(/\/$/, "")}/visszajelzes/${feedbackToken(registrationId)}`;
}

/** A jelentkezés azonosítója, ha az aláírás érvényes; különben null. */
export function verifyFeedbackToken(token: string): string | null {
  const [id, sig] = decodeURIComponent(token).split(".");
  if (!id || !sig || !UUID_RE.test(id)) return null;
  return verifyCode(SCOPE, id, sig) ? id : null;
}

export const SCORE_KEYS = ["overall", "practice", "recommend"] as const;
export type ScoreKey = (typeof SCORE_KEYS)[number];

/** A kérdések eseményfajtánként (a skálavégek felirata a korábbi űrlapé). */
export function feedbackQuestions(kind: FeedbackKind) {
  const training = kind === "kepzes";
  return {
    scores: [
      {
        key: "overall" as const,
        question: training ? "Mennyire érezted jól magad összességében a Tréningen?" : "Mennyire érezted jól magad összességében az eseményen?",
        low: "Egyáltalán nem",
        high: "Remek volt, minden várakozásomat felülmúlta",
      },
      {
        key: "practice" as const,
        question: "Mennyire találtad hasznosnak és érthetőnek a vezetett gyakorlást?",
        low: "Nehezen tudtam követni",
        high: "Gyakorlatias, inspiráló és kristálytiszta volt",
      },
      {
        key: "recommend" as const,
        question: training
          ? "Mennyire ajánlanád a következő Tréninget egy barátodnak vagy kollégádnak?"
          : "Mennyire ajánlanád a következő Meditációs Estünket egy barátodnak vagy kollégádnak?",
        low: "Nem ajánlanám",
        high: "Mindenképp elhívnám magammal legközelebb",
      },
    ],
    liked: training ? "Mi tetszett a legjobban a nap folyamán?" : "Mi tetszett a legjobban az este folyamán?",
    improve: "Min változtatnál legközelebb, hogy még jobb legyen?",
  };
}

export const TESTIMONIAL_OPTIONS = [
  { value: "nem", label: "Nem, a válaszaim csak neked szólnak" },
  { value: "nevtelen", label: "Igen, névtelenül idézheted" },
  { value: "keresztnev", label: "Igen, a keresztnevemmel idézheted" },
] as const;
export type TestimonialChoice = (typeof TESTIMONIAL_OPTIONS)[number]["value"];

/** A hozzájárulás szövege az űrlapon (az adatkezelési tájékoztató #visszajelzes sorával összhangban). */
export const TESTIMONIAL_NOTE =
  "Ha igennel válaszolsz, a szöveges válaszaidat és a pontszámaidat szó szerint, változtatás nélkül idézhetem a weboldalamon és a leveleimben. A hozzájárulásodat bármikor visszavonhatod egy e-maillel, és akkor az idézetet leveszem.";
