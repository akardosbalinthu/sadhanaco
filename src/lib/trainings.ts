import "server-only";
import { createPublicClient } from "@/lib/supabase/public";

/**
 * Egynapos élő képzések (2026. december 10., Bálint döntése): az Upāya Társaság egy-egy szakaszának tananyaga
 * élőben, egyetlen nap alatt, kis csoportban. Az első: Upāya Jelenlét modul, 2027. január 30., szombat,
 * 9:00–18:00, Udgama ECO Központ, Budapest, 39 960 Ft / fő, jelentkezés a weboldalon, bankkártyás fizetéssel.
 *
 * Az időpont, a helyszín, a díj és a létszám az adatbázisban van (events, kind = 'kepzes'; admin: Élő események),
 * a jelentkezés és a fizetés ugyanúgy működik, mint a Nyílt Esteknél. Ez a fájl a szöveges tartalmat adja,
 * és tartalékként a meghirdetett képzést arra az esetre, ha az adatbázis éppen nem érhető el.
 */

export { TRAINING_SCHEDULE, trainingPath } from "@/lib/training-path";

/** Miért érdemes élőben, egy nap alatt elvégezni. */
export const TRAINING_BENEFITS = [
  {
    title: "Egy nap alatt megtanulod",
    text: "A Jelenlét teljes anyagát egyetlen napon, összefüggően végigvesszük. Este úgy mész haza, hogy tudod, mit és hogyan gyakorolj, és miért működik.",
  },
  {
    title: "Személyesen, velem",
    text: "Egy teremben ülünk, kis csoportban. Látlak, ismerlek, és a kérdéseidre a saját helyzetedre szabott választ kapsz.",
  },
  {
    title: "Látom, hogyan lélegzel",
    text: "A légzést és a testtartást videón nehéz ellenőrizni. Élőben észreveszem, ha valami nem úgy megy, ahogy kellene, és ott helyben segítek.",
  },
  {
    title: "Kérdezhetsz, amikor felmerül",
    text: "A kérdések gyakorlás közben jönnek. Azonnal választ kapsz, és nem bizonytalanul gyakorolsz tovább.",
  },
  {
    title: "Egy teljes nap elmélyülés",
    text: "Telefon és teendők nélkül a figyelmed eljut olyan mélységig, amit rövid, napi alkalmakkal hetek alatt sem mindig érsz el.",
  },
  {
    title: "Akikkel együtt indulsz",
    text: "A csoport megtart. Olyan emberekkel gyakorolsz, akik ugyanazt az utat kezdik, és a nap végére már ismeritek egymást.",
  },
] as const;

/** Mit kapsz ezen a napon (a gyakorlatok nevét a nyilvános felületen nem soroljuk fel). */
export const TRAINING_INCLUDES = [
  "A légzés, a figyelem és a testérzékelés alapjait, gyakorlatban és érthető magyarázattal.",
  "Azt, mi történik a testedben stressz alatt, és hogyan segít a légzés visszaváltani nyugalomba.",
  "Rövid napi gyakorlásokat, amelyeket másnap reggeltől otthon is magad végzel.",
  "Személyes visszajelzést a légzésedről és a testtartásodról.",
  "Egy egyszerű tervet arra, hogyan építsd be a gyakorlást a hétköznapjaidba.",
] as const;

/** A nap felépítése, nagy vonalakban. */
export const TRAINING_FLOW = [
  { title: "Délelőtt: az alapok", text: "Megérkezünk, ráhangolódunk, és megismered, hogyan működik a légzésed és a figyelmed. Sok gyakorlással, rövid magyarázatokkal." },
  { title: "Ebédszünet", text: "Egy hosszabb szünet, amikor kimozdulhatsz, ehetsz, és hagyhatod leülepedni a délelőttöt." },
  { title: "Délután: elmélyülés", text: "Hosszabb vezetett gyakorlások, a testérzékelés finomítása, és sok idő a kérdésekre." },
  { title: "Zárás: hazavihető gyakorlás", text: "Összerakjuk a saját napi gyakorlásodat, hogy holnap reggel már tudd, hogyan kezdj hozzá." },
] as const;

export type TrainingItem = {
  /** Az adatbázisbeli esemény azonosítója; tartalék adatnál null (ilyenkor nincs online jelentkezés). */
  id: string | null;
  title: string;
  description: string | null;
  location: string | null;
  is_online: boolean;
  starts_at: string;
  ends_at: string | null;
  price_external_huf: number | null;
  registration_open: boolean;
  seats_left: number | null;
  donation_based: boolean;
};

/** Tartalék, ha az adatbázis nem érhető el. */
const FALLBACK: TrainingItem[] = [
  {
    id: null,
    title: "Upāya Jelenlét modul",
    description: null,
    location: "Udgama ECO Központ, Budapest",
    is_online: false,
    starts_at: "2027-01-30T09:00:00+01:00",
    ends_at: "2027-01-30T18:00:00+01:00",
    price_external_huf: 39960,
    registration_open: false,
    seats_left: null,
    donation_based: false,
  },
];

/** A meghirdetett, még előttünk álló képzések időrendben (hiba esetén a tartalék lista). */
export async function loadTrainings(): Promise<TrainingItem[]> {
  try {
    const { data, error } = await createPublicClient().rpc("public_trainings");
    if (error) throw error;
    return data ?? [];
  } catch {
    return FALLBACK.filter((t) => new Date(t.ends_at ?? t.starts_at) > new Date());
  }
}

/** Egy képzés az azonosítója alapján (csak az adatbázisból, mert a jelentkezéshez az kell). */
export async function loadTraining(id: string): Promise<TrainingItem | null> {
  const { data } = await createPublicClient().rpc("public_trainings");
  return (data ?? []).find((t) => t.id === id) ?? null;
}
