import type { Asana, AshtangaSeriesId, AsanaStyleId } from "@/types/asana";
import { LOY } from "./sources";

/** A klasszikus hatha-kézikönyvekben (Hatha-jóga-pradípiká, Ghéranda-szamhitá) név szerint szereplő ászanák. */
export const CLASSIC = new Set([
  "siddhasana", "padmasana", "vajrasana", "virasana", "gomukhasana", "paschimottanasana", "matsyendrasana", "bhujangasana",
  "shalabhasana", "dhanurasana", "ustrasana", "matsyasana", "viparita-karani", "savasana", "vrksasana", "garudasana",
  "utkatasana", "svastikasana", "bhadrasana", "simhasana", "mandukasana", "kurmasana", "mayurasana", "kukkutasana",
  "makarasana", "baddha-padmasana",
]);

/** Az astanga vinjásza sorozatai, a gyakorlási sorrendben (K. Pattabhi Jois tanítása szerint, egyszerűsítve). */
export const ASHTANGA_SERIES: Record<AshtangaSeriesId, { label: string; description: string; slugs: string[] }> = {
  napudvozlet: {
    label: "Napüdvözlet (A és B)",
    description: "A gyakorlás nyitánya: a légzéshez kötött, ismétlődő mozdulatsor felmelegít, és beállítja a légzés ritmusát.",
    slugs: ["tadasana", "urdhva-hastasana", "uttanasana", "ardha-uttanasana", "chaturanga", "urdhva-mukha-svanasana", "adho-mukha-svanasana", "utkatasana", "virabhadrasana-1"],
  },
  allo: {
    label: "Álló sorozat",
    description: "Minden sorozat előtt végzett álló helyzetek: a lábak ereje, a csípő mozgástere és az egyensúly.",
    slugs: ["padangusthasana", "padahastasana", "trikonasana", "parivrtta-trikonasana", "parsvakonasana", "parivrtta-parsvakonasana", "prasarita-padottanasana", "parsvottanasana", "utthita-hasta-padangusthasana", "ardha-baddha-padmottanasana", "utkatasana", "virabhadrasana-1", "virabhadrasana-2"],
  },
  elso: {
    label: "Első sorozat (Joga csikitszá)",
    description: "A „jógaterápia” nevű első sorozat főleg előrehajlásokból és csípőnyitókból áll; a hagyomány szerint a testet tisztítja és rendezi.",
    slugs: ["dandasana", "paschimottanasana", "purvottanasana", "ardha-baddha-padma-paschimottanasana", "triang-mukhaikapada-paschimottanasana", "janu-sirsasana", "marichyasana-a", "marichyasana-b", "marichyasana-c", "marichyasana-d", "navasana", "bhujapidasana", "kurmasana", "supta-kurmasana", "garbha-pindasana", "kukkutasana", "baddha-konasana", "upavistha-konasana", "supta-konasana", "supta-padangusthasana", "ubhaya-padangusthasana", "urdhva-mukha-paschimottanasana", "setu-bandhasana"],
  },
  masodik: {
    label: "Második sorozat (Nádí sódhana)",
    description: "A „csatornatisztító” második sorozat hátrahajlásokra, csavarásokra és kartámaszokra épül; az első sorozat biztos ismeretét feltételezi.",
    slugs: ["pasasana", "krounchasana", "shalabhasana", "bhekasana", "dhanurasana", "ustrasana", "laghu-vajrasana", "kapotasana", "supta-vajrasana", "bakasana", "bharadvajasana", "ardha-matsyendrasana", "tittibhasana", "pincha-mayurasana", "mayurasana", "gomukhasana"],
  },
  zaro: {
    label: "Záró sorozat",
    description: "Minden gyakorlás végén: hátrahajlás, fordított helyzetek, lótuszülés és pihenés.",
    slugs: ["urdhva-dhanurasana", "sarvangasana", "halasana", "karnapidasana", "urdhva-padmasana", "pindasana", "matsyasana", "uttana-padasana", "sirsasana", "baddha-padmasana", "yoga-mudrasana", "padmasana", "tolasana", "savasana"],
  },
};

export const ASHTANGA_ORDER: AshtangaSeriesId[] = ["napudvozlet", "allo", "elso", "masodik", "zaro"];

export const STYLES: Record<AsanaStyleId, { label: string; short: string }> = {
  klasszikus: { label: "Klasszikus hatha (Pradípiká, Ghéranda)", short: "Klasszikus hatha" },
  iyengar: { label: "Iyengar (Light on Yoga)", short: "Iyengar" },
  "astanga-napudvozlet": { label: "Astanga: napüdvözlet", short: "Astanga napüdvözlet" },
  "astanga-allo": { label: "Astanga: álló sorozat", short: "Astanga álló" },
  "astanga-elso": { label: "Astanga: első sorozat", short: "Astanga I." },
  "astanga-masodik": { label: "Astanga: második sorozat", short: "Astanga II." },
  "astanga-zaro": { label: "Astanga: záró sorozat", short: "Astanga záró" },
};

export const STYLE_ORDER: AsanaStyleId[] = ["klasszikus", "iyengar", "astanga-napudvozlet", "astanga-allo", "astanga-elso", "astanga-masodik", "astanga-zaro"];

export function stylesOf(a: Asana): AsanaStyleId[] {
  const out: AsanaStyleId[] = [];
  if (CLASSIC.has(a.slug)) out.push("klasszikus");
  if (a.history.texts.includes(LOY)) out.push("iyengar");
  for (const s of ASHTANGA_ORDER) if (ASHTANGA_SERIES[s].slugs.includes(a.slug)) out.push(`astanga-${s}`);
  return out;
}
