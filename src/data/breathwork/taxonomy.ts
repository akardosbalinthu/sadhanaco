import type {
  BreathEffectId,
  BreathGoalId,
  BreathLevelId,
  BreathPhaseKind,
  BreathRiskId,
  BreathRoute,
  BreathSchoolId,
  BreathStateId,
  CautionLevel,
  Difficulty,
  EvidenceLevel,
} from "@/types/breathwork";

/** Hagyományvonalak, irányzatok (A–I). */
export const SCHOOLS: Record<
  BreathSchoolId,
  { letter: string; label: string; short: string; region: string; era: string; description: string }
> = {
  hatha: {
    letter: "A",
    label: "Klasszikus hatha-jóga pránájáma",
    short: "Hatha-jóga pránájáma",
    region: "Indiai szubkontinens",
    era: "Patandzsali (kb. 2-4. század) · a hatha-jóga kézikönyvei a 15-17. században",
    description:
      "A pránájáma a jóga nyolc ágának negyedik lépcsője: a légzés tudatos szabályozása, megnyújtása és megtartása. A rendszert a Hatha-jóga-pradípiká, a Ghéranda-szamhitá és a Síva-szamhitá írja le, a 20. században Krisnamácsárja, B. K. S. Iyengar és a bihari iskola rendszerezte újra. A gyakorlatok a légzési fázisok arányaira, a zárakra (bandha) és a légúti ellenállásra épülnek.",
  },
  kundalini: {
    letter: "B",
    label: "Kundaliní-jóga és tantrikus légzéstechnikák",
    short: "Kundaliní és tantra",
    region: "India, 1969-től világszerte",
    era: "tantrikus gyökerek · mai formájában Yogi Bhajan tanításából (1969-től)",
    description:
      "A kundaliní-jóga dinamikus, gyakran szájon át végzett, ritmikus légzéseket kapcsol testtartásokhoz, zárakhoz és mantrához. A technikák egy része a klasszikus pránájáma változata, más része a 20. századi tanítási anyagban jelent meg. Sok gyakorlat élénkítő, hiperventilációs összetevővel.",
  },
  tibeti: {
    letter: "C",
    label: "Tibeti buddhizmus és bön",
    short: "Tibeti és bön",
    region: "Tibet, Himalája",
    era: "a 8-11. századi tantrikus vonalaktól",
    description:
      "A tibeti hagyomány a légzést a finom test (csatornák, szelek, cseppek) tanításának keretében használja. A tisztító légzések, a vázalégzés és a tummo hagyományosan tanári átadáshoz kötött, meditációval és vizualizációval együtt végzett gyakorlatok.",
  },
  taoista: {
    letter: "D",
    label: "Taoista csikung és harcművészeti légzés",
    short: "Csikung és harcművészet",
    region: "Kína, Japán, Oroszország",
    era: "a Han-kori egészségmegőrző (jangseng) szövegektől a modern karatéig, aikidóig és systemáig",
    description:
      "A kínai hagyomány a lassú, finom, alsó hasi (dantien) légzést az egészségmegőrzés és a belső művészetek alapjának tekinti. A japán harcművészetek ehhez feszítő és ellazító légzéseket tesznek, amelyek a törzs stabilitását és a feszültség levezetését szolgálják. Ide soroljuk az aikidó és az orosz systema harcművészeti légzéselveit is.",
  },
  szufi: {
    letter: "E",
    label: "Szúfi légzésgyakorlatok",
    short: "Szúfi hagyomány",
    region: "Közel-Kelet, Dél-Ázsia, a 20. századtól Európa és Észak-Amerika",
    era: "a középkori szúfi rendektől (a lélegzet tudatossága) Inájat Khán 20. századi tanításáig",
    description:
      "A szúfi hagyományban a lélegzet tudatossága (pász-i anfász) a szív figyelmének és Isten emlékezetének része. A légzésgyakorlatokat a dzikr és a meditáció előkészítéseként, tanítói kapcsolatban, vallási keretben gyakorolják; nyugaton Hazrat Inájat Khán tanítása tette ismertté őket.",
  },
  klinikai: {
    letter: "F",
    label: "Modern klinikai, idegtudományi és orvosi légzésterápiák",
    short: "Klinikai és idegtudományi",
    region: "Európa, Észak-Amerika, Oroszország",
    era: "1950-es évektől",
    description:
      "Standardizált, vizsgálható protokollok a légzés autonóm hatásainak célzott használatára: lassú, rezonancia-légzés, megnyújtott kilégzés, rekeszlégzés, a diszfunkcionális légzés és a légúti betegségek fizioterápiája. Ez a legjobban kutatott terület.",
  },
  szomatikus: {
    letter: "G",
    label: "Szomatikus, pszichoterápiás és vokális légzésmunka",
    short: "Szomatikus és vokális",
    region: "Európa, Észak-Amerika",
    era: "a 19. századi bel canto énekiskoláktól a 20. századi testpszichoterápiákig",
    description:
      "A légzés itt az érzelmek, a testtartás és a hang közvetítője. A testpszichoterápiás irányzatok (Reich, Lowen, Levine) a légzés gátoltságát az érzelmi feszültség jelének tekintik; a hangpedagógia a kilégzés egyenletes szabályozását tanítja.",
  },
  katarzis: {
    letter: "H",
    label: "Katarzis-alapú, alkalizáló és tudatállapot-módosító légzésmunka",
    short: "Katarzis és hiperventiláció",
    region: "Észak-Amerika, Európa",
    era: "1970-es évektől",
    description:
      "Tartós, felgyorsított vagy összekapcsolt légzés, amely a vér szén-dioxid-szintjének csökkentésével (hipokapnia) erős testi és lelki élményeket, megváltozott tudatállapotot idéz elő. A legintenzívebb csoport: a kizáró okok gondos átgondolását és tapasztalt vezetőt igényel, víz közelében tilos.",
  },
  sport: {
    letter: "I",
    label: "Sportélettani, teljesítményfokozó és szabadtüdős légzéstechnikák",
    short: "Sport és szabadtüdős merülés",
    region: "világszerte",
    era: "20-21. század",
    description:
      "A légzőizmok erősítése, a szén-dioxid- és hipoxia-tolerancia edzése, a mozgáshoz kötött ritmus és a szabadtüdős merülés speciális technikái. Több gyakorlat kifejezetten veszélyes (eszméletvesztés, barotrauma): ezeket kizárólag szárazon, felügyelettel vagy képzett oktatóval szabad végezni.",
  },
};

export const SCHOOL_ORDER: BreathSchoolId[] = ["hatha", "kundalini", "tibeti", "taoista", "szufi", "klinikai", "szomatikus", "katarzis", "sport"];

export const EFFECTS: Record<BreathEffectId, { label: string; short: string; description: string }> = {
  paraszimpatikus: {
    label: "Paraszimpatikus, nyugtató",
    short: "Nyugtató",
    description: "Lassú, megnyújtott kilégzésű légzés: erősíti a vagális szabályozást, csökkenti a szívfrekvenciát és az izgalmi szintet.",
  },
  szimpatikus: {
    label: "Szimpatikus, energetizáló",
    short: "Energetizáló",
    description: "Gyors, aktív, hangsúlyos belégzésű vagy pumpáló légzés: emeli az éberséget és a szívfrekvenciát.",
  },
  egyensuly: {
    label: "Autonóm egyensúlyteremtő",
    short: "Egyensúlyteremtő",
    description: "Egyenletes vagy rezonancia-ritmus: a szimpatikus és paraszimpatikus szabályozás rugalmas egyensúlyát támogatja, a HRV-t növeli.",
  },
  co2: {
    label: "CO2-tolerancia növelő, hipoventillációs",
    short: "CO2-tolerancia",
    description: "Csökkentett légzésvolumen vagy légzésvisszatartás: a szén-dioxid iránti érzékenység csökkentése, a légszomj tűrése.",
  },
  hiperventillacios: {
    label: "Hiperventilációs, hipokapniás-alkalizáló",
    short: "Hiperventilációs",
    description: "A szükségletnél nagyobb légzésperctérfogat: a vér CO2-szintje csökken, a pH emelkedik (respiratorikus alkalózis), az agyi erek szűkülnek.",
  },
  huto: {
    label: "Hűtő, hőszabályozó",
    short: "Hűtő",
    description: "A belégzett levegő párolgásos hűtése a nyelven, a fogakon, az ajkakon át; jellemzően nyugtató hatással.",
  },
  hangkepzo: {
    label: "Hangképző, vagus-stimuláló",
    short: "Hangképző",
    description: "Kilégzés közbeni hangadás vagy félig zárt hangcsatorna: megnyújtja a kilégzést, rezonanciát kelt, a gége és a garat vagus-területét érinti.",
  },
  biomechanikai: {
    label: "Biomechanikai, rekeszizom-erősítő",
    short: "Biomechanikai",
    description: "A légzőizmok, a rekeszizom, a bordakosár és a törzsstabilitás edzése, a légzési minta javítása.",
  },
};

export const LEVELS: Record<BreathLevelId, { label: string; range: string; description: string }> = {
  kezdo: { label: "Kezdő", range: "1-2", description: "Egészséges felnőtt önállóan is biztonsággal elkezdheti." },
  kozephalado: { label: "Középhaladó", range: "3", description: "Az alaplégzések biztos ismerete után, fokozatosan, tanári útmutatással a legjobb." },
  halado: {
    label: "Haladó, felügyeletet igényel",
    range: "4-5",
    description: "Erős élettani hatású; tapasztalt oktató, sok esetben folyamatos felügyelet mellett végzendő.",
  },
};

/** Az 1–5-ös nehézségmérő légzésre vonatkozó leírásai. */
export const BREATH_DIFFICULTY: Record<Difficulty, { label: string; description: string }> = {
  1: { label: "Kezdő", description: "Előzmény nélkül, önállóan is biztonsággal elkezdhető, néhány perc alatt hat." },
  2: { label: "Könnyű", description: "Kezdőknek is való; a pontos kivitelezéshez némi gyakorlás és útmutatás hasznos." },
  3: { label: "Középhaladó", description: "Biztos rekeszlégzés és az alapgyakorlatok ismerete után ajánlott; erősebb élettani hatású." },
  4: { label: "Haladó", description: "Intenzív hatású: tapasztalt oktató, fokozatos felépítés és a kizáró okok átgondolása szükséges." },
  5: { label: "Leghaladóbb", description: "Komoly kockázatú: kizárólag képzett oktatóval, felügyelet mellett, megalapozott gyakorlás után." },
};

export const GOALS: Record<BreathGoalId, string> = {
  szorongas: "Akut szorongás oldása",
  stressz: "Stresszcsökkentés",
  alvas: "Alvás támogatása",
  fokusz: "Fókusz, mentális tisztaság",
  energia: "Energia, éberség",
  hrv: "HRV-fejlesztés",
  sport: "Sportteljesítmény, CO2-tolerancia",
  feszultseg: "Elfojtott feszültség oldása",
  legzesminta: "Légzési minta, orrlégzés helyreállítása",
  hang: "Hang és légzéstámasz",
};

export const EVIDENCE: Record<EvidenceLevel, { label: string; description: string }> = {
  eros: { label: "Erős bizonyíték", description: "Több randomizált kontrollált vizsgálat és metaanalízis támasztja alá a fő hatásokat." },
  mersekelt: {
    label: "Mérsékelt bizonyíték",
    description: "Van kontrollált kutatás, de kevés, kis mintás vagy vegyes eredményű; vagy a rokon technikák kutatásából következtethetünk.",
  },
  elozetes: { label: "Előzetes bizonyíték", description: "Kis vizsgálatok, élettani mérések; a hatások valószínűek, de nem igazoltak." },
  nincs: {
    label: "Nincs célzott kutatás",
    description: "Magára a technikára nincs érdemi vizsgálat; a leírt mechanizmusok a légzésélettanból és a rokon technikák kutatásából levont, óvatos következtetések.",
  },
};

export const CAUTION: Record<CautionLevel, { label: string; description: string }> = {
  alap: {
    label: "Általános óvatosság",
    description: "A legtöbb ember számára biztonságos; a felsorolt helyzetekben érdemes módosítani vagy orvossal egyeztetni.",
  },
  fokozott: {
    label: "Fokozott óvatosság",
    description: "Érezhető élettani hatású (vérnyomás, szívritmus, vér gázai); fokozatosan, a kizáró okok átgondolásával ajánlott.",
  },
  magas: {
    label: "Magas kockázatú, felügyeletet igényel",
    description: "Eszméletvesztés, szívritmuszavar, barotrauma vagy erős lelki reakció lehetséges. Csak egészséges felnőtteknek, képzett vezetővel. Ehhez a technikához nem kínálok ütemezőt.",
  },
};

/** A kiemelt kockázatok egységes figyelmeztetései. */
export const RISKS: Record<BreathRiskId, { label: string; warning: string }> = {
  visszatartas: {
    label: "Légzésvisszatartás",
    warning:
      "A hosszú légzésvisszatartás emeli a vérnyomást, lassíthatja vagy zavarhatja a szívritmust, és hipoxiához vezethet. Soha ne erőltesd a légszomj erős jelzésein túl; szív- és érrendszeri betegségben, kezeletlen magas vérnyomásban, várandósan kerüld.",
  },
  hiperventillacio: {
    label: "Hiperventiláció",
    warning:
      "A felgyorsított, mély légzés csökkenti a vér szén-dioxid-szintjét: zsibbadás, izomgörcs (tetánia), szédülés, szívdobogás, ritkán ájulás léphet fel, és az agyi erek szűkülése miatt hajlamos személyeknél epilepsziás roham is kiváltódhat. Pánikbetegségben, epilepsziában, szívbetegségben, várandósan nem ajánlott. Utána tilos azonnal légzésvisszatartásos merülést végezni. Csak ülve vagy fekve gyakorold: állva az ájulás eleséssel és sérüléssel járhat.",
  },
  tudopakolas: {
    label: "Tüdőpakolás és nyomásváltozás",
    warning:
      "A tüdő túltöltése vagy kiürítése tüdőszövet-sérülést (barotrauma), légmellet, légembóliát, ájulást okozhat. Kizárólag képzett szabadtüdős oktatóval, szárazon, fokozatosan, egészséges tüdővel.",
  },
  viz: {
    label: "Víz és járművezetés",
    warning:
      "Soha ne gyakorold vízben, víz közelében, kádban, medencében, járművezetés vagy gépkezelés közben. A hipoxiás eszméletvesztés figyelmeztető jel nélkül, másodpercek alatt következik be, vízben halálos lehet (sekélyvízi ájulás).",
  },
  erzelmi: {
    label: "Erős lelki reakció",
    warning:
      "Elfojtott érzelmeket, traumatikus emlékeket, szorongást, disszociatív élményt hozhat felszínre. Kezeletlen trauma, PTSD, pszichózis vagy bipoláris zavar esetén csak szakember jóváhagyásával, képzett vezetővel.",
  },
  nyomas: {
    label: "Hasűri és mellkasi nyomás",
    warning:
      "A zárak, a hasi pumpálás és a préselés emeli a hasűri és a mellkasi nyomást: sérv, friss hasi műtét, zöldhályog, ideghártya-leválás, kezeletlen magas vérnyomás és várandósság esetén kerülendő.",
  },
};

export const ROUTES: Record<BreathRoute, string> = {
  orr: "Orron be, orron ki",
  "orr-szaj": "Orron be, szájon ki",
  szaj: "Szájon be, szájon ki",
  valtott: "Váltott orrlyukas",
  "egy-orrlyuk": "Egy orrlyukon be, a másikon ki",
  "nyelv-orr": "Csőbe hajlított nyelven be, orron ki",
  "fog-orr": "Fogakon át be, orron ki",
  "ajak-orr": "Csücsörített ajkakon be, orron ki",
  valtozo: "Változó (a technikán belül)",
};

export const PHASES: Record<BreathPhaseKind, { label: string; short: string }> = {
  be: { label: "Belégzés", short: "Be" },
  bent: { label: "Tartás (bent)", short: "Tartás" },
  ki: { label: "Kilégzés", short: "Ki" },
  kint: { label: "Tartás (kint)", short: "Tartás" },
};

/** Az állapot alapú ajánló. */
export const STATES: Record<BreathStateId, { label: string; feeling: string; direction: string; why: string; caution?: string }> = {
  panik: {
    label: "Akut stressz, pánik közeli állapot",
    feeling: "Hevesen ver a szív, kapkodó, felső mellkasi légzés, szorító érzés, „nem kapok levegőt”.",
    direction: "Egy-két fiziológiás sóhaj, majd lassú, megnyújtott kilégzés orron át; semmi visszatartás, semmi gyorsítás.",
    why: "Pánik közelében a légzés gyakran túl gyors, és a vér CO2-szintje csökken, ami maga is fokozza a tüneteket. A hosszabb kilégzés a baroreflexen és a vagus-idegen át lassítja a szívet; a fiziológiás sóhaj második belégzése újranyithatja a kissé összeesett léghólyagocskákat, ami sokaknál gyorsan enyhíti a légszomj érzését.",
    caution: "Ilyenkor kerüld a hosszú légzésvisszatartást és minden hiperventilációs technikát. Ha a tünetek mellkasi fájdalommal, kisugárzó fájdalommal, ájulással járnak, hívj orvost.",
  },
  alvas: {
    label: "Elalvási nehézség",
    feeling: "Fáradt vagy, mégsem tudsz leállni; pörgő gondolatok, nyugtalan test este.",
    direction: "Lassú, hosszú kilégzésű légzés, bal orrlyukas vagy zümmögő légzés, 4-7-8 ritmus, fekve is végezhető gyakorlatok.",
    why: "A percenként 4-6 légvételes, hosszabb kilégzésű ritmus csökkenti a szívfrekvenciát és a szimpatikus aktivitást, ami az elalvás élettani előfeltétele. A számolás vagy a hang egyben a gondolatok elterelésére is jó horgony.",
    caution: "Ha a visszatartás feszültséget kelt, hagyd el: a lényeg a hosszú, könnyű kilégzés. Alvási apnoé gyanújánál orvosi kivizsgálás szükséges.",
  },
  faradt: {
    label: "Fáradtság, délutáni energiamélypont",
    feeling: "Tompaság, ásítozás, nehéz koncentrálni, elnehezült test.",
    direction: "Rövid, élénkítő, aktív belégzésű vagy pumpáló légzés: jobb orrlyukas belégzés, szakaszos belégzés, lassú tempójú kapálabháti, néhány körben.",
    why: "A gyorsabb, hangsúlyos belégzésű légzés növeli a szimpatikus aktivitást, a szívfrekvenciát és az éberséget; néhány perc elég. A hatás rövid távú: tartós fáradtságnál az alvás, a táplálkozás és a mozgás a fő kérdés.",
    caution: "Az élénkítő technikák magas vérnyomás, szívbetegség, epilepszia és várandósság esetén nem ajánlottak; szédülésnél azonnal térj vissza a nyugodt légzéshez.",
  },
  ragodo: {
    label: "Rágódás, szétszórtság",
    feeling: "Ugráló figyelem, körbejáró gondolatok, nehéz egy dologra figyelni.",
    direction: "Egyenletes, számolt ritmusú légzés: dobozlégzés, koherens légzés, háromszög-légzés, váltott orrlyukas légzés.",
    why: "A ritmus számolása lefoglalja a munkamemóriát, ezért kevesebb hely marad a rágódásnak; az egyenletes, lassú ütem egyúttal a HRV-t növeli. Az elkalandozás észrevétele és a visszatérés a számoláshoz maga a figyelemedzés.",
  },
  elfojtott: {
    label: "Elfojtott feszültség, bent rekedt érzelmek",
    feeling: "Szorítás a mellkasban, összeszorított állkapocs, bent rekedt düh vagy sírás, „be vagyok zárva”.",
    direction: "Enyhébb formában hangadás, oroszlánlégzés, mély, vibráló kilégzés; erőteljesebb formában aktív, alkalizáló vagy összekapcsolt légzés, kizárólag biztonságos keretben.",
    why: "A hangos, aktív kilégzés és a test mozgása levezeti a felgyűlt szimpatikus feszültséget; a hiperventilációs technikák erős testi élménnyel (bizsergés, remegés) és érzelmi felszabadulással járhatnak, ezt a résztvevők gyakran megkönnyebbülésként írják le.",
    caution: "A hiperventilációs és katarzis-alapú légzés kezeletlen trauma, PTSD, pánikbetegség, epilepszia, szívbetegség, magas vérnyomás, pszichiátriai betegség és várandósság esetén nem ajánlott. Kezdd a szelídebb, hangadásos formákkal, és az intenzív módszereket tapasztalt vezetővel végezd, soha ne víz közelében.",
  },
  teljesitmeny: {
    label: "Vizsga, előadás, verseny előtt",
    feeling: "Izgalom, remegő kéz, gyors szívverés, de ébernek és pontosnak kell lenned.",
    direction: "Rövid, egyenletes, számolt légzés: dobozlégzés, taktikai légzés, koherens légzés, néhány perc megnyújtott kilégzés.",
    why: "Ezek a technikák nem kapcsolják le az éberséget, csak az izgalmi szintet hozzák a teljesítményhez optimális tartományba. Az egyenletes ritmus segít megőrizni a finommotorikát és a gondolkodás tisztaságát.",
  },
};

export const STATE_ORDER: BreathStateId[] = ["panik", "alvas", "faradt", "ragodo", "elfojtott", "teljesitmeny"];
