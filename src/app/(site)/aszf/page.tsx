import Link from "next/link";
import { LEGAL, SITE, formatHuf } from "@/lib/site";
import { approxHuf, COMMUNITY, MEMBERSHIPS, UNLOCK } from "@/lib/community";
import { LegalDoc, type LegalSection } from "@/components/legal-doc";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Általános Szerződési Feltételek · Kardos Bálint",
  description: "Az Upāya Társaság (havi vagy éves díjas online közösség) és a Nyílt Meditációs Estek szerződési feltételei.",
  path: "/aszf",
});

/**
 * Jogásszal átnézendő. A szolgáltató adatai: LEGAL (src/lib/site.ts); a tagsági szintek és árak: src/lib/community.ts.
 * 2026-11-29: a Skool-közösségre átírt változat; 2026-12-01: a név Upāya Társaság (korábban Sādhana Társaság);
 * 2026-12-04: Standard / Premium / VIP szintek, éves díj, a fizetős szakaszfeloldás megszűnése.
 * 2026-12-10: egynapos tréningek (Bevezetés a Jelenlétbe), online jelentkezés és fizetés.
 */
const [standard, premium, vip] = MEMBERSHIPS;

/** Dolláros díj ezres tagolással: 27 USD, 2 970 USD. */
const usd = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")} USD`;

const sections: LegalSection[] = [
  {
    title: "A szolgáltató és a feltételek hatálya",
    body: (
      <>
        <p>
          <strong>{LEGAL.fullName}</strong> (KATA, alanyi adómentes) · székhely: {LEGAL.address} · nyilvántartási szám:{" "}
          {LEGAL.registrationNumber} · adószám: {LEGAL.taxNumber} · e-mail: {SITE.email}. A további adatok az{" "}
          <Link href="/impresszum">impresszumban</Link> találhatók.
        </p>
        <p>
          A jelen Általános Szerződési Feltételek (ÁSZF) a következő szolgáltatásokra vonatkoznak: a{" "}
          <strong>{COMMUNITY.name}</strong> nevű, havi vagy éves díjas online közösség (a továbbiakban: Társaság) és a Nyílt
          Meditációs Estek. A Társaság a Skool, Inc. által üzemeltetett skool.com közösségi platformon működik.
        </p>
      </>
    ),
  },
  {
    title: "Ki veheti igénybe",
    body: (
      <>
        <p>
          A szolgáltatásokat <strong>kizárólag magánszemélyek</strong> (fogyasztók) vehetik igénybe, a saját nevükben.
          Céges, adószámos megrendelésre és számlára nincs lehetőség. A szolgáltatások 18. életévüket betöltött
          személyeknek szólnak.
        </p>
        <p>A Társasághoz bármely országból csatlakozni lehet.</p>
      </>
    ),
  },
  {
    title: "Fontos: nem egészségügyi szolgáltatás",
    body: (
      <p>
        A Társaság gyakorlatai (légző-, meditációs, figyelem-, testérzékelési és mozgásgyakorlatok), a receptek és az
        életmódra vonatkozó tartalmak az egészséges életmódot és a stresszkezelést támogatják.{" "}
        <strong>Nem minősülnek orvosi, pszichológiai vagy pszichoterápiás kezelésnek</strong>, és nem helyettesítik
        azt. Ha bármilyen egészségügyi vagy lelki problémád van (például szív- és érrendszeri betegség, magas vérnyomás,
        légzőszervi betegség, epilepszia, várandósság, mozgásszervi sérülés, pánikbetegség, trauma), a gyakorlás
        megkezdése előtt egyeztess orvosoddal vagy terapeutáddal. A légzőgyakorlatokat és a mozgásgyakorlatokat a saját
        határaid tiszteletben tartásával végezd; ha egy gyakorlat közben rosszul érzed magad, azonnal hagyd abba. A
        közösség tagjai a saját tapasztalataikat osztják meg, ez sem szakmai tanács.
      </p>
    ),
  },
  {
    title: "A Társaság tartalma",
    body: (
      <>
        <p>
          A Társaság törzsanyaga három egymásra épülő szakaszból áll: <strong>Jelenlét, Tudatosság, Szabadság</strong>.
          Mindegyik szakasz egy tréningből (videós és hanganyagos tananyag) és egy 8+1 hetes integrációs programból
          (napi gyakorlás, heti beszámoló a közösségben, a +1. hét a lezárás) áll. A sorrend kötött: előbb a tréning,
          utána az integrációs program, és csak ezután a következő szakasz.
        </p>
        <p>A Társaságnak három tagsági szintje van; mindhárom havi vagy éves díjjal vehető igénybe.</p>
        <p>
          <strong>{standard.name}</strong>:
        </p>
        <ul>
          {standard.items.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p>
          <strong>{premium.name}</strong>: a {standard.name} tagság minden eleme, továbbá:
        </p>
        <ul>
          {premium.items.slice(1).map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p>
          <strong>{vip.name}</strong>: a {premium.name} tagság minden eleme, továbbá:
        </p>
        <ul>
          {vip.items.slice(1).map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p>
          A tartalmak folyamatosan bővülnek. A szolgáltató a tartalmakat frissítheti és átrendezheti, a tagsági
          szintek lényeges elemeit (a fenti felsorolást) azonban csak a 13. pont szerint, előzetes értesítéssel
          változtatja meg.
        </p>
      </>
    ),
  },
  {
    title: "A 2. és a 3. szakasz feloldása",
    body: (
      <>
        <p>
          Csatlakozáskor mindhárom tagsági szinten az <strong>1. szakasz (Jelenlét)</strong> érhető el. A{" "}
          <strong>2. (Tudatosság)</strong> és a <strong>3. (Szabadság)</strong> szakasz így nyílik meg:
        </p>
        <ul>
          <li>
            <strong>{standard.name} tagságban díj nélkül, automatikusan, közösségi aktivitással</strong>: ha a tag eléri a
            közösségben a meghatározott szintet (a Tudatosságnál a {UNLOCK.levels.tudatossag}., a Szabadságnál az{" "}
            {UNLOCK.levels.szabadsag}. szintet). A szinteket a Skool a közösségi aktivitás alapján számolja; a
            szintküszöböket a szolgáltató módosíthatja, a már megnyílt szakaszokat ez nem érinti;
          </li>
          <li>
            <strong>
              {premium.name} és {vip.name} tagságban a közösségi aktivitástól függetlenül
            </strong>
            , a tag saját ritmusában, a 4. pontban írt sorrendben.
          </li>
        </ul>
        <p>
          A szakaszok feloldásáért külön díjat nem kell fizetni. A megnyílt szakasz az aktív tagság ideje alatt érhető
          el. Szintváltás esetén a szakaszok elérhetősége az új tagsági szint szabályai szerint alakul.
        </p>
      </>
    ),
  },
  {
    title: "Csatlakozás és a szerződés létrejötte",
    body: (
      <>
        <p>
          A csatlakozás a Társaság Skool-oldalán történik. Ehhez Skool-fiók szükséges, amelynek létrehozására és
          használatára a Skool saját felhasználási feltételei és adatvédelmi szabályai is vonatkoznak. A szerződés a
          szolgáltató és a tag között a csatlakozással jön létre; a szolgáltatás nyelve magyar.
        </p>
        <p>
          <strong>7 napos próbaidő:</strong> a Társasághoz mindhárom tagsági szinten 7 napos próbaidővel lehet
          csatlakozni. A próbaidő alatt a választott tagsági szint tartalmai díj nélkül elérhetők. Ha a próbaidő végéig
          nem mondod le a tagságot a Skoolon, a próbaidő leteltével megkezdődik a választott havi vagy éves díj
          terhelése.
        </p>
        <p>
          A tagsági hozzáférés személyes és nem átruházható. A belépési adatok és a tartalmak továbbadása nem
          megengedett.
        </p>
      </>
    ),
  },
  {
    title: "Díjak, fizetés és számla",
    body: (
      <>
        <p>
          A díjakat a Skool szedi be a szolgáltató nevében, bankkártyával, <strong>amerikai dollárban</strong>. A
          tagsági díj havi vagy éves fizetéssel:
        </p>
        <ul>
          {MEMBERSHIPS.map((m) => (
            <li key={m.key}>
              {m.name}: havonta {usd(m.monthlyUsd)} (tájékoztatásul kb. {formatHuf(approxHuf(m.monthlyUsd))}), vagy
              évente {usd(m.yearlyUsd)}.
            </li>
          ))}
        </ul>
        <p>
          Az éves díj 10 havi díjnak felel meg. A forintösszegek tájékoztató jellegűek; a terhelt összeg forintban az
          aktuális árfolyamtól és a kártyakibocsátó bank feltételeitől függ. A fizetéskor érvényes, dollárban megadott
          ár a Skoolon látható.
        </p>
        <p>
          A tagsági díj a választott időszaknak megfelelően havonta vagy évente, a próbaidő lejártától számítva
          automatikusan megújul és terhelődik, amíg a tagságot le nem mondod. Sikertelen terhelés esetén a Skool a saját szabályai szerint próbálja újra a terhelést; ha a fizetés
          nem rendeződik, a hozzáférés megszűnhet.
        </p>
        <p>
          A díjfizetést és a fizetésről szóló bizonylatot (számlát) a Skool intézi, a saját szabályai szerint. A díjak
          egyike sem adomány, mindegyik szolgáltatási díj.
        </p>
      </>
    ),
  },
  {
    title: "Lemondás és megszűnés",
    body: (
      <>
        <p>
          A tagságot bármikor lemondhatod a Skool-fiókod beállításaiban, a próbaidő alatt is. A próbaidő alatti lemondás
          esetén díjat nem terhelünk. Egyébként a lemondás a már kifizetett havi vagy éves időszak végén lép életbe; addig a
          hozzáférésed megmarad. A megkezdett hónap, illetve év díját nem térítjük vissza, kivéve, ha jogszabály (lásd a
          9. pontot) másként rendelkezik.
        </p>
        <p>
          Szintváltás (a {standard.name}, a {premium.name} és a {vip.name} tagság között) a Skoolon lehetséges, a Skool által alkalmazott elszámolás
          szerint.
        </p>
        <p>
          A szolgáltató a tagságot a 10. pontban írt közösségi szabályok súlyos vagy ismételt megsértése esetén
          megszüntetheti. Ilyenkor, súlyos esetet kivéve, előbb figyelmeztetést küld. A megszüntetés napjától a
          további díj terhelése megszűnik.
        </p>
      </>
    ),
  },
  {
    title: "Elállási jog",
    body: (
      <>
        <p>
          Fogyasztóként a szerződés megkötésétől számított 14 napon belül indoklás nélkül elállhatsz a szerződéstől
          (45/2014. (II. 26.) Korm. rendelet). Az elállási szándékot egyértelmű nyilatkozattal, e-mailben jelezheted a{" "}
          {SITE.email} címen.
        </p>
        <p>
          <strong>Digitális tartalom:</strong> a Társaság tananyaga nem tárgyi adathordozón nyújtott digitális tartalom.
          Ha a csatlakozáskor kifejezetten kéred, hogy a hozzáférés azonnal, az elállási határidő lejárta előtt
          megnyíljon, és tudomásul veszed, hogy ezzel elveszíted az elállási jogodat, akkor a teljesítés megkezdésével az
          elállási jog megszűnik (a rendelet 29. § (1) m) pontja). Ezt a nyilatkozatot a szolgáltató a csatlakozáskor kéri,
          és igazolható módon rögzíti.
        </p>
        <p>
          <strong>Szolgáltatások:</strong> ha a nyilatkozat hiányában elállsz, az elállásig igénybe vett szolgáltatás
          (például élő alkalmak, konzultáció) arányos díját kell megfizetned (a rendelet 22. §-a). A visszatérítés az
          elállás közlésétől számított 14 napon belül, az eredeti fizetési móddal történik.
        </p>
        <p>
          <strong>Nyílt Meditációs Est:</strong> a jegy meghatározott időpontra szóló szabadidős szolgáltatás, ezért
          elállási jog nem illeti meg a vásárlót (a rendelet 29. § (1) l) pontja). A részletes feltételeket a „Nyílt
          Meditációs Estek” pont tartalmazza.
        </p>
      </>
    ),
  },
  {
    title: "Közösségi szabályok",
    body: (
      <ul>
        <li>
          <strong>Tapasztalat, nem tanácsadás:</strong> a tagok a saját tapasztalataikat osztják meg. Mások
          diagnosztizálása, kezelési vagy gyógyszerezési tanács adása nem megengedett.
        </li>
        <li>Tiszteletteljes, kedves hangnem. Sértő, megalázó, gyűlöletkeltő vagy jogellenes tartalom nem megengedett.</li>
        <li>Reklám, ügynöki tevékenység és kéretlen üzenetküldés a tagoknak nem megengedett.</li>
        <li>
          Más tagok személyes adatait, posztjait, a tananyagokat és a felvételeket a közösségen kívül megosztani tilos.
        </li>
        <li>
          A szolgáltató a szabályokat sértő tartalmat törölheti, és a 8. pont szerint eljárhat.
        </li>
      </ul>
    ),
  },
  {
    title: "Élő alkalmak és konzultációk",
    body: (
      <>
        <p>
          Az élő alkalmak (heti közös meditáció, havi kérdezz-felelek, a {premium.name} és a {vip.name} tagoknak havi
          extra workshop) online zajlanak; időpontjukat a szolgáltató a Társaság
          naptárában teszi közzé. Az alkalmakról felvétel készülhet, amelyet a közösség tagjai visszanézhetnek. Ha nem szeretnél a
          felvételen szerepelni, kapcsold ki a kamerádat és a mikrofonodat, és kérdéseidet írásban tedd fel. Ha egy
          alkalom elmarad, a szolgáltató új időpontot hirdet, vagy felvételt tesz közzé helyette; az elmaradás miatt díjcsökkentés
          nem jár.
        </p>
        <p>
          <strong>{premium.name}:</strong> a havi konzultációs napon a 25 perces egyéni online konzultációkra a Társaság
          felületén közzétett módon, a beérkezés sorrendjében lehet időpontot foglalni; a helyek száma az adott nap
          időkeretéhez igazodik. A lefoglalt időpont legkésőbb 24 órával a kezdés előtt mondható le; a később lemondott
          vagy elmulasztott időpont nem pótolható. A fel nem használt havi lehetőség nem vihető át a következő hónapra.
        </p>
        <p>
          <strong>{vip.name}:</strong> a 90 perces első alkalom, a kéthetente esedékes 55 perces egyéni online alkalmak
          és a negyedéves 90 perces áttekintés időpontját a tag és a szolgáltató közösen egyezteti. A lefoglalt időpont
          legkésőbb 24 órával a kezdés előtt mondható le vagy helyezhető át; a később lemondott vagy elmulasztott alkalom
          nem pótolható. Ha egy alkalom a szolgáltató miatt marad el, a szolgáltató új időpontot egyeztet. A közvetlen
          üzenetekre a szolgáltató munkanapokon 24 órán belül válaszol; az előre bejelentett szabadsága idején a válasz
          a visszatérését követő munkanapokon érkezik.
        </p>
      </>
    ),
  },
  {
    title: "Nyílt Meditációs Estek",
    body: (
      <ul id="nyilt-est" className="scroll-mt-24">
        <li>
          Bárki jelentkezhet, aki magánszemélyként vásárol. A részvételi díj 2027. januártól egyszeri 3 470 Ft / fő,
          amelyet a jelentkezéskor bankkártyával kell megfizetni a Stripe fizetési oldalán. A díj szolgáltatási díj, nem
          adomány; a szolgáltató alanyi adómentes (AAM), a díjról számlát állít ki.
        </li>
        <li>
          Egy jelentkezéssel legfeljebb két jegy vásárolható (a jelentkező és egy kísérő). A szerződés a sikeres fizetéssel
          jön létre, a helyfoglalás ekkor válik véglegessé; a szolgáltató ezt e-mailben visszaigazolja. Ha a fizetés nem
          fejeződik be, a hely nem foglalható le.
        </li>
        <li>
          A jegy meghatározott időpontra szóló szabadidős szolgáltatás, ezért elállási jog nem illeti meg a vásárlót, és a
          részvételi díj lemondás vagy távolmaradás esetén sem jár vissza. A jegy átadható: ha a résztvevő mégsem tud
          eljönni, e-mailben megírhatja a szolgáltatónak az új résztvevő nevét és e-mail-címét, aki így a helyére léphet.
        </li>
        <li>
          Ha az estet a szolgáltató mondja le, erről e-mailben értesíti a jelentkezőket, és a teljes részvételi díjat az
          eredeti fizetési módra visszatéríti. Ha a szolgáltató az estet másik időpontra helyezi át, a jelentkező
          választhat: részt vesz az új időponton, vagy a teljes díjat visszakéri.
        </li>
      </ul>
    ),
  },
  {
    title: "Egynapos tréningek",
    body: (
      <ul id="kepzes" className="scroll-mt-24">
        <li>
          Az egynapos élő tréningekre (az első: Bevezetés a Jelenlétbe) bárki jelentkezhet, aki magánszemélyként vásárol. A
          részvételi díjat a tréning oldala tünteti fel (a Bevezetés a Jelenlétbe tréningé 29 960 Ft / fő), és a jelentkezéskor
          bankkártyával kell megfizetni a Stripe fizetési oldalán. A díj szolgáltatási díj; a szolgáltató alanyi adómentes
          (AAM), a díjról számlát állít ki.
        </li>
        <li>
          Egy jelentkezéssel egy hely foglalható. A szerződés a sikeres fizetéssel jön létre, a helyfoglalás ekkor válik
          véglegessé; a szolgáltató ezt e-mailben visszaigazolja. Ha a fizetés nem fejeződik be, a hely nem foglalható le.
        </li>
        <li>
          A tréning meghatározott időpontra szóló szolgáltatás, ezért elállási jog nem illeti meg a vásárlót, és a részvételi
          díj lemondás vagy távolmaradás esetén sem jár vissza (az alábbi elégedettségi garancia kivételével). A hely átadható: ha a résztvevő mégsem tud eljönni, e-mailben
          megírhatja a szolgáltatónak az új résztvevő nevét és e-mail-címét, aki így a helyére léphet.
        </li>
        <li>
          Ha a tréninget a szolgáltató mondja le, erről e-mailben értesíti a jelentkezőket, és a teljes részvételi díjat az
          eredeti fizetési módra visszatéríti. Ha a szolgáltató a tréninget másik időpontra helyezi át, a jelentkező
          választhat: részt vesz az új időponton, vagy a teljes díjat visszakéri.
        </li>
        <li>
          Elégedettségi garancia: ha a résztvevő a tréningen részt vett, és nem elégedett vele, a részvételi díj
          visszafizetését kérheti. A kérést a tréning végén szóban kell jelezni a szolgáltatónak, majd a tréning napján
          (legkésőbb 23:59-ig) írásban, e-mailben is meg kell erősíteni; később érkező kérésre a garancia nem vonatkozik. A
          szolgáltató a kérést indoklás nélkül teljesíti, és a teljes részvételi díjat az írásbeli kérés beérkezésétől
          számított legfeljebb 30 napon belül az eredeti fizetési módra visszatéríti. A garancia a ténylegesen részt vett
          résztvevőt illeti meg, jelentkezésenként egyszer.
        </li>
        <li>
          A tréning díja az Upāya Társaság tagságát nem tartalmazza; a tagság díját és feltételeit a Skool kezeli.
        </li>
        <li>
          A tréning cégeknek szóló, egyedi megtartására ezek a feltételek nem vonatkoznak: annak feltételeit a felek külön
          írásos megállapodásban rögzítik.
        </li>
      </ul>
    ),
  },
  {
    title: "Az ÁSZF és a szolgáltatás módosítása",
    body: (
      <p>
        A szolgáltató az ÁSZF-et, a díjakat és a tagsági szintek tartalmát módosíthatja. A tagokat érintő lényeges
        változásról legalább 15 nappal a hatálybalépés előtt a szolgáltató értesítést küld a Társaság felületén vagy e-mailben. Ha
        a változást nem fogadod el, a tagságodat a hatálybalépés előtt díjmentesen lemondhatod; a már kifizetett
        időszakra a korábbi feltételek irányadók.
      </p>
    ),
  },
  {
    title: "Szellemi tulajdon",
    body: (
      <p>
        A Társaság tartalmai (szövegek, hang- és videóanyagok, gyakorlatleírások, receptek, felvételek) a szolgáltató
        szellemi tulajdonát képezik. Kizárólag személyes gyakorlásra használhatók; másolásuk, letöltésük, rögzítésük,
        továbbadásuk vagy nyilvános felhasználásuk a szolgáltató írásos engedélye nélkül nem megengedett.
      </p>
    ),
  },
  {
    title: "Felelősség és elérhetőség",
    body: (
      <p>
        A Társaság a Skool platformján működik; a platform elérhetőségéért és működéséért a Skool felel. A szolgáltató
        a platform vagy más külső szolgáltatók (fizetés, videóhívás) hibája miatti kiesésekért nem vállal felelősséget,
        de a tartós kiesésről tájékoztatja a tagokat. A gyakorlatok végzése a 3. pontban leírtak szerint saját
        felelősségre történik. A szolgáltató felelőssége (a jogszabály által nem korlátozható esetek kivételével)
        legfeljebb az érintett szolgáltatásért az utolsó három hónapban kifizetett díj összegéig terjed.
      </p>
    ),
  },
  {
    title: "Panaszkezelés és jogorvoslat",
    body: (
      <p>
        Panaszodat a {SITE.email} címre küldheted; 30 napon belül írásban válaszolunk. Ha a panasz rendezése nem sikerül,
        a lakóhelyed szerint illetékes békéltető testülethez fordulhatsz (a szolgáltató székhelye szerint a Budapesti
        Békéltető Testülethez: 1016 Budapest, Krisztina krt. 99. III. em. 310.; bekelteto.testulet@bkik.hu), illetve
        bírósághoz. A szerződésre a magyar jog irányadó; ez nem érinti a lakóhelyed szerinti ország kötelezően
        alkalmazandó fogyasztóvédelmi szabályait.
      </p>
    ),
  },
  {
    title: "Személyes adatok",
    body: (
      <p>
        A személyes adatok kezeléséről az <Link href="/adatkezeles">adatkezelési tájékoztató</Link> rendelkezik.
      </p>
    ),
  },
  {
    title: "Korábbi szolgáltatások",
    body: (
      <p>
        Az egyéni program, az Egy Kedves Üzenet és a korábbi Társaság-tagság 2026. november 29-ig, illetve korábban
        megszűnt; ezekre új szerződés nem köthető. A 2. és a 3. szakasz egyszeri díjas feloldása 2026. december 4-én
        megszűnt; a korábban így feloldott szakaszok az aktív tagság ideje alatt elérhetők maradnak. A korábbi
        „Társasági tagság” és „Belső Kör” szint helyébe a {standard.name} és a {premium.name} tagság lépett. A már
        megkötött szerződésekre a megkötésükkor hatályos feltételek és a visszaigazolásban rögzítettek irányadók, a
        változásokra a 13. pont vonatkozik.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDoc
      eyebrow="Jogi tudnivalók"
      title="Általános Szerződési Feltételek"
      intro={
        <p>
          Igyekeztem érthetően fogalmazni. A legfontosabbak röviden: csak magánszemélyek csatlakozhatnak; a tagság
          mindhárom szinten 7 napos próbaidővel indul, havonta vagy évente megújul és bármikor lemondható; a 2. és a 3.
          szakasz {standard.name} tagságban közösségi aktivitással, {premium.name} és {vip.name} tagságban a saját
          ritmusodban nyílik meg, külön díj nélkül; a gyakorlás nem helyettesíti az orvosi kezelést.
        </p>
      }
      meta={`Verzió: 2026-12-10 · Hatályos: 2026. december 10.`}
      sections={sections}
    />
  );
}
