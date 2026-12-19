import "server-only";
import { TRAINING_GUARANTEE, TRAINING_INCLUDES, TRAINING_SCHEDULE } from "@/lib/training-path";
import { formatEventDate } from "@/lib/site";
import type { ArmEvent } from "@/lib/arm/events";
import type { ArmLetter } from "@/lib/arm/render";

/**
 * Eseménybevezető kampány (ARM 3.0 Product Launch Sequence, kétlépcsős):
 *
 * 1. Hand-raise levél (`invite:<esemény>`): egyetlen rövid levél minden elérhető címzettnek. Egy gomb a weboldalra visz,
 *    ahol egy gombnyomással jelzi, hogy érdekli (hr:e-<esemény> tag). Aki nem jelez, erről az eseményről több levelet
 *    nem kap.
 * 2. Email Triad (`triad:<esemény>`): három levél, naponta egy, csak a jelentkezőknek (a fő sorozat e06/e10 gombja,
 *    vagy az 1. lépés gombja után): 1. miért (történet és haszon), 2. mit (a nap tartalma, gyakorlati tudnivalók,
 *    garancia), 3. zárás (az utolsó levél erről, nyomás nélkül).
 * A motor minden levél előtt ellenőrzi, hogy az esemény még jelentkezhető és nem telt be; ha nem, a sorozat leáll.
 * A szabad helyek számát nem írjuk ki (Bálint kérése, 2026. december 12.).
 */

const when = (e: ArmEvent) => formatEventDate(e.startsAt);

export function inviteLetter(e: ArmEvent): ArmLetter {
  const training = e.kind === "kepzes";
  return {
    id: training ? "invite-trening:1" : "invite-est:1",
    subject: training ? "Egy teljes nap a jelenlétről, Budapesten" : "Újra Meditációs Est Budapesten",
    preview: training ? "Kis csoport, Budapest. Egy kérdés, mielőtt bármit küldenék." : "Egy este együtt, kis csoportban, Budapesten.",
    blocks: [
      { p: "Kedves {név}!" },
      training
        ? { p: `Bevezetés a Jelenlétbe címmel egynapos Tréninget tartok Budapesten, kis csoportban. Az időpont: ${when(e)}.` }
        : { p: `Meditációs Estet tartok Budapesten, kis csoportban. Az időpont: ${when(e)}.\nMinden hónapban más a téma, és más meditációt gyakorlunk.` },
      training
        ? { p: "Egy kíméletes légzést és egy kezdőbarát meditációt tanulunk, a napot pedig egy vezetett mély pihenéssel zárjuk." }
        : { p: "Tapasztalat nem kell. Bármelyik alkalomhoz csatlakozhatsz." },
      { p: "Nem szeretnék mindenkinek több levelet küldeni róla, ezért előbb megkérdezlek:" },
      { kerem: { key: "esemeny", label: "Igen, érdekel, küldd el a részleteket" } },
      { p: "Ha nem nyomod meg, erről többet nem írok. Ha inkább rögtön megnéznéd, itt van minden fontos tudnivaló:" },
      { event: true },
      { p: "Bálint" },
    ],
  };
}

export function triadLetters(e: ArmEvent): ArmLetter[] {
  return e.kind === "kepzes" ? trainingTriad() : eveningTriad();
}

function trainingTriad(): ArmLetter[] {
  return [
    {
      id: "triad-trening:1",
      subject: "Miért egy teljes nap?",
      preview: "Amit egyedül a legnehezebb észrevenni.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Köszönöm, hogy jelezted: érdekel a Bevezetés a Jelenlétbe. Három rövid levelet küldök róla, ez az első." },
        { p: "Sokan már az első hetekben elakadnak, amikor otthon gyakorolnak.\nNem a kitartással van baj. Magunktól nehéz észrevenni, ha a légzés megfeszül, ha az ülés kényelmetlen, vagy ha a figyelem mindig ugyanoda szökik." },
        { p: "Ezeket a legkönnyebb személyesen rendbe tenni.\nEgy teremben gyakorlunk, így látom, hogyan lélegzel és hogyan ülsz, és ott helyben segítek." },
        { p: "Egy teljes nap elmélyült gyakorlás pedig mást ad, mint napi tíz perc. A csoport is megtart: együtt könnyebb csendben maradni." },
        { p: "Különösen neked szól, ha:" },
        {
          ul: [
            "gyakran érzed magad feszültnek vagy szorongónak, és a légzésed felületes,",
            "nehezen alszol el, vagy reggel sem érzed kipihentnek magad,",
            "a nyakad és a vállad állandóan feszes,",
            "most kezdenél bele a meditációba, és biztos alapokat szeretnél.",
          ],
        },
        { event: true },
        { p: "Bálint" },
        { ui: "Holnap leírom, pontosan mit viszel haza a napból, és mi történik, ha úgy érzed, nem érte meg." },
      ],
    },
    {
      id: "triad-trening:2",
      subject: "Mit viszel haza a napból?",
      preview: "A nap menete, és egy garancia.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Ma a gyakorlati részletek." },
        { h: "Amit hazaviszel" },
        { ul: [...TRAINING_INCLUDES] },
        { p: `A Tréning ideje: ${TRAINING_SCHEDULE}. Nem kell hozzá meditációs tapasztalat.` },
        { p: TRAINING_GUARANTEE },
        { event: true },
        { p: "Ha kérdésed van, írj válaszlevélben, személyesen válaszolok." },
        { p: "Bálint" },
        { ui: "Holnap még egyszer írok róla, utoljára." },
      ],
    },
    {
      id: "triad-trening:3",
      subject: "Az utolsó levelem a Tréningről",
      preview: "Ha most nem, az is rendben van.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Ez az utolsó levelem a Bevezetés a Jelenlétbe Tréningről." },
        { p: "Ha most kezded a meditációt, és biztos alapokat szeretnél, a Tréning pontosan erre való.\nEgy nap alatt személyes visszajelzést kapsz mindarról, amit egyedül nehéz észrevenni." },
        { event: true },
        { p: "Ha most nem időszerű, az is rendben van. Lesz még alkalom, és a Meditációs Estekre bármikor eljöhetsz." },
        { link: { key: "est", label: "Megnézem a Meditációs Esteket" } },
        { p: "Bálint" },
      ],
    },
  ];
}

function eveningTriad(): ArmLetter[] {
  return [
    {
      id: "triad-est:1",
      subject: "Mi történik egy Meditációs Esten?",
      preview: "Egy este, egy téma, egy meditáció.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Köszönöm, hogy jelezted: érdekel a Meditációs Est. Három rövid levelet küldök róla, ez az első." },
        { p: "Havonta egyszer összegyűlünk Budapesten, kis csoportban.\nMinden alkalomnak más a témája, és más meditációt gyakorlunk." },
        { p: "Egy közös este mást ad, mint az otthoni gyakorlás. Együtt könnyebb csendben maradni és elmélyülni." },
        { p: "Tapasztalat nem kell. Bármelyik alkalomhoz csatlakozhatsz." },
        { event: true },
        { p: "Bálint" },
        { ui: "Holnap a gyakorlati tudnivalók: jegy, helyszín, és mi a teendő, ha mégsem tudnál jönni." },
      ],
    },
    {
      id: "triad-est:2",
      subject: "Gyakorlati tudnivalók az estről",
      preview: "Jegy, helyszín, és ha mégsem tudnál jönni.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Ma a gyakorlati részletek." },
        {
          ul: [
            "A weboldalon jelentkezhetsz, bankkártyás fizetéssel. Egy fizetéssel legfeljebb két jegyet vehetsz.",
            "A jegy nem váltható vissza, de átadható: ha mégsem tudnál jönni, írd meg e-mailben, kinek adod tovább.",
            "Ha én mondom le az estet, a teljes díjat visszakapod.",
          ],
        },
        { event: true },
        { p: "Bálint" },
        { ui: "Holnap még egyszer írok róla, utoljára." },
      ],
    },
    {
      id: "triad-est:3",
      subject: "Az utolsó levelem az estről",
      preview: "Ha most nem, a következőn is ott leszek.",
      blocks: [
        { p: "Kedves {név}!" },
        { p: "Ez az utolsó levelem erről a Meditációs Estről." },
        { p: "Ha szeretnél egyszer élőben, kis csoportban gyakorolni, és személyesen is megismerni engem, ez jó alkalom." },
        { event: true },
        { p: "Ha most nem időszerű, az is rendben van. Havonta tartok új estet." },
        { p: "Bálint" },
      ],
    },
  ];
}

/** A triád levelei közötti szünet napokban (naponta egy levél). */
export const TRIAD_GAP_DAYS = 1;
