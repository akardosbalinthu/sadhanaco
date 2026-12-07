/**
 * Közös szövegelemek a mantra-adatlapokhoz: a kutatási háttér és az általános óvintézkedések ismétlődő részei.
 * A konkrét adatlapok ezeket a saját, tételre szabott mondataikkal egészítik ki.
 */

export const p = (...parts: string[]) => parts.join("\n\n");

/** Kutatási háttér. */
export const SCI = {
  repeat:
    "Berkovich-Ohana és munkatársai (2015, Brain and Behavior) kimutatták, hogy egyetlen szó egyszerű, ismételt kimondása széles körben csökkenti az agykéreg aktivitását, különösen az alapértelmezett hálózat (DMN) területein, amely a kalandozó, rágódó gondolkodással függ össze. Ez lehet az egyik magyarázata annak, hogy a mantraismétlés közben a gondolatok elcsendesednek.",
  chant:
    "Bernardi és munkatársai (2001, BMJ) azt találták, hogy a ritmikus recitáció (a vizsgálatban a rózsafüzér és egy buddhista mantra) a légzést spontán módon percenként kb. 6 légvételre lassítja. Ez a ritmus erősíti a baroreflexet és növeli a szívritmus-variabilitást (HRV), ami a nyugodtabb idegrendszeri állapot jele.",
  hum:
    "A zümmögő, zárt szájjal képzett hangok (mint az Óm „m” hangja) fokozzák a nitrogén-monoxid kiáramlását az orrmelléküregekből (Weitzberg és Lundberg, 2002, American Journal of Respiratory and Critical Care Medicine). Kalyani és munkatársai (2011, International Journal of Yoga) egy kis fMRI-vizsgálatban az Óm recitálása közben limbikus agyterületek deaktivációját írták le; a szerzők a bolygóideg (vagus) fülkagylóban futó ágának rezgéses ingerlésével magyarázták.",
  group:
    "A közös éneklés összehangolja a résztvevők légzését és szívritmusát (Vickhoff és munkatársai, 2013, Frontiers in Psychology), és a kutatások szerint erősíti a társas összetartozás érzését. A kírtan és a közös recitáció hatásának jelentős része ebből a szinkronból származhat.",
  review:
    "A mantra-alapú meditációk rendszerezett áttekintése (Lynch és munkatársai, 2018, European Journal of Integrative Medicine) kis és közepes hatást talált a stresszre, a szorongásra és a depressziós tünetekre, de a vizsgálatok minősége vegyes. Bormann és munkatársai (2013, Psychological Trauma) veteránoknál a napközben ismételt, szabadon választott mantra (például Ráma neve vagy az Om mani padme hum) csökkentette a poszttraumás tüneteket.",
  metta:
    "A jóindulat- és együttérzés-meditációk (amelyek jókívánság-mondatokat ismételnek) kutatásai szerint nő a pozitív érzelmek gyakorisága, és csökken az önkritika (Hofmann és munkatársai, 2011, Clinical Psychology Review). A rövid, ismételt jókívánság-formulák ennek a gyakorlatnak a magját alkotják.",
  none: "Erre a konkrét mantrára nincs célzott kutatás. A hatásait a rokon gyakorlatok (ismételt szó, ritmikus recitáció, közös éneklés) vizsgálataiból lehet következtetni.",
};

/** Ismétlődő mechanizmus-leírások. */
export const MECH = {
  dmn: "Ismételt szó: az alapértelmezett hálózat (DMN) aktivitásának csökkenése, kevesebb rágódás",
  breath: "Ritmikus recitáció: lassuló, kb. 6/perces légzés, javuló HRV",
  exhale: "Hosszú, hangos kilégzés: paraszimpatikus (vagális) hatás",
  hum: "Zümmögés: rezgés a fej és a mellkas üregeiben, nitrogén-monoxid az orrüregben",
  sync: "Közös éneklés: összehangolódó légzés és szívritmus, társas biztonságérzet",
  focus: "Egyetlen tárgyra irányuló figyelem: a kalandozás észrevétele és visszatérés",
  meaning: "A jelentés átgondolása: érzelmi és értékbeli ráhangolódás",
  kindness: "Jókívánság-mondatok: pozitív érzelmek, csökkenő önkritika",
};

/** Általános óvintézkedések. */
export const CAUTION = {
  voice: "Hosszan tartó hangos éneklésnél a hangszalagok elfáradhatnak; rekedtség vagy torokfájás esetén válts suttogásra vagy belső ismétlésre.",
  breath: "A hosszú sorok kedvéért ne tartsd vissza és ne nyújtsd erőltetetten a kilégzést; ha szédülsz, állj meg, és lélegezz természetesen.",
  psych:
    "Pszichózis, súlyos disszociáció vagy friss pszichiátriai krízis esetén a több órás, elvonulásszerű ismétlést csak kezelőorvosoddal egyeztetve végezd.",
  ocd: "Kényszeres gondolkodásra hajlamosaknál a számolás és a hibátlan kiejtés hajszolása szorongást kelthet; a hagyományok szerint a figyelem és a szándék fontosabb a tökéletes kiejtésnél.",
  religious:
    "Ha a vallási tartalom számodra megterhelő emlékekhez kapcsolódik, választhatsz semlegesebb formát, például egy szent szótagot vagy egy jókívánság-fohászt.",
  breathSync: "Légzéshez kötött ismétlésnél a légzés maradjon természetes: ne lassítsd vagy mélyítsd erőltetetten a mantra kedvéért.",
};

export const SAFETY = {
  basic: "Kényelmes, egyenes tartásban, természetes légzéssel; rövid, napi néhány perces gyakorlással érdemes kezdeni, és rekedtségnél belső ismétlésre váltani.",
  group: "Közös éneklésnél a saját hangerődet és tempódat kövesd; a hangszálak kímélése fontosabb, mint hogy a csoporttal tarts.",
};
