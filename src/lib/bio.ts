import { ASANAS } from "@/data/asanas";
import { BREATHWORKS } from "@/data/breathwork";
import { MEDITATIONS } from "@/data/meditations";
import { MANTRAS } from "@/data/mantras";

/**
 * Kardos Bálint bemutatkozása harmadik személyben (2026. december 14.): a Sajtó oldal és az /llms-full.txt közös forrása.
 * Az állomások a CLAUDE.md „Bálint saját gyakorlásának állomásai” pontját követik.
 */
export const ENTRIES = ASANAS.length + BREATHWORKS.length + MEDITATIONS.length + MANTRAS.length;

export const SHORT_BIO =
  "Kardos Bálint jógaoktató (RYT-500, Rishikesh) és életmódorvoslás-alapú életmód-tanácsadó (Lifestyle Medicine Consultant, LifestylePro). 2009 óta meditál, Budapesten Meditációs Esteket és egynapos Tréningeket tart, és a légzés- és meditációs gyakorlatokat az életmódorvoslás szemével tanítja.";

export const LONG_BIO = [
  "Kardos Bálint jógaoktató és életmódorvoslás-alapú életmód-tanácsadó. 2009 óta meditál: tizennégy évesen magától kezdte, ha nyugalomra volt szüksége, becsukta a szemét, és a légzésére figyelve elszámolt százig. 2011-ben kezdett el tanulni a buddhizmusról és a keleti hagyományokról, és ekkor kezdte olvasni a szent könyveket is, köztük a Bibliát, a Koránt és a Bhagavad-gítát.",
  "Az első jógaóráján 2016-ban vett részt. 2021 és 2023 eleje között maga is megküzdött a krónikus álmatlansággal és a pánikbetegséggel: ekkor, 2022-ben végezte el az első kifejezetten légzéstechnikai műhelyfoglalkozást. 2020 óta foglalkozik egészséges életmóddal, elsősorban táplálkozással: néhány évig séfként dolgozott, öt országban, több mint hatvan eseményen, részben jótékonysági vacsorákon főzött több mint ezer embernek. 2023 februárja óta gyakorolja az Energy of Consciousness (ECO) önismereti módszereit.",
  `2026-ban elvégezte a LifestylePro Academy életmódorvoslás-alapú életmód-tanácsadói képzését, majd Indiában, a rishikeshi Rudra YogPeeth Yoga Ashramban egy 500 órás jógaoktatói képzést (RYT-500). Budapesten Meditációs Esteket és egynapos Tréningeket tart, online pedig az Upāya Társaságban tanít. Ingyenes, magyar nyelvű Tudástárat ír és gondoz ${ENTRIES} ászana-, légzés-, meditáció- és mantra-adatlappal, kutatási háttérrel és ellenjavallatokkal.`,
];

