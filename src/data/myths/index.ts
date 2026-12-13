import type { Myth, MythCategory, MythVerdict } from "@/types/myths";

/**
 * Tévhitek: „Igaz-e, hogy…?” (2026. december 13.). Rövid ítélet, magyarázat és források a Kutatástárból.
 * Az ítélet a mai kutatások állását tükrözi; új bizonyítéknál változhat. Gyógyulást nem ígérünk.
 */
export const MYTHS: Myth[] = [
  // Légzés
  {
    slug: "jobb-orrlyuk-bal-agyfelteke",
    category: "legzes",
    claim: "A jobb orrlyukon át vett levegő a bal agyféltekét kapcsolja be, a bal orrlyukon át vett a jobbat",
    verdict: "reszben",
    short:
      "Az egyik orrlyukon át végzett légzés az idegrendszer működésére mérhetően hathat, de az, hogy egy-egy agyféltekét „bekapcsolna”, nem igazolt.",
    body:
      "Az orr két oldala váltakozva dominál (orrciklus). Egy korai vizsgálat összefüggést írt le az orrciklus és a két agyfélteke EEG-aktivitásának váltakozása között (Werntz és mtsai, 1983), de a későbbi kutatások ezt nem erősítették meg egyértelműen.\n\nAz egyoldali orrlégzés élettani hatásai jobban alátámasztottak: egy kis vizsgálatban a jobb orrlyukas légzés után emelkedett, a bal orrlyukas után csökkent a vérnyomás (Raghuraj és Telles, 2008), egy hathetes programban pedig a bal orrlyukas lassú légzés a vagális, a jobb orrlyukas a szimpatikus tónust növelte (Pal és mtsai, 2014). Ezek kis mintás, fiatal résztvevős vizsgálatok.\n\nA hagyományos leírás tehát részben egyezik a mérésekkel, de az agyféltekék „kapcsolgatása” túlzó egyszerűsítés.",
    research: ["werntz-1983", "raghuraj-2008", "pal-2014"],
    links: [
      { kind: "legzes", slug: "szurja-bhedana" },
      { kind: "legzes", slug: "csandra-bhedana" },
    ],
  },
  {
    slug: "wim-hof-oxigennel-tolt-fel",
    category: "legzes",
    claim: "A Wim Hof-légzés oxigénnel tölti fel a szervezetet",
    verdict: "nem",
    short:
      "Az erőteljes, gyors légzés főként szén-dioxidot fúj ki; a vér oxigéntelítettsége nyugalomban már eleve közel maximális. Az élmény oka elsősorban a szén-dioxid-szint csökkenése és az adrenalin.",
    body:
      "Egészséges ember vérében nyugalomban a hemoglobin oxigéntelítettsége 95-99 százalék, ezt a mély, gyors légzés érdemben nem tudja növelni. A gyors légzés viszont kifújja a szén-dioxidot: a vér szén-dioxid-szintje csökken (hipokapnia), ami összehúzza az agyi ereket és csökkenti az agy vérellátását (Laffey és Kavanagh, 2002). Ebből adódhat a bizsergés, a szédülés és a könnyedség érzése.\n\nA Wim Hof-módszer laboratóriumi vizsgálatában a légzés közben nőtt az adrenalinszint (Kox és mtsai, 2014). A módszer egyes hatásai tehát valósak, de nem az „oxigénnel feltöltésből” erednek.\n\nA légzésvisszatartással kombinált gyors légzés víz közelében, vezetés közben vagy állva ájuláshoz és balesethez vezethet.",
    research: ["laffey-2002", "kox-2014"],
    links: [
      { kind: "legzes", slug: "wim-hof" },
      { kind: "fogalom", slug: "hipokapnia" },
    ],
  },
  {
    slug: "wim-hof-immunrendszer",
    category: "legzes",
    claim: "A Wim Hof-módszer erősíti az immunrendszert",
    verdict: "reszben",
    short:
      "Laboratóriumi modellben mérsékelte a gyulladásos választ, ez azonban nem azonos az immunrendszer „erősítésével”, és betegségekben nem vizsgálták.",
    body:
      "A legismertebb kísérletben a módszert tanult önkénteseknél egy kísérleti endotoxin-adás után enyhébb volt a gyulladásos válasz és kevesebb az influenzaszerű tünet (Kox és mtsai, 2014). Egy későbbi vizsgálat szerint a hatás főként a légzőgyakorlathoz kötődött, a hidegexpozíció pedig erősítette (Zwaag és mtsai, 2022).\n\nEgy rendszerezett áttekintés szerint a gyulladás mérséklésében ígéretes, de a vizsgálatok kevesek, kicsik, és többnyire egészséges fiatal férfiakon készültek (Almahayni és Hammond, 2024). A gyulladásos válasz tompítása nem jelenti, hogy a szervezet jobban védekezne a fertőzések ellen.",
    research: ["kox-2014", "zwaag-2022", "almahayni-2024"],
    links: [{ kind: "legzes", slug: "wim-hof" }],
  },
  {
    slug: "melyebb-legzes-tobb-oxigen-az-agynak",
    category: "legzes",
    claim: "Minél mélyebben és többet lélegzel, annál több oxigén jut az agyadba",
    verdict: "nem",
    short:
      "A túlzott légzés csökkenti a vér szén-dioxid-szintjét, ettől az agyi erek összehúzódnak, és az agy vérellátása átmenetileg inkább romlik.",
    body:
      "A légzés ütemét elsősorban a vér szén-dioxid-szintje szabályozza. Ha a szükségesnél többet lélegzünk, a szén-dioxid-szint csökken, az agyi erek összehúzódnak, és az agy vérellátása csökken (Laffey és Kavanagh, 2002). A szédülés, a zsibbadás és a kézujjak bizsergése ennek a jele.\n\nA nyugtató légzőgyakorlatok ezért többnyire lassúak és csendesek, nem mélyek és erőteljesek. Egy pánikelmélet szerint a pánikrohamok egy részében az agy szén-dioxid-érzékelése túlérzékeny (Klein, 1993), ami a légzés és a szorongás szoros kapcsolatára utal.",
    research: ["laffey-2002", "klein-1993"],
    links: [{ kind: "fogalom", slug: "hiperventilacio" }],
  },
  {
    slug: "vagusideg-bekapcsolhato",
    category: "legzes",
    claim: "A lassú légzéssel a vagusideg egyszerűen „bekapcsolható”",
    verdict: "reszben",
    short:
      "A lassú légzés mérhetően növeli a vagális aktivitást tükröző mutatókat, de a vagusideg nem kapcsoló: összetett, folyamatosan működő idegpálya.",
    body:
      "Egy 223 vizsgálatot összesítő metaanalízis szerint a szándékos lassú légzés növelte a vagális aktivitást tükröző HRV-mutatókat gyakorlás közben és utána is (Laborde és mtsai, 2022). A legjobban alátámasztott magyarázat a baroreflex erősödése a percenként kb. 6 légzésnél (Lehrer és Gevirtz, 2014).\n\nA vagusideg azonban nem egyetlen kapcsoló: ezernyi rostból álló, a test és az agy között kétirányú kapcsolatot biztosító pálya, amely mindig működik. A „vagus bekapcsolása” népszerű, de leegyszerűsítő kép; a lassú légzés hatásainak egy részét valóban a vagus közvetítheti (Gerritsen és Band, 2018), de ennek közvetlen igazolása még hiányzik.",
    research: ["laborde-2022", "lehrer-2014", "gerritsen-2018"],
    links: [
      { kind: "fogalom", slug: "vagusideg" },
      { kind: "legzes", slug: "koherens-legzes" },
    ],
  },
  {
    slug: "hosszabb-kilegzes-nyugtat",
    category: "legzes",
    claim: "A belégzésnél hosszabb kilégzés nyugtat",
    verdict: "igaz",
    short:
      "Több kis vizsgálat szerint a megnyújtott kilégzés nagyobb ellazulással és kedvezőbb HRV-vel jár. A hatás mérsékelt, de következetes.",
    body:
      "Kilégzéskor a szívritmus természetes módon lassul. Percenként 6 légzésnél a rövidebb belégzés és a hosszabb kilégzés nagyobb ellazulás-érzéssel és nagyobb HRV-vel járt, mint a fordított arány (Van Diest és mtsai, 2014). Egy stresszes döntési feladatban a rövid, megnyújtott kilégzésű légzés után több volt a helyes válasz (De Couck és mtsai, 2019).\n\nEgy egyhónapos vizsgálatban a napi 5 perc ciklikus sóhajtás, amely szintén hosszú kilégzésre épül, jobban javította a hangulatot, mint ugyanennyi mindfulness-meditáció (Balban és mtsai, 2023). A vizsgálatok kicsik, és egészséges résztvevőkön készültek.",
    research: ["van-diest-2014", "de-couck-2019", "balban-2023"],
    links: [
      { kind: "legzes", slug: "megnyujtott-kilegzes" },
      { kind: "legzes", slug: "fiziologias-sohaj" },
    ],
  },
  {
    slug: "lassu-legzes-vernyomas-gyogyszer-helyett",
    category: "legzes",
    claim: "A lassú légzés kiváltja a vérnyomáscsökkentő gyógyszert",
    verdict: "nem",
    short:
      "A lassú légzés rövid távon kissé csökkentheti a vérnyomást, de a független, jól kontrollált vizsgálatokban a hatás nem volt érdemi. Gyógyszert nem helyettesít.",
    body:
      "Az eszközzel vezetett lassú légzés vizsgálatainak többségét a gyártó támogatta; a független vizsgálatokban nem volt összesített hatás (Mahtani és mtsai, 2012). A vakított, aktív kontrollos vizsgálatok sem találtak érdemi vérnyomáscsökkenést a zenehallgatáshoz vagy a látszateszközhöz képest (Landman és mtsai, 2014).\n\nAz Amerikai Szívtársaság a módszert legfeljebb kiegészítésként tartja megfontolhatónak (Brook és mtsai, 2013). Magas vérnyomásban a kezelést mindig orvos állítja be; a gyógyszert önállóan elhagyni veszélyes.",
    research: ["mahtani-2012", "landman-2014", "brook-2013"],
  },
  {
    slug: "buteyko-kivaltja-az-asztmagyogyszert",
    category: "legzes",
    claim: "A Buteyko-módszerrel elhagyhatók az asztma gyógyszerei",
    verdict: "nem",
    short:
      "A vizsgálatokban a Buteyko-módszer csökkentette a rohamoldó használatát, a légzésfunkció azonban nem javult. Az asztma kezelését kiegészítheti, de nem váltja ki.",
    body:
      "Asztmában a Buteyko-módszert gyakorlók kevesebb hörgőtágítót használtak, a légúti mutatók változása nélkül (Bowler és mtsai, 1998). Egy nagyobb vizsgálatban is csökkent a rohamoldó használata, de a hörgők érzékenysége és a légzésfunkció nem változott (Cooper és mtsai, 2003). A fizioterapeuta által tanított légzőgyakorlatok hasonlóan javították az asztma kontrollját (Cowie és mtsai, 2008).\n\nA légzőgyakorlatok tehát segíthetnek a tünetek kezelésében, de a gyógyszeres kezelés módosítása csak orvossal együtt történhet.",
    research: ["bowler-1998", "cooper-2003", "cowie-2008"],
    links: [{ kind: "legzes", slug: "buteyko" }],
  },
  {
    slug: "orrlegzes-jobb-sportteljesitmeny",
    category: "legzes",
    claim: "Ha sportolás közben csak orron át lélegzel, jobb lesz a teljesítményed",
    verdict: "nemtudjuk",
    short:
      "Az orrlégzéshez a szervezet alkalmazkodhat, de teljesítményjavulást eddig nem igazoltak. A kutatások nagyon kicsik.",
    body:
      "Egy hathónapos vizsgálatban orrlégzéses edzés után a futók maximális oxigénfelvétele orrlégzéssel ugyanakkora volt, mint szájlégzéssel, kisebb légzési perctérfogat mellett (Dallam és mtsai, 2018). A vizsgálat azonban nagyon kicsi volt, kontrollcsoport nélkül, és jobb teljesítményt nem mértek.\n\nAz orrlégzésnek vannak élettani előnyei: az orrmelléküregekben termelődő nitrogén-monoxid orrlégzéskor a tüdőbe jut, és segítheti az oxigénfelvételt (Lundberg, 2008). Hogy ez sportban előnyt jelent-e, egyelőre nem tudjuk.",
    research: ["dallam-2018", "lundberg-2008"],
    links: [{ kind: "fogalom", slug: "nitrogen-monoxid" }],
  },
  {
    slug: "dudolas-nitrogen-monoxid",
    category: "legzes",
    claim: "Dúdoláskor több nitrogén-monoxid jut az orrba",
    verdict: "igaz",
    short:
      "Dúdolás közben az orrban mért nitrogén-monoxid mennyisége sokszorosára nő. Hogy ennek van-e egészségi haszna, azt még nem vizsgálták.",
    body:
      "Egy vizsgálatban dúdolás közben az orrban mért nitrogén-monoxid mennyisége a csendes kilégzéshez képest 15-szörösére nőtt, mert a rezgés javította a melléküregek szellőzését (Weitzberg és Lundberg, 2002).\n\nA nitrogén-monoxid értágító és kórokozókkal szembeni hatása ismert, de a dúdolás klinikai hatását nem vizsgálták. A zümmögő légzés (bhrámarí) ezért kellemes és biztonságos gyakorlat, de egészségi ígéret nem fűzhető hozzá.",
    research: ["weitzberg-2002"],
    links: [
      { kind: "legzes", slug: "bhramari" },
      { kind: "fogalom", slug: "nitrogen-monoxid" },
    ],
  },
  {
    slug: "legzesvisszatartas-merteke",
    category: "legzes",
    claim: "A légzésvisszatartás ideje megmutatja, mennyire egészséges a légzésed",
    verdict: "nemtudjuk",
    short:
      "A népszerű visszatartási tesztek (például a BOLT) tudományosan nincsenek igazolva. A visszatartási idő sok tényezőtől függ, és nem mutatja megbízhatóan a szén-dioxid-szintet.",
    body:
      "Egy vizsgálatban a légzésvisszatartás ideje nem jelezte előre a kilégzett levegő szén-dioxid-szintjét, kóros légzésfunkciónál viszont összefüggött a mellkasi légzésmintával (Courtney és Cohen, 2008). Ez kis, keresztmetszeti vizsgálat volt, de az ilyen tesztek érvényességét eddig nem igazolták.\n\nA visszatartási idő edzéssel nő, mert később jelentkezik a légszomj élettani töréspontja (Schagatay és mtsai, 2000). Ez az edzettség jele lehet, de nem a légzés egészségéé.",
    research: ["courtney-2008a", "schagatay-2000"],
  },
  {
    slug: "kapalabhati-mindenkinek-artalmatlan",
    category: "legzes",
    claim: "A kapálabháti mindenkinek ártalmatlan, egyszerű tisztító légzés",
    verdict: "nem",
    short:
      "Az erőteljes, gyors kilégzésekre épülő gyakorlat a szimpatikus idegrendszert serkenti, és ritkán súlyos szövődményt is okozhat. Több állapotban kerülendő.",
    body:
      "Egy vizsgálatban kapálabháti után a HRV-ben a szimpatikus aktivitás nőtt és a vagális csökkent (Raghuraj és mtsai, 1998). Ez élénkítő hatás, ami nem minden helyzetben kívánatos.\n\nEgy esetleírásban erőteljes kapálabháti gyakorlás után spontán légmell alakult ki (Johnson és mtsai, 2004). Ez ritka, de jelzi, hogy a gyakorlatnak valós kockázatai vannak. Magas vérnyomásban, szívbetegségben, várandósságban, friss hasi műtét után és epilepsziában kerülendő; kezdőként tanárral érdemes tanulni.",
    research: ["raghuraj-1998", "johnson-2004"],
    links: [{ kind: "legzes", slug: "kapalabhati" }],
  },
  {
    slug: "sohajtozas-rossz-jel",
    category: "legzes",
    claim: "A sóhajtozás a rossz kedv jele, jobb visszafogni",
    verdict: "nem",
    short:
      "A sóhaj a légzés természetes szabályozásának része, és a feszültség oldásában is szerepe lehet. Visszafogni nem szükséges.",
    body:
      "Egereken az agytörzs légzésritmust adó központjában azonosították azt a rendszert, amely a szokásos légvételeket sóhajjá alakítja (Li és mtsai, 2016): a sóhaj tehát beépített élettani működés. Egy elméleti modell szerint a sóhaj helyreállítja a légzés változékonyságának egyensúlyát, és a megkönnyebbülés élményével jár (Vlemincx és mtsai, 2013).\n\nA szándékos, ciklikus sóhajtás egy vizsgálatban javította a hangulatot (Balban és mtsai, 2023). A gyakori, tartós sóhajtozás ugyanakkor szorongással is együtt járhat; ha zavar, érdemes orvossal beszélni.",
    research: ["li-2016", "vlemincx-2013", "balban-2023"],
    links: [{ kind: "legzes", slug: "fiziologias-sohaj" }],
  },

  // Meditáció
  {
    slug: "meditacio-mindig-nyugtat",
    category: "meditacio",
    claim: "A meditáció mindig csak megnyugtat",
    verdict: "nem",
    short:
      "A meditáció többnyire nyugtató hatású, de nehéz élményeket is felszínre hozhat, például szorongást, felkavaró emlékeket vagy idegenség-érzést.",
    body:
      "Nyugati buddhista meditálókkal készült interjúk a meditációval kapcsolatos nehéz élmények széles körét írták le: szorongást, deperszonalizációt, felszínre törő emlékeket, alvászavart (Lindahl és mtsai, 2017). A vizsgálat a gyakoriságról nem ad adatot, de jelzi, hogy ezek az élmények valósak.\n\nA kockázat intenzív, hosszú gyakorlásnál és bizonyos állapotokban (például poszttraumás stressz, súlyos depresszió, pszichózis után) nagyobb. Kezdőként érdemes rövid, vezetett gyakorlással indulni, és ha a gyakorlás felkavaró, abbahagyni, a szemet kinyitni, és a figyelmet a környezetre fordítani.",
    research: ["lindahl-2017"],
    links: [{ kind: "fogalom", slug: "tolerancia-ablak" }],
  },
  {
    slug: "meditacio-kivaltja-az-antidepresszanst",
    category: "meditacio",
    claim: "A meditáció ugyanúgy hat, mint az antidepresszáns, ezért kiválthatja",
    verdict: "reszben",
    short:
      "Visszatérő depresszióban a mindfulness-alapú kognitív terápia a fenntartó gyógyszerhez hasonló mértékben előzte meg a visszaesést. A gyógyszer elhagyása azonban csak orvosi felügyelettel történhet.",
    body:
      "Egy nagy vizsgálatban visszatérő depresszióban a mindfulness-alapú kognitív terápia (MBCT) a fenntartó antidepresszáns-kezeléssel összevethető mértékben előzte meg a visszaesést két év alatt (Kuyken és mtsai, 2015). Ez a visszaesés megelőzéséről szól, nem az akut depresszió kezeléséről.\n\nÁltalában a meditációs programok kis és mérsékelt mértékben csökkentették a depressziót és a szorongást, más aktív kezelésekhez hasonlóan (Goyal és mtsai, 2014). A gyógyszeres kezelés megváltoztatásáról mindig a kezelőorvossal kell dönteni.",
    research: ["kuyken-2015", "goyal-2014"],
    links: [{ kind: "meditacio", slug: "mbct" }],
  },
  {
    slug: "meditacio-megvaltoztatja-az-agyat",
    category: "meditacio",
    claim: "A meditáció megváltoztatja az agy szerkezetét",
    verdict: "reszben",
    short:
      "Néhány vizsgálat agyszerkezeti változásokat írt le, de a vizsgálatok kicsik, és a változások jelentése nem ismert. A címlapokon gyakran túlzó formában jelennek meg.",
    body:
      "Egy vizsgálatban nyolchetes mindfulness-program után több agyterületen nőtt a szürkeállomány-sűrűség a várólistás csoporthoz képest (Hölzel és mtsai, 2011). A vizsgálat kicsi és nem randomizált volt, és a változások klinikai jelentősége nem ismert.\n\nEgy idegtudományi áttekintés szerint a mindfulness-kutatások a figyelemszabályozás, a testtudat és az érzelemszabályozás változásait írják le, de sok vizsgálat kis mintás és keresztmetszeti, így az okozati összefüggés nem bizonyított (Tang, Hölzel és Posner, 2015).",
    research: ["holzel-2011", "tang-2015"],
    links: [{ kind: "fogalom", slug: "fmri" }],
  },
  {
    slug: "meditacio-ures-fej",
    category: "meditacio",
    claim: "Meditáláskor ki kell üríteni a fejedet, és nem szabad gondolkodni",
    verdict: "nem",
    short:
      "A legtöbb meditációs forma nem a gondolatok megszüntetéséről szól, hanem arról, hogy észrevedd, amikor elkalandoztál, és visszatérj. Az elkalandozás a gyakorlás része.",
    body:
      "A kutatók a meditáció két alapformáját írták le: a fókuszált figyelmet, amelyben a figyelem egy tárgyon (például a légzésen) nyugszik, és a nyitott monitorozást, amelyben minden felbukkanó élményt megfigyelünk (Lutz és mtsai, 2008). Egyik sem jelenti a gondolatok kiürítését.\n\nTapasztalt meditálóknál az elkalandozással összefüggő agyi hálózat kevésbé volt aktív (Brewer és mtsai, 2011), és egy négyhetes légzésszámlálás-tréning csökkentette az elkalandozást (Levinson és mtsai, 2014). A gondolatok csendesedése tehát a gyakorlás lehetséges következménye, nem a feltétele.",
    research: ["lutz-2008", "brewer-2011", "levinson-2014"],
    links: [{ kind: "fogalom", slug: "alapertelmezett-halozat" }],
  },
  {
    slug: "meditacio-lassitja-az-oregedest",
    category: "meditacio",
    claim: "A meditáció lassítja az öregedést",
    verdict: "nemtudjuk",
    short:
      "Néhány vizsgálat a telomeráz-aktivitás növekedését mérte meditáció után, de ennek egészségi jelentősége nem egyértelmű, és az öregedésre gyakorolt hatást nem igazolták.",
    body:
      "Háromhónapos intenzív meditációs elvonulás végén a résztvevők immunsejtjeiben magasabb volt a telomeráz-aktivitás, mint a kontrollcsoportban (Jacobs és mtsai, 2011). Demens hozzátartozót gondozóknál napi 12 perces kírtan krija után is nőtt a telomeráz-aktivitás (Lavretsky és mtsai, 2013).\n\nA telomeráz a kromoszómák végét védő telomerek fenntartásában vesz részt, de az aktivitás növekedése önmagában nem jelenti, hogy az öregedés lassul. A vizsgálatok kicsik és előzetesek.",
    research: ["jacobs-2011", "lavretsky-2013"],
  },
  {
    slug: "meditacio-alfa-allapot",
    category: "meditacio",
    claim: "Meditáció közben az agy „alfa-állapotba” kerül, és ettől hat",
    verdict: "reszben",
    short:
      "Egyes meditációs formáknál fokozódó alfa-aktivitást mértek, de az eredmények vegyesek, és az alfa-hullámok nem magyarázzák a meditáció hatásait.",
    body:
      "Korai vizsgálatokban mély elmélyülésben lévő jógiknál tartós alfa-aktivitást (Anand és mtsai, 1961), zen szerzeteseknél fokozódó alfa-, majd théta-aktivitást írtak le (Kasamatsu és Hirai, 1966). Transzcendentális meditáció közben is erősödött az alfa-aktivitás (Wallace, 1970).\n\nA későbbi, kontrollált vizsgálatok azonban a nyugodt pihenéshez képest kisebb különbséget találtak, és a különböző meditációs formák eltérő agyi mintázattal járnak. Az alfa-állapot népszerű fogalma túlzó egyszerűsítés.",
    research: ["anand-1961", "kasamatsu-1966", "wallace-1970"],
  },
  {
    slug: "erdei-seta-immunrendszer",
    category: "meditacio",
    claim: "Az erdőben töltött idő erősíti az immunrendszert",
    verdict: "nemtudjuk",
    short:
      "Az erdőfürdő stresszcsökkentő hatására vannak előzetes bizonyítékok, az immunrendszerre gyakorolt hatására azonban csak kis, kontrollcsoport nélküli vizsgálatok.",
    body:
      "Egy japán vizsgálatban háromnapos erdei kirándulás után a természetes ölősejtek aktivitása és száma nőtt a kiinduló értékhez képest (Li és mtsai, 2007). A vizsgálat kicsi volt, kontrollcsoport nélkül, így nem tudjuk, a változás az erdőnek, a pihenésnek vagy a mozgásnak köszönhető-e.\n\nEgy rendszerezett áttekintés több kedvező hatást is leírt a vérnyomásra és a hangulatra, de a vizsgálatok módszertani minősége gyenge volt (Wen és mtsai, 2019). A természetben töltött idő ettől még jó választás, csak a betegségmegelőző hatás nem igazolt.",
    research: ["li-2007", "wen-2019"],
    links: [{ kind: "meditacio", slug: "erdofurdo" }],
  },
  {
    slug: "meditacio-csak-placebo",
    category: "meditacio",
    claim: "A meditáció hatása csak placebo",
    verdict: "nem",
    short:
      "A meditációs programok hatása a jól kontrollált vizsgálatokban is kimutatható, de nem nagyobb, mint más aktív módszereké (például mozgás vagy viselkedésterápia).",
    body:
      "Egy 47 randomizált vizsgálatot összesítő metaanalízis szerint a meditációs programok kis és mérsékelt mértékben csökkentették a szorongást, a depressziót és a fájdalmat, aktív kontrollokhoz hasonló mértékben (Goyal és mtsai, 2014). Krónikus derékfájásban a mindfulness-program a kognitív viselkedésterápiához hasonlóan, és a szokásos ellátásnál jobban csökkentette a fájdalmat (Cherkin és mtsai, 2016).\n\nA hatás tehát valós, de nem csodaszerű: a meditáció egy a hatásos önszabályozó módszerek közül.",
    research: ["goyal-2014", "cherkin-2016"],
  },

  // Hang és mantra
  {
    slug: "mantra-rezges-szunteti-a-betegseget",
    category: "hang",
    claim: "A mantrák különleges rezgése önmagában megszünteti a betegségeket",
    verdict: "nem",
    short:
      "A mantrázás a lelki jóllét több mutatójában kis és közepes javulással járt, és lassítja a légzést. Betegséget megszüntető „rezgésre” nincs bizonyíték.",
    body:
      "Egy rendszerezett áttekintés szerint a mantra-meditáció a stressz és a szorongás mutatóiban kis és közepes javulással járt, vegyes minőségű vizsgálatok alapján (Lynch és mtsai, 2018). A hatás egy része élettanilag is magyarázható: a rózsafüzér-ima és a jógamantrák recitálása a légzést percenként kb. 6-ra lassította, ami felerősítette a szív- és érrendszeri ritmusokat (Bernardi és mtsai, 2001).\n\nA hatás tehát a légzés lassulásából, a figyelem összpontosításából és a nyugalomból adódhat. A mantrák rezgésének önálló, betegséget megszüntető hatására nincs kutatási bizonyíték.",
    research: ["lynch-2018", "bernardi-2001"],
    links: [{ kind: "fogalom", slug: "mantra" }],
  },
  {
    slug: "om-megnyugtatja-az-agyat",
    category: "hang",
    claim: "Az „om” zengetése megnyugtatja az agyat",
    verdict: "nemtudjuk",
    short:
      "Egy kis vizsgálatban az „om” zengetése közben csökkent egyes limbikus agyterületek aktivitása, de ez előzetes, 12 fős vizsgálat, kontrollcsoport nélkül.",
    body:
      "Egy fMRI-vizsgálatban az „om” zengetése közben több limbikus agyterület aktivitása csökkent, a sziszegő hang kiejtésénél nem (Kalyani és mtsai, 2011). A vizsgálat kicsi és előzetes volt, és klinikai haszonra nem enged következtetni.\n\nAz „om” lassú, hosszú kilégzéssel jár, ami önmagában is nyugtató lehet. Az egyedi agyi hatás igazolásához nagyobb, kontrollált vizsgálatok kellenek.",
    research: ["kalyani-2011"],
    links: [{ kind: "mantra", slug: "om" }],
  },

  // Jóga
  {
    slug: "nyujtas-megnyujtja-az-izmot",
    category: "joga",
    claim: "A rendszeres nyújtás megnyújtja az izmokat",
    verdict: "reszben",
    short:
      "Néhány hetes nyújtás után a mozgástartomány nő, de ez főként a nyújtási érzet tűrésének változásából adódik, a szövet tényleges megnyúlásából kevésbé.",
    body:
      "Egy áttekintés szerint a rövid, legfeljebb nyolchetes nyújtóprogramok után mért nagyobb mozgástartomány főként a nyújtási érzet (fájdalomtűrés) változásából adódik (Weppler és Magnusson, 2010). Az idegrendszer tehát megengedőbbé válik a nyújtással szemben.\n\nA hosszabb programok szöveti hatását még kevéssé vizsgálták. A gyakorlati következmény: a hajlékonyság fokozatosan, erőltetés nélkül fejlődik, és a fájdalomhatár átlépése nem gyorsítja.",
    research: ["weppler-2010"],
  },
  {
    slug: "forditott-helyzetek-mindenkinek",
    category: "joga",
    claim: "A fejállás és a fordított helyzetek mindenkinek jót tesznek",
    verdict: "nem",
    short:
      "A fordított helyzetekben megemelkedik a szemnyomás és a fejbe irányuló nyomás. Zöldhályogban, magas vérnyomásban, nyaki problémánál és több más állapotban kerülendők.",
    body:
      "Fejállásban a szemnyomás minden korcsoportban nagyjából kétszeresére emelkedett, és a helyzet alatt ezen a szinten maradt (Baskaran és mtsai, 2006). Egyszerűbb, fejjel lefelé hajló helyzetekben (például lefelé néző kutya, eke) is gyorsan emelkedett a szemnyomás, zöldhályogos és egészséges szemen is (Jasien és mtsai, 2015).\n\nA fordított helyzetek ezért nem mindenkinek valók. Zöldhályogban, retinaproblémában, magas vérnyomásban, szívbetegségben és nyaki sérülésnél kerülendők, és a fejállást tanárral érdemes tanulni.",
    research: ["baskaran-2006", "jasien-2015"],
    links: [
      { kind: "aszana", slug: "sirsasana" },
      { kind: "aszana", slug: "viparita-karani" },
    ],
  },
  {
    slug: "joga-a-legjobb-derekfajasra",
    category: "joga",
    claim: "Derékfájásra a jóga a legjobb mozgás",
    verdict: "reszben",
    short:
      "A jóga krónikus derékfájásban javíthatja a funkciót és enyhítheti a fájdalmat, de más mozgásformáknál nem bizonyult egyértelműen jobbnak.",
    body:
      "Egy Cochrane-áttekintés szerint krónikus derékfájásban a jóga a mozgás hiányához képest mérsékelten javította a funkciót és kis mértékben a fájdalmat; más mozgásformákhoz képest nem volt egyértelmű különbség (Wieland és mtsai, 2022). A jóga kissé több mellékhatással is járt, mint a mozgás hiánya, többnyire a fájdalom átmeneti erősödésével.\n\nA legjobb mozgás tehát az, amelyet rendszeresen és szívesen végzel, és amely nem fokozza a panaszt. Akut vagy kisugárzó derékfájásnál előbb orvoshoz kell fordulni.",
    research: ["wieland-2022"],
  },
  {
    slug: "joga-megelozi-az-eleseseket",
    category: "joga",
    claim: "A jóga megelőzi az idősek elesését",
    verdict: "nemtudjuk",
    short:
      "A jóga idősebb korban javítja az egyensúlyt és a mozgásképességet, de azt, hogy kevesebb esést jelent-e, még nem igazolták. A tajcsinál erősebbek a bizonyítékok.",
    body:
      "Egy metaanalízis szerint 60 év felett a jóga kis mértékben javította az egyensúlyt és mérsékelten a mozgásképességet (Youkhana és mtsai, 2016). Hogy ez valóban kevesebb eséssel jár-e, nem ismert, mert az esések számát kevés vizsgálat mérte.\n\nA tajcsi és a csikung vizsgálataiban következetesebb kedvező hatást találtak az elesések kockázatára is (Jahnke és mtsai, 2010). Idősebb korban az egyensúly- és erőfejlesztő mozgás bármelyik formája hasznos lehet.",
    research: ["youkhana-2016", "jahnke-2010"],
    links: [{ kind: "meditacio", slug: "tajcsi" }],
  },
  {
    slug: "rekeszizom-csak-legzoizom",
    category: "joga",
    claim: "A rekeszizom csak a légzésért felel",
    verdict: "nem",
    short: "A rekeszizom a törzs stabilitásában is részt vesz: a hasizmokkal együtt a hasűri nyomás szabályozásával segíti a gerinc tartását.",
    body:
      "Egy élettani vizsgálat szerint a rekeszizom és a hasizmok együttes működése végtagmozgás közben tartósan megemeli a hasűri nyomást, így a rekeszizom a légzés mellett a törzs stabilitásában is részt vesz (Hodges és Gandevia, 2000).\n\nKrónikus derékfájósoknál a rekeszizom eltérő helyzetét és lefutását mérték a végtagok terhelése közben (Kolář és mtsai, 2012); az azonban nem dőlt el, hogy ez a fájdalom oka vagy következménye.",
    research: ["hodges-2000", "kolar-2012"],
    links: [
      { kind: "legzes", slug: "rekeszlegzes" },
      { kind: "fogalom", slug: "rekeszizom" },
    ],
  },

  // Életmód
  {
    slug: "egy-pohar-bor-a-szivnek",
    category: "eletmod",
    claim: "Napi egy pohár bor jót tesz a szívnek",
    verdict: "nem",
    short:
      "A mérsékelt alkoholfogyasztás látszólagos védőhatása a vizsgálatok torzításaiból adódott. Az egészség szempontjából nincs biztonságos alkoholmennyiség.",
    body:
      "Egy 87 vizsgálatot újraelemző metaanalízis szerint a mérsékelt ivás látszólagos védőhatása főként abból adódott, hogy az absztinensek közé a betegség miatt leszokott volt ivókat is besorolták; a torzítások kezelése után a védőhatás eltűnt (Stockwell és mtsai, 2016).\n\nA globális betegségteher-vizsgálat szerint az egészségi veszteség a heti nulla italnál a legkisebb (Griswold és mtsai, 2018). A WHO Európai Regionális Irodája 2023-ban ki is mondta, hogy az egészség szempontjából nincs biztonságos alkoholmennyiség.",
    research: ["stockwell-2016", "griswold-2018"],
  },
  {
    slug: "esti-ital-jobb-alvas",
    category: "eletmod",
    claim: "Egy esti ital segít jobban aludni",
    verdict: "nem",
    short:
      "Az alkohol segíthet elaludni, de az éjszaka második felében több az ébredés, és kevesebb a REM-alvás. Összességében rosszabb a pihenés.",
    body:
      "Egy rendszerezett áttekintés szerint a lefekvés előtti alkohol után gyorsabban jön az alvás, az éjszaka második felében viszont gyakoribb az alvás megszakadása, és a REM-alvás csökken (Ebrahim és mtsai, 2013).\n\nAz alkohol a horkolást és az alvás alatti légzéskimaradást is ronthatja. Az esti ital ezért, bár álmosít, rendszerint rosszabb pihenéssel jár.",
    research: ["ebrahim-2013"],
  },
  {
    slug: "tizezer-lepes-alatt-nincs-haszon",
    category: "eletmod",
    claim: "Napi 10 000 lépés alatt nincs értelme sétálni",
    verdict: "nem",
    short:
      "A 10 000 lépés reklámból eredő szám. A kockázat a lépésszám növekedésével fokozatosan csökken, és aki keveset mozog, annak néhány ezer lépés többlet is sokat érhet.",
    body:
      "Egy 15 nemzetközi kohorszot összesítő metaanalízis szerint a több napi lépés fokozatosan kisebb halálozási kockázattal járt: 60 év felett kb. 6000-8000, fiatalabbaknál kb. 8000-10 000 lépésig csökkent tovább (Paluch és mtsai, 2022). Nincs olyan határ, amely alatt a séta haszontalan lenne.\n\nA WHO irányelve is hangsúlyozza, hogy minden mozgás többet ér a semminél (Bull és mtsai, 2020).",
    research: ["paluch-2022", "bull-2020"],
  },
  {
    slug: "jeges-furdo-mindenkinek",
    category: "eletmod",
    claim: "A jeges vizes fürdő mindenkinek egészséges",
    verdict: "nem",
    short:
      "A hideg vízbe merülés első perceiben fellépő hidegsokk veszélyes lehet, főleg szívbetegségben. Az egészségi előnyökre vonatkozó állítások bizonyítéka vegyes.",
    body:
      "Egy áttekintés szerint a hideg vízbe merülés első perceiben a hidegsokk (zihálás, hiperventiláció, szívritmuszavar) a vízbe fulladás egyik fő oka, az egészségi előnyökre vonatkozó állítások pedig sokszor anekdotikus szinten állnak (Tipton és mtsai, 2017).\n\nAki mégis kipróbálná, csak fokozatosan, kísérővel, sekély vízben tegye, soha ne légzőgyakorlattal kombinálva a vízben; szívbetegségben, magas vérnyomásban és Raynaud-szindrómában előbb orvossal egyeztessen.",
    research: ["tipton-2017"],
    links: [{ kind: "legzes", slug: "wim-hof" }],
  },
];

export const MYTH_VERDICTS: Record<MythVerdict, { label: string; description: string }> = {
  igaz: { label: "Igaz", description: "A kutatások jellemzően alátámasztják." },
  reszben: { label: "Részben igaz", description: "Van benne igazság, de túlzó vagy pontatlan." },
  nem: { label: "Nem igaz", description: "A kutatások nem támasztják alá, vagy ellentmondanak neki." },
  nemtudjuk: { label: "Nem tudjuk", description: "Kevés vagy gyenge a bizonyíték, nem dönthető el." },
};

export const MYTH_CATEGORIES: Record<MythCategory, string> = {
  legzes: "Légzés",
  meditacio: "Meditáció",
  hang: "Hang és mantra",
  joga: "Jóga és mozgás",
  eletmod: "Életmód",
};

export const MYTH_CATEGORY_ORDER: MythCategory[] = ["legzes", "meditacio", "hang", "joga", "eletmod"];

export function getMyth(slug: string): Myth | undefined {
  return MYTHS.find((m) => m.slug === slug);
}
