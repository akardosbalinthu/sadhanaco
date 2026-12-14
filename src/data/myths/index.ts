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
  // Bővítés (2026. december 13.)
  {
    slug: "4-7-8-egy-perc-alatt-elalszol",
    category: "legzes",
    claim: "A 4-7-8 légzéssel egy perc alatt el lehet aludni",
    verdict: "nemtudjuk",
    short:
      "A 4-7-8 légzés rövid távon lassíthatja a szívverést, de azt, hogy egy perc alatt elaltatna, egyetlen vizsgálat sem mérte.",
    body:
      "Egy kontrollált vizsgálatban a 4-7-8 légzés után csökkent a szívfrekvencia és a szisztolés vérnyomás, és javult a HRV, különösen azoknál, akik nem voltak alváshiányosak (Vierra és mtsai, 2022). Ez a nyugalmi állapot felé tolódásra utal, ami az elalvást segítheti.\n\nAz elalvás idejét azonban a vizsgálat nem mérte, és más kutatás sem igazolja az „egy perc alatt” ígéretét. Aki tartósan nehezen alszik el, annak a krónikus álmatlanságra kidolgozott kognitív viselkedésterápia a legjobban alátámasztott módszer.",
    research: ["vierra-2022"],
    links: [{ kind: "legzes", slug: "legzes-4-7-8" }],
  },
  {
    slug: "legzogyakorlat-mindenkinek-artalmatlan",
    category: "legzes",
    claim: "A légzőgyakorlatok mindenkinek ártalmatlanok, hiszen csak lélegzünk",
    verdict: "nem",
    short:
      "A lassú, nyugodt légzés többnyire biztonságos, de az erőteljes, gyors vagy visszatartásos technikák szédülést, ájulást, ritkán súlyos szövődményt is okozhatnak.",
    body:
      "A gyors, mély légzés kifújja a szén-dioxidot, ettől összehúzódnak az agyi erek, és csökken az agy vérellátása (Laffey és Kavanagh, 2002); ez szédüléshez, zsibbadáshoz, ájuláshoz vezethet. Egy esetleírásban erőteljes kapálabháti gyakorlás után légmell alakult ki (Johnson és mtsai, 2004).\n\nA legsúlyosabb kockázat a víz: túllégzés után a víz alatti lélegzet-visszatartás halálos fulladásos eseteket okozott (Boyd és mtsai, 2015). Ezért erőteljes vagy visszatartásos légzést soha ne gyakorolj vízben, vezetés közben vagy állva, és szív-, tüdő- vagy lelki betegségben előbb kérdezd meg az orvosodat.",
    research: ["laffey-2002", "johnson-2004", "boyd-2015"],
    links: [
      { kind: "fogalom", slug: "hiperventilacio" },
      { kind: "legzes", slug: "kapalabhati" },
    ],
  },
  {
    slug: "lassu-legzest-nem-vizsgaltak",
    category: "legzes",
    claim: "A lassú légzés hatása csak jógis hagyomány, tudományosan nem vizsgálták",
    verdict: "nem",
    short:
      "A lassú légzés az egyik legtöbbet vizsgált légzésmód: több száz vizsgálat mérte az élettani hatását.",
    body:
      "Egy 223 vizsgálatot összesítő metaanalízis szerint a szándékos lassú légzés növelte a vagális aktivitást tükröző HRV-mutatókat gyakorlás közben, utána és több alkalmas program után is (Laborde és mtsai, 2022). Egy rendszerezett áttekintés szerint a percenként tíz alatti légzés kedvezőbb érzelmi állapottal és kevesebb szorongással járt (Zaccaro és mtsai, 2018).\n\nA hatás magyarázata is kutatott: a legjobban alátámasztott a baroreflex erősödése a percenként kb. hat légzésnél (Lehrer és Gevirtz, 2014). A klinikai haszon mértéke ugyanakkor betegségenként eltér, és sok vizsgálat rövid távú.",
    research: ["laborde-2022", "zaccaro-2018", "lehrer-2014"],
    links: [
      { kind: "legzes", slug: "koherens-legzes" },
      { kind: "fogalom", slug: "baroreflex" },
    ],
  },
  {
    slug: "hrv-minel-magasabb-annal-jobb",
    category: "legzes",
    claim: "A HRV minél magasabb, annál egészségesebb vagy",
    verdict: "reszben",
    short:
      "A magasabb HRV általában a jobb alkalmazkodóképesség jele, de a számot a légzés, a testhelyzet és a mérés módja is erősen befolyásolja, ezért magában keveset mond.",
    body:
      "A szívritmus-variabilitás (HRV) azt mutatja, mennyire ingadozik a szívverések közti idő. A lassú légzés gyakorlás közben is jelentősen növeli (Laborde és mtsai, 2022), mert a légzés és a szívritmus összehangolódik (Lehrer és Gevirtz, 2014). Egy pillanatnyi magas érték tehát az egészségi állapot mellett a légzés ritmusát is tükrözi.\n\nA HRV egyénenként nagyon eltér, ezért a mások értékével való összevetésnek kevés az értelme. A saját, azonos körülmények között mért értékek változása többet mond, mint egy-egy szám, és egészségi döntést egyetlen mérésre nem érdemes alapozni.",
    research: ["laborde-2022", "lehrer-2014"],
    links: [{ kind: "fogalom", slug: "hrv" }],
  },
  {
    slug: "meditacionak-nincs-mellekhatasa",
    category: "meditacio",
    claim: "A meditációnak nincsenek mellékhatásai",
    verdict: "nem",
    short:
      "Egy szisztematikus áttekintés szerint a meditálók átlagosan 8 százaléka tapasztalt valamilyen nemkívánatos élményt, leggyakrabban szorongást vagy levertséget.",
    body:
      "Farias és mtsai (2020) 83 vizsgálat adatait összesítve átlagosan 8,3 százalékos előfordulást találtak; a kísérleti vizsgálatokban 3,7, a megfigyelésesekben 33,2 százalékot. A leggyakoribb a szorongás, a levertség és a gondolkodás vagy az észlelés zavara volt, olyanoknál is, akiknek korábban nem volt lelki betegségük.\n\nInterjúk alapján a nehéz élmények köre széles: felszínre törő emlékek, idegenségérzés, alvászavar (Lindahl és mtsai, 2017). Ez nem jelenti, hogy a meditáció veszélyes, de érdemes rövid gyakorlással kezdeni, figyelni a jelekre, és tudni, mikor kell megállni.",
    research: ["farias-2020", "lindahl-2017"],
    links: [
      { kind: "fogalom", slug: "tolerancia-ablak" },
      { kind: "fogalom", slug: "deperszonalizacio-derealizacio" },
    ],
  },
  {
    slug: "par-perc-mindfulness-tartosan-hat",
    category: "meditacio",
    claim: "Néhány perc mindfulness is tartósan csökkenti a stresszt",
    verdict: "reszben",
    short:
      "A hosszabb, többhetes programok mérsékelten csökkentik a stresszt; a néhány alkalmas, rövid gyakorlások hatása a szigorúbb elemzésben közel nullára csökkent.",
    body:
      "Egy 65 vizsgálatot összesítő metaanalízisben az egy alkalomtól legfeljebb két hétig tartó rövid mindfulness-gyakorlások kis mértékben csökkentették a negatív hangulatot, de a publikációs torzítás figyelembevételével a hatás közel nullára csökkent (Schumer és mtsai, 2018).\n\nEgészséges felnőtteknél a nyolchetes MBSR-program viszont mérsékelten csökkentette a stresszt, a szorongást és a depressziót (Khoury és mtsai, 2015). A rövid gyakorlás jó kezdet lehet, de a tartós változáshoz a kutatások szerint rendszeresség kell.",
    research: ["schumer-2018", "khoury-2015"],
    links: [
      { kind: "meditacio", slug: "haromperces-legzoter" },
      { kind: "fogalom", slug: "mbsr" },
    ],
  },
  {
    slug: "meditacio-legjobb-almatlansagra",
    category: "meditacio",
    claim: "Álmatlanság ellen a meditáció a leghatásosabb módszer",
    verdict: "nem",
    short:
      "A mindfulness mérsékelten javíthatja az alvás minőségét, de a bizonyított alvásterápiáknál nem jobb. Krónikus álmatlanságra a kognitív viselkedésterápia a legjobban alátámasztott.",
    body:
      "Egy 18 randomizált vizsgálatot összesítő metaanalízisben a mindfulness-programok a nem specifikus kontrollokhoz képest mérsékelten javították az alvás minőségét, a bizonyított alvásterápiákhoz képest viszont nem voltak jobbak (Rusch és mtsai, 2019).\n\nKrónikus álmatlanságban a kognitív viselkedésterápia (CBT-I) klinikailag érdemben rövidítette az elalvási időt és az éjszakai ébrenlétet, és a javulás tartósnak tűnt (Trauer és mtsai, 2015). A meditáció kiegészítő lehet, de tartós álmatlanságnál érdemes orvossal vagy alvásszakemberrel beszélni.",
    research: ["rusch-2019", "trauer-2015"],
    links: [{ kind: "meditacio", slug: "joga-nidra" }],
  },
  {
    slug: "mindfulness-megszunteti-a-fajdalmat",
    category: "meditacio",
    claim: "A mindfulness megszünteti a krónikus fájdalmat",
    verdict: "reszben",
    short:
      "Krónikus fájdalomban a mindfulness kis mértékben csökkentheti a fájdalmat, és javíthatja a hangulatot és az életminőséget; a fájdalom megszűnését nem igazolták.",
    body:
      "Egy 38 randomizált vizsgálatot feldolgozó metaanalízis szerint a mindfulness-meditáció kis mértékben csökkentette a fájdalmat, és javította a depressziós tüneteket és az életminőséget; a bizonyíték minősége alacsony volt (Hilton és mtsai, 2017).\n\nKrónikus derékfájásban az MBSR a kognitív viselkedésterápiához hasonlóan, a szokásos ellátásnál jobban csökkentette a fájdalmat és a funkciókorlátozást (Cherkin és mtsai, 2016). A hatás inkább a fájdalommal való viszony és a mindennapi működés javulása, mint a fájdalom eltűnése.",
    research: ["hilton-2017", "cherkin-2016"],
    links: [{ kind: "meditacio", slug: "mbsr" }],
  },
  {
    slug: "szereto-kedvesseg-csak-jokivansag",
    category: "meditacio",
    claim: "A szerető kedvesség meditációja csak jókívánság, mérhető hatása nincs",
    verdict: "nem",
    short:
      "Több vizsgálat szerint közepes mértékben növeli a pozitív érzelmeket, és ez az élettel való elégedettségre is kihathat.",
    body:
      "Egy 24 vizsgálatot összesítő metaanalízisben a szerető kedvesség meditációja közepes mértékben növelte a napi pozitív érzelmeket (Zeng és mtsai, 2015). Egy hét hetes programban a pozitív érzelmek gyarapodásán keresztül javult az élettel való elégedettség, és csökkentek a depressziós tünetek (Fredrickson és mtsai, 2008).\n\nEgy másik vizsgálatban a pozitív érzelmek a megélt társas kapcsolódáson keresztül a vagális tónus javulásával is jártak (Kok és mtsai, 2013). A hatások jellemzően kicsik vagy közepesek, és a klinikai alkalmazhatóság még nem tisztázott.",
    research: ["zeng-2015", "fredrickson-2008", "kok-2013"],
    links: [{ kind: "meditacio", slug: "metta" }],
  },
  {
    slug: "onegyutterzes-onsajnalat",
    category: "meditacio",
    claim: "Az önegyüttérzés valójában önsajnálat és elkényeztetés",
    verdict: "nem",
    short:
      "A kutatásokban az önegyüttérzés kevesebb rágódással, stresszel és szorongással jár, és a programok hatása egy év után is megmaradhat.",
    body:
      "Az önegyüttérzés a kutatásokban azt jelenti, hogy nehéz helyzetben ugyanolyan megértéssel fordulunk magunk felé, mint egy barát felé, és felismerjük, hogy a nehézség közös emberi tapasztalat. Ez nem azonos a sajnálkozással vagy a felelősség elhárításával.\n\nRandomizált vizsgálatok metaanalízisében az önegyüttérzés-programok csökkentették a rágódást, a stresszt, a depressziót és a szorongást (Ferrari és mtsai, 2019). A tudatos önegyüttérzés programja után a javulás egy év elteltével is megmaradt (Neff és Germer, 2013), és az együttérzés-alapú programok aktív kontrollhoz képest is közepes javulást hoztak (Kirby és mtsai, 2017).",
    research: ["ferrari-2019", "neff-2013", "kirby-2017"],
    links: [
      { kind: "fogalom", slug: "onegyutterzes" },
      { kind: "meditacio", slug: "onegyutterzes-szunet" },
    ],
  },
  {
    slug: "halanaplo-mindig-jobb-kedvet-hoz",
    category: "meditacio",
    claim: "A hálanapló vezetése mindenkinek gyorsan jobb kedvet hoz",
    verdict: "reszben",
    short:
      "A hála feljegyzése kis mértékben javíthatja a jóllétet, de más pozitív pszichológiai gyakorlatoknál nem hatásosabb, és a szorongásra nem hatott kimutathatóan.",
    body:
      "Egy korai vizsgálatban a hála rendszeres feljegyzése több mutatóban javította a jóllétet, leginkább a pozitív hangulatot (Emmons és McCullough, 2003).\n\nEgy későbbi metaanalízis szerint a hála-gyakorlatok a semleges tevékenységhez képest kis mértékben javították a jóllétet, de más aktív pszichológiai gyakorlatoknál nem voltak jobbak, és a szorongásra nem hatottak kimutathatóan (Davis és mtsai, 2016). A hálanapló tehát hasznos lehet, de nem csodaszer, és a hatás egyénenként eltér.",
    research: ["emmons-2003", "davis-2016"],
    links: [{ kind: "meditacio", slug: "halameditacio" }],
  },
  {
    slug: "termeszet-es-varos-ugyanaz",
    category: "meditacio",
    claim: "Mindegy, hogy a városban vagy a természetben sétálsz, a lelkedre ugyanúgy hat",
    verdict: "nem",
    short:
      "Kis vizsgálatokban a természetben töltött idő jobban csökkentette a rágódást és a stresszhormont, mint a városi környezet.",
    body:
      "Egy randomizált vizsgálatban egy 90 perces természeti séta csökkentette a rágódást és a hozzá kapcsolódó agyterület aktivitását, a városi séta nem (Bratman és mtsai, 2015). Egy metaanalízis szerint az erdőben töltött idő után rövid távon alacsonyabb volt a nyál kortizolszintje, mint városi környezetben (Antonelli és mtsai, 2019).\n\nA vizsgálatok kicsik és eltérőek, és a várakozás is szerepet játszhat. A mozgás bárhol hasznos, de ha teheted, a zöld környezet a kutatások szerint többet adhat.",
    research: ["bratman-2015", "antonelli-2019"],
    links: [{ kind: "meditacio", slug: "erdofurdo" }],
  },
  {
    slug: "erzelmek-kimondasa-ront",
    category: "meditacio",
    claim: "Ha megnevezed, amit érzel, csak még jobban belemerülsz",
    verdict: "nem",
    short:
      "Kísérletekben az érzelmek szavakba öntése csökkentette az amigdala válaszát a negatív képekre, vagyis inkább csillapít, mint felerősít.",
    body:
      "Egy fMRI-vizsgálatban az érzelmek megnevezése (angolul affect labeling) csökkentette az amigdala válaszát negatív érzelmi képekre, és növelte a jobb oldali prefrontális kéreg egy területének aktivitását (Lieberman és mtsai, 2007). Ez arra utal, hogy a megnevezés az érzelemszabályozás egyik egyszerű eszköze lehet.\n\nA megnevezés nem azonos a rágódással: egy rövid, ítélet nélküli megnevezés más, mint ugyanazon a gondolaton órákig körözni. Több meditációs módszer is épít erre a felismerésre.",
    research: ["lieberman-2007"],
    links: [
      { kind: "fogalom", slug: "amigdala" },
      { kind: "fogalom", slug: "erzelemszabalyozas" },
    ],
  },
  {
    slug: "depresszios-visszaeses-csak-gyogyszer",
    category: "meditacio",
    claim: "A depresszió visszatérését csak gyógyszerrel lehet megelőzni",
    verdict: "nem",
    short:
      "Visszatérő depresszióban a mindfulness-alapú kognitív terápia a szokásos ellátásnál jobban csökkentette a visszaesés kockázatát. A gyógyszer elhagyásáról csak az orvos dönthet.",
    body:
      "Kilenc randomizált vizsgálat egyéni betegadatainak elemzésében a mindfulness-alapú kognitív terápia (MBCT) 60 hét alatt csökkentette a depressziós visszaesés kockázatát a szokásos ellátáshoz képest, a súlyosabb maradványtünetekkel élőknél nagyobb mértékben (Kuyken és mtsai, 2016).\n\nEz a visszaesés megelőzéséről szól, akut depresszió kezelésére nem ad bizonyítékot. Az MBCT egy nyolchetes, képzett oktató által vezetett program, és a gyógyszeres kezelés megváltoztatása csak a kezelőorvossal együtt történhet.",
    research: ["kuyken-2016"],
    links: [{ kind: "meditacio", slug: "mbct" }],
  },
  // Hang
  {
    slug: "kozos-ekeles-csak-szorakozas",
    category: "hang",
    claim: "A közös éneklés csak szórakozás, a testre nincs hatása",
    verdict: "nem",
    short:
      "Kis vizsgálatokban a közös, lassú éneklés és a recitálás lassította a légzést, összehangolta a szívritmust és növelte a HRV-t.",
    body:
      "Egy vizsgálatban a közös, egyszerű szerkezetű éneklésnél az énekesek légzése és szívritmusa összehangolódott, és a lassú, ismétlődő dallamok növelték a HRV-t (Vickhoff és mtsai, 2013). Egy másikban a rózsafüzér-ima és a jógamantrák recitálása a légzést percenként kb. hatra lassította, ami felerősítette a szív- és érrendszeri ritmusokat (Bernardi és mtsai, 2001).\n\nA hatás valószínűleg főként a lassú, szabályos légzésből adódik. Kis létszámú élettani kísérletekről van szó; egészségi hatásokat ezek önmagukban nem igazolnak.",
    research: ["vickhoff-2013", "bernardi-2001"],
    links: [
      { kind: "fogalom", slug: "kirtan" },
      { kind: "fogalom", slug: "legzesi-szinusz-aritmia" },
    ],
  },
  {
    slug: "mantra-csak-ha-erted",
    category: "hang",
    claim: "A mantra csak akkor hat, ha érted a jelentését",
    verdict: "nemtudjuk",
    short:
      "Egy szó csendes ismétlése jelentéstől függetlenül is csökkentheti a kósza gondolatokat; azt, hogy a jelentés megértése mit ad hozzá, nem vizsgálták.",
    body:
      "Egy fMRI-vizsgálatban egy egyszerű szó csendes ismétlése az agykéreg kiterjedt területein, az alapértelmezett hálózatban is csökkent aktivitással járt, és kevesebb volt a kósza gondolat (Berkovich-Ohana és mtsai, 2015). Ez arra utal, hogy az ismétlés önmagában is a figyelem horgonya lehet.\n\nA hagyományok egy része a jelentésnek és a hozzá kapcsolódó szándéknak nagy szerepet tulajdonít, más része a hangzásnak. Hogy a jelentés megértése mennyit tesz hozzá a hatáshoz, arról nincs összehasonlító vizsgálat.",
    research: ["berkovich-ohana-2015"],
    links: [
      { kind: "fogalom", slug: "dzsapa" },
      { kind: "fogalom", slug: "alapertelmezett-halozat" },
    ],
  },
  {
    slug: "eroltetett-mosoly-jobb-kedv",
    category: "meditacio",
    claim: "Ha erőltetve mosolyogsz, attól jobb kedved lesz",
    verdict: "reszben",
    short:
      "Egy 19 országban megismételt vizsgálat szerint a szándékos mosolygás kis mértékben erősítheti a boldogság érzését; nagy hangulatváltozást nem okoz.",
    body:
      "A „mosoly visszahat a hangulatra” elképzelést régóta vitatják, mert a korai eredmények egy része nem volt megismételhető. Egy nagy, 19 ország laboratóriumaiban elvégzett vizsgálatban a szándékos mosolygás és az arckifejezés utánzása kis mértékben erősítette, sőt elő is idézte a boldogság érzését (Coles és mtsai, 2022).\n\nA hatás valós, de kicsi. Nehéz érzéseket nem érdemes mosollyal elnyomni; a mosolygás inkább apró, kellemes kiegészítés lehet, például egy meditáció végén.",
    research: ["coles-2022"],
    links: [{ kind: "fogalom", slug: "interocepcio" }],
  },
  // Jóga
  {
    slug: "joga-kivaltja-vernyomascsokkentot",
    category: "joga",
    claim: "A jóga kiválthatja a vérnyomáscsökkentő gyógyszert",
    verdict: "nem",
    short:
      "A jóga csökkentheti a vérnyomást, de nagyon alacsony minőségű bizonyíték alapján; gyógyszert nem pótol, legfeljebb kiegészítheti.",
    body:
      "Egy 30 randomizált vizsgálatot összesítő metaanalízisben a jóga a várólistához képest csökkentette a szisztolés és a diasztolés vérnyomást, aktív kontrollhoz képest azonban kisebb és bizonytalanabb volt a hatás, és a bizonyíték minősége nagyon alacsony (Geiger és mtsai, 2025).\n\nA rendszeres mozgás általában is csökkenti a nyugalmi vérnyomást, a legjobban az izometriás gyakorlatok (Edwards és mtsai, 2023). Magas vérnyomásban a jóga és a mozgás jó kiegészítő lehet, de a gyógyszerről csak az orvos dönthet.",
    research: ["geiger-2025", "edwards-2023"],
    links: [{ kind: "aszana", slug: "savasana" }],
  },
  {
    slug: "joga-segit-depresszioban",
    category: "joga",
    claim: "A jóga segít depresszióban",
    verdict: "reszben",
    short:
      "Rövid távon csökkentheti a depresszió súlyosságát, de kevés a jó minőségű vizsgálat, és hosszú távú adat nincs; kiegészítő lehetőség, nem kezelés.",
    body:
      "Egy 12 randomizált vizsgálatot összesítő metaanalízis szerint a jóga rövid távon csökkentette a depresszió súlyosságát a szokásos ellátáshoz képest, és korlátozott bizonyíték szerint a relaxációhoz és az aerob mozgáshoz képest is (Cramer és mtsai, 2013).\n\nCsak három vizsgálat volt alacsony torzítási kockázatú, hosszú távú hatást nem lehetett elemezni, és a biztonságról egyik vizsgálat sem számolt be. A szerzők kiegészítő lehetőségnek tartják. Depresszióban a kezelésről mindig szakemberrel kell dönteni.",
    research: ["cramer-2013"],
    links: [{ kind: "fogalom", slug: "randomizalt-kontrollalt-vizsgalat" }],
  },
  {
    slug: "joga-megszunteti-a-szorongasos-zavart",
    category: "joga",
    claim: "A jóga megszünteti a szorongásos zavart",
    verdict: "reszben",
    short:
      "Emelkedett szorongásnál kis mértékben csökkentheti a szorongást, diagnosztizált szorongásos zavarban azonban nem volt kimutatható hatása.",
    body:
      "Egy nyolc randomizált vizsgálatot összesítő metaanalízisben a jóga kis mértékben csökkentette a szorongást a kezelés nélküli csoporthoz képest. A hatás az emelkedett szorongású, de diagnózis nélküli résztvevőknél jelentkezett; a diagnosztikai kritériumok szerint szorongásos zavarral élőknél nem volt kimutatható (Cramer és mtsai, 2018).\n\nA vizsgálatok kicsik és rövid távúak voltak. Szorongásos zavarban a jóga kiegészítő lehet, de a kezelést nem pótolja.",
    research: ["cramer-2018"],
    links: [{ kind: "fogalom", slug: "panikroham" }],
  },
  {
    slug: "joga-javitja-az-alvast",
    category: "joga",
    claim: "A jóga megszünteti az álmatlanságot",
    verdict: "reszben",
    short:
      "Alvásproblémával élő nőknél a jóga javította a kérdőívvel mért alvásminőséget, az álmatlanság súlyosságára azonban nem volt kimutatható hatása.",
    body:
      "Egy 19 vizsgálatot feldolgozó metaanalízisben alvásproblémával élő nőknél a jóga javította a kérdőívvel mért alvásminőséget, az álmatlanság súlyosságát mérő kérdőíven azonban nem volt különbség (Wang és mtsai, 2020). Daganatos betegeknél nem volt hatás.\n\nAz alvásminőség javulása és az álmatlanság megszűnése nem ugyanaz. Krónikus álmatlanságban a kognitív viselkedésterápia a legjobban alátámasztott módszer; a jóga ehhez kiegészítés lehet.",
    research: ["wang-2020"],
    links: [{ kind: "meditacio", slug: "joga-nidra" }],
  },
  {
    slug: "joga-kockazatmentes",
    category: "joga",
    claim: "A jóga teljesen kockázatmentes, mert lassú",
    verdict: "nem",
    short:
      "A jóga általában biztonságos, de nem kockázatmentes: derékfájásban több mellékhatással járt, mint a mozgás hiánya, és egyes helyzetek a szemnyomást is megemelik.",
    body:
      "Krónikus derékfájásban a jóga több mellékhatással járt, mint a mozgás hiánya, de nem többel, mint más mozgásformák (Wieland és mtsai, 2022). A mellékhatások többnyire enyhék voltak, például átmeneti fájdalomfokozódás.\n\nA fejjel lefelé hajló helyzetekben a szemnyomás gyorsan emelkedik (Jasien és mtsai, 2015), fejállásban nagyjából kétszeresére (Baskaran és mtsai, 2006), ami zöldhályogban kockázatos. Ezért számít a helyzetek megválasztása és a panaszok jelzése az oktatónak.",
    research: ["wieland-2022", "jasien-2015", "baskaran-2006"],
    links: [
      { kind: "fogalom", slug: "zoldhalyog" },
      { kind: "aszana", slug: "sirsasana" },
    ],
  },
  // Életmód
  {
    slug: "keves-alkohol-vedi-az-agyat",
    category: "eletmod",
    claim: "Kevés alkohol védi az agyat",
    verdict: "nem",
    short:
      "Egy 30 éves követés szerint már a mérsékelt ivás is nagyobb hippokampusz-sorvadással járt, és a kevés ivás nem védett.",
    body:
      "Egy 30 évig tartó brit követéses vizsgálatban a több alkohol dózisfüggően nagyobb hippokampusz-sorvadással járt; heti 14-21 egység mellett is háromszoros volt az esély, és a kevés ivás az absztinenciához képest nem védett (Topiwala és mtsai, 2017).\n\nA globális betegségteher-vizsgálat szerint az egészségi veszteséget a heti nulla ital minimalizálja (Griswold és mtsai, 2018). Megfigyeléses adatokról van szó, de egyik sem támasztja alá, hogy az alkohol bármilyen mennyiségben védené az agyat.",
    research: ["topiwala-2017", "griswold-2018"],
    links: [],
  },
  {
    slug: "esti-edzes-ellensulyozza-az-ulest",
    category: "eletmod",
    claim: "Egy esti edzés ellensúlyozza az egész napos ülést",
    verdict: "reszben",
    short:
      "Egy nagy elemzés szerint napi kb. 60-75 perc közepes intenzitású mozgás eltüntette a sok üléssel járó többletkockázatot; egy rövidebb edzés ezt csak részben teszi.",
    body:
      "Több mint egymillió ember adatai alapján a sok üléssel járó magasabb halálozási kockázat napi kb. 60-75 perc közepes intenzitású mozgás mellett eltűnt; a napi három óránál több tévénézés kockázatát a mozgás csak mérsékelte (Ekelund és mtsai, 2016).\n\nA WHO ajánlása ezért az ülés csökkentését is kéri a heti mozgás mellett. Minden mozgás többet ér a semminél, de a napközbeni felállás és séta is számít.",
    research: ["ekelund-2016"],
    links: [],
  },
  {
    slug: "kepernyo-nem-szamit-alvas-elott",
    category: "eletmod",
    claim: "A lefekvés előtti képernyőzés nem befolyásolja az alvást",
    verdict: "nem",
    short:
      "Egy kontrollált vizsgálatban a fénykibocsátó képernyőn olvasás lassította az elalvást, csökkentette a melatonint és későbbre tolta a belső órát.",
    body:
      "Egy randomizált vizsgálatban a lefekvés előtt fénykibocsátó e-könyv-olvasón olvasók lassabban aludtak el, kevesebb melatonint termeltek, később tolódott a belső órájuk, és másnap reggel kevésbé voltak éberek, mint a nyomtatott könyvet olvasók (Chang és mtsai, 2015).\n\nA hatást a fény mellett a tartalom is befolyásolja: az izgalmas vagy feszültséget keltő tartalom külön is ébren tarthat. Lefekvés előtt egy-két óra képernyőmentes idő a legtöbbeknek segít.",
    research: ["chang-2015"],
    links: [
      { kind: "fogalom", slug: "melatonin" },
      { kind: "fogalom", slug: "cirkadian-ritmus" },
    ],
  },
  {
    slug: "delutani-koffein-nem-zavar",
    category: "eletmod",
    claim: "A délutáni koffein nem zavarja az éjszakai alvást",
    verdict: "nem",
    short:
      "Egy vizsgálatban a lefekvés előtt hat órával bevett nagy adag (400 mg) koffein is kb. egy órával rövidítette az alvást.",
    body:
      "Egy kontrollált vizsgálatban a nagy adag (400 mg, kb. 3-4 csésze kávényi) koffein lefekvéskor, valamint három vagy hat órával előtte bevéve is mérhetően rontotta az alvást; hat órával előtte bevéve is kb. egy órával rövidebb lett az alvásidő (Drake és mtsai, 2013).\n\nA résztvevők a zavart nem mindig érzékelték, az alvásmérés viszont kimutatta. Kisebb adag hatása kisebb, de érzékenyeknél egy délutáni kávé is számíthat. Aki rosszul alszik, annak érdemes az utolsó koffeines italt legalább hat órával lefekvés előtt meginni, vagy a koffeint elhagyni.",
    research: ["drake-2013"],
    links: [{ kind: "fogalom", slug: "cirkadian-ritmus" }],
  },
  {
    slug: "magany-csak-lelki-kerdes",
    category: "eletmod",
    claim: "A magány csak lelki kérdés, a testi egészségre nincs hatása",
    verdict: "nem",
    short:
      "Nagy összefoglaló elemzések szerint a társas elszigeteltség és a magány nagyobb halálozási, szívbetegség- és stroke-kockázattal jár együtt.",
    body:
      "Egy metaanalízis szerint a társas elszigeteltség, a magányosság és az egyedül élés 26-32 százalékkal nagyobb halálozási valószínűséggel járt (Holt-Lunstad és mtsai, 2015). Egy másik szerint a gyenge társas kapcsolatok 29 százalékkal nagyobb koszorúér-betegség- és 32 százalékkal nagyobb stroke-kockázattal jártak együtt (Valtorta és mtsai, 2016).\n\nMegfigyeléses adatokról van szó, és a kapcsolatok és az egészség kölcsönösen hatnak egymásra. A kapcsolatok ápolása ezért az életmódorvoslás hat pillérének egyike.",
    research: ["holt-lunstad-2015", "valtorta-2016"],
    links: [],
  },
  {
    slug: "kesoi-leszokas-nem-eri-meg",
    category: "eletmod",
    claim: "Középkorban már nem éri meg leszokni a dohányzásról",
    verdict: "nem",
    short:
      "Egy nagy követéses vizsgálat szerint a 40 év előtti leszokás kb. 90 százalékkal csökkentette a dohányzással járó többlethalálozást, és a későbbi leszokás is éveket adott vissza.",
    body:
      "Egy nagy amerikai követéses vizsgálatban a dohányosok legalább tíz évet veszítettek a várható élettartamukból. A 40 éves kor előtti leszokás kb. 90 százalékkal csökkentette a folytatott dohányzással járó többlethalálozást, és a később leszokók is nyertek éveket a folytatókhoz képest (Jha és mtsai, 2013).\n\nA leszokás bármely életkorban megéri. Ingyenes támogatást a leszokást segítő zöld számon is kérhetsz.",
    research: ["jha-2013"],
    links: [],
  },
  {
    slug: "mozgas-csak-a-testnek-jo",
    category: "eletmod",
    claim: "A mozgás csak a testnek jó, a hangulatra nem hat",
    verdict: "nem",
    short:
      "Egy közel száz áttekintést összefoglaló elemzés szerint a fizikai aktivitás közepes mértékben csökkentette a depresszió, a szorongás és a lelki megterhelés tüneteit.",
    body:
      "Egy 97 szisztematikus áttekintést feldolgozó ernyő-áttekintés szerint a fizikai aktivitás közepes mértékben csökkentette a depresszió, a szorongás és a lelki megterhelés tüneteit a szokásos ellátáshoz képest, sokféle felnőtt csoportban (Singh és mtsai, 2023).\n\nA beválogatott áttekintések többsége módszertanilag gyenge minősítést kapott, és a mozgás a kezelést nem helyettesíti. A hangulatra hatás azonban jól dokumentált, és a séta is számít.",
    research: ["singh-2023"],
    links: [],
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
