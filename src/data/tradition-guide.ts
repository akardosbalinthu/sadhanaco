import type { TraditionId } from "@/types/meditation";
import type { MantraTraditionId } from "@/types/mantra";
import type { BreathSchoolId } from "@/types/breathwork";
import type { TextTradition } from "@/types/texts";
import type { TimelineEvent, TimelineTradition } from "@/data/timeline";
import type { GlossaryCategory } from "@/types/glossary";

/**
 * A hagyományok kalauza (Tudástár, 2026. december 13.): a gyűjtemények meglévő hagyomány- és irányzatjelöléseiből
 * összeállított közös áttekintés. Új tartalmat nem ad, csak összeköti, ami az adatlapokon már megvan.
 */
export type TraditionFamily = {
  id: string;
  name: string;
  /** Rövid, ténykérdésekre szorítkozó bemutatás (2-3 mondat). */
  intro: string;
  meditations: TraditionId[];
  mantras: MantraTraditionId[];
  breath: BreathSchoolId[];
  texts: TextTradition[];
  /** Idővonal-hagyományok; a `family` jelölésű állomás csak a megjelölt családhoz tartozik. */
  timeline: TimelineTradition[];
  glossary: GlossaryCategory[];
  /** Ászanák: a teljes gyűjtemény (csak a jóga családnál). */
  asanas?: boolean;
  extra: { href: string; label: string }[];
};

/** Egy idővonal-állomás ehhez a családhoz tartozik-e (a `family` jelölés felülírja a hagyomány szerinti besorolást). */
export function familyHasEvent(f: TraditionFamily, e: TimelineEvent): boolean {
  return e.family ? e.family === f.id : f.timeline.includes(e.tradition);
}

export const TRADITION_FAMILIES: TraditionFamily[] = [
  {
    id: "joga",
    name: "Jóga és hindu hagyományok",
    intro:
      "Az indiai szubkontinens védikus, upanisadi, tantrikus és odaadó (bhakti) vonalai, Patandzsali klasszikus jógája és a középkori hatha-jóga. Innen ered a testhelyzetek (ászana) és a légzésszabályozás (pránájáma) rendszere, és a mantrázás nagy része is.",
    meditations: ["hindu-joga"],
    mantras: ["vedikus", "joga", "hindu", "vaisnava"],
    breath: ["hatha", "kundalini"],
    texts: ["joga"],
    timeline: ["indiai"],
    glossary: ["joga"],
    asanas: true,
    extra: [
      { href: "/tudastar/jogastilusok", label: "Jógastílusok" },
      { href: "/asanak?sorozat=hatha-pradipika", label: "A Hatha-jóga-pradípiká ászanái" },
    ],
  },
  {
    id: "buddhizmus",
    name: "Buddhista hagyományok és a bön",
    intro:
      "A théraváda, a kelet-ázsiai mahájána (köztük a zen) és a tibeti vadzsrajána meditációs rendszerei, valamint a buddhizmus előtti tibeti gyökerű bön. A modern mindfulness-programok nagy része a théraváda figyelemgyakorlataiból indult.",
    meditations: ["theravada", "mahajana-zen", "tibeti", "bon"],
    mantras: ["theravada", "tibeti", "keletazsiai"],
    breath: ["tibeti"],
    texts: ["buddhista"],
    timeline: ["buddhista"],
    glossary: ["buddhista"],
    extra: [],
  },
  {
    id: "dzsain-szikh",
    name: "Dzsain és szikh hagyomány",
    intro:
      "Két indiai eredetű vallás saját szemlélődő gyakorlatokkal: a dzsain hagyomány a kiegyensúlyozottság rendszeres gyakorlását, a szikh hagyomány az isteni névre való folyamatos emlékezést helyezi a középpontba.",
    meditations: ["dzsain", "szikh"],
    mantras: ["dzsain", "szikh"],
    breath: [],
    texts: [],
    /** Az indiai állomások a jógához tartoznak; a dzsain és a szikh állomás a `family` jelöléssel kerül ide. */
    timeline: [],
    glossary: ["dzsain-szikh"],
    extra: [],
  },
  {
    id: "taoista",
    name: "Taoista hagyomány és csikung",
    intro:
      "A kínai életápolás (jangseng), a belső alkímia és a csikung gyakorlatai, amelyekben a lassú, mély légzés, a testtartás és a figyelem együtt dolgozik. Ide kapcsolódnak a belső harcművészetek, például a tajcsi.",
    meditations: ["taoista"],
    mantras: [],
    breath: ["taoista"],
    texts: ["taoista"],
    timeline: ["kinai"],
    glossary: ["taoista"],
    extra: [],
  },
  {
    id: "abrahami",
    name: "Zsidó, keresztény és szúfi hagyomány",
    intro:
      "A három ábrahámi vallás szemlélődő ágai: a keresztény kontemplatív ima és a sivatagi atyák hagyománya, a zsidó misztika (kabbala) meditációi és az iszlám szúfi útjának emlékezés-gyakorlatai (dzikr).",
    meditations: ["kereszteny", "kabbala", "szufi"],
    mantras: [],
    breath: ["szufi"],
    texts: [],
    timeline: ["abrahami"],
    glossary: ["abrahami"],
    extra: [],
  },
  {
    id: "modern",
    name: "Modern módszerek és kutatás",
    intro:
      "A 20. és 21. század világi módszerei: klinikai mindfulness- és relaxációs programok, a légzésfizioterápia, a szomatikus terápiák, a sport- és merülésélettan, valamint modern tanítók saját iskolái. Ezeket többnyire kutatásokban is vizsgálták.",
    meditations: ["szekularis", "osho"],
    mantras: [],
    breath: ["klinikai", "szomatikus", "katarzis", "sport"],
    texts: [],
    timeline: ["tudomany"],
    glossary: ["kutatas", "pszichologia", "idegtudomany"],
    extra: [
      { href: "/kutatastar", label: "Kutatástár" },
      { href: "/tudastar/bizonyitekterkep", label: "Bizonyítéktérkép" },
    ],
  },
];
