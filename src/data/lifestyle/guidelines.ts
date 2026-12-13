import type { PillarId } from "@/types/lifestyle";

/**
 * Hivatalos ajánlások egy táblázatban (Tudástár, 2026. december 13.): nemzetközi és hazai szakmai szervezetek
 * számszerű ajánlásai, forrással és évszámmal. Csak a forrásban szereplő állítás kerülhet ide, értelmezés nélkül.
 */
export type Guideline = {
  pillar: PillarId;
  /** Kinek szól (például „Felnőttek”, „5–17 évesek”). Gondolatjel helyett kötőjel: 5-17. */
  audience: string;
  text: string;
  /** A kiadó szervezet és a dokumentum. */
  source: string;
  year: number;
  url?: string;
};

export const GUIDELINES_CHECKED = "2026-12-13";

const WHO_PA = "https://www.who.int/publications/i/item/9789240015128";
const WHO_DIET = "https://www.who.int/news-room/fact-sheets/detail/healthy-diet";
const OKOSTANYER = "https://mdosz.hu/hun/wp-content/uploads/2022/08/mdosz-taplalkozasi-akademia-hirlevel-2022-8-a-megujult-felnott-okosttanyer.pdf";

export const GUIDELINES: Guideline[] = [
  // Táplálkozás
  { pillar: "taplalkozas", audience: "Felnőttek", text: "Naponta legalább 400 gramm zöldség és gyümölcs, a burgonyafélék nélkül.", source: "WHO: Healthy diet, tájékoztató", year: 2020, url: WHO_DIET },
  { pillar: "taplalkozas", audience: "Felnőttek (Magyarország)", text: "Naponta kb. 500 gramm, 5 adag zöldség és gyümölcs: 3-4 adag zöldség és 1-2 adag gyümölcs. A burgonya nem számít bele.", source: "MDOSZ: a megújult felnőtt Okostányér", year: 2022, url: OKOSTANYER },
  { pillar: "taplalkozas", audience: "Felnőttek és gyerekek", text: "A hozzáadott cukor legfeljebb a napi energiabevitel 10 százaléka; 5 százalék alatt további előnyök várhatók.", source: "WHO: Sugars intake for adults and children, irányelv", year: 2015, url: "https://www.who.int/publications/i/item/9789241549028" },
  { pillar: "taplalkozas", audience: "Felnőttek", text: "Napi 5 grammnál kevesebb só (kb. egy lapos teáskanálnyi).", source: "WHO: Healthy diet, tájékoztató", year: 2020, url: WHO_DIET },
  { pillar: "taplalkozas", audience: "Felnőttek", text: "Naponta legalább 25 gramm természetes élelmi rost.", source: "WHO: Carbohydrate intake for adults and children, irányelv", year: 2023, url: "https://www.who.int/publications/i/item/9789240073593" },
  { pillar: "taplalkozas", audience: "Egészséges felnőttek", text: "Napi legfeljebb 400 mg koffein nem jelent egészségi aggályt; egyszerre legfeljebb 200 mg.", source: "EFSA: tudományos vélemény a koffein biztonságosságáról", year: 2015, url: "https://doi.org/10.2903/j.efsa.2015.4102" },
  { pillar: "taplalkozas", audience: "Várandósok és szoptatók", text: "Napi legfeljebb 200 mg koffein.", source: "EFSA: tudományos vélemény a koffein biztonságosságáról", year: 2015, url: "https://doi.org/10.2903/j.efsa.2015.4102" },

  // Mozgás
  { pillar: "mozgas", audience: "18-64 évesek", text: "Hetente 150-300 perc közepes vagy 75-150 perc erős intenzitású mozgás, vagy a kettő megfelelő keveréke.", source: "WHO: Irányelvek a fizikai aktivitásról és az ülő életmódról", year: 2020, url: WHO_PA },
  { pillar: "mozgas", audience: "18-64 évesek", text: "Hetente legalább két nap izomerősítő mozgás, amely minden nagy izomcsoportot megdolgoztat.", source: "WHO: Irányelvek a fizikai aktivitásról és az ülő életmódról", year: 2020, url: WHO_PA },
  { pillar: "mozgas", audience: "65 év felettiek", text: "A fentiek mellett hetente legalább három nap változatos, egyensúlyt és erőt fejlesztő mozgás, az elesések megelőzésére.", source: "WHO: Irányelvek a fizikai aktivitásról és az ülő életmódról", year: 2020, url: WHO_PA },
  { pillar: "mozgas", audience: "5-17 évesek", text: "Naponta átlagosan legalább 60 perc közepes vagy erős intenzitású, főként aerob mozgás; hetente legalább három nap erős intenzitású és csontot, izmot erősítő mozgás.", source: "WHO: Irányelvek a fizikai aktivitásról és az ülő életmódról", year: 2020, url: WHO_PA },
  { pillar: "mozgas", audience: "Várandósok és szülés után", text: "Ellenjavallat hiányában hetente legalább 150 perc közepes intenzitású aerob mozgás, izomerősítéssel és nyújtással kiegészítve.", source: "WHO: Irányelvek a fizikai aktivitásról és az ülő életmódról", year: 2020, url: WHO_PA },
  { pillar: "mozgas", audience: "Minden korosztály", text: "Az ülés idejét érdemes csökkenteni, és bármilyen, akár könnyű mozgással felváltani; az ajánlottnál több mozgás segít mérsékelni a sok ülés kedvezőtlen hatását.", source: "WHO: Irányelvek a fizikai aktivitásról és az ülő életmódról", year: 2020, url: WHO_PA },

  // Alvás
  { pillar: "alvas", audience: "Felnőttek (18-60 év)", text: "Rendszeresen legalább 7 óra alvás éjszakánként.", source: "AASM és SRS közös konszenzusa", year: 2015, url: "https://doi.org/10.5664/jcsm.4758" },
  { pillar: "alvas", audience: "13-18 évesek", text: "Rendszeresen 8-10 óra alvás 24 óránként.", source: "AASM: konszenzus a gyermekek alvásigényéről", year: 2016, url: "https://doi.org/10.5664/jcsm.5866" },
  { pillar: "alvas", audience: "6-12 évesek", text: "Rendszeresen 9-12 óra alvás 24 óránként.", source: "AASM: konszenzus a gyermekek alvásigényéről", year: 2016, url: "https://doi.org/10.5664/jcsm.5866" },
  { pillar: "alvas", audience: "Krónikus álmatlanságban szenvedő felnőttek", text: "Első választandó kezelés a kognitív viselkedésterápia (CBT-I).", source: "American College of Physicians: irányelv", year: 2016, url: "https://doi.org/10.7326/M15-2175" },

  // Stresszkezelés
  { pillar: "stressz", audience: "Kevésbé súlyos depresszióban élő felnőttek", text: "Választható első kezelések között a csoportos mozgásprogram és a mindfulness- vagy meditációs csoport is szerepel, szakember irányításával.", source: "NICE: Depresszió felnőttkorban, irányelv (NG222)", year: 2022, url: "https://www.nice.org.uk/guidance/ng222" },

  // Kapcsolatok
  { pillar: "kapcsolatok", audience: "Mindenki", text: "A társas elszigeteltséget és a magányt egészségi kockázati tényezőként kell kezelni.", source: "WHO: a társas kapcsolatok bizottságának jelentése", year: 2025 },

  // Káros szerek
  { pillar: "szerek", audience: "Mindenki", text: "Nincs olyan alkoholmennyiség, amely az egészség szempontjából biztonságosnak tekinthető.", source: "WHO Európai Regionális Iroda, közlemény", year: 2023, url: "https://www.who.int/europe/news/item/04-01-2023-no-level-of-alcohol-consumption-is-safe-for-our-health" },
  { pillar: "szerek", audience: "Dohányzók", text: "A leszokás bármely életkorban csökkenti a kockázatot; a tanácsadás és a gyógyszeres támogatás együtt növeli a sikeres leszokás esélyét.", source: "WHO: Dohányzás, tájékoztató", year: 2023, url: "https://www.who.int/news-room/fact-sheets/detail/tobacco" },
];
