import Link from "next/link";
import { LEGAL, SITE } from "@/lib/site";
import { LegalDoc, type LegalSection } from "@/components/legal-doc";

export const metadata = {
  title: "Adatkezelési tájékoztató · Kardos Bálint",
  description: "Milyen személyes adatokat kezelünk a Sādhana Társaság és a Nyílt Estek kapcsán, miért, mennyi ideig, és milyen jogaid vannak.",
};

/** Jogásszal átnézendő. Az adatkezelő adatai: LEGAL (src/lib/site.ts). */

function Row({ what, why, basis, until }: { what: string; why: string; basis: string; until: string }) {
  return (
    <li>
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
    title: "A Sādhana Társaság és a Skool",
    body: (
      <>
        <p>
          A Sādhana Társaság a <strong>Skool, Inc.</strong> (USA) által üzemeltetett skool.com platformon működik. A
          Skool-fiókod létrehozásakor és használatakor, valamint a díjfizetéskor a Skool a saját adatvédelmi
          tájékoztatója szerint, önálló adatkezelőként kezeli az adataidat (például a fiókod adatait, a fizetési adatokat
          és a platform használatának adatait). Erről a Skool adatvédelmi tájékoztatójában tájékozódhatsz.
        </p>
        <p>A közösség üzemeltetőjeként mi az alábbi adatokat kezeljük:</p>
        <ul>
          <Row what="Név, e-mail-cím, Skool-profil, a csatlakozáskor feltett kérdésekre adott válaszok, a tagsági szint és a tagság időtartama" why="a közösség működtetése, a tagok azonosítása és a kapcsolattartás" basis="szerződés teljesítése (GDPR 6. cikk (1) b))" until="a tagság megszűnése után 1 év" />
          <Row what="A közösségben közzétett posztjaid, hozzászólásaid, heti beszámolóid, a közösségi szinted és a tananyagban elért haladásod" why="a közösségi tér, az integrációs programok és a szakaszok szint szerinti feloldása" basis="szerződés teljesítése; ha egészségi adatot is megosztasz, kifejezett hozzájárulásod (9. cikk (2) a)), amelyet a közzététellel adsz meg, és bármikor visszavonhatsz a tartalom törlésével" until="amíg nem törlöd, illetve a tagság megszűnése után a Skool szabályai szerint; kérésedre töröljük" />
          <Row what="A szakaszok feloldására vonatkozó vásárlások" why="a feloldott tartalmakhoz való hozzáférés biztosítása" basis="szerződés teljesítése" until="a tagság megszűnése után 1 év (a számlaadatok 8 év)" />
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
        <Row what="Belső Kör konzultáció: név, e-mail-cím, a lefoglalt időpont és amit a konzultáción megosztasz" why="a konzultáció megszervezése és lebonyolítása" basis="szerződés teljesítése; az egészségi adatok esetén kifejezett hozzájárulásod (9. cikk (2) a)), amely bármikor visszavonható" until="a konzultációt követő 1 év" />
      </ul>
    ),
  },
  {
    title: "Számlázás",
    body: (
      <ul>
        <Row what="A Sādhana Társaság díjfizetése és számlázása" why="a díjak beszedése és a bizonylatok kiállítása" basis="ezt a Skool végzi, a saját adatvédelmi tájékoztatója szerint" until="a Skool szabályai szerint" />
        <Row what="A korábbi szolgáltatások (egyéni program, Nyílt Est-díjak) számlázási adatai: név, cím, e-mail-cím, összeg, a tétel megnevezése" why="a kiállított számlák megőrzése" basis="jogi kötelezettség (a számvitelről szóló 2000. évi C. törvény 169. §)" until="8 év" />
      </ul>
    ),
  },
  {
    title: "Nyílt Meditációs Estek",
    body: (
      <>
        <p id="nyilt-est" className="scroll-mt-24">
          A Nyílt Estekre a weboldal űrlapján lehet jelentkezni. A válaszokat egy Google-űrlapba (Google Forms) és a hozzá
          tartozó táblázatba továbbítjuk; a weboldal adatbázisa ezeket nem tárolja.
        </p>
        <ul>
          <Row what="Teljes név, e-mail-cím, a regisztrált létszám (1 vagy 2 fő) és a kísérő neve, a részvételi szándék megerősítése" why="a helyfoglalás és a részvétel szervezése, a visszaigazolás és az esemény előtti tájékoztatás" basis="szerződés teljesítése (GDPR 6. cikk (1) b))" until="az esemény után legfeljebb 1 évig, utána töröljük" />
          <Row what="Telefonszám (nem kötelező)" why="gyors kapcsolatfelvétel, ha az utolsó pillanatban változás történik" basis="szerződés teljesítése" until="az esemény után 30 napon belül töröljük" />
          <Row what="Az egészségi állapotodra vonatkozó válaszod (meglévő egészségügyi állapot, krónikus betegség, friss sérülés)" why="hogy a gyakorlást biztonságosan, rád figyelve vezethessük" basis="kifejezett hozzájárulásod (GDPR 9. cikk (2) a)), amelyet a jelentkezéskor adsz meg, és bármikor visszavonhatsz egy e-maillel" until="az esemény után 30 napon belül töröljük; csak a szervező látja" />
        </ul>
      </>
    ),
  },
  {
    title: "A weboldal",
    body: (
      <ul>
        <Row what="Ha e-mailben értesítést kérsz a Társaság indulásáról: az e-mail-címed és a neved" why="értesítés a csatlakozás lehetőségéről" basis="hozzájárulásod (6. cikk (1) a)), amely bármikor visszavonható" until="az értesítés elküldéséig, legkésőbb 1 évig" />
        <Row what="Összesített, személyhez nem köthető látogatottsági adatok" why="annak megértése, hogyan használják a weboldalt" basis="jogos érdek (6. cikk (1) f))" until="a szolgáltató (Vercel) szabályai szerint" />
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
          <li><strong>Stripe Payments Europe Ltd.</strong> (a korábbi szolgáltatások bankkártyás fizetése, Írország)</li>
          <li><strong>Resend</strong> (tranzakciós e-mailek, USA; az EU és az USA közötti adatvédelmi keretrendszer alapján)</li>
          <li><strong>BunnyWay d.o.o. (bunny.net)</strong> (hang- és videóanyagok, Szlovénia)</li>
          <li><strong>Google Ireland Ltd.</strong> (Google Meet: élő online alkalmak és konzultációk; Google Forms és Táblázatok: a Nyílt Est jelentkezések; Írország)</li>
          <li><strong>Zoho</strong> (levelezés)</li>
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
      <p>
        Ezen a weboldalon csak a működéshez szükséges sütit használjuk (az adminisztrációs felület bejelentkezése). A
        sötét/világos mód választását a böngésződ helyi tárhelyén (localStorage) jegyezzük meg. A látogatottságot süti
        nélkül, összesítve mérjük (Vercel Web Analytics): téged nem azonosít, és más oldalakon nem követ. Hirdetési,
        elemző vagy követő süti nincs, ezért nem kérünk hozzájárulást. A skool.com oldal sütijeire a Skool saját
        tájékoztatója vonatkozik.
      </p>
    ),
  },
  {
    title: "Adatbiztonság",
    body: (
      <p>
        Az adatbázisunkban minden táblán sorszintű jogosultság-ellenőrzés működik, a kapcsolat titkosított (HTTPS), a
        hang- és videóanyagok rövid ideig érvényes, aláírt linken érhetők el. Az adatokhoz csak a feladatukhoz
        szükséges mértékben férünk hozzá.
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
      meta={`Verzió: 2026-11-29 · Hatályos: 2026. november 29.`}
      sections={sections}
    />
  );
}
