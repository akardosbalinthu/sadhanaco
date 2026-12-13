/**
 * Bizonyítéktérkép (2026. december 13.): mennyire erős a bizonyíték az egyes gyakorlattípusokra, panaszonként.
 * Csak a Kutatástár összefoglaló elemzéseire (metaanalízis, szisztematikus áttekintés) épül; egyetlen kis vizsgálat
 * nem alapozhat meg cellát. Üres cella: a Kutatástárban nincs rá összefoglaló elemzés (nem azt jelenti, hogy nincs hatás).
 * Ellenőrzés: npx tsx scripts/check-evidence-map.ts
 */

export type EvidenceLevel = "erosebb" | "kozepes" | "gyenge" | "vegyes";

export const EVIDENCE_LEVELS: Record<EvidenceLevel, { label: string; description: string }> = {
  erosebb: {
    label: "Erősebb",
    description: "Randomizált vizsgálatok nagy, jó módszertanú összesítése, következetes eredménnyel.",
  },
  kozepes: {
    label: "Közepes",
    description: "Van randomizált vizsgálatokra épülő összesítés kis vagy közepes hatással, de a vizsgálatok kicsik vagy eltérőek.",
  },
  gyenge: {
    label: "Gyenge",
    description: "Kevés, kis vagy gyenge módszertanú vizsgálat; a szerzők is előzetesnek tartják az eredményt.",
  },
  vegyes: {
    label: "Vegyes",
    description: "Az összefoglaló elemzések ellentmondanak egymásnak, vagy a hatás a szigorúbb vizsgálatokban eltűnik.",
  },
};

export const EVIDENCE_LEVEL_ORDER: EvidenceLevel[] = ["erosebb", "kozepes", "gyenge", "vegyes"];

export type PracticeId = "meditacio" | "egyutterzes" | "joga" | "legzes" | "relaxacio" | "mozgas";

export const EVIDENCE_PRACTICES: { id: PracticeId; label: string; note: string }[] = [
  { id: "meditacio", label: "Meditáció és mindfulness", note: "Meditációs programok, MBSR, MBCT, rövid mindfulness-gyakorlások." },
  { id: "egyutterzes", label: "Együttérzés és szerető kedvesség", note: "Önegyüttérzés-, együttérzés- és szerető kedvesség programok." },
  { id: "joga", label: "Jóga", note: "Testhelyzetekre, légzésre és relaxációra épülő jógaprogramok." },
  { id: "legzes", label: "Légzőgyakorlatok és HRV-biofeedback", note: "Lassú légzés (percenként kb. 6 légvétel), eszközzel vezetve vagy biofeedbackkel, és légzőgyakorlatok légúti betegségben." },
  { id: "relaxacio", label: "Relaxációs módszerek", note: "Progresszív izomrelaxáció, autogén tréning, relaxációs tréningek." },
  { id: "mozgas", label: "Rendszeres mozgás", note: "Viszonyítási pontként: a testmozgás általában." },
];

export type OutcomeId =
  | "stressz"
  | "szorongas"
  | "depresszio"
  | "visszaeses"
  | "alvas"
  | "fajdalom"
  | "vernyomas"
  | "pozitiv"
  | "egyensuly"
  | "legutak";

export const EVIDENCE_OUTCOMES: { id: OutcomeId; label: string }[] = [
  { id: "stressz", label: "Stressz" },
  { id: "szorongas", label: "Szorongás" },
  { id: "depresszio", label: "Depressziós tünetek" },
  { id: "visszaeses", label: "Depressziós visszaesés megelőzése" },
  { id: "alvas", label: "Alvásminőség" },
  { id: "fajdalom", label: "Krónikus fájdalom" },
  { id: "vernyomas", label: "Vérnyomás" },
  { id: "pozitiv", label: "Pozitív érzelmek, jóllét" },
  { id: "egyensuly", label: "Egyensúly időskorban" },
  { id: "legutak", label: "Asztma és COPD (kiegészítésként)" },
];

export type EvidenceCell = {
  outcome: OutcomeId;
  practice: PracticeId;
  level: EvidenceLevel;
  /** Egy-két mondat: mit mutatnak az összefoglalók, és mi a fő korlát. */
  summary: string;
  /** A Kutatástár tételei (slug), a legfontosabb elöl. */
  sources: string[];
};

export const EVIDENCE_CELLS: EvidenceCell[] = [
  // Stressz
  {
    outcome: "stressz",
    practice: "meditacio",
    level: "kozepes",
    summary:
      "Egészséges felnőtteknél a nyolchetes MBSR-program mérsékelten csökkentette a stresszt. A néhány alkalmas, rövid gyakorlások hatása a publikációs torzítás figyelembevételével közel nullára csökkent.",
    sources: ["khoury-2015", "schumer-2018"],
  },
  {
    outcome: "stressz",
    practice: "egyutterzes",
    level: "kozepes",
    summary: "Az önegyüttérzés-programok csökkentették a stresszt és a rágódást; a vizsgálatok többsége kicsi, sokszor várólistás kontrollal.",
    sources: ["ferrari-2019"],
  },
  {
    outcome: "stressz",
    practice: "legzes",
    level: "kozepes",
    summary: "A HRV-biofeedback nagy mértékben csökkentette az önbeszámolón mért stresszt; sok kis vizsgálat, önbeszámolós kimenetek.",
    sources: ["goessl-2017"],
  },
  // Szorongás
  {
    outcome: "szorongas",
    practice: "meditacio",
    level: "kozepes",
    summary: "A meditációs programok kis és mérsékelt mértékben csökkentették a szorongást, hasonlóan más aktív kezelésekhez, de azoknál nem jobban.",
    sources: ["goyal-2014", "khoury-2015"],
  },
  {
    outcome: "szorongas",
    practice: "egyutterzes",
    level: "kozepes",
    summary: "Az együttérzés-alapú programok közepesen csökkentették a szorongást, aktív kontrollhoz képest is; a vizsgálatok többsége kicsi.",
    sources: ["kirby-2017", "ferrari-2019"],
  },
  {
    outcome: "szorongas",
    practice: "joga",
    level: "gyenge",
    summary: "Emelkedett szorongású embereknél a jóga kis mértékben csökkentette a szorongást; diagnosztizált szorongásos zavarban a hatás nem volt kimutatható.",
    sources: ["cramer-2018"],
  },
  {
    outcome: "szorongas",
    practice: "legzes",
    level: "kozepes",
    summary: "A HRV-biofeedback csökkentette a szorongást; aktív kontrollhoz képest a hatás kisebb, ezért kiegészítő módszerként értelmezhető.",
    sources: ["goessl-2017", "lehrer-2020"],
  },
  {
    outcome: "szorongas",
    practice: "relaxacio",
    level: "kozepes",
    summary: "A relaxációs tréningek következetesen, közepes mértékben csökkentették a szorongást; a meditációs módszereknél és a hosszabb programoknál nagyobb volt a hatás.",
    sources: ["manzoni-2008", "stetter-2002"],
  },
  {
    outcome: "szorongas",
    practice: "mozgas",
    level: "kozepes",
    summary: "A fizikai aktivitás közepesen csökkentette a szorongást a szokásos ellátáshoz képest; az ernyő-áttekintés forrásainak minősége gyakran gyenge.",
    sources: ["singh-2023"],
  },
  // Depressziós tünetek
  {
    outcome: "depresszio",
    practice: "meditacio",
    level: "kozepes",
    summary: "A meditációs programok kis és mérsékelt mértékben csökkentették a depressziós tüneteket, más aktív kezelésekhez hasonlóan.",
    sources: ["goyal-2014", "khoury-2015"],
  },
  {
    outcome: "depresszio",
    practice: "egyutterzes",
    level: "kozepes",
    summary: "Az együttérzés-alapú és önegyüttérzés-programok csökkentették a depressziós tüneteket; sok a kis vizsgálat.",
    sources: ["kirby-2017", "ferrari-2019"],
  },
  {
    outcome: "depresszio",
    practice: "joga",
    level: "gyenge",
    summary:
      "A jóga rövid távon csökkentette a depresszió súlyosságát a szokásos ellátáshoz képest; hosszú távú adat és biztonsági adat nem volt, és csak kevés vizsgálat volt jó módszertanú.",
    sources: ["cramer-2013"],
  },
  {
    outcome: "depresszio",
    practice: "legzes",
    level: "gyenge",
    summary: "A HRV-biofeedback kis és mérsékelt javulással járt a depressziós tünetekben is, de aktív kontrollhoz képest kisebb volt a hatás.",
    sources: ["lehrer-2020"],
  },
  {
    outcome: "depresszio",
    practice: "mozgas",
    level: "kozepes",
    summary: "A fizikai aktivitás közepesen csökkentette a depressziós tüneteket sokféle felnőtt csoportban; kezelést nem helyettesít.",
    sources: ["singh-2023"],
  },
  // Visszaesés
  {
    outcome: "visszaeses",
    practice: "meditacio",
    level: "erosebb",
    summary:
      "Visszatérő depresszióban a mindfulness-alapú kognitív terápia (MBCT) 60 hét alatt csökkentette a visszaesés kockázatát a szokásos ellátáshoz képest, egyéni betegadatok alapján. Akut depresszió kezelésére nem ad bizonyítékot.",
    sources: ["kuyken-2016"],
  },
  // Alvás
  {
    outcome: "alvas",
    practice: "meditacio",
    level: "kozepes",
    summary: "A mindfulness-programok mérsékelten javították az alvás minőségét a nem specifikus kontrollokhoz képest; a bizonyított alvásterápiáknál nem voltak jobbak.",
    sources: ["rusch-2019"],
  },
  {
    outcome: "alvas",
    practice: "joga",
    level: "gyenge",
    summary: "Alvásproblémával élő nőknél a jóga javította a kérdőívvel mért alvásminőséget, az álmatlanság súlyosságára nem volt kimutatható hatása.",
    sources: ["wang-2020"],
  },
  {
    outcome: "alvas",
    practice: "relaxacio",
    level: "gyenge",
    summary: "Az autogén tréning a metaanalízisben az alvászavarra is kedvező hatást mutatott; a vizsgálatok minősége változó.",
    sources: ["stetter-2002"],
  },
  // Krónikus fájdalom
  {
    outcome: "fajdalom",
    practice: "meditacio",
    level: "gyenge",
    summary: "Krónikus fájdalomban a mindfulness-meditáció kis mértékben csökkentette a fájdalmat, és javította a hangulatot és az életminőséget; alacsony minőségű bizonyíték.",
    sources: ["hilton-2017", "goyal-2014"],
  },
  {
    outcome: "fajdalom",
    practice: "joga",
    level: "kozepes",
    summary:
      "Krónikus derékfájásban a jóga a mozgás hiányához képest mérsékelten javította a funkciót és kis mértékben a fájdalmat; más mozgásformákhoz képest nem volt egyértelmű különbség.",
    sources: ["wieland-2022"],
  },
  // Vérnyomás
  {
    outcome: "vernyomas",
    practice: "joga",
    level: "gyenge",
    summary: "A jóga a várólistához képest csökkentette a vérnyomást, aktív kontrollhoz képest bizonytalanabbul; nagyon alacsony minőségű bizonyíték.",
    sources: ["geiger-2025"],
  },
  {
    outcome: "vernyomas",
    practice: "legzes",
    level: "vegyes",
    summary:
      "Az eszközzel vezetett lassú légzés a gyártó által támogatott vizsgálatokban csökkentette a vérnyomást, a független és vakított vizsgálatokban nem. Az Amerikai Szívtársaság kiegészítő lehetőségként tartja megfontolhatónak.",
    sources: ["mahtani-2012", "landman-2014", "brook-2013"],
  },
  {
    outcome: "vernyomas",
    practice: "relaxacio",
    level: "gyenge",
    summary: "Az autogén tréning enyhe magas vérnyomásban is kedvező hatást mutatott; a vizsgálatok minősége változó.",
    sources: ["stetter-2002"],
  },
  {
    outcome: "vernyomas",
    practice: "mozgas",
    level: "erosebb",
    summary: "Több mint 15 ezer résztvevő adatai alapján minden edzésforma csökkentette a nyugalmi vérnyomást, a legjobban az izometriás (tartásos) gyakorlatok.",
    sources: ["edwards-2023"],
  },
  // Pozitív érzelmek
  {
    outcome: "pozitiv",
    practice: "meditacio",
    level: "gyenge",
    summary: "A meditációs programok pozitív lelki mutatókra gyakorolt hatására a nagy metaanalízis nem talált elég bizonyítékot.",
    sources: ["goyal-2014"],
  },
  {
    outcome: "pozitiv",
    practice: "egyutterzes",
    level: "kozepes",
    summary: "A szerető kedvesség meditációja közepesen növelte a napi pozitív érzelmeket; az együttérzés-alapú programok a jóllétet is javították.",
    sources: ["zeng-2015", "kirby-2017"],
  },
  // Egyensúly
  {
    outcome: "egyensuly",
    practice: "joga",
    level: "gyenge",
    summary: "60 év felett a jóga kis mértékben javította az egyensúlyt és mérsékelten a mozgásképességet; nem ismert, hogy csökkenti-e az elesések számát.",
    sources: ["youkhana-2016"],
  },
  // Légutak
  {
    outcome: "legutak",
    practice: "legzes",
    level: "gyenge",
    summary:
      "Asztmában a légzőgyakorlatok javíthatják az életminőséget és a hiperventilációs tüneteket, COPD-ben a terhelhetőséget; a bizonyosság mérsékelt és nagyon alacsony között van. Gyógyszeres kezelést nem pótolnak.",
    sources: ["santino-2020", "holland-2012"],
  },
];

export function evidenceCell(outcome: OutcomeId, practice: PracticeId): EvidenceCell | undefined {
  return EVIDENCE_CELLS.find((c) => c.outcome === outcome && c.practice === practice);
}
