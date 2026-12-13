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
    description: "A „csatornatisztító” második sorozat hátrahajlásokra, láb a fej mögött helyzetekre, csavarásokra és kartámaszokra épül; az első sorozat biztos ismeretét feltételezi.",
    note: "Mind a 27 helyzet külön adatlapon szerepel, a sorozat sorrendjében. A sáska és a láb a fej mögött helyzetek a sorozatban több változatban (A, B, C) követik egymást; ezeket az adatlap írja le.",
    slugs: ["pasasana", "krounchasana", "shalabhasana", "bhekasana", "dhanurasana", "parsva-dhanurasana", "ustrasana", "laghu-vajrasana", "kapotasana", "supta-vajrasana", "bakasana", "bharadvajasana", "ardha-matsyendrasana", "eka-pada-sirsasana", "dwi-pada-sirsasana", "yoga-nidrasana", "tittibhasana", "pincha-mayurasana", "karandavasana", "mayurasana", "nakrasana", "vatayanasana", "parighasana-astanga", "gomukhasana", "supta-urdhva-pada-vajrasana", "mukta-hasta-sirsasana", "baddha-hasta-sirsasana"],
  },
  "astanga-harmadik": {
    group: "astanga",
    label: "Harmadik sorozat (Advanced A, Szthira bhága)",
    short: "Astanga III.",
    description: "Az első haladó sorozat nagy erőt és mozgásteret igénylő kartámaszokra, láb a fej mögött helyzetekre és mély hátrahajlásokra épül; csak a második sorozat biztos ismerete után tanítják.",
    note: "A sorozat helyzetei a leggyakrabban közölt sorrendben. Több helyzet a sorozatban két vagy három változatban (A, B, C) szerepel; ezeket az adatlap írja le. A tanárok listái kisebb pontokban eltérnek egymástól.",
    slugs: ["vasisthasana", "vishvamitrasana", "kasyapasana", "chakorasana", "bhairavasana", "skandasana-astanga", "durvasasana", "urdhva-kukkutasana", "galavasana", "eka-pada-bakasana", "eka-pada-koundinyasana", "astavakrasana", "purna-matsyendrasana", "viranchyasana", "viparita-dandasana", "eka-pada-viparita-dandasana", "viparita-shalabhasana", "ganda-bherundasana", "hanumanasana", "supta-trivikramasana", "dighasana", "trivikramasana", "natarajasana", "raja-kapotasana", "eka-pada-rajakapotasana"],
  },
  "astanga-negyedik": {
    group: "astanga",
    label: "Negyedik sorozat (Advanced B, Szthira bhága)",
    short: "Astanga IV.",
    description: "A második haladó sorozat a harmadikra épül: még mélyebb hátrahajlásokat, a test mögé kulcsolt kéztartásokat és láb a fej mögött kartámaszokat tartalmaz. Nagyon kevesen gyakorolják, és csak tanári engedéllyel.",
    note: "A negyedik sorozatnak nincs egységesen közölt listája; itt azok a helyzetek látszanak, amelyekben a források egyeznek, a gyakori sorrendben. Nem szerepel külön adatlapon a Nahusászana (A, B, C), a Sajanászana, a Buddhászana, a Kapilászana, a Marícsjászana E, F, G és H, a Bhudzsa-, a Parsva- és az Adho-dandászana, valamint az Omkárászana. A régi felosztás a harmadik utáni részt egyetlen Advanced B sorozatként, az újabb a negyedik, ötödik és hatodik sorozatként tanítja; az ötödik és a hatodik sorozat teljes listáját nyilvánosan nem közlik egységesen, ezért az enciklopédia nem dolgozza fel.",
    slugs: ["mulabandhasana", "vrschikasana", "akarna-dhanurasana", "padangustha-dhanurasana", "yoga-dandasana", "urdhva-dandasana", "samakonasana"],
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
    description: "A sivánanda és a bihari iskola tizenkét lépéses napüdvözlete: a lépések a légzés ritmusára követik egymást, és a sorozat a második felében visszafelé ismétlődik.",
    note: "Az alacsony kitörés és az álló előrehajlás ebben a sorozatban kissé más kéztartással szerepel, mint az adatlapon.",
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
  astanga: { label: "Astanga vinjásza", order: ["astanga-napudvozlet", "astanga-allo", "astanga-elso", "astanga-masodik", "astanga-harmadik", "astanga-negyedik", "astanga-zaro"] },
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
