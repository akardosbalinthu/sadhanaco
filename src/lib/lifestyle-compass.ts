/**
 * Életmód-térkép (2026. december 10., Bálint kérése): 3 perces önfelmérés az életmódorvoslás hat pillére mentén.
 * 14 kérdés, mindegyik konkrét, viselkedéshez kötött válaszokkal. Pillérenként 0–10 pont, pókhálóábra,
 * pillérenként egy kutatási háttérmondat és a szinthez illő első lépés.
 * Determinisztikus, adatbázis nélkül: a válaszokat a böngésző dolgozza fel, az eredmény linkje egy 14 jegyű kódot visz
 * (aláírva: src/lib/signed-code.ts). Nem orvosi vizsgálat; a szövegek nem ígérnek gyógyulást.
 * A források valós, ellenőrizhető ajánlások és összefoglaló vizsgálatok; a szöveg nem állít többet, mint amit mondanak.
 */

export type PillarId = "taplalkozas" | "mozgas" | "alvas" | "stressz" | "kapcsolatok" | "szerek";

/** A pillér lapja a Tudástárban (Az életmódorvoslás hat pillére, 2026. december 13.). */
export const PILLAR_PAGE: Record<PillarId, string> = {
  taplalkozas: "/eletmodorvoslas/taplalkozas",
  mozgas: "/eletmodorvoslas/mozgas",
  alvas: "/eletmodorvoslas/alvas",
  stressz: "/eletmodorvoslas/stresszkezeles",
  kapcsolatok: "/eletmodorvoslas/kapcsolatok",
  szerek: "/eletmodorvoslas/karos-szerek",
};
export type Level = "low" | "mid" | "high";

type Option = { label: string; score: number };
export type CompassQuestion = { pillar: PillarId; text: string; hint?: string; options: Option[] };

const o = (label: string, score: number): Option => ({ label, score });

export const QUESTIONS: CompassQuestion[] = [
  {
    pillar: "taplalkozas",
    text: "Egy átlagos napon hány adag zöldséget és gyümölcsöt eszel?",
    hint: "Egy adag nagyjából egy maréknyi: egy alma, egy répa, egy tál saláta.",
    options: [o("Egyet sem", 0), o("Egy adagot", 1), o("Két adagot", 2), o("Három vagy négy adagot", 3), o("Ötöt vagy többet", 4)],
  },
  {
    pillar: "taplalkozas",
    text: "Milyen gyakran eszel erősen feldolgozott ételt?",
    hint: "Gyorsétel, csomagolt nasi, édesség, cukros üdítő, készétel, felvágott.",
    options: [o("Naponta többször", 0), o("Naponta egyszer", 1), o("Hetente néhányszor", 2), o("Hetente egyszer", 3), o("Ritkábban", 4)],
  },
  {
    pillar: "mozgas",
    text: "Egy átlagos héten összesen mennyit mozogsz úgy, hogy kicsit szaporábban veszed a levegőt?",
    hint: "Tempós séta, kerékpározás, kerti munka, tánc, sport.",
    options: [o("Szinte semennyit", 0), o("Kevesebb mint egy órát", 1), o("Egy-két órát", 2), o("Két és fél és öt óra között", 4), o("Több mint öt órát", 4)],
  },
  {
    pillar: "mozgas",
    text: "Hetente hány napon végzel izomerősítő mozgást?",
    hint: "Saját testsúlyos gyakorlatok, súlyzó, gumiszalag, erőt kívánó jóga.",
    options: [o("Egyen sem", 0), o("Ritkábban, mint hetente", 1), o("Egy napon", 2), o("Két napon", 3), o("Három vagy több napon", 4)],
  },
  {
    pillar: "alvas",
    text: "Az elmúlt két hétben átlagosan hány órát aludtál egy éjszaka?",
    options: [o("Kevesebb mint ötöt", 0), o("Öt-hat órát", 1), o("Hat-hét órát", 2), o("Hét-kilenc órát", 4), o("Több mint kilencet", 2)],
  },
  {
    pillar: "alvas",
    text: "Az elmúlt két hétben hány reggel ébredtél kipihenten?",
    options: [o("Szinte egyszer sem", 0), o("Néhányszor", 1), o("A reggelek nagyjából felén", 2), o("A legtöbb reggel", 3), o("Szinte mindig", 4)],
  },
  {
    pillar: "stressz",
    text: "Az elmúlt két hétben milyen gyakran érezted úgy, hogy annyi a teendőd és a feszültség, hogy nem bírod?",
    options: [o("Szinte mindig", 0), o("Gyakran", 1), o("Néha", 2), o("Ritkán", 3), o("Szinte soha", 4)],
  },
  {
    pillar: "stressz",
    text: "Ha valami felzaklat, mennyi idő alatt nyered vissza a nyugalmadat?",
    options: [o("Órákig, napokig bennem marad", 0), o("Egy-két óra alatt", 1), o("Nagyjából fél óra alatt", 2), o("Néhány perc alatt", 3), o("Szinte azonnal", 4)],
  },
  {
    pillar: "stressz",
    text: "Milyen gyakran szánsz időt tudatosan a megnyugvásra?",
    hint: "Légzőgyakorlat, meditáció, csendes séta, ima, bármi, ami lecsendesít. A görgetés és a tévé most nem számít.",
    options: [o("Szinte soha", 0), o("Havonta néhányszor", 1), o("Hetente egyszer-kétszer", 2), o("Hetente többször", 3), o("Szinte minden nap", 4)],
  },
  {
    pillar: "kapcsolatok",
    text: "Ha holnap segítségre lenne szükséged, hány emberre számíthatnál?",
    options: [o("Senkire", 0), o("Talán egy emberre, de nehezen kérnék", 1), o("Egy emberre", 2), o("Két-három emberre", 3), o("Többre is, habozás nélkül", 4)],
  },
  {
    pillar: "kapcsolatok",
    text: "Az elmúlt két hétben milyen gyakran töltöttél igazi, figyelmes időt olyasvalakivel, aki fontos neked?",
    hint: "Személyesen vagy telefonon, úgy, hogy közben nem a telefonodat nézted.",
    options: [o("Egyszer sem", 0), o("Egyszer", 1), o("Hetente egyszer", 2), o("Hetente többször", 3), o("Szinte naponta", 4)],
  },
  {
    pillar: "szerek",
    text: "Egy átlagos héten hány adag alkoholos italt iszol?",
    hint: "Egy adag: egy deci bor, egy kis pohár sör (2,5 dl) vagy egy kupica (3 cl) tömény.",
    options: [o("Nem iszom alkoholt", 4), o("Egyet-hármat", 3), o("Négyet-hetet", 2), o("Nyolcat-tizennégyet", 1), o("Tizennégynél többet", 0)],
  },
  {
    pillar: "szerek",
    text: "Dohányzol, vagy használsz más nikotinterméket?",
    hint: "Cigaretta, hevített dohány, e-cigaretta, nikotinpárna.",
    options: [o("Nem, soha", 4), o("Régebben igen, de leszoktam", 4), o("Alkalmanként", 2), o("Naponta, de keveset", 1), o("Naponta, rendszeresen", 0)],
  },
  {
    pillar: "szerek",
    text: "Milyen gyakran nyúlsz alkoholhoz, nyugtatóhoz vagy más szerhez azért, hogy ellazulj vagy el tudj aludni?",
    options: [o("Szinte minden nap", 0), o("Hetente többször", 1), o("Hetente egyszer", 2), o("Ritkán", 3), o("Soha", 4)],
  },
];

export type PillarText = {
  id: PillarId;
  name: string;
  /** Egy-két mondat: mit mond a kutatás. */
  research: string;
  /** A forrás rövid megnevezése (valós ajánlás vagy összefoglaló vizsgálat). */
  sources: string[];
  /** Szintenként: rövid értékelés és az első lépés (az oldalon), valamint három konkrét lépés (a levélben kapott eredményben). */
  levels: Record<Level, { verdict: string; start: string; steps: string[] }>;
  /** Hét napra szóló apró lépések, ha ez a leggyengébb pillér (a részletes eredményben). */
  week: string[];
  /** Az Upāya Társaság ide illő része. */
  skool: { title: string; text: string };
};

export const PILLARS: PillarText[] = [
  {
    id: "taplalkozas",
    name: "Táplálkozás",
    research:
      "Az Egészségügyi Világszervezet (WHO) naponta legalább 400 gramm, nagyjából öt adag zöldséget és gyümölcsöt ajánl. Nagy összefoglaló vizsgálatokban a több zöldség és gyümölcs kisebb szív- és érrendszeri kockázattal, az erősen feldolgozott ételek nagy aránya rosszabb egészségi mutatókkal járt együtt.",
    sources: [
      "WHO: Healthy diet, tájékoztató (2020)",
      "Aune és mtsai: International Journal of Epidemiology, 2017 (zöldség- és gyümölcsfogyasztás, metaanalízis)",
      "Lane és mtsai: BMJ, 2024 (erősen feldolgozott ételek, átfogó áttekintés)",
    ],
    levels: {
      low: {
        verdict: "Itt tudsz a legtöbbet javítani.",
        start: "Ne a teljes étrendedet akard átírni. Kezdd azzal, hogy minden ebédhez tegyél egy marék zöldséget.",
        steps: [
          "Minden ebédhez egy marék zöldség: nyersen, párolva vagy levesben, ahogy szereted.",
          "A nasit cseréld le egy darab gyümölcsre vagy egy marék magra, a cukros üdítőt vízre vagy teára.",
          "Hetente egyszer főzz magadnak valami egyszerűt. Nem a tökéletes recept a cél, hanem hogy tudd, mi van a tányérodon.",
        ],
      },
      mid: {
        verdict: "Jó alapra építhetsz.",
        start: "Nézd meg, melyik napszakban csúszik be a legtöbb feldolgozott étel, és ott készülj fel előre.",
        steps: [
          "Tegyél félre egy egészséges tartalékot (gyümölcs, mag, főtt hüvelyes) arra a napszakra, amikor a legkönnyebben a nasi felé nyúlsz.",
          "A köretek felét cseréld zöldségre vagy hüvelyesre.",
          "Egyél lassabban, legalább egy étkezést képernyő nélkül: így könnyebb észrevenni, mikor laktál jól.",
        ],
      },
      high: {
        verdict: "Ez az erősséged.",
        start: "Tartsd meg, ami működik, és figyeld meg, hogyan eszel stresszes napokon is.",
        steps: [
          "Figyeld meg, változik-e az étkezésed feszült napokon: ilyenkor érdemes egy egyszerű, előre eldöntött tervet tartani.",
          "Változatosság: hetente próbálj ki egy új zöldséget vagy hüvelyest.",
          "Ha szeretnéd, a tapasztalataiddal másoknak is segíthetsz: egy jó recept többet ér minden tanácsnál.",
        ],
      },
    },
    week: [
      "Ma csak figyeld meg, mit és mikor eszel. Ne változtass semmin.",
      "Tegyél egy marék zöldséget az ebédedhez.",
      "Készíts ki egy gyümölcsöt arra az időre, amikor a legjobban vágysz a nasira.",
      "Egy étkezést egyél képernyő nélkül, lassan.",
      "A cukros italt cseréld le vízre vagy teára.",
      "Főzz valami egyszerűt, akár csak egy zöldséges rántottát vagy egy fazék levest.",
      "Nézz vissza a hétre: mi ment könnyen? Azt tartsd meg a következő héten is.",
    ],
    skool: {
      title: "Egészséges recepttár",
      text: "Az Upāya Társaságban egyszerű, tápláló ételek receptjeit gyűjtöm a hétköznapokra, olyanokat, amelyek egy fárasztó nap után is elkészülnek.",
    },
  },
  {
    id: "mozgas",
    name: "Mozgás",
    research:
      "A WHO felnőtteknek hetente 150 és 300 perc közötti közepes intenzitású mozgást ajánl, és emellett legalább heti két nap izomerősítést. Az ajánlás szerint minden mozgás többet ér a semminél, és a sok ülést is érdemes rövid mozgásokkal megtörni.",
    sources: ["WHO: Irányelvek a fizikai aktivitásról és az ülő életmódról (2020)"],
    levels: {
      low: {
        verdict: "Itt tudsz a legtöbbet javítani.",
        start: "Kezdd napi tíz perc tempós sétával. Nem az edzés a cél, hanem hogy a mozgás a napod része legyen.",
        steps: [
          "Napi tíz perc tempós séta, például ebéd után vagy a munka végén.",
          "Óránként állj fel és mozdulj meg egy-két percre, ha sokat ülsz.",
          "Hetente kétszer néhány egyszerű saját testsúlyos gyakorlat: guggolás székre ülve-felállva, fal melletti fekvőtámasz.",
        ],
      },
      mid: {
        verdict: "Jó alapra építhetsz.",
        start: "Ami még hiányzik, az valószínűleg az izomerősítés vagy a rendszeresség. Válassz egyet, és arra figyelj.",
        steps: [
          "Ha a heti 150 perc még nincs meg, toldd meg a meglévő mozgásaidat napi tíz perccel.",
          "Heti két alkalom izomerősítés, akár húsz percben, otthon.",
          "Írd be a naptáradba a mozgást, ugyanúgy, mint egy megbeszélést.",
        ],
      },
      high: {
        verdict: "Ez az erősséged.",
        start: "Figyelj a pihenésre és az átmozgatásra is, hogy a tested hosszú távon is bírja a terhelést.",
        steps: [
          "Hetente egy-két alkalom nyújtás vagy jóga a regenerációért.",
          "Figyeld meg, hogyan alszol az erős edzések után: a jó alvás a mozgás része.",
          "Változtass néha a mozgás formáján, hogy más izmokat és ízületeket is mozgass.",
        ],
      },
    },
    week: [
      "Ma tíz percet sétálj tempósan, telefon nélkül.",
      "Napközben óránként állj fel egy percre.",
      "Tíz perc séta, és este öt guggolás székre ülve-felállva.",
      "Válassz egy lépcsőt a lift helyett, vagy szállj le egy megállóval korábban.",
      "Tizenöt perc séta, tempósabban, mint az első napon.",
      "Próbálj ki egy rövid átmozgató gyakorlást (az ászana-gyakorlástervező segít összeállítani).",
      "Nézz vissza: melyik mozgás esett a legjobban? Abból legyen a következő hét alapja.",
    ],
    skool: {
      title: "Ászana-videótár",
      text: "Az Upāya Társaságban megtalálod a saját reggeli és esti rutinomat, és 10, 15 és 30 perces átmozgató gyakorlásokat a hétköznapokra. Havonta egyszer közösen túrázunk is.",
    },
  },
  {
    id: "alvas",
    name: "Alvás",
    research:
      "Az amerikai alvásorvosi társaság (AASM) és a Sleep Research Society közös állásfoglalása szerint felnőtteknek éjszakánként legalább hét óra alvás ajánlott. A tartósan rövid alvás rosszabb hangulattal, figyelemmel és stressztűréssel jár együtt.",
    sources: ["Watson és mtsai: Sleep, 2015 (AASM és SRS közös állásfoglalás a felnőttek alvásigényéről)"],
    levels: {
      low: {
        verdict: "Itt tudsz a legtöbbet javítani.",
        start: "Kezdd egy állandó lefekvési idővel és fél óra képernyőmentes idővel lefekvés előtt.",
        steps: [
          "Minden nap ugyanakkor kelj, hétvégén is legfeljebb egy órás eltéréssel.",
          "Lefekvés előtt fél órával tedd le a telefont, és válassz valami nyugodt tevékenységet.",
          "Este néhány perc lassú légzés, hosszabb kilégzéssel, segíthet lecsendesedni.",
        ],
      },
      mid: {
        verdict: "Jó alapra építhetsz.",
        start: "Figyeld meg, mi rontja el a rosszabb éjszakákat: a késői képernyő, a késő esti étkezés, a koffein vagy a fejben pörgő gondolatok.",
        steps: [
          "Az utolsó koffeines italt legalább 6 órával lefekvés előtt idd meg (este 10-es lefekvésnél délután 4-ig).",
          "A hálószoba legyen sötét, csendes és inkább hűvös.",
          "Ha a gondolataid nem hagynak elaludni, lefekvés előtt írd le egy papírra, mi maradt nyitva.",
        ],
      },
      high: {
        verdict: "Ez az erősséged.",
        start: "Az alvásod jó alapot ad. Védd meg a stresszesebb időszakokban is.",
        steps: [
          "Tartsd meg a rendszeres ébredési időt akkor is, ha néha később fekszel.",
          "Reggel minél előbb menj ki a természetes fényre: ez segíti a belső órát.",
          "Figyeld meg, mi segít a legjobban lecsendesedni, és tudatosan tartsd meg.",
        ],
      },
    },
    week: [
      "Ma csak figyeld meg, mikor fekszel le és mikor kelsz.",
      "Válassz egy ébredési időt, és holnap tartsd.",
      "Lefekvés előtt fél órával tedd le a telefont.",
      "Számold ki, mikor ihatod meg az utolsó koffeines italt: legalább 6 órával lefekvés előtt, és ma tartsd is magad hozzá.",
      "Este írd le egy papírra, mi maradt nyitva, és mi az első lépés holnap.",
      "Lefekvés előtt öt perc lassú légzés, hosszabb kilégzéssel.",
      "Nézz vissza: melyik változtatás után ébredtél a legjobban? Azt tartsd meg.",
    ],
    skool: {
      title: "A Jelenlét modul",
      text: "Az Upāya Társaságban tanított Út a Belső Szabadságig program első modulja a légzés és a meditáció alapjait tanítja: megérted, mi történik a testedben feszültség alatt, és megtanulod néhány perc alatt megnyugtatni magad, este is.",
    },
  },
  {
    id: "stressz",
    name: "Stresszkezelés",
    research:
      "A tudatos jelenlétre épülő meditációs programokat összefoglaló vizsgálat mérsékelt javulást talált a szorongásban és a lehangoltságban, a lassú légzésről szóló kutatások pedig rövid távú megnyugtató hatást írnak le. A tartós stressz hat az alvásra, a szív- és érrendszerre és a döntéseinkre is.",
    sources: [
      "Goyal és mtsai: JAMA Internal Medicine, 2014 (meditációs programok, metaanalízis)",
      "Zaccaro és mtsai: Frontiers in Human Neuroscience, 2018 (lassú légzés, szisztematikus áttekintés)",
    ],
    levels: {
      low: {
        verdict: "Itt tudsz a legtöbbet javítani.",
        start: "Kezdd napi két perccel: ülj le, és lassítsd le a légzésedet úgy, hogy a kilégzés hosszabb legyen a belégzésnél.",
        steps: [
          "Napi két perc lassú légzés, hosszabb kilégzéssel, mindig ugyanakkor, például a reggeli kávé vagy tea előtt.",
          "Feszült helyzetben, mielőtt reagálnál, állj meg egy lélegzetvételnyi időre, és vedd észre, hol érzed a feszültséget a testedben.",
          "A nap végén írd le három mondatban, mi volt nehéz, és mi ment jól.",
        ],
      },
      mid: {
        verdict: "Jó alapra építhetsz.",
        start: "Már vannak eszközeid. A következő lépés, hogy a nehéz napokon túl is rendszeresen használd őket.",
        steps: [
          "Építs be napi öt-tíz perc gyakorlást (légzés vagy meditáció) egy állandó időpontba.",
          "Figyeld meg, melyik helyzet visz ki a leggyakrabban a nyugalmadból, és arra készülj fel előre.",
          "Tarts napközben két-három rövid szünetet, amikor csak a légzésedre figyelsz egy percig.",
        ],
      },
      high: {
        verdict: "Ez az erősséged.",
        start: "Hamar visszatalálsz a nyugalmadhoz. Ha szeretnéd, mélyítsd el a gyakorlásodat.",
        steps: [
          "Próbálj ki hosszabb, 15-20 perces meditációt hetente néhányszor.",
          "Figyeld meg, milyen apró jelek előzik meg nálad a feszültséget, hogy még korábban észrevedd.",
          "A nyugalmad másoknak is segít: egy közös gyakorlás vagy séta sokat adhat egy barátodnak.",
        ],
      },
    },
    week: [
      "Ma két percig ülj csendben, és csak figyeld a légzésedet.",
      "Két perc lassú légzés: a kilégzés legyen hosszabb, mint a belégzés.",
      "Ha ma felzaklat valami, mielőtt válaszolnál, vegyél egy lassú lélegzetet.",
      "Három perc lassú légzés, utána egy percig figyeld meg, mit érzel a testedben.",
      "Tarts napközben két egyperces szünetet, telefon nélkül.",
      "Öt perc csendes ülés vagy séta, figyelemmel a légzésre és a lépésekre.",
      "Nézz vissza: mikor ment a legkönnyebben? Abból legyen a napi rutinod.",
    ],
    skool: {
      title: "A Jelenlét modul és a heti közös meditáció",
      text: "Az Upāya Társaságban tanított Út a Belső Szabadságig program első modulja azt tanítja meg, hogyan nyugtathatod meg magad néhány perc alatt, bárhol. Hetente egyszer élőben, közösen is meditálunk.",
    },
  },
  {
    id: "kapcsolatok",
    name: "Kapcsolatok",
    research:
      "Egy 148 vizsgálatot összesítő elemzés szerint az erősebb társas kapcsolatokkal élők túlélési esélye mintegy 50 százalékkal volt nagyobb a megfigyelési időszakban. Az amerikai tisztifőorvos 2023-as jelentése a magány halálozásra gyakorolt hatását a napi tizenöt szál cigarettáéhoz hasonlítja.",
    sources: [
      "Holt-Lunstad és mtsai: PLoS Medicine, 2010 (társas kapcsolatok és halálozás, metaanalízis)",
      "U.S. Surgeon General: Our Epidemic of Loneliness and Isolation (2023)",
    ],
    levels: {
      low: {
        verdict: "Itt tudsz a legtöbbet javítani.",
        start: "Kezdd egyetlen üzenettel: írj ma valakinek, akire rég gondoltál, csak hogy megkérdezd, hogy van.",
        steps: [
          "Hetente egyszer keress meg valakit, akire rég gondoltál: üzenet, hívás, közös séta.",
          "Keress egy rendszeres közösségi alkalmat, ahol ugyanazokkal találkozol (klub, önkéntesség, csoportos óra).",
          "Ha nagyon egyedül érzed magad, beszélj róla valakivel, akár szakemberrel is. Ez erő, nem gyengeség.",
        ],
      },
      mid: {
        verdict: "Jó alapra építhetsz.",
        start: "Vannak, akikre számíthatsz. A következő lépés, hogy a velük töltött idő minél figyelmesebb legyen.",
        steps: [
          "Egy beszélgetésben tedd el a telefont, és csak figyelj.",
          "Tervezz be egy közös programot valakivel, akivel ritkán találkozol.",
          "Kérj segítséget egy apró dologban: a kapcsolatok attól is erősödnek, ha hagyod, hogy mások is adhassanak.",
        ],
      },
      high: {
        verdict: "Ez az erősséged.",
        start: "Erős a támaszod. Tartsd életben a kapcsolataidat a sűrű időszakokban is.",
        steps: [
          "Figyeld meg, van-e körülötted valaki, akinek most te lehetnél a támasza.",
          "Tartsd meg a rendszeres közös alkalmakat akkor is, amikor sok a dolgod.",
          "Ossz meg egy olyan tapasztalatot, amely neked segített: ez erősíti a kapcsolatot.",
        ],
      },
    },
    week: [
      "Írj ma valakinek, akire rég gondoltál.",
      "Egy beszélgetésben tedd el a telefont, és csak figyelj.",
      "Hívj fel valakit üzenet helyett.",
      "Köszönd meg valakinek, amit érted tett, konkrétan.",
      "Szervezz egy közös sétát vagy kávét a következő hétre.",
      "Kérj segítséget egy apró dologban.",
      "Nézz vissza: melyik találkozás töltött fel a legjobban? Abból legyen több.",
    ],
    skool: {
      title: "A közösség",
      text: "Az Upāya Társaság egy egymást támogató közösség: hetente közösen meditálunk, havonta túrázunk, negyedévente személyesen is találkozunk Budapesten, és a tagok a saját tapasztalataikat osztják meg egymással.",
    },
  },
  {
    id: "szerek",
    name: "Káros szerek",
    research:
      "A WHO 2023-as állásfoglalása szerint az alkoholfogyasztásnak nincs olyan mennyisége, amely biztonságos lenne az egészségre, a kockázat a kevesebbel csökken. A dohányzás abbahagyása bármely életkorban egészségi előnnyel jár.",
    sources: [
      "WHO Európai Regionális Iroda: The Lancet Public Health, 2023 (az alkohol biztonságos mennyiségéről)",
      "WHO: Tobacco, tájékoztató (a leszokás előnyei)",
    ],
    levels: {
      low: {
        verdict: "Itt tudsz a legtöbbet javítani.",
        start: "Kezdd megfigyeléssel: egy hétig jegyezd fel, mikor és milyen helyzetben nyúlsz a szerhez. A megértés az első lépés.",
        steps: [
          "Egy hétig jegyezd fel, mikor, mennyit és milyen helyzetben fogyasztasz.",
          "Válassz ki egy helyzetet (például az esti ellazulást), és keress rá más megoldást: séta, zuhany, néhány perc lassú légzés.",
          "Ha nehezen megy egyedül, kérj segítséget a háziorvosodtól vagy egy addiktológiai ambulanciától. Ehhez nem kell mélypontra jutni.",
        ],
      },
      mid: {
        verdict: "Jó alapra építhetsz.",
        start: "Tarts hetente legalább két-három szermentes napot, és figyeld meg, hogyan alszol és ébredsz utánuk.",
        steps: [
          "Hetente legalább két-három szermentes nap.",
          "Ha a szer a feszültség levezetését szolgálja, keress egy másik esti rituálét.",
          "Társaságban válassz alkoholmentes italt is, és figyeld meg, mennyit változik az este.",
        ],
      },
      high: {
        verdict: "Ez az erősséged.",
        start: "Tudatosan döntesz arról, mihez nyúlsz. Ez a többi pillérnek is jó alapot ad.",
        steps: [
          "Figyeld meg, mi segít neked ellazulni szerek nélkül, és tartsd meg.",
          "Stresszes időszakokban is figyelj, mert ilyenkor könnyen visszajönnek a régi szokások.",
          "Ha valaki a környezetedben változtatni szeretne, a te példád sokat segíthet neki.",
        ],
      },
    },
    week: [
      "Ma csak jegyezd fel, mikor és milyen helyzetben nyúlnál a szerhez.",
      "Nézd meg a jegyzetedet: melyik helyzet ismétlődik?",
      "Arra a helyzetre válassz egy másik megoldást: séta, zuhany, lassú légzés.",
      "Tarts ma egy szermentes napot.",
      "Este figyeld meg, hogyan alszol és ébredsz a szermentes nap után.",
      "Mondd el valakinek, min dolgozol. Könnyebb, ha nem egyedül csinálod.",
      "Nézz vissza: mi segített a legjobban? Azt tartsd meg a következő héten is.",
    ],
    skool: {
      title: "A Jelenlét modul",
      text: "Ha a szer a feszültség levezetését szolgálja, az Út a Belső Szabadságig program első modulja az Upāya Társaságban más eszközt ad: a légzés és a meditáció alapjait, amelyekkel néhány perc alatt megnyugtathatod magad. Függőség esetén orvosi segítség kell, ezt a közösség nem helyettesíti.",
    },
  },
];

export const PILLAR_BY_ID = Object.fromEntries(PILLARS.map((p) => [p.id, p])) as Record<PillarId, PillarText>;

/** Holtversenynél ez dönti el, melyik pillér legyen a kiemelt (a légzés és a meditáció áll a középpontban). */
const PRIORITY: PillarId[] = ["stressz", "alvas", "mozgas", "taplalkozas", "kapcsolatok", "szerek"];

/** A válaszok kódja: kérdésenként a választott lehetőség sorszáma (0–4), 14 számjegy. */
export function encodeCompass(answers: number[]): string {
  return answers.join("");
}

export function decodeCompass(code: string): number[] | null {
  if (!new RegExp(`^\\d{${QUESTIONS.length}}$`).test(code)) return null;
  const a = code.split("").map(Number);
  return a.every((v, i) => v < QUESTIONS[i].options.length) ? a : null;
}

export function levelOf(value: number): Level {
  return value < 4 ? "low" : value < 7.5 ? "mid" : "high";
}

export type CompassResult = {
  pillars: { id: PillarId; name: string; value: number; level: Level }[];
  weakest: PillarId;
  strongest: PillarId;
  average: number;
  even: boolean;
};

/** Pillérenként 0–10 pont (a kérdések pontszámának átlaga a 0–4-es skálán, tízes skálára vetítve, egy tizedesre). */
export function scoreCompass(answers: number[]): CompassResult {
  const pillars = PILLARS.map((p) => {
    const scores = QUESTIONS.flatMap((q, i) => (q.pillar === p.id ? [q.options[answers[i]].score] : []));
    const value = Math.round((scores.reduce((s, x) => s + x, 0) / scores.length / 4) * 100) / 10;
    return { id: p.id, name: p.name, value, level: levelOf(value) };
  });
  const byPriority = [...pillars].sort((a, b) => PRIORITY.indexOf(a.id) - PRIORITY.indexOf(b.id));
  const weakest = byPriority.reduce((low, p) => (p.value < low.value ? p : low), byPriority[0]).id;
  // a legerősebb mindig egy másik pillér; ha minden pillér egyforma, az `even` jelzi
  const rest = byPriority.filter((p) => p.id !== weakest);
  const strongest = rest.reduce((best, p) => (p.value > best.value ? p : best), rest[0]).id;
  const even = pillars.every((p) => p.value === pillars[0].value);
  const average = Math.round((pillars.reduce((s, p) => s + p.value, 0) / pillars.length) * 10) / 10;
  return { pillars, weakest, strongest, average, even };
}

/** A kutatási háttér első mondata (az azonnali eredményhez). */
export function researchShort(p: PillarText): string {
  const i = p.research.indexOf(". ");
  return i < 0 ? p.research : p.research.slice(0, i + 1);
}

export const LEVEL_LABEL: Record<Level, string> = { low: "Sokat javíthatsz", mid: "Jó alap", high: "Erősség" };
