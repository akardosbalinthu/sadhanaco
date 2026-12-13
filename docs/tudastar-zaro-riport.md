# A Tudástár bővítése: záró lektori riport

Készült: 2026. december 13. A terv: `docs/tudastar-fejlesztesi-terv.md`. Állapot: minden tervpont elkészült, a 3.9-es (Mozgásos meditációk) kivételével, amely Bálint döntése szerint kimarad. Élesítésre és Bálint tartalmi lektorálására vár.

## Mi készült el?

| Tervpont | Oldal | Terjedelem | Ellenőrzés |
|---|---|---|---|
| 3.1 Ülés és kellékek | `/tudastar/ules` | 12 ülésmód, 7 kellék, panasz szerinti választó | `check-seating.ts` |
| 3.2 Fogalomtár | `/fogalomtar` | 104 szócikk, automatikus linkelés az adatlapokon | `check-glossary.ts 104` |
| 3.3 Kutatástár | `/kutatastar` | 211 azonosított forrás (DOI vagy PubMed), 602 szöveges hivatkozás linkelve | `check-research.ts 211` |
| 3.4 Az életmódorvoslás hat pillére | `/eletmodorvoslas` | 6 pillér, 29 témalap, 6 recept allergénjelöléssel | `check-lifestyle.ts 29` |
| 3.5 Tévhitek | `/tevhitek` | 32 állítás négyféle ítélettel, forrásokkal | `check-myths.ts 32` |
| 3.6 Mudrák és bandhák | `/mudrak` | 25 mudrá és 5 bandha, a bandháknál végrehajtási lépések nélkül | `check-mudras.ts 30` |
| 3.8 Napi összeállítás | `/tudastar/napi-osszeallitas` | 6 állapot, reggel és este; minden lehetséges összeállítás (124 822) ellenőrizve | `check-daily.ts` |
| 3.10 Klasszikus szövegek | `/klasszikus-szovegek` | 8 alapszöveg, 40 fejezetösszefoglaló, 65 ráépülő adatlap | `check-texts.ts 8` |
| 3.11 Idővonal | `/tudastar/idovonal` | 84 esemény öt hagyománycsoportban, szűrővel | `check-timeline.ts` |
| 3.12 Zárás | `/tudastar` | a főoldal négy csoportban: enciklopédiák, további gyűjtemények, eszközök, háttér és források; a láblécben a fő új gyűjtemények | jelen riport |

Minden új gyűjtemény be van kötve a közös keresőbe, az oldaltérképbe (sitemap), az „Utolsó tartalmi átdolgozás” dátumokba és a Módszertan oldalba. A fő menüben továbbra is egyetlen „Tudástár” pont van.

## A záró ellenőrzés módszere

Ugyanaz, mint a 2026. december 12–13-i auditoknál:

1. **Gépi ellenőrzés.** Mind a 14 ellenőrző szkript hiba nélkül fut: ászanák, légzéstechnikák, meditációk, mantrák, kereszthivatkozások, Fogalomtár, Kutatástár, életmódorvoslás, Tévhitek, mudrák, ülés, Napi összeállítás, Klasszikus szövegek és Idővonal. A szkriptek a hangnemet is vizsgálják: nincs gondolatjel, nincs „nemcsak X, hanem Y” szerkezet, nincs gyógyítási ígéret, és a Társaság programja nem szerepel. Ellenőrzik a hivatkozott adatlapok létezését is, valamint az óvatossági szinteket és a kutatási hivatkozások egyezését.
2. **Típusellenőrzés és teljes build:** `tsc` hibátlan, a `next build` sikeres.
3. **Böngészős próba (Playwright).** Minden új oldal 200-as kóddal tölt be, oldalhiba nélkül. A hibás címek 404-et adnak, a keresőben megjelennek az új tételek, és az oldaltérkép tartalmazza őket.
4. **Szakmai átnézés** a korábbi ötfős lektori szempontrendszer szerint: jógamester, jógaanatómus, légzés- és meditációs mester, életmódorvos, idegtudós. A szempontok: biztonság, bizonyítékszint, történeti pontosság és hangnem.

## Biztonsági elvek a záró állapotban

- A **Napi összeállítás** csak általános óvatossági szintű, 1–2. nehézségű adatlapot ajánl. Este nem ajánl élénkítő légzést. Az ütemezőt nem indítja el, csak az adatlapra linkel, és semmilyen adatot nem tárol.
- A **bandháknál** csak az élettani történés és a tiltó helyzetek szerepelnek. Minden bandhánál kötelező tiltó helyzet a magas vérnyomás, a szívbetegség, a zöldhályog, a várandósság és a hasi műtét utáni időszak. A légzésvisszatartással járó bandhák „magas” szintűek.
- A **Klasszikus szövegek** a régi tisztító eljárásokat (például a szövetcsík lenyelését) és a kumbhakákat történeti tartalomként mutatják be. A kapcsolódó adatlapok mellett jelölik az óvatossági szintet. A szövegek egészségi ígéreteit hagyományos állításként kezelik.
- Az **Idővonal** minden eseménye egy adatlapra, szövegre vagy kutatásra mutat. A szkript összeveti az évszámokat és a megnevezett személyeket a hivatkozott lappal, így az idővonal nem állíthat mást, mint az adatlap.

## Bálint döntését vagy ellenőrzését kérő tételek

1. **Recept-ízelítő** (`src/data/lifestyle/recipes.ts`): a 6 vegán recept ideiglenes. A Skool-recepttár saját receptjeire érdemes cserélni (legfeljebb 6 recept, allergénjelöléssel).
2. **Mahá bandha légzéstechnika-adatlap:** az óvatossági szint „fokozott” helyett „magas” lett. A terv szabálya szerint a bandhával kombinált légzésvisszatartás magas kockázatú, így a légzésütemező ezen az adatlapon már nem jelenik meg.
3. **Magyar fordítások a Klasszikus szövegeknél:** csak olyan kiadás szerepel, amelynek a megjelenése biztos. Ilyen a Tao Te King Weöres Sándor-féle fordítása és a Bhagavad-gítá „úgy, ahogy van” kiadása; a többi szövegnél angol tudományos kiadást ajánlok. Ha Bálint ismer és ajánl megbízható magyar fordítást (például a Jóga-szútrákhoz vagy a Gítához), az adatfájlban (`src/data/texts/index.ts`, `editions`) egy sorral felvehető.
4. **A Jóga-szútrák keletkezési ideje:** az adatlapokon most egységesen a mai kutatás becslése szerepel (nagyjából a 4–5. század). A meditációs adatlapon a vitatott, tágabb időszak is megmarad.
5. **Tartalmi lektorálás:** az új szövegek (témalapok, tévhitek, mudrák, szövegkalauz, idővonal) szakmailag ellenőrzöttek. Bálint saját szemével is érdemes átolvasni őket, mert az ő nevén jelennek meg. Javítás az adatlapok alján lévő visszajelző űrlapon keresztül vagy közvetlenül az adatfájlokban lehetséges.

## Kimaradt

- **3.9 Mozgásos meditációk és csikung:** Bálint döntése szerint kimarad (2026. december 13.). A már meglévő mozgásos meditációk (tajcsi, nyolc brokát, álló oszlop, kinhin, csankama) a Meditációk Enciklopédiájában maradnak.
- A hanganyag és az angol nyelvű változat már a tervezéskor kimaradt.
