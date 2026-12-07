import type { StateId } from "@/types/meditation";
import type { MantraFormId, MantraGoalId, MantraModeId, MantraTraditionId } from "@/types/mantra";

export const TRADITIONS: Record<
  MantraTraditionId,
  { letter: string; label: string; short: string; region: string; era: string; description: string }
> = {
  vedikus: {
    letter: "A",
    label: "Védikus és upanisadi szent szótagok, békefohászok",
    short: "Védikus, upanisadi",
    region: "Indiai szubkontinens",
    era: "Kr. e. 1500 körül (Rigvéda) · Kr. e. 800-200 (fő Upanisadok)",
    description:
      "A legrégebbi indiai szövegrétegből származó szent szótagok és békefohászok (sánti-mantrák). Az Upanisadok tanulmányozása előtt és után recitálják őket, ma a jógaórák és az iskolák nyitó és záró fohászaként is élnek. Ide csak azok kerültek, amelyeket a nagy hagyományőrző intézmények nyilvánosan, mindenkinek tanítanak.",
  },
  joga: {
    letter: "B",
    label: "Jógaiskolák invokációi és jókívánság-fohászai",
    short: "Jógaiskolák",
    region: "India, később világszerte",
    era: "középkori és újkori szövegek · a 20. századi jógaiskolák gyakorlata",
    description:
      "A modern jógaiskolák (Krisnamácsárja vonalai, Sivánanda, Himalájai Intézet és mások) óráinak nyitó és záró fohászai, valamint olyan jókívánság-versek, amelyeket a hagyomány minden élőlény javára mond. Vallási kötődésük laza, a jógaórákon bárki elmondhatja őket.",
  },
  hindu: {
    letter: "C",
    label: "Siva, az Istenanya és a szmárta istenek nevei",
    short: "Hindu istennevek",
    region: "Indiai szubkontinens",
    era: "a puránák korától (Kr. u. 4. század) napjainkig",
    description:
      "Istenségek nevével mondott hódoló formulák (námamantrák) a saiva, a sákta és a szmárta hagyományból. Csak a bídzsaszótag nélküli, „Om ... namah” szerkezetű vagy refrénszerű formák kerültek be, amelyeket a hagyomány szerint bárki mondhat; a bídzsamantrák (például Hrím, Klím, Gam) beavatáshoz kötöttek, ezért kimaradtak.",
  },
  vaisnava: {
    letter: "D",
    label: "Vaisnava bhakti és kírtan",
    short: "Vaisnava bhakti",
    region: "Bengál, Észak-India, Mahárástra, világszerte",
    era: "a 15-17. századi bhakti-mozgalmaktól napjainkig",
    description:
      "Krisna és Ráma nevének közös éneklése (kírtan) és csendes ismétlése (dzsapa). A bhakti-mozgalmak alaptétele, hogy Isten neve mindenkié, kasztra, nemre és beavatásra való tekintet nélkül, ezért ezek a legnyitottabb mantrák közé tartoznak.",
  },
  szikh: {
    letter: "E",
    label: "Szikh hagyomány és gurmukhí mantrák",
    short: "Szikh, gurmukhí",
    region: "Pandzsáb, világszerte",
    era: "Guru Nának (1469-1539) tanításától napjainkig",
    description:
      "A szikh vallás a Név (Nám) ismétlését (nám szimran) minden ember útjának tartja. Ide tartoznak a szikh alapszövegek mantrái és a kundalini jóga (3HO) gurmukhí nyelvű mantrái, amelyeket ez a mozgalom minden óráján nyilvánosan tanít.",
  },
  dzsain: {
    letter: "F",
    label: "Dzsain hagyomány",
    short: "Dzsain",
    region: "Nyugat- és Dél-India",
    era: "Kr. e. 6. század (Mahávíra) · a mantrák a kánon korából",
    description:
      "A dzsain vallás egyetemes hódolat- és megbocsátásfohászai. Egyetlen személyes istenhez sem szólnak: a felszabadult lelkek és a tanítók erényeit idézik, ezért a hagyomány szerint bárki elmondhatja őket.",
  },
  theravada: {
    letter: "G",
    label: "Théraváda buddhizmus (páli recitációk)",
    short: "Théraváda",
    region: "Srí Lanka, Mianmar, Thaiföld, Laosz, Kambodzsa",
    era: "Kr. e. 5-1. század (páli kánon)",
    description:
      "A páli nyelvű recitációk (vandaná, paritta) a théraváda kolostorok és laikus közösségek napi gyakorlatának részei. Nem titkos szövegek: a templomokban együtt mondják őket, és a meditációs központok kezdőknek is tanítják.",
  },
  tibeti: {
    letter: "H",
    label: "Tibeti buddhizmus",
    short: "Tibeti buddhizmus",
    region: "Tibet, Himalája, Mongólia",
    era: "Kr. u. 8. századtól",
    description:
      "A tibeti hagyományban sok mantra csak felhatalmazás (wang) és szövegátadás (lung) után gyakorolható. Ide csak azok kerültek, amelyekről a hagyomány elismert tanítói nyilvánosan kijelentik, hogy bárki recitálhatja őket; ezeknél az átadás mélyíti a gyakorlást, de nem feltétele.",
  },
  keletazsiai: {
    letter: "I",
    label: "Kelet-ázsiai buddhizmus (Tiszta Föld, zen, Nicsiren, singon)",
    short: "Kelet-ázsiai buddhizmus",
    region: "Kína, Japán, Korea, Vietnám",
    era: "Kr. u. 5-13. század",
    description:
      "A kelet-ázsiai buddhizmusban a név és a dháraní recitálása a laikusok mindennapi gyakorlata. A templomok imakönyvei nyilvánosak, a recitációkat a közösség együtt végzi; a Tiszta Föld és a Nicsiren iskolák kifejezetten a beavatás nélküli, mindenki számára elérhető gyakorlást hangsúlyozzák.",
  },
};

export const TRADITION_ORDER: MantraTraditionId[] = ["vedikus", "joga", "hindu", "vaisnava", "szikh", "dzsain", "theravada", "tibeti", "keletazsiai"];

export const FORMS: Record<MantraFormId, { label: string; description: string }> = {
  szotag: { label: "Szent szótag, rövid formula", description: "Egy-két szótag vagy rövid szó, amely önmagában hordozza a jelentést." },
  nev: { label: "Névismétlés", description: "Egy istenség, tanító vagy a Valóság nevének ismétlése (náma-dzsapa)." },
  fohasz: { label: "Béke- és jókívánság-fohász", description: "Vers vagy rövid szöveg, amely békét, jóllétet kíván önmagunknak és másoknak." },
  hodolat: { label: "Hódolat, menedékvétel", description: "Tisztelet kifejezése egy tanító, egy eszmény vagy a tanítás iránt." },
  dharani: { label: "Dháraní, hosszabb szent szöveg", description: "Hosszabb, többsoros recitáció, amelyet egészében mondanak el." },
  kirtan: { label: "Kírtan, közös éneklés", description: "Előénekes és közösség váltakozó éneklése, dallammal, gyakran hangszerrel." },
};

export const MODES: Record<MantraModeId, { label: string; description: string }> = {
  hangos: { label: "Hangosan", description: "Hallhatóan kimondva vagy énekelve (vácsika)." },
  suttogo: { label: "Suttogva", description: "Ajakmozgással, alig hallhatóan (upámsu)." },
  belso: { label: "Belül", description: "Hang nélkül, gondolatban ismételve (mánasza)." },
  kozos: { label: "Közösen", description: "Csoportban, kórusban vagy előénekessel váltakozva." },
  legzes: { label: "Légzéshez kötve", description: "A szótagok a be- és a kilégzés ritmusát követik." },
};

export const GOALS: Record<MantraGoalId, string> = {
  nyugalom: "Megnyugvás, stresszoldás",
  fokusz: "Fókusz, koncentráció",
  egyutterzes: "Jóindulat, együttérzés",
  odaadas: "Odaadás, hála",
  kozosseg: "Közös éneklés, közösség",
  alvas: "Esti elcsendesedés",
  napirend: "A nap vagy a gyakorlás keretezése",
};

/**
 * A szigorú nyíltsági szabály miatt kimaradt, ismert mantrák (a módszertani részben jelennek meg).
 * Nem azt állítjuk, hogy ezek veszélyesek: a saját hagyományuk köti őket átadáshoz, vagy a hagyomány megosztott.
 */
export const EXCLUDED: { name: string; reason: string }[] = [
  {
    name: "Gájatrí-mantra",
    reason: "A védikus hagyomány egy része upanajana-beavatáshoz köti; más irányzatok (például az Árja Szamádzs) bárkinek tanítják. Mivel a hagyomány megosztott, kimaradt.",
  },
  {
    name: "Mahámritjundzsaja-mantra",
    reason: "Rigvédikus mantra, amelynek recitálását a hagyomány egy része szintén beavatáshoz köti. A megosztott megítélés miatt kimaradt.",
  },
  {
    name: "Bídzsamantrák (például Hrím, Srím, Klím, Aim, Gam, Dum)",
    reason: "A tantrikus hagyományban a bídzsaszótagokat és az ezeket tartalmazó istenmantrákat a tanító adja át, gyakran személyre szabva.",
  },
  {
    name: "Mahávákják (Aham brahmászmi, Tat tvam aszi)",
    reason: "Az advaita hagyományban ezeket a „nagy mondásokat” a szerzetesi (szannjásza) beavatáskor adják át a tanítványnak.",
  },
  {
    name: "Om namó nárájanája, Om namó bhagavaté vászudévája",
    reason: "A srívaisnava és több más vaisnava vonal ezeket a beavatás (pancsa-szamszkára, díksá) részeként adja át.",
  },
  {
    name: "Vadzsraszattva százszótagú mantrája és a tantrikus istenségek mantrái",
    reason: "A tibeti hagyományban felhatalmazáshoz (wang) és szövegátadáshoz (lung) kötöttek.",
  },
  {
    name: "A transzcendentális meditáció és más szervezetek személyes mantrái",
    reason: "Ezeket a szervezet a beavatáskor, egyénileg adja, és a hagyomány szerint titokban kell tartani.",
  },
];

/** Magyar kiejtési kulcs a szanszkrit és páli átíráshoz. */
export const PRONUNCIATION_KEY: [string, string][] = [
  ["a", "rövid, nyílt hang, a magyar „a” és „á” között"],
  ["ā, á", "hosszú „á”"],
  ["i, ī", "rövid „i”, hosszú „í”"],
  ["u, ū", "rövid „u”, hosszú „ú”"],
  ["e, o", "mindig hosszú: „é”, „ó”"],
  ["ṃ, ṅ", "orrhangzó: „m” vagy „ng”, a következő hanghoz igazodva"],
  ["ḥ", "lehelet, az előző magánhangzó halk visszhangjával („namah”: „namaha”)"],
  ["c", "„cs”"],
  ["j", "„dzs”"],
  ["y", "„j”"],
  ["ś, ṣ", "„s” (mint a „sas” szóban)"],
  ["s", "„sz”"],
  ["v", "„v”, szó elején gyakran a „v” és a „w” között"],
  ["kh, gh, th, dh, ph, bh", "hehezetes mássalhangzó: a hangot rövid lehelet követi"],
  ["ṭ, ḍ, ṇ", "a nyelv hegye hátrahajlik a szájpadláson (retroflex)"],
];

/** Az állapotalapú ajánló mantrákra szabott iránya (az állapotok leírása a meditációs rendszertanból jön). */
export const STATE_HINTS: Record<StateId, string> = {
  tulporgott:
    "Lassú, ritmikus, hangos vagy zümmögő recitáció hosszú kilégzéssel. A ritmikus ismétlés magától lassítja a légzést, a zümmögő zárás pedig nyugtató rezgést ad.",
  befagyott:
    "Hangos, közös éneklés, kírtan: a hang, a ritmus és a közösség fokozatosan aktivál. Ha egyedül vagy, egy dallamos, hangosan énekelt mantra is segíthet.",
  ragodo:
    "Egyetlen szó vagy rövid formula egyenletes ismétlése. Az ismételt szó leköti a belső monológ „csatornáját”, így a körbejáró gondolatoknak kevesebb tér marad.",
  szetszort:
    "Rövid, légzéshez kötött szó vagy málával számolt ismétlés. A számolás és a légzés ritmusa kapaszkodót ad a figyelemnek.",
  kimerult:
    "Erőfeszítés nélküli, halk vagy belső ismétlés, akár fekve, elalvás előtt. Itt nem a hosszú recitáció a cél, hanem a gondoskodás érzése.",
  onkritikus:
    "Jókívánság- és megbocsátásfohászok, az együttérzés mantrái. A jóindulatot kifejező mondatok ismétlése szelíden ellensúlyozza a belső kritikus hangot.",
  keresgelo:
    "Elmélkedő fohászok és szövegek, amelyek jelentésén érdemes elidőzni: békefohászok, a múlandóság és az önazonosság kérdéseit érintő versek.",
};
