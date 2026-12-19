import "server-only";
import type { ArmLetter } from "@/lib/arm/render";

/**
 * Lista-higiénia (ARM 3.0): újraaktiváló sorozat azoknak, akiktől 90 napja nem jött aktivitási jel (megnyitás,
 * kattintás, válaszlevél, gombnyomás). Két levél, négy nap különbséggel. A „Maradok” gomb (/kerem, status:marad)
 * leállítja a sorozatot; aki nem jelez, az utolsó levél után 7 nappal inaktív lesz, és nem kap több levelet
 * (12 hónap után az adatai törlődnek). Nem bűntudatkeltő, nem sürget: őszintén megkérdezi, kér-e még leveleket.
 */
export const REENGAGE: ArmLetter[] = [
  {
    id: "reengage:1",
    subject: "Kérsz még leveleket tőlem?",
    preview: "Egy őszinte kérdés, egy gombnyomásnyi válasz.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Egy ideje nem kaptam tőled jelet, hogy olvasod a leveleimet. Lehet, hogy egyszerűen nem volt időd, és ez teljesen rendben van." },
      { p: "Nem szeretnélek olyan levelekkel terhelni, amelyek már nem neked szólnak.\nLegyen inkább nyugodtabb a postafiókod." },
      { kerem: { key: "marad", label: "Igen, kérem továbbra is a leveleket", before: "Ha továbbra is szívesen olvasod őket, elég egy gombnyomás: " } },
      { p: "Ha nem kérsz több levelet, nem kell semmit tenned. Pár nap múlva még egyszer írok, és ha akkor sem jelzel, nem küldök több levelet." },
      { p: "Bálint" },
      { ui: "Ha a leveleimből valami beépült a napjaidba, annak örülnék a legjobban. Írd meg válaszlevélben, ha van kedved." },
    ],
  },
  {
    id: "reengage:2",
    subject: "Az utolsó levelem, hacsak nem jelzel",
    preview: "Utána nem írok többet, hacsak nem kéred.",
    blocks: [
      { p: "Kedves {név}!" },
      { p: "Pár napja megkérdeztem, kérsz-e még leveleket tőlem. Ez az utolsó levelem erről." },
      { kerem: { key: "marad", label: "Igen, kérem továbbra is a leveleket", before: "Ha maradnál, elég egy gombnyomás: " } },
      { p: "Ha nem jelzel, egy hét múlva nem kapsz tőlem több levelet. Ha később meggondolod magad, a weboldalamon bármikor újra feliratkozhatsz." },
      { link: { key: "tudastar", label: "A Tudástár addig is szabadon elérhető.", before: "" } },
      { p: "Köszönöm, hogy egy darabig velem tartottál.\nBálint" },
    ],
  },
];

/** A két levél közötti szünet napokban. */
export const REENGAGE_GAP_DAYS = 4;
