import "server-only";
import { createPublicClient } from "@/lib/supabase/public";

/**
 * Egynapos élő tréning (2026. december 10., Bálint döntése): „Bevezetés a Jelenlétbe”, 9:00 és 17:00 között,
 * 29 960 Ft / fő, jelentkezés a weboldalon, bankkártyás fizetéssel. Bevezető nap, amelynek anyaga nem ütközik
 * az Upāya Társaság (Skool) tananyagával: a Társaság szakaszai erre építenek, de a tréning önmagában is kerek.
 * Cégeknek is megtartható (ajánlatkérés: business_inquiries, formats = treningnap).
 *
 * Az időpont, a helyszín, a díj és a létszám az adatbázisban van (events, kind = 'kepzes'; admin: Élő események),
 * a jelentkezés és a fizetés ugyanúgy működik, mint a Nyílt Esteknél. Ez a fájl a szöveges tartalmat adja,
 * és tartalékként a meghirdetett tréninget arra az esetre, ha az adatbázis éppen nem érhető el.
 * A gyakorlatok nevét a nyilvános felületen nem soroljuk fel.
 */

export { TRAINING_GUARANTEE, TRAINING_GUARANTEE_DAYS, TRAINING_PRICE_HUF, TRAINING_SCHEDULE, trainingPath } from "@/lib/training-path";

/** Miért érdemes eljönni (a tréning oldalán és az Élő események oldalon). */
export const TRAINING_BENEFITS = [
  {
    title: "Egy nap, amely után érted magad",
    text: "Megérted, mi történik a testedben feszültség alatt, és miért a légzés és a figyelem a legközvetlenebb út vissza a nyugalomba.",
  },
  {
    title: "Személyesen, velem",
    text: "Egy teremben ülünk, kis csoportban. Látom, hogyan lélegzel és hogyan ülsz, ott helyben segítek, és minden kérdésedre azonnal választ kapsz.",
  },
  {
    title: "Azonnal használható eszközök",
    text: "Rövid, néhány perces gyakorlásokat viszel haza, amelyeket másnap reggeltől használhatsz: munka közben, egy nehéz beszélgetés előtt, elalvás előtt.",
  },
  {
    title: "Egy teljes nap elmélyülés",
    text: "Telefon és teendők nélkül a figyelmed eljut olyan mélységig, amit otthon, rövid alkalmakkal nehéz elérni.",
  },
  {
    title: "Nem kell hozzá tapasztalat",
    text: "Ha még sosem meditáltál, éppen jó helyen vagy. Ha már gyakorolsz, rendbe teheted és megerősítheted az alapokat.",
  },
  {
    title: "Akikkel együtt gyakorolsz",
    text: "A csoport megtart. A nap végére olyan emberekkel ismerkedsz meg, akik ugyanazt keresik, mint te.",
  },
] as const;

/** Mit viszel haza ezen a napon. */
export const TRAINING_INCLUDES = [
  "Érthető képet arról, hogyan kapcsolódik össze a stressz, a légzés és a figyelem.",
  "Azt, hogyan veszed észre a feszültség korai jeleit a testedben, mielőtt elhatalmasodnak.",
  "Egy kényelmes, fenntartható ülést, amelyben nyugodtan tudsz gyakorolni.",
  "Rövid, hétköznapi eszközöket reggelre, nehéz helyzetekre és estére.",
  "Személyes visszajelzést a légzésedről és a testtartásodról.",
  "Egy egyszerű tervet az első hetekre, hogy a gyakorlás otthon is megmaradjon.",
] as const;

/** A nap felépítése, nagy vonalakban. */
export const TRAINING_FLOW = [
  { title: "Megérkezés", text: "Ráhangolódunk, és megnézzük, honnan indulsz: hogyan lélegzel, hová megy a figyelmed, hol tartod a feszültséget." },
  { title: "Az alapok", text: "Mi zajlik a testedben stressz alatt, és hogyan vált vissza nyugalomba. Rövid magyarázatok, sok közös gyakorlás." },
  { title: "Ebédszünet", text: "Egy hosszabb szünet, amikor kimozdulhatsz, ehetsz, és hagyhatod leülepedni a délelőttöt." },
  { title: "Elmélyülés", text: "Hosszabb vezetett gyakorlások, a testérzékelés finomítása, és sok idő a kérdésekre." },
  { title: "Hazavihető gyakorlás", text: "Összerakjuk a saját rövid napi gyakorlásodat, hogy holnap reggel már tudd, hogyan kezdj hozzá." },
] as const;

/** A céges változat (ugyanaz a nap, csapatra szabva). */
export const TRAINING_FOR_COMPANIES = [
  { title: "A ti helyszíneteken vagy külső helyen", text: "Megtartom az irodátokban, egy csendes külső helyszínen, igény szerint online is." },
  { title: "A csapatotokra szabva", text: "A példák és a hétköznapi eszközök a ti munkátokhoz igazodnak: értekezletek, határidők, ügyfélhelyzetek." },
  { title: "Kis csoportban", text: "Legfeljebb 15 fővel, hogy mindenkire jusson figyelem. Nagyobb csapatnál több csoportot tartok." },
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
    title: "Bevezetés a Jelenlétbe",
    description: null,
    location: "Udgama ECO Központ, Budapest",
    is_online: false,
    starts_at: "2027-01-30T09:00:00+01:00",
    ends_at: "2027-01-30T17:00:00+01:00",
    price_external_huf: 29960,
    registration_open: false,
    seats_left: null,
    donation_based: false,
  },
];

/** A meghirdetett, még előttünk álló tréningek időrendben (hiba esetén a tartalék lista). */
export async function loadTrainings(): Promise<TrainingItem[]> {
  try {
    const { data, error } = await createPublicClient().rpc("public_trainings");
    if (error) throw error;
    return data ?? [];
  } catch {
    return FALLBACK.filter((t) => new Date(t.ends_at ?? t.starts_at) > new Date());
  }
}

/** Egy tréning az azonosítója alapján (csak az adatbázisból, mert a jelentkezéshez az kell). */
export async function loadTraining(id: string): Promise<TrainingItem | null> {
  const { data } = await createPublicClient().rpc("public_trainings");
  return (data ?? []).find((t) => t.id === id) ?? null;
}
