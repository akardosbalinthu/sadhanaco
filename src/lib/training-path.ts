/** Az egynapos tréning oldalának útvonala (külön modulban, hogy kliensoldalon és levelekben is használható legyen). */
export const trainingPath = (id: string) => `/elo-esemenyek/trening/${id}`;

/** A nap ritmusa („Bevezetés a Jelenlétbe”, Bálint megadása szerint, 2026. december 10.). */
export const TRAINING_SCHEDULE = "9:00 és 17:00 között, ebédszünettel és rövid szünetekkel";

/** Az egynapos tréning alapértelmezett részvételi díja (Ft / fő). */
export const TRAINING_PRICE_HUF = 29960;

/**
 * Elégedettségi garancia (Bálint döntése, 2026. december 10.): a tréning végén kell jelezni, először szóban,
 * majd a nap végéig írásban (e-mailben); a teljes díj visszajár. A visszautalás határideje (legfeljebb 30 nap)
 * csak az ÁSZF-ben szerepel.
 */
export const TRAINING_GUARANTEE =
  "Elégedettségi garancia: ha a nap végén úgy érzed, nem érte meg, szólj nekem a tréning végén, és kérdés nélkül visszautalom a teljes részvételi díjat.";

/**
 * Mit tanulunk a tréningen (Bálint megadása, 2026. december 12.): egy biztonságos, mindig használható légzés, egy
 * sokoldalú, kezdőbarát meditáció reggelre, estére és stresszes helyzetekre, végül egy vezetett mélyrelaxáció, amellyel
 * a nap zárul. A gyakorlatok nevét a nyilvános felületen nem írjuk ki, csak a célt és a működést.
 */
export const TRAINING_PRACTICES = [
  {
    title: "Egy légzés, amely mindig kéznél van",
    text: "Biztonságos, egyszerű légzés, amely bármikor és bárhol segít. Megtanulod, hogyan lélegezz mélyen és nyugodtan, a nyak és a váll megfeszítése nélkül.",
    forWhom: [
      "Stressz, szorongás, felületes, a mellkas felső részébe szoruló légzés",
      "Refluxos panaszok, az orvosi kezelés kiegészítéseként",
      "Nyak- és vállfeszülés, amikor a légzés túlterheli ezeket az izmokat",
      "Elalvási nehézség",
    ],
  },
  {
    title: "Egy könnyű, kezdőbarát meditáció",
    text: "Sokoldalú meditáció, amelyben a figyelmed lépésről lépésre végigjárja a testedet. Reggel ébredés után, este lefekvés előtt és stresszes helyzetekben a legjobb.",
    forWhom: [
      "Stressz, testi feszültség",
      "Elalvási nehézség",
      "Ha eltávolodtál a testedtől, és jobban szeretnéd érezni",
      "Kezdőknek, a meditáció első lépéseként",
    ],
  },
  {
    title: "Vezetett mély pihenés a nap végén",
    text: "A napot egy vezetett, fekve végzett gyakorlással zárjuk: a tested mélyen ellazul, a figyelmed közben éber marad.",
    forWhom: [
      "Kimerültség, kiégés, kialvatlanság",
      "Alvászavar, elalvási nehézség",
      "Stressz, szorongás",
      "Pihenés krónikus fájdalom vagy betegség mellett",
    ],
  },
] as const;

/** Megjegyzés az ajánlásokhoz: nem orvosi kezelés. */
export const TRAINING_PRACTICES_NOTE =
  "A gyakorlatok nem helyettesítik az orvosi kezelést. Ha panaszaid miatt orvoshoz jársz, a tréning mellette is jól használható.";

/** Mit viszel haza ezen a napon (a tréning oldalán és a bevezető továbblépő levelében). */
export const TRAINING_INCLUDES = [
  "Egy biztonságos légzést, amely bárhol és bármikor segít, és mindig jól jön.",
  "Egy könnyű, kezdőbarát meditációt, amelyet ébredés után, lefekvés előtt és stresszes helyzetekben is használhatsz.",
  "A vezetett mély pihenés élményét, amellyel a nap zárul.",
  "Érthető képet arról, mi történik a testedben stressz alatt, és hogyan hozod vissza magad nyugalomba.",
  "Személyes visszajelzést a légzésedről és az ülésedről.",
  "Egy egyszerű tervet, hogy a gyakorlás otthon is megmaradjon.",
] as const;
