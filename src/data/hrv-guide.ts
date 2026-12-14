/**
 * HRV-mérés útmutató (Tudástár, 2026. december 13.): mit mér az okosóra és az okosgyűrű, mennyire pontos,
 * és hogyan érdemes olvasni a számot. Márkát nem ajánl, vásárlási tanácsot nem ad; a vizsgált eszközök nevét
 * csak a Kutatástár adatlapja közli. A szöveges kutatáshivatkozásokat a linkelő ismeri fel.
 */
export type HrvSection = { id: string; title: string; body: string };

export const HRV_GUIDE: HrvSection[] = [
  {
    id: "mi-ez",
    title: "Mit jelent a HRV?",
    body:
      "A szívverések nem pontosan egyforma időközönként követik egymást: két ütés között egyszer valamivel több, máskor valamivel kevesebb idő telik el. Ennek az ingadozásnak a mértéke a szívfrekvencia-variabilitás, röviden HRV. Nyugalomban nagyrészt a paraszimpatikus idegrendszer, azon belül a vagusideg finomhangolását tükrözi.\n\nA légzés is mozgatja: belégzéskor a szívritmus kissé gyorsul, kilégzéskor lassul. Ezért a HRV a szervezet általános állapota mellett mindig a légzés ritmusától is függ.",
  },
  {
    id: "hogyan-mer",
    title: "Hogyan méri az óra és a gyűrű?",
    body:
      "Az okosórák és az okosgyűrűk többsége fénnyel méri a pulzust: a bőrön átvilágító fény visszaverődéséből követi a vér áramlásának lüktetését (optikai pulzusmérés). A HRV-hez az egyes szívverések pontos időpontja kell, ezt az eszköz a pulzushullámból becsli. Az orvosi mérés alapja az EKG, amely a szív elektromos jelét rögzíti; a mellkaspántos pulzusmérők ehhez közelebb állnak.\n\nA mozgás, a laza illesztés és a hideg ujjak rontják a jelet. Ezért a legtöbb eszköz a HRV-t éjszaka, alvás közben vagy reggel, nyugalomban számolja, amikor a test mozdulatlan. A kijelzett szám többnyire egy RMSSD nevű mutató, amelyet a gyártók eltérő időablakban és eltérő módon átlagolnak; két különböző eszköz száma ezért nem vethető össze egymással.",
  },
  {
    id: "pontossag",
    title: "Mennyire pontos?",
    body:
      "Alváslaboratóriumi összevetésben hat elterjedt viselhető eszköz jól elkülönítette az alvást az ébrenléttől, az alvásszakaszokat viszont csak mérsékelten találta el (Miller és mtsai, 2022). Egy újabb vizsgálatban az éjszakai HRV-t EKG-hoz mérték: a legpontosabb eszközök átlagosan kb. 6-8, a leggyengébbek 10-16 százalékkal tértek el tőle, vagyis a modellek között nagy a különbség (Dial és mtsai, 2025).\n\nA vizsgálatok kevés, egészséges résztvevővel készültek, és az eszközök szoftvere gyorsan változik. Az eredmény ezért irányt mutat, nem garanciát: egy adott óra mostani változatára nem feltétlenül érvényes.",
  },
  {
    id: "mit-jelent",
    title: "Mit jelent a szám?",
    body:
      "A HRV erősen egyéni: függ az életkortól, a nemtől, az edzettségtől és örökletes tényezőktől is. Két ember számát összehasonlítani ezért nem sokat mond. A saját értékeid hosszabb távú alakulása többet árul el, mint egyetlen reggel adata.\n\nRövid távon sok minden lenyomja: az esti alkohol, a késői, bőséges vacsora, a kevés alvás, a lappangó fertőzés, a megterhelő edzés és a stressz. Ha egy reggel alacsonyabb a szám, az többnyire ezek valamelyikét tükrözi, nem betegséget. A magasabb érték sem mindig jobb: bizonyos szívritmuszavarok is mérhető ingadozást okoznak. Szívritmust befolyásoló gyógyszer (például béta-blokkoló), pacemaker vagy pitvarfibrilláció mellett a szám nem a szokásos módon értelmezhető; erről a kezelőorvosodat kérdezd.",
  },
  {
    id: "legzes",
    title: "HRV és légzőgyakorlatok",
    body:
      "A lassú, percenként kb. hat légzés gyakorlás közben szinte mindenkinél megemeli a HRV-t, mert a légzés és a szívritmus ingadozása összehangolódik. Egy nagy összefoglaló elemzés szerint a szándékos lassú légzés közvetlenül utána és rendszeres gyakorlás mellett is növelte a vagális aktivitást tükröző mutatókat (Laborde és mtsai, 2022).\n\nFontos különbség: a gyakorlás közben mért magas érték elsősorban a légzés ritmusát mutatja, nem azt, hogy a szervezeted állapota máris megváltozott. A tartós változást a nyugalmi, például az éjszakai értékek hosszabb távú alakulása jelzi.",
  },
  {
    id: "mire-jo",
    title: "Mire jó, és mire nem?",
    body:
      "Jó arra, hogy a saját mintázataidra rálásson: hogyan hat az alvásodra az esti alkohol, a késői edzés vagy egy nehéz hét. Sokan arra is használják, hogy egy fárasztó időszakban könnyebb napot tartsanak.\n\nNem jó diagnózisra. Ha az eszköz szabálytalan szívritmust jelez, vagy szívdobogást, mellkasi panaszt, ájulásérzést tapasztalsz, ne a számot figyeld, hanem fordulj orvoshoz. Ha pedig azt veszed észre, hogy a reggeli szám miatt aggódsz, és ez rontja az alvásodat, nyugodtan tedd le az eszközt egy időre: a jó közérzet és a kipihentség érzése a szám nélkül is jó jelző.",
  },
];
