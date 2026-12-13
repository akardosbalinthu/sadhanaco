import type { AsanaCategoryId, AsanaGoalId, AsanaLevelId, AsanaRiskId, BodyAreaId, CautionLevel, Difficulty, EvidenceLevel } from "@/types/asana";

/** A gyűjtemény neve. */
export const ASANA_COLLECTION = "Az Ászanák Enciklopédiája";

/** Testhelyzet-családok, a gyakorlási sorrendhez igazodva. */
export const CATEGORIES: Record<AsanaCategoryId, { label: string; short: string; description: string }> = {
  allo: {
    label: "Állóhelyzetek",
    short: "Álló",
    description:
      "A talppal a földön álló testhelyzetek a lábak erejét, a csípő mozgásterét és a törzs egyenes tartását építik. A modern jógagyakorlás jellemzően ezekkel kezd, mert felmelegítik a nagy izomcsoportokat, és megtanítják a testsúly elosztását.",
  },
  egyensuly: {
    label: "Egyensúlyozó helyzetek",
    short: "Egyensúly",
    description:
      "Egy lábon vagy kis alátámasztási felületen végzett helyzetek. Az egyensúly a látás, a belső fül és a talp, valamint az ízületek érzékelőinek együttműködésén múlik, ezért a figyelem összeszedését is gyakorolják.",
  },
  ulo: {
    label: "Ülőhelyzetek",
    short: "Ülő",
    description:
      "A klasszikus szövegek ászanái nagyrészt ülőhelyzetek: a jóga eredetileg a hosszú, mozdulatlan, meditatív üléshez keresett stabil és kényelmes tartást. Itt szerepelnek a meditációs ülések és az egyenes gerincű, ülő alaphelyzetek.",
  },
  eloredoles: {
    label: "Előrehajlások",
    short: "Előrehajlás",
    description:
      "A törzset a lábak felé hajlító helyzetek, ülve és állva. A csípőhajlítás és a comb hátsó izmainak nyújtása a fő mozgás; a gerinc ideálisan hosszú marad, a hajlás a csípőből indul.",
  },
  csavaras: {
    label: "Csavarások",
    short: "Csavarás",
    description:
      "A gerinc tengelye körüli forgatás. A mozgás nagy része a háti szakaszban történik (az ágyéki csigolyák alig forognak), ezért a jó csavarás hosszú gerincből, a mellkas felől indul.",
  },
  hatrahajlas: {
    label: "Hátrahajlások",
    short: "Hátrahajlás",
    description:
      "A gerinc nyújtását (extenzióját) és a test elülső láncának nyitását végző helyzetek, hason fekve, térdelve és hídban. A háti szakasz és a csípő elülső része legyen a fő mozgásforrás, ne az ágyéki szakasz.",
  },
  kartamasz: {
    label: "Kartámaszos helyzetek",
    short: "Kartámasz",
    description:
      "A testsúlyt részben vagy egészben a kezek viselik. A vállöv stabilitását, a törzs izmait és a csukló terhelhetőségét építik, ezért fokozatos felépítést igényelnek.",
  },
  forditott: {
    label: "Fordított helyzetek",
    short: "Fordított",
    description:
      "A medence a szív, a lábak a fej fölé kerülnek. A gyengéd változatok (például a lábak a falon) szinte mindenkinek elérhetők; a fej- és a vállállás a nyakat terheli, ezért tanári felügyeletet és felkészülést kíván.",
  },
  fekvo: {
    label: "Fekvő és pihenő helyzetek",
    short: "Fekvő",
    description:
      "Háton vagy hason fekve, illetve térdelve végzett, többnyire passzív helyzetek a lecsendesedéshez, a csípő és a derék tehermentesítéséhez és a gyakorlás lezárásához.",
  },
};

export const CATEGORY_ORDER: AsanaCategoryId[] = ["allo", "egyensuly", "ulo", "eloredoles", "csavaras", "hatrahajlas", "kartamasz", "forditott", "fekvo"];

export const GOALS: Record<AsanaGoalId, string> = {
  mobilitas: "Mozgékonyság",
  ero: "Erő",
  egyensuly: "Egyensúly",
  tartas: "Testtartás",
  hat: "Hát és derék",
  csipo: "Csípő",
  lecsendesedes: "Lecsendesedés",
  energia: "Élénkítés",
  meditacio: "Meditációs ülés",
  legzes: "Szabadabb légzés",
};

export const AREAS: Record<BodyAreaId, string> = {
  gerinc: "Gerinc",
  csipo: "Csípő",
  "comb-hata": "Comb hátsó része",
  vall: "Vállöv",
  torzs: "Törzs",
  labak: "Lábak",
  kar: "Karok, csukló",
  nyak: "Nyak",
};

export const LEVELS: Record<AsanaLevelId, { label: string; range: string; description: string }> = {
  kezdo: { label: "Kezdő", range: "1-2", description: "Önállóan, kellékekkel is biztonságosan megközelíthető." },
  kozephalado: { label: "Középhaladó", range: "3", description: "Erőt, mozgásteret vagy egyensúlyt kíván; jó, ha előtte tanár mutatja meg." },
  halado: { label: "Haladó", range: "4-5", description: "Komoly előkészítést és tanári felügyeletet igényel." },
};

export const RISKS: Record<AsanaRiskId, { label: string; text: string }> = {
  terd: { label: "Térd", text: "A térdet ne csavard és ne terheld túl: fájdalom esetén emeld meg az ülést, vagy támaszd alá a térdet." },
  derek: { label: "Derék", text: "Az ágyéki szakaszt ne terheld a végső helyzetben: hajlítsd a térdet, rövidítsd a mozgást." },
  nyak: { label: "Nyak", text: "A nyakra nehezedő terhelés miatt nyaksérülés, -fájdalom esetén kerüld, vagy csak tanárral, kellékkel végezd." },
  vall: { label: "Váll", text: "Vállsérülés, instabil váll esetén a karok terhelését csökkentsd." },
  csuklo: { label: "Csukló", text: "A csuklóra jelentős súly kerül: csuklófájdalomnál alkartámasz vagy ék használható." },
  vernyomas: { label: "Vérnyomás", text: "Kezeletlen magas vérnyomás, zöldhályog, friss szemműtét esetén a fej szív alá kerülését és a nagy erőkifejtést kerüld." },
  varandossag: { label: "Várandósság", text: "Várandósság alatt csak a várandós jógában jártas tanár útmutatásával végezd vagy módosítsd." },
  egyensuly: { label: "Egyensúly", text: "Szédülésre hajlamos vagy egyensúlyzavarral élőknek fal vagy szék mellett ajánlott." },
};

export const ASANA_EVIDENCE: Record<EvidenceLevel, { label: string; description: string }> = {
  eros: { label: "Erős bizonyíték", description: "Több randomizált kontrollált vizsgálat és metaanalízis támasztja alá a fő hatásokat." },
  mersekelt: { label: "Mérsékelt bizonyíték", description: "Van kontrollált kutatás, de főleg jógaprogramokról, nem az egyes testhelyzetekről." },
  elozetes: { label: "Előzetes bizonyíték", description: "Kis vizsgálatok, élettani mérések, vagy a rokon gyakorlatok kutatása; a hatások valószínűek, de nem igazoltak." },
  nincs: { label: "Nincs célzott kutatás", description: "Magára a testhelyzetre nincs érdemi vizsgálat; a leírtak az anatómiából és a biomechanikából levont, óvatos következtetések." },
};

export const ASANA_CAUTION: Record<CautionLevel, { label: string; description: string }> = {
  alap: { label: "Általános óvatosság", description: "A legtöbb ember számára elérhető; a felsorolt helyzetekben érdemes módosítani vagy kelléket használni." },
  fokozott: { label: "Fokozott óvatosság", description: "Ízületeket, gerincet vagy vérnyomást érezhetően terhelő helyzet; fokozatosan, a kizáró okok átgondolásával ajánlott." },
  magas: { label: "Haladó, felügyeletet igényel", description: "A nyakat, a gerincet vagy a keringést jelentősen terheli. Csak felkészítés után, képzett oktató jelenlétében tanulható biztonságosan." },
};

export const ASANA_DIFFICULTY: Record<Difficulty, string> = {
  1: "Szinte mindenki számára elérhető, kellékkel is jól módosítható.",
  2: "Némi mozgásteret vagy erőt kíván; kezdőknek is ajánlott, módosításokkal.",
  3: "Középhaladó: erő, egyensúly vagy mozgástér kell hozzá, érdemes tanártól tanulni.",
  4: "Haladó: komoly előkészítést igényel, tanári felügyelettel ajánlott.",
  5: "Nagyon haladó: csak hosszú, fokozatos felkészülés után, tanárral.",
};
