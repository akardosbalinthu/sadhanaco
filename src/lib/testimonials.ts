/**
 * Valódi résztvevői visszajelzések (2026. december 9., Bálint átadta): a Nyílt Meditációs Est névtelen,
 * „Villám-visszajelzés” űrlapjának kitöltései. A pontszámok és az idézetek szó szerint az űrlapból valók;
 * kitalált vagy szerkesztett vélemény nem kerülhet ide (ARCULAT.md, hangnem.md).
 */

/**
 * Az űrlap három pontozós kérdése (1-10), a 10-es skálavég eredeti feliratával (`top`) és a 10 pont
 * közérthető jelentésével (`meaning`, Bálint kérése, 2026. december 9.; a skálavég feliratából és a kérdésből).
 */
export const FEEDBACK_QUESTIONS = [
  {
    key: "overall",
    label: "Összbenyomás",
    question: "Mennyire érezted jól magad összességében az eseményen?",
    top: "Remek volt, minden várakozásomat felülmúlta",
    meaning: "jól érezte magát, az est minden várakozását felülmúlta",
  },
  {
    key: "meditation",
    label: "Vezetett meditáció",
    question: "Mennyire találtad hasznosnak és érthetőnek a vezetett meditációt?",
    top: "Gyakorlatias, inspiráló és kristálytiszta volt",
    meaning: "a meditáció érthető, követhető, gyakorlatias, inspiráló és kristálytiszta volt",
  },
  {
    key: "recommend",
    label: "Ajánlás",
    question: "Mennyire ajánlanád a következő Nyílt Estünket egy barátodnak vagy kollégádnak?",
    top: "Mindenképp elhívnám magammal legközelebb",
    meaning: "ajánlaná másnak, és legközelebb mindenképp elhívna magával valakit",
  },
] as const;

type Scores = Record<(typeof FEEDBACK_QUESTIONS)[number]["key"], number>;

/**
 * Minden kitöltés. A `quote` szó szerint a „Mi tetszett a legjobban?” kérdésre adott felelet.
 * A `summary` nem a résztvevő szava: a pontszámaiból és a skála feliratából fogalmazott összefoglaló
 * (Bálint kérése, 2026. december 9.), ezért idézőjel nélkül, külön sorban, „Pontszámai alapján” bevezetéssel jelenik meg.
 */
export const FEEDBACK: { scores: Scores; quote: string; summary?: string }[] = [
  {
    scores: { overall: 9, meditation: 10, recommend: 10 },
    quote: "Kedves, barátságos vendéglátás, tisztaság, rendezett környezet és a nyitottság, őszinteség a beszélgetések közben.",
    summary:
      "jól érezte magát az esten, a vezetett meditációt érthetőnek, gyakorlatiasnak és inspirálónak találta, és legközelebb mindenképp elhívna magával valakit.",
  },
  {
    scores: { overall: 10, meditation: 10, recommend: 10 },
    quote: "A barátságos, nyitott légkör, amiben rögtön le tudtam lazulni és kapcsolódni mindenkivel.",
    summary:
      "az est minden várakozását felülmúlta, a vezetett meditáció kristálytiszta és könnyen követhető volt számára, és bátran ajánlaná a barátainak, kollégáinak is.",
  },
  {
    scores: { overall: 10, meditation: 10, recommend: 10 },
    quote:
      "Maga a meditáció, a társaság, illetve az, hogy nem kimondottan egy formális esemény volt olyan értelemben, hogy nem volt feltétlenül szigorú időkeretekhez kötve. Nyugodtan volt idő arra, hogy fejben is megérkezz, illetve a meditáció után is volt bőven idő visszatérni, feldolgozni a tapasztalást, beszélgetni, megismerni a másikat.",
  },
];

const all = FEEDBACK.flatMap((f) => Object.values(f.scores));
const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** Összesített átlag (minden kérdés, minden kitöltés), 1-10-es pontszámként; a kijelzés két tizedesre kerekít. */
export const FEEDBACK_SUMMARY = {
  count: FEEDBACK.length,
  average: avg(all),
  perQuestion: FEEDBACK_QUESTIONS.map((q) => ({ ...q, average: avg(FEEDBACK.map((f) => f.scores[q.key])) })),
};

/** Magyar tizedesvesszős formázás két tizedesre: 9.8888 → „9,89”, 10 → „10”. */
export function fmtScore(n: number): string {
  const r = Math.round(n * 100) / 100;
  return Number.isInteger(r) ? String(r) : r.toFixed(2).replace(".", ",");
}
