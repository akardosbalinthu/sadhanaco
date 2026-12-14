/**
 * „Mikor kérj segítséget?” (2026. december 13.): segélyvonalak, a meditáció lehetséges nehézségei, kihez fordulj.
 * A telefonszámokat kormányzati vagy intézményi forrásból ellenőriztük (`HELP_CHECKED`); évente, illetve minden
 * tartalmi változáskor újra kell ellenőrizni.
 */

export const HELP_CHECKED = "2026-12-13";

export type Helpline = { name: string; number: string; tel: string; when: string; for: string };

export const HELPLINES: Helpline[] = [
  {
    name: "Segélyhívó",
    number: "112",
    tel: "112",
    when: "Éjjel-nappal, ingyenes",
    for: "Ha életveszély van: önsértés, öngyilkossági szándék, súlyos rosszullét, baleset.",
  },
  {
    name: "Központi orvosi ügyelet",
    number: "1830",
    tel: "1830",
    when: "Rendelési időn kívül (hétköznap 16 és 8 óra között, hétvégén és ünnepnap egész nap), ingyenes",
    for: "Ha sürgős, de nem életveszélyes testi panaszod van, és nem érsz el háziorvost, például el nem múló szívdobogás vagy zsibbadás gyakorlás után. Életveszélyben a 112-t hívd.",
  },
  {
    name: "Lelki elsősegély-telefonszolgálat",
    number: "116-123",
    tel: "116123",
    when: "Éjjel-nappal, ingyenes, előhívó nélkül",
    for: "Bárkinek, aki lelki krízisben van, vagy egyszerűen beszélni szeretne valakivel. Névtelenül is hívható.",
  },
  {
    name: "Kék Vonal",
    number: "116-111",
    tel: "116111",
    when: "Éjjel-nappal, ingyenes",
    for: "24 év alattiaknak, bármilyen nehézséggel. Névtelenül is hívható.",
  },
  {
    name: "Országos Kríziskezelő és Információs Telefonszolgálat (OKIT)",
    number: "06 80 20 55 20",
    tel: "+3680205520",
    when: "Éjjel-nappal, ingyenes",
    for: "Kapcsolati erőszak és emberkereskedelem áldozatainak és hozzátartozóiknak; segít krízisszállást is találni.",
  },
  {
    name: "Dohányzásról leszokást segítő zöld szám",
    number: "06 80 44 20 44",
    tel: "+3680442044",
    when: "Ingyenes",
    for: "Ha le szeretnél szokni a dohányzásról, és ehhez tanácsot vagy támogatást kérnél.",
  },
];

/** A meditáció lehetséges nehézségei (Farias és mtsai, 2020, és a Tudástár meglévő biztonsági szövegei alapján). */
export const HELP_DIFFICULTIES = {
  intro: [
    "A meditációt és a légzőgyakorlatokat többnyire biztonságosnak tartják, de nem kockázatmentesek. Farias és mtsai (2020) szisztematikus áttekintése 83 vizsgálat alapján a résztvevők átlagosan 8,3 százalékánál talált valamilyen nemkívánatos élményt; a kísérleti vizsgálatokban ritkábban (3,7 százalék), a megfigyeléses vizsgálatokban gyakrabban. A leggyakoribb a szorongás, a levertség és a gondolkodás vagy az észlelés átmeneti zavara volt, olyanoknál is, akiknek korábban nem volt lelki betegségük.",
    "Ez nem ok arra, hogy ne gyakorolj, de arra igen, hogy figyelj a jelekre, és tudd, mikor érdemes megállni.",
  ],
  signs: [
    "erős vagy napokig tartó szorongás, pánikroham",
    "levertség, reménytelenség, ami a gyakorlás után sem múlik",
    "a testedtől vagy a környezetedtől való elszakadás érzése (deperszonalizáció, derealizáció)",
    "régi, megrázó emlékek, amelyek elárasztanak",
    "romló alvás, nyugtalanság, szokatlan izgatottság",
    "légzőgyakorlat közben zsibbadás, görcs, szédülés, mellkasi panasz",
  ],
  whatToDo: [
    "Állj meg. A gyakorlást mindig abba lehet hagyni, és ez nem kudarc.",
    "Ha a gyakorlás közben lesz túl sok, nyisd ki a szemed, és fordítsd a figyelmed kifelé: a talpadra, az ülésedre, a szoba tárgyaira.",
    "Mozogj egy kicsit, igyál egy pohár vizet, beszélj valakivel.",
    "A következő napokban gyakorolj rövidebben, nyitott szemmel, vagy tarts szünetet.",
    "Ha a panasz nem múlik el, vagy rendszeresen visszatér, kérj segítséget szakembertől. Ha veszélyben vagy, hívd a 112-t.",
  ],
};

/** Kihez fordulhatsz (általános tájékoztatás a magyar ellátásról). */
export const HELP_PROFESSIONALS: { title: string; text: string }[] = [
  {
    title: "Háziorvos",
    text: "Jó első lépés, ha nem tudod, hová fordulj. Kizárhatja a testi okokat (például pajzsmirigy, szívritmus), és szükség esetén szakemberhez irányít.",
  },
  {
    title: "Pszichiáter",
    text: "Orvos, aki a lelki betegségek felismerésével és kezelésével foglalkozik; diagnózist állít fel, és ha kell, gyógyszert ír fel. Pszichiátriai gondozóban vagy szakrendelésen is elérhető.",
  },
  {
    title: "Klinikai szakpszichológus",
    text: "Pszichológus, aki egészségügyi szakképzettséggel pszichológiai vizsgálatot és kezelést végez. A tanácsadó szakpszichológus élethelyzeti nehézségekben segít.",
  },
  {
    title: "Pszichoterapeuta",
    text: "Orvos vagy pszichológus, aki pszichoterápiás szakképzettséget szerzett. Trauma, tartós szorongás vagy visszatérő depresszió esetén érdemes ilyen szakembert keresni.",
  },
];

/** Kinek érdemes előbb orvossal vagy terapeutával egyeztetnie, mielőtt elmélyültebb gyakorlásba kezd. */
export const HELP_ASK_FIRST: string[] = [
  "aki pszichotikus zavarral, bipoláris zavarral vagy súlyos depresszióval él, vagy élt korábban",
  "akit friss vagy feldolgozatlan trauma ér, illetve aki poszttraumás stresszel vagy disszociációval küzd",
  "akinek pánikbetegsége van (a légzőgyakorlatok egy része ilyenkor rohamot válthat ki)",
  "aki epilepsziával, szívbetegséggel, magas vérnyomással vagy zöldhályoggal él, ha erőteljes vagy visszatartásos légzést gyakorolna",
  "aki várandós",
];
