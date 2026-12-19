import Link from "next/link";
import { LEGAL, SITE } from "@/lib/site";
import { LegalDoc, type LegalSection } from "@/components/legal-doc";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Adatkezelési tájékoztató · Kardos Bálint",
  description: "Milyen személyes adatokat kezelünk az Upāya Társaság és a Meditációs Estek kapcsán, miért, mennyi ideig, és milyen jogaid vannak.",
  path: "/adatkezeles",
});

/** Jogásszal átnézendő. Az adatkezelő adatai: LEGAL (src/lib/site.ts). */

function Row({ what, why, basis, until, id }: { what: string; why: string; basis: string; until: string; id?: string }) {
  return (
    <li id={id} className={id ? "scroll-mt-24" : undefined}>
      <strong>{what}</strong>: {why}. <span className="text-ink-soft">Jogalap: {basis}. Időtartam: {until}.</span>
    </li>
  );
}

const sections: LegalSection[] = [
  {
    title: "Az adatkezelő",
    body: (
      <p>
        <strong>{LEGAL.fullName}</strong> · székhely: {LEGAL.address} · nyilvántartási szám: {LEGAL.registrationNumber} ·
        adószám: {LEGAL.taxNumber} · e-mail: {SITE.email}. Adatvédelmi
        tisztviselő kinevezésére nem vagyunk kötelesek; minden adatvédelmi kérdésben a fenti e-mail-címen érsz el.
      </p>
    ),
  },
  {
    title: "Alapelveink",
    body: (
      <ul>
        <li>Csak azt az adatot kérjük el, amelyre a szolgáltatáshoz valóban szükség van.</li>
        <li>Nem adunk el és nem adunk át adatot reklámcélra; a weboldalon nincs hirdetési vagy követő süti.</li>
        <li>Bankkártyaadatot nem látunk és nem tárolunk; ezt a fizetési szolgáltató kezeli.</li>
      </ul>
    ),
  },
  {
    title: "Az Upāya Társaság és a Skool",
    body: (
      <>
        <p>
          Az Upāya Társaság a <strong>Skool, Inc.</strong> (USA) által üzemeltetett skool.com platformon működik. A
          Skool-fiókod létrehozásakor és használatakor, valamint a díjfizetéskor a Skool a saját adatvédelmi
          tájékoztatója szerint, önálló adatkezelőként kezeli az adataidat (például a fiókod adatait, a fizetési adatokat
          és a platform használatának adatait). Erről a Skool adatvédelmi tájékoztatójában tájékozódhatsz.
        </p>
        <p>A közösség üzemeltetőjeként mi az alábbi adatokat kezeljük:</p>
        <ul>
          <Row what="Név, e-mail-cím, Skool-profil, a csatlakozáskor feltett kérdésekre adott válaszok, a tagsági szint és a tagság időtartama" why="a közösség működtetése, a tagok azonosítása és a kapcsolattartás" basis="szerződés teljesítése (GDPR 6. cikk (1) b))" until="a tagság megszűnése után 1 év" />
          <Row what="A közösségben közzétett posztjaid, hozzászólásaid, heti beszámolóid, a közösségi szinted és a tananyagban elért haladásod" why="a közösségi tér, az integrációs programok és a modulok szint szerinti feloldása" basis="szerződés teljesítése; ha egészségi adatot is megosztasz, kifejezett hozzájárulásod (9. cikk (2) a)), amelyet a közzététellel adsz meg, és bármikor visszavonhatsz a tartalom törlésével" until="amíg nem törlöd, illetve a tagság megszűnése után a Skool szabályai szerint; kérésedre töröljük" />
          <Row what="Az azonnali teljesítés kérésére és az elállási jog elvesztésének tudomásulvételére vonatkozó nyilatkozat és időpontja" why="annak igazolása, hogy a digitális tartalomhoz kifejezett kérésedre azonnal hozzáfértél" basis="jogi kötelezettség, illetve jogos érdek (6. cikk (1) c) és f))" until="5 év" />
        </ul>
        <p className="text-sm text-ink-soft">
          A közösségben közzétett tartalmaidat a többi tag is látja. Kérlek, csak annyit ossz meg magadról (különösen az
          egészségedről), amennyit szívesen megosztasz egy zárt közösséggel.
        </p>
      </>
    ),
  },
  {
    title: "Élő alkalmak, felvételek és konzultációk",
    body: (
      <ul>
        <Row what="Az élő online alkalmakon (heti gyakorlás, kérdezz-felelek) a képed, hangod és a kérdéseid, ha a kamerád vagy a mikrofonod be van kapcsolva" why="a felvétel, amelyet a közösség tagjai visszanézhetnek" basis="jogos érdek (6. cikk (1) f)); tiltakozhatsz, és a kamerád, mikrofonod kikapcsolásával a felvételen való szereplést elkerülheted; kérésedre a felvételből kivágjuk a részedet" until="a Társaság működése alatt, amíg a felvétel elérhető" />
        <Row what="Premium konzultáció: név, e-mail-cím, a lefoglalt időpont és amit a konzultáción megosztasz" why="a konzultáció megszervezése és lebonyolítása" basis="szerződés teljesítése; az egészségi adatok esetén kifejezett hozzájárulásod (9. cikk (2) a)), amely bármikor visszavonható" until="a konzultációt követő 1 év" />
      </ul>
    ),
  },
  {
    title: "Számlázás",
    body: (
      <ul>
        <Row what="Az Upāya Társaság díjfizetése és számlázása" why="a díjak beszedése és a bizonylatok kiállítása" basis="ezt a Skool végzi, a saját adatvédelmi tájékoztatója szerint" until="a Skool szabályai szerint" />
        <Row what="A Meditációs Estek és az egynapos Tréningek részvételi díjainak és a korábbi szolgáltatásoknak (egyéni program) a számlázási adatai: név, cím, e-mail-cím, összeg, a tétel megnevezése" why="a kiállított számlák megőrzése" basis="jogi kötelezettség (a számvitelről szóló 2000. évi C. törvény 169. §)" until="8 év" />
      </ul>
    ),
  },
  {
    title: "Meditációs Estek és egynapos Tréningek",
    body: (
      <>
        <p id="nyilt-est" className="scroll-mt-24">
          <span id="kepzes" className="scroll-mt-24" />
          A Meditációs Estekre és az egynapos Tréningekre a weboldal űrlapján lehet jelentkezni (az alábbiak mindkettőre
          vonatkoznak; a Tréningre egy jelentkezéssel egy hely foglalható), a részvételi díjat a Stripe fizetési oldalán fizeted meg.
          A jelentkezésed adatait a weboldal saját adatbázisa tárolja (a fizetésig így tudjuk megtartani a helyedet), és
          csak a szervező látja őket a weboldal védett admin felületén; külső űrlapba vagy táblázatba nem kerülnek. A
          bankkártyád adatait csak a Stripe kezeli, mi nem látjuk.
        </p>
        <ul>
          <Row what="Teljes név, e-mail-cím, a regisztrált létszám (1 vagy 2 fő) és a kísérő neve, a részvételi szándék megerősítése" why="a helyfoglalás és a részvétel szervezése, a visszaigazolás, egy emlékeztető két nappal az esemény előtt, és egy köszönőlevél utána, benne egy egyedi linkkel a visszajelzési űrlapra (lásd a következő sort)" basis="szerződés teljesítése (GDPR 6. cikk (1) b))" until="az esemény után legfeljebb 1 évig, utána töröljük" />
          <Row what="Fizetés: név, e-mail-cím, számlázási cím, a fizetett összeg és a fizetés azonosítója (a kártyaadatokat csak a Stripe látja), valamint az ÁSZF elfogadásának időpontja, IP-címed és böngésződ" why="a részvételi díj beszedése, a számla kiállítása és a feltételek elfogadásának igazolása" basis="szerződés teljesítése és jogi kötelezettség (számviteli törvény); a számlázási adatokat a Számlázás pont szerint őrizzük" until="a számlázási adatok (visszatérítésnél a visszatérített összeg és időpontja is) 8 évig; a Stripe-tól kapott fizetési értesítés tartalma 90 napig; a többi az esemény után legfeljebb 1 évig" />
          <Row id="esemeny-visszajelzes" what="Visszajelzés az alkalom után (nem kötelező): három pontszám 1-től 10-ig (összbenyomás, a vezetett gyakorlás, ajánlanád-e), két szöveges válasz (mi tetszett, min változtatnál), és hogy idézhetem-e a válaszaidat (nem, névtelenül, vagy a keresztneveddel), a kitöltés időpontja; a válasz a jelentkezésedhez kapcsolódik" why="hogy lássam, mi működött és min érdemes változtatni; ha hozzájárulsz, a válaszaidat tartalmi változtatás nélkül idézhetem a weboldalamon és a leveleimben (névtelenül, vagy ha így kérted, a keresztneveddel)" basis="a visszajelzésre jogos érdekem (6. cikk (1) f)), a kitöltés önkéntes; az idézéshez a hozzájárulásod (6. cikk (1) a)), amelyet az űrlapon adsz meg, és bármikor visszavonhatsz egy e-maillel, ilyenkor az idézetet leveszem" until="2 évig; az idézhetőnek jelölt választ a hozzájárulás visszavonásáig őrzöm meg; ha a jelentkezésed törlődik, a visszajelzés e-mail-cím nélkül marad meg (keresztnévvel csak akkor, ha azzal idézhetem)" />
          <Row what="Telefonszám (nem kötelező)" why="gyors kapcsolatfelvétel, ha az utolsó pillanatban változás történik" basis="szerződés teljesítése" until="az esemény után 30 napon belül töröljük" />
          <Row what="Az egészségi állapotodra vonatkozó válaszod (meglévő egészségügyi állapot, krónikus betegség, friss sérülés)" why="hogy a gyakorlást biztonságosan, rád figyelve vezethessük" basis="kifejezett hozzájárulásod (GDPR 9. cikk (2) a)), amelyet a jelentkezéskor külön jelölőnégyzettel adsz meg, és bármikor visszavonhatsz egy e-maillel; ha a kérdésre azt válaszolod, hogy nincs ilyen, csak ezt a választ rögzítjük" until="az esemény után 30 napon belül töröljük; csak a szervező látja" />
          <Row what="Értesítéskérés az új Meditációs Estekről: keresztnév, e-mail-cím, a feliratkozás és a megerősítés időpontja" why="értesítő levél küldése, amikor új Meditációs Estet hirdetek meg; a feliratkozás után egy megerősítő levelet küldök, és csak a benne lévő gombbal megerősített címre megy levél (így más nem iratkoztathat fel téged). 2026. december 19. óta az értesítést kérők a közös levelezőlistán szerepelnek (lásd: Levelek és érdeklődés szerinti sorozatok)" basis="hozzájárulásod (GDPR 6. cikk (1) a)), amelyet bármikor visszavonhatsz a levelekben lévő leiratkozó linkkel" until="leiratkozásig; a meg nem erősített feliratkozás 7 nap után törlődik" />
        </ul>
        <p id="ceges-ajanlat" className="scroll-mt-24">
          Céges ajánlatkérés a Tréningre: ha a Tréning oldalán ajánlatot kérsz a cégednek, az alábbi adatokat a weboldal saját
          adatbázisában tároljuk, és csak a szervező látja őket a védett admin felületen.
        </p>
        <ul>
          <Row what="A cég neve, városa és mérete, a várható létszám, a kapcsolattartó neve, beosztása, e-mail-címe és telefonszáma, a kért helyszín és időzítés, valamint a cél leírása" why="az ajánlat elkészítése és a Tréning egyeztetése" basis="a szerződés megkötését megelőző lépések (GDPR 6. cikk (1) b)), illetve a cég jogos érdeke" until="az ajánlatkéréstől számított 1 év, utána automatikusan töröljük" />
        </ul>
      </>
    ),
  },
  {
    title: "A weboldal",
    body: (
      <ul>
        <Row what="Ingyenes, 14 napos e-mailes bevezető: keresztnév, e-mail-cím, a feliratkozás és a megerősítés időpontja, és hogy hányadik levélnél tartasz, valamint az időzónád, amelyet a megerősítéskor az IP-címed alapján becsülünk, hogy a levelek reggel 6 órakor, a te helyi időd szerint érkezzenek (magát az IP-címet nem tároljuk)" why="a bevezető leveleinek kiküldése; a levélküldő (Resend) azt jelzi, hogy egy levél kézbesült-e, visszapattant-e, vagy levélszemétnek jelölted-e; ha visszapattan, vagy levélszemétnek jelölöd, a további leveleket leállítom. Azt is látom, hogy megnyitottad-e a levelet, és melyik linkjére kattintottál, az időponttal együtt: a levélküldő ehhez egy láthatatlan képet tesz a levélbe, és a linkeket a saját címén keresztül vezeti. Ebből tudom, mely leckék hasznosak, és hol kell javítanom. Az IP-címedet és a böngésződ adatait ehhez nem tárolom. Ha nem szeretnéd, hogy a megnyitás látsszon, kapcsold ki a levelezőprogramodban a képek automatikus letöltését" basis="hozzájárulásod (6. cikk (1) a)), amelyet bármikor visszavonhatsz a levelek alján lévő leiratkozó linkkel" until="leiratkozásig, legfeljebb az utolsó levél után 30 napig (ha a bevezető utáni levelekhez is hozzájárultál, leiratkozásig); a meg nem erősített feliratkozás 30 nap után törlődik" />
        <Row id="levelek" what="Levelek és érdeklődés szerinti sorozatok (közös levelezőlista): keresztnév, e-mail-cím, honnan iratkoztál fel (például a bevezető, a gyakorlástervező, az Életmód-térkép, egy jelentkezés), a hozzájárulásod időpontja és forrása, a levelekben lévő saját linkjeimre adott kattintásaid (melyik levél, melyik link, mikor), a levélből nyíló gombok megnyomása (például „küldd el a részleteket”), hogy válaszoltál-e egy levélre, az utolsó aktivitásod időpontja, és hogy melyik rövid levélsorozatot kaptad meg" why="hogy a bevezető után is írhassak neked, és csak azt küldjem, ami érdekel: a kattintásaidból és a gombnyomásaidból egyszerű érdeklődési címkéket képzek (például alvás, stressz, Meditációs Est, Tréning), és ezek alapján kapsz egy-egy rövid, háromleveles sorozatot vagy egy alkalom részleteit; egy alkalom után néhány nappal egy levelet arról, mi lehet a következő lépés. Ha jelentkeztél egy alkalomra, arról több bevezető levelet nem kapsz. Hogy a levelek valóban hasznosak-e, összesítve mérem, hányan jelentkeztek egy alkalomra egy levélsorozat után. Naponta legfeljebb egy levél megy. Ha 90 napig egyetlen levelemet sem nyitod meg, és egyik linkre sem kattintasz, két levélben megkérdezem, kéred-e még őket; ha nem jelzel, nem küldök több levelet. Az érdeklődési címkék alapján automatikus döntés, amely joghatással járna, nem születik. A gyanúsan gyors, gépi kattintásokat (a levelezők biztonsági szkennereit) kiszűröm; az IP-címedet és a böngésződ adatait nem tárolom" basis="hozzájárulásod (6. cikk (1) a)), amelyet az űrlapokon (egységes szöveggel), egy levélből nyíló gombbal, vagy egy jelentkezéskor adsz meg, és bármikor visszavonhatsz a levelek alján lévő leiratkozó linkkel; a címkézés (profilalkotás) ellen külön is tiltakozhatsz egy e-maillel, ilyenkor a címkéidet törlöm, és csak általános leveleket kapsz" until="leiratkozásig; ha 90 nap után sem jelzel, az inaktívvá vált címet 12 hónap múlva törlöm; a kattintások naplója 13 hónap után törlődik" />
        <Row what="Levelek a bevezető után (ha a feliratkozáskor külön bejelölöd): keresztnév, e-mail-cím, a hozzájárulás időpontja" why="levelek az új Meditációs Estekről, Tréningekről, szakmai cikkekről, egyéb ingyenes anyagokról és az Upāya Társaságról" basis="hozzájárulásod (6. cikk (1) a)), amely nem feltétele a bevezetőnek, és amelyet bármikor visszavonhatsz a levelek alján lévő leiratkozó linkkel" until="leiratkozásig; utána 30 napon belül törlöm" />
        <Row what="Életmód-térkép: a kérdésekre adott válaszaid (táplálkozás, mozgás, alvás, stressz, kapcsolatok, alkohol, dohányzás és más szerek), valamint ha a részletes eredményt kéred, a keresztneved és az e-mail-címed" why="az eredmény kiszámítása és elküldése e-mailben, és hogy a térképpel kapcsolatban írhassak neked; a válaszokat a böngésződ dolgozza fel, az eredményhez tartozó link egy rövid kódban tartalmazza őket. Az eredmény kérésekor a keresztnevedet, az e-mail-címedet, a kérés idejét és azt őrzöm meg, hogy kérted-e a bevezetőt; a válaszaidat és a pontszámaidat nem tárolom. Kivétel: ha külön jelöléssel négyhetes emlékeztetőt kérsz, a válaszaid 14 jegyű kódját az emlékeztető elküldéséig megőrzöm, hogy a levélben lévő link az előző eredményeddel összevethesse az újat; a kiküldéskor a kódot törlöm" basis="hozzájárulásod (6. cikk (1) a)), amelyet az űrlapon adsz meg, és bármikor visszavonhatsz egy e-maillel; az egészségi adatnak számító válaszok feldolgozása a böngésződben, kifejezett hozzájárulásod alapján (9. cikk (2) a)), amelyet a kitöltéssel, illetve az emlékeztető kérésekor a külön jelöléssel adsz meg" until="a nevet és az e-mail-címet az utolsó kérés után 2 évig, illetve a hozzájárulás visszavonásáig; a válaszokat nem tároljuk, kivéve az emlékeztetőhöz kért kódot, amelyet a kiküldéskor (legkésőbb 35 nappal a kérés után) törlünk; a levélküldő naplója a Resend szabályai szerint; ha a bevezetőre is feliratkozol, arra a bevezető sora vonatkozik" />
        <Row what="Ászana-gyakorlástervező: a kérdésekre adott válaszaid (szint, idő, cél, és ha megjelölöd, az egészségi panaszok, például térd- vagy derékpanasz, magas vérnyomás), valamint ha a teljes tervet kéred, a keresztneved és az e-mail-címed" why="az egyéni terv összeállítása és elküldése e-mailben, és hogy a tervvel kapcsolatban (például a frissített változatáról) írhassak neked; a válaszokat a böngésződ dolgozza fel, a tervhez tartozó link egy rövid kódban tartalmazza őket. A teljes terv kérésekor megőrzöm a keresztneved, az e-mail-címed, a kérés idejét, hogy kérted-e a bevezetőt, és a válaszaid közül a szintet, az időt, a célt, a testtájat, a napszakot, a tempót és a heti gyakoriságot; a megjelölt panaszokat nem tárolom" basis="hozzájárulásod (6. cikk (1) a)), amelyet az űrlapon adsz meg, és bármikor visszavonhatsz egy e-maillel; az egészségi adatnak számító panaszok esetén kifejezett hozzájárulásod (9. cikk (2) a)), amelyet a megjelölésükkel adsz meg, és a jelölés elhagyásával megtagadhatsz" until="a nevet, az e-mail-címet és a tárolt válaszokat az utolsó tervkérés után 2 évig, illetve a hozzájárulás visszavonásáig; a panaszokat nem tároljuk; a levélküldő naplója a Resend szabályai szerint; ha a bevezetőre is feliratkozol, arra a bevezető sora vonatkozik" />
        <Row what="Ha e-mailben értesítést kérsz a Társaság indulásáról: az e-mail-címed és a neved" why="értesítés a csatlakozás lehetőségéről" basis="hozzájárulásod (6. cikk (1) a)), amely bármikor visszavonható" until="az értesítés elküldéséig, legkésőbb 1 évig" />
        <Row what="A gyűjtemények visszajelző űrlapja: az üzeneted, az oldal címe, és ha megadod, a neved és az e-mail-címed" why="a visszajelzés elolvasása, a jelzett hiány vagy hiba ellenőrzése és javítása, és ha kéred, válasz e-mailben (az űrlap levélként érkezik hozzám, adatbázisban nem tároljuk)" basis="jogos érdek (6. cikk (1) f)); az e-mail-cím esetén hozzájárulásod (6. cikk (1) a)), amely bármikor visszavonható" until="a visszajelzés lezárását követő legfeljebb 1 év" />
        <Row id="visszaeles" what="Visszaélés elleni védelem a nyilvános űrlapokon (jelentkezés, feliratkozások, kapcsolatfelvétel, visszajelzés, mérés): az IP-címedből és az e-mail-címedből titkos kulccsal képzett, vissza nem fejthető rövid kivonat és a kérések száma; ha be van kapcsolva, a Cloudflare Turnstile ellenőrzése, amely a böngésződ jellemzőiből és az IP-címedből állapítja meg, hogy nem gép küldi-e az űrlapot" why="hogy robotok ne foglalhassák le a helyeket, és ne küldethessenek leveleket idegen címekre a weboldalon keresztül" basis="jogos érdek (6. cikk (1) f)); tiltakozhatsz ellene egy e-maillel" until="a kivonatokat legfeljebb 8 napig őrizzük, utána automatikusan töröljük; a nyers IP-címet nem tároljuk; a Turnstile adatait a Cloudflare a saját szabályai szerint kezeli" />
        <Row id="kapcsolat" what="A kapcsolatfelvételi űrlap (Kapcsolatfelvétel oldal): a neved, az e-mail-címed, a választott téma és az üzeneted" why="az üzeneted elolvasása és megválaszolása (az űrlap levélként érkezik hozzám, adatbázisban nem tároljuk, és automatikus levelet sem küldünk a megadott címre)" basis="hozzájárulásod (6. cikk (1) a)), amelyet az űrlapon adsz meg, és bármikor visszavonhatsz egy e-maillel" until="a megkeresés lezárását követő legfeljebb 1 év; a levélküldő naplójára a levélnapló sora vonatkozik" />
        <Row what="Összesített, személyhez nem köthető látogatottsági adatok (süti nélkül; az IP-címet nem tároljuk)" why="annak megértése, hogyan használják a weboldalt" basis="jogos érdek (6. cikk (1) f)); tiltakozhatsz ellene" until="a szolgáltató (Vercel) szabályai szerint" />
        <Row what="Saját, süti nélküli látogatottságmérés: a megtekintett oldal és címe, honnan érkeztél (a hivatkozó oldal címe, kampányjelölés), az ország (az IP-cím alapján becsülve), az eszköz típusa, a böngésző és az operációs rendszer neve, az oldalon töltött idő, a görgetés mélysége, a kattintások (például letöltés, külső link, gomb), a weboldalon belüli keresések szövege, az oldal betöltési sebessége és egy naponta változó, visszafejthetetlen látogatói azonosító, amelyet az IP-címedből és a böngésződ adataiból számolunk, de magát az IP-címet és a böngésző teljes azonosítóját nem tároljuk; az eszközödön semmit nem tárolunk, így napokon át és más oldalakon nem követünk" why="annak megértése, mely oldalak és cikkek hasznosak, honnan érkeznek a látogatók, és hol kell javítani a weboldalt" basis="jogos érdek (6. cikk (1) f)); tiltakozhatsz ellene egy e-maillel" until="25 hónap, utána automatikusan töröljük" />
        <Row what="A weboldalról küldött levelek naplója: a címzett e-mail-címe, a levél tárgya és típusa, a küldés ideje, és a levélküldő (Resend) jelzése alapján, hogy a levél kézbesült-e, visszapattant-e, vagy levélszemétnek jelölted-e, valamint hogy megnyitottad-e, és melyik linkjére kattintottál (az időponttal és a kattintott linkkel; a levélküldő egy láthatatlan képpel és a linkek átirányításával méri, az IP-címet és a böngésző adatait nem tárolom)" why="a levelek kézbesítésének ellenőrzése, a hibák felderítése, hogy a levélszemétnek jelölő vagy elérhetetlen címekre ne küldjek több levelet, és annak megértése, mely levelek hasznosak" basis="jogos érdek (6. cikk (1) f)); tiltakozhatsz ellene egy e-maillel" until="13 hónap, utána automatikusan töröljük" />
        <Row what="Csak ha a sütisávban hozzájárulsz: sütiazonosítók, az eszközöd és a böngésződ adatai, a megtekintett oldalak, a kattintások és a görgetés, valamint a látogatásod képernyőfelvétele (a beírt adatok nélkül)" why="a weboldal használatának részletes elemzése és fejlesztése (Google Analytics a Google Tag Manageren keresztül, Microsoft Clarity)" basis="hozzájárulásod (6. cikk (1) a)), amelyet a lábléc „Süti-beállítások” gombjával bármikor visszavonhatsz" until="Google Analytics: a beállítás szerint legfeljebb 14 hónap; Microsoft Clarity: legfeljebb 13 hónap, a felvételek 30 nap" />
        <Row what="Csak ha a sütisávban hozzájárulsz: a Meta Pixel sütiazonosítói, a megtekintett oldalak és a weboldalon végzett műveletek (például kattintás a csatlakozás gombra, Meditációs Est jelentkezés), az eszközöd és a böngésződ adatai, az IP-címed" why="a Facebookon és az Instagramon megjelenő hirdetéseim mérése, és annak lehetővé tétele, hogy a hirdetések azoknak jelenjenek meg, akiket érdekelhetnek" basis="hozzájárulásod (6. cikk (1) a)), amelyet a lábléc „Süti-beállítások” gombjával bármikor visszavonhatsz" until="a Meta Pixel sütije 90 napig; a Meta által kapott adatokra a Meta adatkezelési szabályai vonatkoznak" />
        <Row id="videok" what="Beágyazott videók (Rólam oldal): csak ha a videó helyén a lejátszásra kattintasz, a böngésződ betölti a YouTube (youtube-nocookie.com) vagy az Instagram lejátszóját, amely megkapja az IP-címedet és a böngésződ adatait, és sütiket helyezhet el. Kattintás előtt feléjük semmilyen kérés nem megy" why="a videó lejátszása" basis="hozzájárulásod (6. cikk (1) a)), amelyet a kattintással adsz meg" until="a Google (YouTube), illetve a Meta (Instagram) adatkezelési szabályai szerint" />
      </ul>
    ),
  },
  {
    title: "Korábbi szolgáltatások adatai",
    body: (
      <>
        <p>
          Az alábbi, 2026. november 29-ig megszűnt szolgáltatások adatait a korábban közölt ideig őrizzük meg, utána
          automatikusan töröljük:
        </p>
        <ul>
          <Row what="Jelentkezés az egyéni programra (kérdőív válaszai, a „Mi az, amin a legjobban szeretnél változtatni?” válasz, név, e-mail-cím, telefonszám, a lefoglalt konzultáció, a link forrása)" why="a megkezdett ügyintézés lezárása" basis="kifejezett hozzájárulás (9. cikk (2) a)), illetve a szerződés megkötését megelőző lépések" until="a kitöltéstől számított 180 nap; résztvevőnél a program végét követő 1 év" />
          <Row what="Az egyéni program adatai (alkalmak, heti beszámolók, gyakorlási terv, napló, belső jegyzet)" why="a program lezárása és a résztvevői felület működtetése" basis="szerződés teljesítése" until="a program végét követő 1 év; a gyakorlási terv és a napló a fiók megszűnéséig, kérésre bármikor töröljük" />
          <Row what="Egy Kedves Üzenet (a küldő és a címzett neve, a címzett telefonszáma, az üzenet)" why="a megkezdett kézbesítések lezárása" basis="szerződés teljesítése, illetve jogos érdek" until="a telefonszám legfeljebb 180 nap, a többi adat a kézbesítés után 1 év" />
          <Row what="Céges ajánlatkérés" why="a megkezdett egyeztetés lezárása" basis="jogos érdek" until="az ajánlatkéréstől számított 1 év" />
          <Row what="A korábbi Társaság tagsági adatai" why="a korábbi előfizetések lezárása és jogszabályi kötelezettségek" basis="szerződés teljesítése, illetve jogi kötelezettség" until="a tagság megszűnése után 1 év; a számlázási adatok 8 év" />
        </ul>
      </>
    ),
  },
  {
    title: "Kik férnek hozzá az adatokhoz",
    body: (
      <>
        <p>A szolgáltatás működéséhez az alábbi partnerek szolgáltatásait használjuk; csak a feladatukhoz szükséges adatot kapják meg:</p>
        <ul>
          <li><strong>Skool, Inc.</strong> (a közösségi platform és a díjfizetés, USA; önálló adatkezelőként is)</li>
          <li><strong>Supabase</strong> (adatbázis; a szerver az EU-ban, Írországban van)</li>
          <li><strong>Vercel Inc.</strong> (tárhely és süti nélküli, összesített látogatottságmérés, USA; az EU és az USA közötti adatvédelmi keretrendszer alapján)</li>
          <li><strong>Google Ireland Ltd.</strong> (Google Tag Manager és Google Analytics, csak a hozzájárulásod után; Írország, az adatok az USA-ba is kerülhetnek)</li>
          <li><strong>Microsoft Ireland Operations Ltd.</strong> (Microsoft Clarity, csak a hozzájárulásod után; Írország, az adatok az USA-ba is kerülhetnek)</li>
          <li><strong>Meta Platforms Ireland Ltd.</strong> (Meta Pixel, csak a hozzájárulásod után; az adatok gyűjtésében és továbbításában a Metával közös adatkezelők vagyunk; Írország, az adatok az USA-ba is kerülhetnek)</li>
          <li><strong>Stripe Payments Europe Ltd.</strong> (a Meditációs Estek és a korábbi szolgáltatások bankkártyás fizetése, Írország)</li>
          <li><strong>Resend</strong> (tranzakciós e-mailek; a cég székhelye az USA-ban van, a leveleket Japánból (Tokió) küldi. Az USA-ba továbbításnál az EU és az USA közötti adatvédelmi keretrendszer, Japánnál az Európai Bizottság megfelelőségi határozata a jogalap)</li>
          <li><strong>Cloudflare, Inc.</strong> (Turnstile robotszűrés a nyilvános űrlapokon, ha be van kapcsolva; USA, az EU és az USA közötti adatvédelmi keretrendszer alapján)</li>
          <li><strong>BunnyWay d.o.o. (bunny.net)</strong> (hang- és videóanyagok, Szlovénia)</li>
          <li><strong>Google Ireland Ltd.</strong> (Google Meet: élő online alkalmak; Írország)</li>
          <li><strong>Google</strong> (Gmail: levelezés)</li>
          <li><strong>Zoho</strong> (a domaines levelezési cím)</li>
          <li><strong>Billingo</strong> (a korábbi szolgáltatások számlázása)</li>
        </ul>
        <p className="text-sm text-ink-soft">
          Az Egyesült Államokba irányuló adattovábbítás az EU és az USA közötti adatvédelmi keretrendszer vagy az Európai Bizottság
          által elfogadott általános szerződési feltételek alapján történik.
        </p>
      </>
    ),
  },
  {
    title: "Sütik és helyi tárolás",
    body: (
      <div id="sutik" className="scroll-mt-24 space-y-3">
        <p>
          <strong>Mindig működik (hozzájárulás nélkül):</strong> a működéshez szükséges süti (az adminisztrációs felület
          bejelentkezése), valamint a böngésződ helyi tárhelyén (localStorage) a sötét/világos mód és a süti-döntésed
          megjegyzése, továbbá az, hogy az ingyenes bevezetőt ajánló ablakot mikor zártad be, és feliratkoztál-e már, hogy
          ne jelenjen meg feleslegesen újra. A látogatás idejére (sessionStorage) azt is megjegyezzük, mikor kezdődött a
          látogatásod, és megjelent-e már az ablak. Ezek nem tartalmaznak személyes adatot, és csak az eszközödön
          tárolódnak. A látogatottságot süti nélkül, összesítve is mérjük (saját mérés és Vercel Web Analytics): ezek
          téged nem azonosítanak, az eszközödön nem tárolnak semmit, és más oldalakon nem követnek.
        </p>
        <p>
          <strong>Csak a hozzájárulásoddal:</strong> a Google Tag Manager és a rajta keresztül futó Google Analytics,
          valamint a Microsoft Clarity elemző sütiket, a Meta Pixel pedig hirdetési sütit használ. Ezek csak akkor
          töltődnek be, ha a sütisávban az „Elfogadom” gombot választod. Ha a „Csak a mérést engedem, hirdetési sütit nem”
          lehetőséget választod, csak a Google Analytics és a Microsoft Clarity fut, a Meta Pixel nem; a Google címkéi
          ilyenkor azt a jelzést kapják (Consent Mode), hogy hirdetési célra nem használhatnak sütit. Döntésedet a lábléc „Süti-beállítások”
          gombjával bármikor megváltoztathatod; a visszavonás nem érinti a korábbi adatkezelés jogszerűségét.
        </p>
        <p>A skool.com oldal sütijeire a Skool saját tájékoztatója vonatkozik.</p>
      </div>
    ),
  },
  {
    title: "Adatbiztonság",
    body: (
      <p>
        Az adatbázisunkban minden táblán sorszintű jogosultság-ellenőrzés működik, a kapcsolat titkosított (HTTPS), a
        hang- és videóanyagok rövid ideig érvényes, aláírt linken érhetők el.
        A rendszer működési hibáit (például egy sikertelen belső hívás vagy egy oldal hibájának időpontját és
        hibaüzenetét, az üzenetben szereplő e-mail-címek nélkül) 30 napig naplózzuk, hogy a hibákat észrevegyük. Az adatokhoz csak a feladatukhoz szükséges
        mértékben férünk hozzá.
      </p>
    ),
  },
  {
    title: "A jogaid",
    body: (
      <>
        <ul>
          <li><strong>Hozzáférés:</strong> megkérdezheted, milyen adatot kezelünk rólad, és másolatot kérhetsz.</li>
          <li><strong>Helyesbítés:</strong> a pontatlan adatot kérésre kijavítjuk.</li>
          <li><strong>Törlés:</strong> kérheted adataid törlését, kivéve, amit jogszabály miatt meg kell őriznünk (például a számlákat).</li>
          <li><strong>Korlátozás és tiltakozás:</strong> a jogos érdeken alapuló adatkezelés ellen tiltakozhatsz.</li>
          <li><strong>Adathordozhatóság:</strong> a megadott adataidat géppel olvasható formában kikérheted.</li>
          <li><strong>A hozzájárulás visszavonása:</strong> a hozzájáruláson alapuló adatkezelést bármikor visszavonhatod; ez a visszavonás előtti adatkezelés jogszerűségét nem érinti.</li>
        </ul>
        <p>
          Kérésedet a {SITE.email} címre küldd; legkésőbb egy hónapon belül válaszolunk. A Skool által önálló
          adatkezelőként kezelt adatokkal kapcsolatban a Skoolhoz is fordulhatsz. Ha úgy érzed, megsértettük a
          jogaidat, panaszt tehetsz a Nemzeti Adatvédelmi és Információszabadság Hatóságnál (NAIH, 1055 Budapest, Falk
          Miksa utca 9-11.; postacím: 1363 Budapest, Pf. 9.; ugyfelszolgalat@naih.hu; naih.hu), vagy bírósághoz
          fordulhatsz.
        </p>
        <p>
          Az adatkikérést és a törlést naplózzuk, hogy igazolni tudjuk a kérésed teljesítését: a naplóban az
          e-mail-címed helyett csak egy vissza nem fejthető kivonat, az időpont és az elvégzett lépések összesítése
          szerepel, 5 évig. Törléskor a számlához tartozó adatokat a számviteli törvény miatt megőrizzük, a
          jelentkezéseidet és a levélnaplót pedig álnevesítjük, hogy a létszám és a statisztika ne változzon.
        </p>
      </>
    ),
  },
  {
    title: "Módosítás",
    body: (
      <p>
        A tájékoztatót a szolgáltatás változásával frissítjük; lényeges változásról a tagokat a Társaság felületén vagy
        e-mailben értesítjük. Az <Link href="/aszf">ÁSZF</Link> a szerződési feltételeket tartalmazza.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalDoc
      eyebrow="Jogi tudnivalók"
      title="Adatkezelési tájékoztató"
      intro={<p>Röviden: csak a szolgáltatáshoz szükséges adatokat kezeljük, nem adjuk el őket, és nincs követő süti.</p>}
      meta="Hatályos: 2026. december 19."
      sections={sections}
    />
  );
}
