/**
 * Egynapos élő képzések (2026. december 10., Bálint döntése): a Társaság szakaszainak tananyaga élőben,
 * egy nap alatt is elvégezhető; a közös gyakorlás és az integrációs program helye a Skool.
 * Amíg az időbeosztás, a díj és a jelentkezés módja nincs eldöntve, az oldal csak a dátumot és a helyszínt
 * mutatja, és levélben lehet érdeklődni (`time`, `priceHuf` és `registrationUrl` üres).
 */
export type Training = {
  id: string;
  /** A szakasz neve, pl. „Jelenlét”. */
  stage: string;
  /** A nap, Budapest-idő szerint (ÉÉÉÉ-HH-NN). */
  date: string;
  weekday: string;
  location: string;
  /** Pl. „9:30 és 17:00 között”; üresen „hamarosan”. */
  time?: string;
  priceHuf?: number;
  registrationUrl?: string;
};

export const TRAININGS: Training[] = [
  {
    id: "jelenlet-2027-01-30",
    stage: "Jelenlét",
    date: "2027-01-30",
    weekday: "szombat",
    location: "Udgama ECO Központ, Budapest",
  },
];

const MONTHS = ["január", "február", "március", "április", "május", "június", "július", "augusztus", "szeptember", "október", "november", "december"];

/** „2027. január 30., szombat” */
export function trainingDate(t: Training): string {
  const [y, m, d] = t.date.split("-").map(Number);
  return `${y}. ${MONTHS[m - 1]} ${d}., ${t.weekday}`;
}

/** A még előttünk álló képzések (a nap végéig látszanak), időrendben. */
export function upcomingTrainings(now = new Date()): Training[] {
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Budapest" }).format(now);
  return TRAININGS.filter((t) => t.date >= today).sort((a, b) => a.date.localeCompare(b.date));
}
