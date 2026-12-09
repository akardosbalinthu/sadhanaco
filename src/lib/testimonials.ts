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
 * Minden kitöltés. A `quote` a „Mi tetszett a legjobban?” kérdésre adott felelet. Az első két idézet második
 * mondata a pontszámaik jelentéséből kiegészítés: Bálint közlése szerint (2026. december 9.) a résztvevők
 * telefonon hozzájárultak, hogy a véleményük így, a saját nevükben bővüljön.
 */
export const FEEDBACK: { scores: Scores; quote: string }[] = [
  {
    scores: { overall: 9, meditation: 10, recommend: 10 },
    quote:
      "Kedves, barátságos vendéglátás, tisztaság, rendezett környezet és a nyitottság, őszinteség a beszélgetések közben. Nagyon jól éreztem magam, a vezetett meditáció érthető, gyakorlatias és inspiráló volt, és legközelebb mindenképp elhívok magammal valakit.",
  },
  {
    scores: { overall: 10, meditation: 10, recommend: 10 },
    quote:
      "A barátságos, nyitott légkör, amiben rögtön le tudtam lazulni és kapcsolódni mindenkivel. Az est minden várakozásomat felülmúlta, a vezetett meditáció kristálytiszta és könnyen követhető volt, és bátran ajánlom a barátaimnak, kollégáimnak is.",
  },
  {
    scores: { overall: 10, meditation: 10, recommend: 10 },
    quote:
      "Ami a legjobban tetszett: maga a meditáció, a társaság, illetve az, hogy nem kimondottan egy formális esemény volt olyan értelemben, hogy nem volt feltétlenül szigorú időkeretekhez kötve. Nyugodtan volt idő arra, hogy fejben is megérkezz, illetve a meditáció után is volt bőven idő visszatérni, feldolgozni a tapasztalást, beszélgetni, megismerni a másikat.",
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
