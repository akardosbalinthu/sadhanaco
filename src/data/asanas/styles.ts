import type { Asana, AsanaStyleId, SequenceGroupId, SequenceId } from "@/types/asana";
import { LOY } from "./sources";

/** A klasszikus hatha-kézikönyvekben (Hatha-jóga-pradípiká, Ghéranda-szamhitá) név szerint szereplő ászanák. */
export const CLASSIC = new Set([
  "siddhasana", "padmasana", "vajrasana", "virasana", "gomukhasana", "paschimottanasana", "matsyendrasana", "bhujangasana",
  "shalabhasana", "dhanurasana", "ustrasana", "matsyasana", "viparita-karani", "savasana", "vrksasana", "garudasana",
  "utkatasana", "svastikasana", "bhadrasana", "simhasana", "mandukasana", "kurmasana", "mayurasana", "kukkutasana",
  "makarasana", "baddha-padmasana",
]);

/** A nevezetes sorozatok: az astanga vinjásza sorozatai és a hatha nevezetes sorrendjei, a gyakorlási vagy a szöveg szerinti sorrendben. */
export const SEQUENCES: Record<SequenceId, { group: SequenceGroupId; label: string; short: string; description: string; note?: string; slugs: string[] }> = {
  "astanga-napudvozlet": {
    group: "astanga",
    label: "Napüdvözlet (A és B)",
    short: "Astanga napüdvözlet",
    description: "A gyakorlás nyitánya: a légzéshez kötött, ismétlődő mozdulatsor felmelegít, és beállítja a légzés ritmusát.",
    slugs: ["tadasana", "urdhva-hastasana", "uttanasana", "ardha-uttanasana", "chaturanga", "urdhva-mukha-svanasana", "adho-mukha-svanasana", "utkatasana", "virabhadrasana-1"],
  },
  "astanga-allo": {
    group: "astanga",
    label: "Álló sorozat",
    short: "Astanga álló",
    description: "Minden sorozat előtt végzett álló helyzetek: a lábak ereje, a csípő mozgástere és az egyensúly.",
    slugs: ["padangusthasana", "padahastasana", "trikonasana", "parivrtta-trikonasana", "parsvakonasana", "parivrtta-parsvakonasana", "prasarita-padottanasana", "parsvottanasana", "utthita-hasta-padangusthasana", "ardha-baddha-padmottanasana", "utkatasana", "virabhadrasana-1", "virabhadrasana-2"],
  },
  "astanga-elso": {
    group: "astanga",
    label: "Első sorozat (Primary Series, Joga csikitszá)",
    short: "Astanga I.",
    description: "A „jógaterápia” nevű első sorozat főleg előrehajlásokból és csípőnyitókból áll; a hagyomány szerint a testet tisztítja és rendezi.",
    slugs: ["dandasana", "paschimottanasana", "purvottanasana", "ardha-baddha-padma-paschimottanasana", "triang-mukhaikapada-paschimottanasana", "janu-sirsasana", "marichyasana-a", "marichyasana-b", "marichyasana-c", "marichyasana-d", "navasana", "bhujapidasana", "kurmasana", "supta-kurmasana", "garbha-pindasana", "kukkutasana", "baddha-konasana", "upavistha-konasana", "supta-konasana", "supta-padangusthasana", "ubhaya-padangusthasana", "urdhva-mukha-paschimottanasana", "setu-bandhasana"],
  },
  "astanga-masodik": {
    group: "astanga",
    label: "Második sorozat (Intermediate Series, Nádí sódhana)",
    short: "Astanga II.",
    description: "A „csatornatisztító” második sorozat hátrahajlásokra, csavarásokra és kartámaszokra épül; az első sorozat biztos ismeretét feltételezi.",
    note: "A láb a fej mögött helyzetek és több kartámasz nem szerepel külön adatlapon.",
    slugs: ["pasasana", "krounchasana", "shalabhasana", "bhekasana", "dhanurasana", "ustrasana", "laghu-vajrasana", "kapotasana", "supta-vajrasana", "bakasana", "bharadvajasana", "ardha-matsyendrasana", "tittibhasana", "pincha-mayurasana", "mayurasana", "gomukhasana"],
  },
  "astanga-harmadik": {
    group: "astanga",
    label: "Harmadik sorozat (Advanced A, Szthira bhága)",
    short: "Astanga III.",
    description: "Az első haladó sorozat nagy erőt és mozgásteret igénylő kartámaszokra, láb a fej mögött helyzetekre és mély hátrahajlásokra épül; csak a második sorozat biztos ismerete után tanítják. Utána további haladó sorozatok következnek (a régebbi felosztásban Advanced B, az újabban a negyediktől a hatodikig).",
    note: "A sorozat legtöbb helyzete nem szerepel külön adatlapon; itt azok látszanak, amelyek az enciklopédiában megtalálhatók, alapformájukban (a sorozatban egyesek fogással vagy más lábhelyzettel szerepelnek). A további haladó sorozatok helyzeteit az enciklopédia nem dolgozza fel.",
    slugs: ["vasisthasana", "eka-pada-koundinyasana", "astavakrasana", "hanumanasana", "natarajasana", "eka-pada-rajakapotasana"],
  },
  "astanga-zaro": {
    group: "astanga",
    label: "Záró sorozat",
    short: "Astanga záró",
    description: "Minden gyakorlás végén: hátrahajlás, fordított helyzetek, lótuszülés és pihenés.",
    slugs: ["urdhva-dhanurasana", "sarvangasana", "halasana", "karnapidasana", "urdhva-padmasana", "pindasana", "matsyasana", "uttana-padasana", "sirsasana", "baddha-padmasana", "yoga-mudrasana", "padmasana", "tolasana", "savasana"],
  },
  "hatha-szurja-namaszkar": {
    group: "hatha",
    label: "Napüdvözlet, 12 lépéses (Szúrja namaszkár)",
    short: "Napüdvözlet (12 lépés)",
    description: "A sivánanda és a bihari iskola tizenkét lépéses napüdvözlete: a lépések a légzés ritmusára követik egymást, és a sor a második felében visszafelé ismétlődik.",
    note: "Az alacsony kitörés és az álló előrehajlás ebben a sorban kissé más kéztartással szerepel, mint az adatlapon.",
    slugs: ["tadasana", "urdhva-hastasana", "uttanasana", "anjaneyasana", "phalakasana", "ashtanga-namaskara", "bhujangasana", "adho-mukha-svanasana"],
  },
  "hatha-sivananda": {
    group: "hatha",
    label: "A sivánanda jóga 12 alapászanája (rishikeshi sorozat)",
    short: "Sivánanda 12 alapászana",
    description: "Szvámí Sivánanda tanítványa, Szvámí Visnudévánanda által rendszerezett óraváz: fejállással kezd, a fordított helyzetek és az előre-, hátrahajlások után csavarással, kartámasszal és álló helyzetekkel zárul, közöttük és a végén pihenéssel.",
    note: "A tizedik helyzet a varjú vagy a páva; itt a daru látszik (a varjú és a daru nevét gyakran felcserélik, az adatlap kitér rá).",
    slugs: ["sirsasana", "sarvangasana", "halasana", "matsyasana", "paschimottanasana", "bhujangasana", "shalabhasana", "dhanurasana", "ardha-matsyendrasana", "bakasana", "uttanasana", "trikonasana", "savasana"],
  },
  "hatha-pradipika": {
    group: "hatha",
    label: "A Hatha-jóga-pradípiká 15 ászanája",
    short: "Pradípiká 15 ászana",
    description: "Szvátmárámá 15. századi kézikönyve tizenöt ászanát ír le az első fejezetben, a szöveg sorrendjében. Ez nem óraváz, hanem a hatha legkorábbi ismert ászanagyűjteménye.",
    note: "Néhány név alatt a kézikönyv más helyzetet ír le, mint a mai gyakorlat (például a teknős); ezt az adatlap története jelzi. A felfordított teknős nem szerepel külön adatlapon.",
    slugs: ["svastikasana", "gomukhasana", "virasana", "kurmasana", "kukkutasana", "dhanurasana", "matsyendrasana", "paschimottanasana", "mayurasana", "savasana", "siddhasana", "padmasana", "simhasana", "bhadrasana"],
  },
  "hatha-gheranda": {
    group: "hatha",
    label: "A Ghéranda-szamhitá 32 ászanája",
    short: "Ghéranda 32 ászana",
    description: "A 17. századi kézikönyv harminckét ászanát sorol fel, a szöveg sorrendjében; ezek közül azok látszanak itt, amelyek az enciklopédiában szerepelnek.",
    note: "Néhány név alatt a kézikönyv más helyzetet ír le, mint a mai gyakorlat (például a szék); ezt az adatlap története jelzi.",
    slugs: ["siddhasana", "padmasana", "bhadrasana", "vajrasana", "svastikasana", "simhasana", "gomukhasana", "virasana", "dhanurasana", "savasana", "matsyasana", "matsyendrasana", "paschimottanasana", "utkatasana", "mayurasana", "kukkutasana", "kurmasana", "vrksasana", "mandukasana", "garudasana", "shalabhasana", "makarasana", "ustrasana", "bhujangasana"],
  },
};

export const SEQUENCE_GROUPS: Record<SequenceGroupId, { label: string; order: SequenceId[] }> = {
  astanga: { label: "Astanga vinjásza", order: ["astanga-napudvozlet", "astanga-allo", "astanga-elso", "astanga-masodik", "astanga-harmadik", "astanga-zaro"] },
  hatha: { label: "Hatha", order: ["hatha-szurja-namaszkar", "hatha-sivananda", "hatha-pradipika", "hatha-gheranda"] },
};

export const SEQUENCE_GROUP_ORDER: SequenceGroupId[] = ["astanga", "hatha"];

export function isSequenceId(v: string): v is SequenceId {
  return v in SEQUENCES;
}

export const STYLES: Record<AsanaStyleId, { label: string; short: string }> = {
  klasszikus: { label: "Klasszikus hatha (Pradípiká, Ghéranda)", short: "Klasszikus hatha" },
  iyengar: { label: "Iyengar (Light on Yoga)", short: "Iyengar" },
  astanga: { label: "Astanga vinjásza (bármely sorozat)", short: "Astanga" },
};

export const STYLE_ORDER: AsanaStyleId[] = ["klasszikus", "iyengar", "astanga"];

export function sequencesOf(slug: string): SequenceId[] {
  return SEQUENCE_GROUP_ORDER.flatMap((g) => SEQUENCE_GROUPS[g].order).filter((id) => SEQUENCES[id].slugs.includes(slug));
}

export function stylesOf(a: Asana): AsanaStyleId[] {
  const out: AsanaStyleId[] = [];
  if (CLASSIC.has(a.slug)) out.push("klasszikus");
  if (a.history.texts.includes(LOY)) out.push("iyengar");
  if (sequencesOf(a.slug).some((id) => SEQUENCES[id].group === "astanga")) out.push("astanga");
  return out;
}
