import type { Meditation } from "@/types/meditation";

/** G. Szikh hagyomány (64.) */
export const szikh: Meditation[] = [
  {
    slug: "nam-szimran",
    number: 64,
    name: "Nám szimran (a Név emlékezete)",
    original: { text: "ਨਾਮ ਸਿਮਰਨ nām simran", language: "pandzsábi (gurmukhí írás)" },
    international: "Naam Simran · Naam Japna",
    tradition: "szikh",
    lineage: "Szikh hagyomány, Guru Nának és a tíz guru tanítása, a Guru Granth Száhib alapján",
    categories: ["mantra", "sziv"],
    difficulty: 1,
    requiresInitiation: false,
    goals: ["stressz", "fokusz", "erzelmi", "egzisztencialis"],
    states: ["ragodo", "szetszort", "tulporgott"],
    summary:
      "Isten nevének, leggyakrabban a „Váhiguru” szónak csendes vagy hangos, folyamatos ismétlése és szívbeli felidézése. A szikh vallás három alappillérének egyike, a becsületes munka és a megosztás mellett; hagyományosan a hajnali órákban (amrit vélá) gyakorolják, de a nap folyamán is.",
    history: {
      period: "15-16. század, Pandzsáb; Guru Nának (1469-1539) tanításától",
      figures: ["Guru Nának (1469-1539)", "Guru Angad (1504-1552)", "Guru Arjan (1563-1606)", "Bháí Gurdász (1551-1636)"],
      texts: [
        "Guru Granth Száhib (a szikh szent könyv, összeállítva 1604-ben)",
        "Szukhmani Száhib (Guru Arjan „Lelki béke zsoltára”, a szimran dicsérete)",
        "Bháí Gurdász Várjai",
      ],
      body: "Guru Nának tanítása szerint az ember Isten nevének (nám) emlékezetével szabadulhat meg az én-központúságtól (haumai), és élhet harmóniában Isten akaratával (hukam). A szikh életmód hármas alapelve: a Név ismétlése (nám dzsapna), a becsületes munka (kirat karni) és a javak megosztása (vand csakná).\n\nGuru Arjan Szukhmani Száhibja a szimran gyümölcseit sorolja, a hajnali gyakorlás (amrit vélá) pedig a szikh napirend központi része. A „Váhiguru” név, amely csodálatot fejez ki („csodálatos tanító”), a szikhek gurmantarja; a Múl Mantar a Guru Granth Száhib nyitó sora.",
    },
    method: {
      anchor: "Isten neve (leggyakrabban „Váhiguru”) és a hozzá kapcsolódó szívbeli emlékezés, gyakran a légzés ritmusával összekapcsolva.",
      body: "A gyakorló hajnalban, fürdés után csendes helyen leül, és a Nevet hangosan, suttogva vagy csak gondolatban ismétli, sokan egy füzéren (mála, szimarni) számolva. Elterjedt mód, hogy a két szótagot a légzéshez kapcsolják: belégzésre a „Váhé”, kilégzésre a „Guru” rész. A közösségi formája a gurdvárákban énekelt kírtan, amelyben a gyülekezet a Név és a szent szövegek énekelt ismétlésében vesz részt.\n\nA szikh felfogás szerint a szimran célja a szív folyamatos emlékezése, ezért a gyakorlás a nap folyamán, munka közben is folytatódik, külső jelek nélkül.",
      handling:
        "A szétszórt gondolatokat a gyakorló észreveszi, és szeretettel visszatér a Névhez. A hagyomány hangsúlyozza, hogy az ismétlés ne gépies legyen, hanem odaadással teli.",
    },
    science: {
      body: "A nám szimranra kevés célzott kutatás van, főként kis mintás felmérések a szikh közösségekben, amelyek a vallásgyakorlás és a jóllét összefüggését mutatják. A ritmikus, a légzéshez kötött mantraismétlés vizsgálataiban (Bernardi és mtsai, 2001, a rózsafüzér és a mantra összehasonlítása) a légzés percenként 6 körüli ütemre lassult, ami a szívritmus-változékonyságot növeli.",
      mechanisms: [
        "Lassuló, a szótagokhoz kötött légzés: fokozott szívritmus-változékonyság",
        "Ismétlés: a kalandozó, rágódó gondolatok csökkenése",
        "Közösségi éneklés: társas kötődés és hangadás",
      ],
      evidence: "elozetes",
    },
    indications: [
      "Napközbeni nyugtalanság, rágódás",
      "Reggeli rendszeres gyakorlat kialakítása",
      "A szikh hagyomány és a kírtan megismerése",
    ],
    contraindications: {
      level: "alap",
      items: [
        "Vallási kényszerbetegségben a folyamatos ismétlés kényszeres rituálévá válhat.",
        "A légzéshez kötött ismétlésnél ne mélyítsd erőltetve a légzést; szédülésnél térj vissza a természetes ritmushoz.",
        "A Név szakrális jelentőségű; kívülállóként a szikh közösség iránti tisztelettel közelíts hozzá.",
      ],
      safety: "A gyakorlás egyszerű és biztonságos; a hosszú hajnali ülésnél ügyelj a testtartás kényelmére.",
    },
    practice: {
      posture: "Egyenes ülés, a gurdvárában a földön; napközben bármilyen testhelyzetben.",
      duration: "Hajnalban 15-60 perc, napközben folyamatosan.",
      equipment: "Mála (szimarni) elhagyható.",
      prerequisites: "Nincs.",
    },
    related: ["japa", "ajapa-japa", "jezus-ima"],
  },
];
