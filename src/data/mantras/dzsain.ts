import type { Mantra } from "@/types/mantra";
import { CAUTION, MECH, SAFETY, SCI, p } from "./common";

/** F. Dzsain mantrák (45–46.) */
export const dzsain: Mantra[] = [
  {
    slug: "navkar",
    number: 45,
    name: "Navkár mantra (Namókár)",
    original: {
      text: "ṇamo arihantāṇaṃ · ṇamo siddhāṇaṃ · ṇamo āyariyāṇaṃ · ṇamo uvajjhāyāṇaṃ · ṇamo loe savva-sāhūṇaṃ",
      language: "ardhamágadhí prákrit",
    },
    script: "णमो अरिहंताणं । णमो सिद्धाणं । णमो आयरियाणं । णमो उवज्झायाणं । णमो लोए सव्व साहूणं ॥",
    international: "Navkar Mantra · Namokar Mantra",
    synonyms: ["Namokar", "Namaskar mantra", "Navkar", "Pancsa paraméstí", "Öt hódolat"],
    tradition: "dzsain",
    lineage: "A dzsain hagyomány alapmantrája; mind a svétámbara, mind a digambara irányzat elfogadja",
    forms: ["hodolat", "fohasz"],
    modes: ["hangos", "suttogo", "belso", "kozos"],
    goals: ["napirend", "nyugalom", "odaadas"],
    states: ["ragodo", "keresgelo", "szetszort"],
    difficulty: 2,
    openness:
      "A dzsainok a gyermekeiknek elsőként tanítják, és a nap minden fontos pillanatában (ébredéskor, étkezés előtt, utazáskor, halálos ágyon) mondják. Nem kér semmit és nem személyhez szól, hanem a megvilágosodott lények erényei előtt hajol meg; a dzsain hagyomány minden ember számára nyitottnak tartja. Évente a Világ Navkár Napján nyilvános, közös recitálást is tartanak.",
    text: {
      lines: [
        "ṇamo arihantāṇaṃ",
        "ṇamo siddhāṇaṃ",
        "ṇamo āyariyāṇaṃ",
        "ṇamo uvajjhāyāṇaṃ",
        "ṇamo loe savva-sāhūṇaṃ",
      ],
      pronunciation: ["namó arihantánam", "namó sziddhánam", "namó ájarijánam", "namó uvadzsdzshájánam", "namó lóé szavva száhúnam"],
      words: [
        { term: "ṇamo", meaning: "hódolat" },
        { term: "arihanta", meaning: "a belső ellenségeket (harag, büszkeség, ragaszkodás, kapzsiság) legyőzött, még testben élő megvilágosodottak" },
        { term: "siddha", meaning: "a teljesen felszabadult lelkek" },
        { term: "āyariya", meaning: "a szerzetesi közösség tanítómesterei" },
        { term: "uvajjhāya", meaning: "a szentiratok tanítói" },
        { term: "loe savva-sāhū", meaning: "a világ minden szerzetese és apácája" },
      ],
      translation:
        "Hódolat a belső ellenségeiket legyőzötteknek. Hódolat a felszabadultaknak. Hódolat a tanítómestereknek. Hódolat a tanítóknak. Hódolat a világ minden szerzetesének.",
    },
    summary:
      "A dzsain hagyomány legfontosabb imája: öt hódolat a megvilágosodás öt fokozatán álló lények előtt. Nem kér semmit, és nem nevez meg egyetlen személyt sem; az erények előtt hajol meg, amelyek bárkiben kifejlődhetnek.",
    history: {
      period: "Kr. e. 1. évezred második fele (szájhagyomány) · Kr. e. 2. század (a Hathígumphá-felirat)",
      figures: ["Mahávíra", "Ácsárja Tulszí"],
      texts: ["Sat-khandágama (digambara)", "Bhagavatí-szútra (svétámbara)", "Kalinga Khárávela: Hathígumphá-felirat"],
      body: "A dzsain hagyomány szerint a mantra öröktől fogva létezik; írásban a Kr. e. 2. századi Hathígumphá-felirat őrzi legkorábbi változatát. A teljes formát (a négysoros záró „csúliká”-val, amely a mantra érdemét hirdeti) mindkét dzsain irányzat elfogadja.",
    },
    meaning: p(
      "A mantra nem isteneket imád, hanem azoknak az erényeknek hódol, amelyek a felszabaduláshoz vezetnek: a harag, a büszkeség, a megtévesztés és a kapzsiság legyőzésének. A dzsain etika középpontjában az erőszakmentesség (ahimszá) áll.",
      "Mivel név nélkül, minőségekhez szól, a dzsainok szerint minden vallás követője elmondhatja.",
    ),
    practice: {
      body: "Lassan, soronként, a jelentésre figyelve. A dzsain gyakorlatban málán (108 szem) ismétlik, vagy ébredéskor és elalváskor 9-szer mondják el. Egyes tanítók légzéshez kötik: soronként egy lélegzet.",
      count: "9 vagy 108 ismétlés",
      posture: "Egyenes ülés; állva vagy fekve is mondható.",
      duration: "2-20 perc.",
      equipment: "Mála (nem kötelező).",
    },
    science: { body: p(SCI.none, SCI.chant), mechanisms: [MECH.breath, MECH.meaning], evidence: "nincs" },
    indications: ["Napkezdés és napzárás", "Rágódó gondolatok idején a figyelem átirányítása", "Az erények (türelem, alázat, erőszakmentesség) felidézése"],
    cautions: { level: "alap", items: [CAUTION.ocd, CAUTION.religious], safety: SAFETY.basic },
    respect: "A dzsainok legszentebb szövege. Hagyományosan tiszta helyen, nyugodt testtartással mondják; a dzsain közösség szívesen osztja meg, de szertartási tárgyként nem kereskedelmi célra.",
    related: ["khamemi", "tiszarana", "lokah-szamasztah"],
    meditation: "japa",
  },
  {
    slug: "khamemi",
    number: 46,
    name: "Khámemi szavva dzsíve (a megbocsátás fohásza)",
    original: {
      text: "khāmemi savva jīve, savve jīvā khamantu me · mittī me savva-bhūesu, veraṃ majjha na keṇaī",
      language: "ardhamágadhí prákrit",
    },
    script: "खामेमि सव्व जीवे, सव्वे जीवा खमंतु मे । मित्ती मे सव्व भूएसु, वेरं मज्झ न केणइ ॥",
    international: "Khamemi Savva Jive · Micchami Dukkadam",
    synonyms: ["Khamemi Savve Jiva", "Micchami Dukkadam", "Kshamavani", "Dzsain megbocsátó fohász"],
    tradition: "dzsain",
    lineage: "Dzsain pratikramana (bűnbánati gyakorlat); a Parjusana ünnep zárónapja (Ksamávaní, Szamvatszarí)",
    forms: ["fohasz"],
    modes: ["hangos", "belso", "kozos"],
    goals: ["egyutterzes", "nyugalom"],
    states: ["onkritikus", "ragodo"],
    difficulty: 1,
    openness:
      "A dzsainok évente a Parjusana ünnep végén nyilvánosan, egymásnak és minden élőlénynek mondják, és rokonoknak, barátoknak, munkatársaknak, vallásra való tekintet nélkül is elküldik („Miccshámi dukkadam”). Semmilyen beavatáshoz nem kötött.",
    text: {
      lines: ["khāmemi savva jīve, savve jīvā khamantu me", "mittī me savva-bhūesu, veraṃ majjha na keṇaī"],
      pronunciation: ["khámémi szavva dzsívé, szavvé dzsívá khamantu mé", "mittí mé szavva bhúészu, véram madzsdzsha na kénaí"],
      words: [
        { term: "khāmemi", meaning: "megbocsátok" },
        { term: "savva jīve", meaning: "minden élőlénynek" },
        { term: "khamantu me", meaning: "bocsássanak meg nekem" },
        { term: "mittī", meaning: "barátság" },
        { term: "veraṃ … na keṇaī", meaning: "ellenségeskedés senkivel sincs" },
      ],
      translation:
        "Megbocsátok minden élőlénynek; bocsásson meg nekem minden élőlény. Barátság fűz minden lényhez; senkivel sincs ellenségeskedésem.",
    },
    summary:
      "Kétsoros dzsain fohász a kölcsönös megbocsátásról és a minden lény iránti barátságról. A dzsainok évente egyszer ünnepélyesen, de a napi bűnbánati gyakorlat végén is elmondják.",
    history: {
      period: "a dzsain kanonikus irodalomtól napjainkig",
      figures: [],
      texts: ["Ávaszjaka-szútra (pratikramana)", "Kalpa-szútra (a Parjusana olvasmánya)"],
      body: "A pratikramana, a dzsain bűnbánati gyakorlat záró fohásza. A Parjusana (a dzsainok legnagyobb ünnepe) utolsó napján a közösség tagjai egymástól is bocsánatot kérnek a „Miccshámi dukkadam” (legyen hiábavaló a rossz, amit tettem) formulával.",
    },
    meaning: p(
      "A fohász a megbocsátást kétirányúnak tekinti: elengedem a sérelmeimet, és bocsánatot kérek azért, amit én okoztam, akár tudtomon kívül. A dzsain felfogás szerint a harag és a sértettség a lelket köti meg.",
      "Pszichológiai olvasatban a neheztelés elengedésének és az önkritika enyhítésének rövid, ismételhető formulája.",
    ),
    practice: {
      body: "Este, a nap átgondolása után lassan elmondják, közben eszükbe idézhetik azokat, akikkel nehézségük volt. Évente egyszer személyesen is elküldik a „Miccshámi dukkadam” üzenetet.",
      count: "1-3",
      posture: "Ülve, összetett kézzel.",
      duration: "1-5 perc.",
      equipment: "Nem szükséges.",
    },
    science: { body: p(SCI.metta, SCI.none), mechanisms: [MECH.kindness, MECH.meaning], evidence: "nincs" },
    indications: ["Napzáró visszatekintés, neheztelés elengedése", "Önkritika enyhítése", "Megbocsátás gyakorlása kapcsolati nehézség után"],
    cautions: {
      level: "alap",
      items: [
        "Bántalmazó kapcsolatban a megbocsátás nem jelenti a kapcsolat folytatását vagy a határok feladását; ha egy sérelem felidézése túl erős érzelmeket kelt, válassz semlegesebb személyt, vagy kérj szakmai segítséget.",
        CAUTION.religious,
      ],
      safety: SAFETY.basic,
    },
    respect: "A dzsain közösség legfontosabb ünnepének része; ha valaki dzsainnak küldi a „Miccshámi dukkadam” üzenetet, a hagyomány szerint őszintén, nem formaságként.",
    related: ["navkar", "szabbe-szatta", "szarve-bhavantu"],
    meditation: "metta",
  },
];
